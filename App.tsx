import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  ActivityIndicator,
} from 'react-native';
import yaml from 'js-yaml';
import { DSLRenderer } from './src/dsl/DSLRenderer';
import { fetchCoordinates, fetchWeather } from './src/api/weather';
import { MockCloudService } from './src/services/MockCloudService';

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  const [loading, setLoading] = useState(true);
  const [dslNode, setDslNode] = useState<any>(null);
  const [weatherData, setWeatherData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const backgroundStyle = {
    backgroundColor: isDarkMode ? '#333' : '#F3F3F3',
    flex: 1,
  };

  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);
        setError(null);

        // 1. Fetch Real Weather Data (Amap)
        // Defaulting to Beijing for demo purposes
        const city = '北京市'; 
        const coords = await fetchCoordinates(city);
        if (!coords) throw new Error('Could not find coordinates');
        
        const rawWeatherData = await fetchWeather(coords.adcode);
        
        // 2. Transform Data for DSL
        const transformedData = MockCloudService.transformData(rawWeatherData);
        setWeatherData(transformedData);

        // 3. Fetch DSL Template (Simulated Cloud)
        const templateYaml = await MockCloudService.fetchTemplate('weather');
        
        // 4. Parse YAML
        const parsed: any = yaml.load(templateYaml);
        if (parsed && parsed.page && parsed.page.body) {
          setDslNode(parsed.page.body);
        } else {
          throw new Error('Invalid DSL template');
        }

      } catch (err: any) {
        console.error(err);
        setError(err.message || 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  return (
    <SafeAreaView style={backgroundStyle}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundStyle.backgroundColor}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={backgroundStyle}>
        <View style={styles.container}>
          <Text style={styles.header}>DSL Weather (Real Data)</Text>
          
          {loading && <ActivityIndicator size="large" color="#0000ff" />}
          
          {error && <Text style={styles.error}>{error}</Text>}

          {!loading && !error && dslNode && weatherData && (
            <DSLRenderer node={dslNode} data={weatherData} />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  error: {
    color: 'red',
    textAlign: 'center',
    fontSize: 16,
  },
});

export default App;
