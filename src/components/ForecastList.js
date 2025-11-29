import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { getWeatherIcon } from '../api/weather';

const ForecastList = ({ data }) => {
  if (!data || !data.casts) return null;

  // Amap 'forecasts' data structure contains a 'casts' array:
  // casts: [{ date, week, dayweather, nightweather, daytemp, nighttemp, ... }]
  const forecastData = data.casts;

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.date}>{item.date} (周{item.week})</Text>
      <View style={styles.weatherContainer}>
        <Text style={styles.icon}>{getWeatherIcon(item.dayweather)}</Text>
        <Text style={styles.weatherText}>{item.dayweather}</Text>
      </View>
      <View style={styles.tempContainer}>
        <Text style={styles.maxTemp}>{item.daytemp}°</Text>
        <Text style={styles.minTemp}>{item.nighttemp}°</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Forecast</Text>
      <FlatList
        data={forecastData}
        renderItem={renderItem}
        keyExtractor={(item) => item.date}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  date: {
    fontSize: 16,
    color: '#333',
    width: 140,
  },
  weatherContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 80,
  },
  icon: {
    fontSize: 20,
    marginRight: 5,
  },
  weatherText: {
    fontSize: 14,
    color: '#555',
  },
  tempContainer: {
    flexDirection: 'row',
    width: 80,
    justifyContent: 'flex-end',
  },
  maxTemp: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  minTemp: {
    fontSize: 16,
    color: '#666',
    marginLeft: 10,
  },
});

export default ForecastList;
