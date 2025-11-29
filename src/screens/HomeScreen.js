import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import { fetchCoordinates, fetchWeather } from '../api/weather';
import CurrentWeather from '../components/CurrentWeather';
import ForecastList from '../components/ForecastList';

const HomeScreen = () => {
  const [city, setCity] = useState('北京市'); // Default to Beijing in Chinese
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadWeather = async (searchCity) => {
    setLoading(true);
    setError(null);
    Keyboard.dismiss();
    try {
      const coords = await fetchCoordinates(searchCity);
      if (coords) {
        const { adcode, name } = coords;
        const data = await fetchWeather(adcode);
        setWeatherData({ ...data, city: name });
      } else {
        setError('City not found');
      }
    } catch (err) {
      console.error(err);
      setError('Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWeather(city);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Search city (e.g. 北京)"
          value={city}
          onChangeText={setCity}
          onSubmitEditing={() => loadWeather(city)}
          returnKeyType="search"
        />
        <TouchableOpacity style={styles.button} onPress={() => loadWeather(city)}>
          <Text style={styles.buttonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {loading && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      )}

      {error && (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
        </View>
      )}

      {!loading && !error && weatherData && (
        <>
          <CurrentWeather
            data={weatherData.current}
            city={weatherData.city}
          />
          <ForecastList data={weatherData.forecast} />
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchContainer: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 25,
    paddingHorizontal: 20,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  button: {
    marginLeft: 10,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    fontSize: 18,
    color: 'red',
  },
});

export default HomeScreen;
