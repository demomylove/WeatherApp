import { weatherTemplate } from '../assets/templates/weatherTemplate';

export const MockCloudService = {
  /**
   * Simulates fetching a DSL template from the cloud.
   * In a real scenario, this would be an API call to a service like 'http://10.210.0.58:21683'.
   */
  fetchTemplate: async (domain: string): Promise<string> => {
    // Simulate network delay
    await new Promise<void>(resolve => setTimeout(() => resolve(), 500));

    if (domain === 'weather') {
      return weatherTemplate;
    }
    return '';
  },

  /**
   * Transforms raw API data (e.g., from Amap) into the format expected by the DSL.
   * This logic mimics the 'getDsl' function in the Flutter project's 'dsl_factory.dart'.
   */
  transformData: (amapData: any) => {
    if (!amapData || !amapData.current || !amapData.forecast) return null;

    const current = amapData.current;
    const forecast = amapData.forecast;
    const todayForecast = forecast.casts ? forecast.casts[0] : {};

    const now = new Date();
    
    return {
      city: current.city,
      date: {
        hour: now.getHours(),
        minute: now.getMinutes().toString().padStart(2, '0'), // Pad minutes
      },
      cond: current.weather,
      low: todayForecast.nighttemp,
      high: todayForecast.daytemp,
      extra: `Humidity: ${current.humidity}%`, // Simplified extra info
    };
  },
};
