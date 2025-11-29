import axios from 'axios';

const AMAP_KEY = 'df77469c39902532b069d6273e681c77';
const WEATHER_API_URL = 'https://restapi.amap.com/v3/weather/weatherInfo';
const GEOCODING_API_URL = 'https://restapi.amap.com/v3/geocode/geo';

export const fetchCoordinates = async (city) => {
  try {
    const response = await axios.get(GEOCODING_API_URL, {
      params: {
        address: city,
        key: AMAP_KEY,
      },
    });
    if (
      response.data.status === '1' &&
      response.data.geocodes &&
      response.data.geocodes.length > 0
    ) {
      const { adcode, formatted_address } = response.data.geocodes[0];
      return { adcode, name: formatted_address };
    }
    return null;
  } catch (error) {
    console.error('Error fetching coordinates:', error);
    throw error;
  }
};

export const fetchWeather = async (adcode) => {
  try {
    // Fetch current weather (base)
    const baseResponse = await axios.get(WEATHER_API_URL, {
      params: {
        city: adcode,
        key: AMAP_KEY,
        extensions: 'base',
      },
    });

    // Fetch forecast weather (all)
    const allResponse = await axios.get(WEATHER_API_URL, {
      params: {
        city: adcode,
        key: AMAP_KEY,
        extensions: 'all',
      },
    });

    console.log('Base Response:', JSON.stringify(baseResponse.data));
    console.log('All Response:', JSON.stringify(allResponse.data));

    if (baseResponse.data.status === '1' && allResponse.data.status === '1') {
      return {
        current: baseResponse.data.lives[0],
        forecast: allResponse.data.forecasts[0],
      };
    }
    throw new Error('Failed to fetch weather data from Amap');
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
};

export const getWeatherIcon = (weather) => {
  if (!weather) return '❓';
  if (weather.includes('晴')) return '☀️';
  if (weather.includes('多云')) return '⛅';
  if (weather.includes('阴')) return '☁️';
  if (weather.includes('雨')) return '🌧️';
  if (weather.includes('雪')) return '❄️';
  if (weather.includes('雷')) return '⛈️';
  if (weather.includes('雾') || weather.includes('霾')) return '🌫️';
  return '🌤️';
};
