import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getWeatherIcon } from '../api/weather';

const CurrentWeather = ({ data, city }) => {
  if (!data) return null;

  // Amap 'lives' data structure:
  // { province, city, adcode, weather, temperature, winddirection, windpower, humidity, reporttime }
  const { temperature, weather, winddirection, windpower, humidity } = data;

  return (
    <View style={styles.container}>
      <Text style={styles.city}>{city}</Text>
      <Text style={styles.icon}>{getWeatherIcon(weather)}</Text>
      <Text style={styles.temp}>{temperature}°C</Text>
      <Text style={styles.desc}>{weather}</Text>
      <View style={styles.details}>
        <Text style={styles.detailText}>Wind: {winddirection} {windpower}级</Text>
        <Text style={styles.detailText}>Humidity: {humidity}%</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    marginTop: 40,
  },
  city: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  icon: {
    fontSize: 80,
    marginBottom: 10,
  },
  temp: {
    fontSize: 64,
    fontWeight: '600',
    color: '#000',
  },
  desc: {
    fontSize: 24,
    color: '#666',
    marginTop: 5,
    fontWeight: '500',
  },
  details: {
    marginTop: 15,
    alignItems: 'center',
  },
  detailText: {
    fontSize: 16,
    color: '#888',
    marginTop: 5,
  },
});

export default CurrentWeather;
