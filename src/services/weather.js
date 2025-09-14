const axios = require('axios');
const { logger } = require('../utils/logger');

class WeatherService {
  constructor() {
    this.apiKey = process.env.OPENWEATHER_API_KEY;
    this.baseURL = 'https://api.openweathermap.org/data/2.5';
  }

  /**
   * Get weather data by location name
   */
  async getWeatherByLocation(location) {
    try {
      if (!this.apiKey) {
        logger.warn('OpenWeather API key not configured, using mock data');
        return this.getMockWeatherData();
      }

      const response = await axios.get(`${this.baseURL}/weather`, {
        params: {
          q: location,
          appid: this.apiKey,
          units: 'metric'
        }
      });

      const data = response.data;
      
      return {
        location: data.name,
        temperature: Math.round(data.main.temp),
        humidity: data.main.humidity,
        rainfall: 0, // Current weather doesn't include rainfall
        description: data.weather[0].description,
        windSpeed: data.wind.speed,
        pressure: data.main.pressure,
        alert: this.generateFarmingAlert(data)
      };

    } catch (error) {
      logger.error('Error fetching weather data:', error.message);
      return this.getMockWeatherData(location);
    }
  }

  /**
   * Get weather forecast for next 5 days
   */
  async getWeatherForecast(location) {
    try {
      if (!this.apiKey) {
        return this.getMockForecastData();
      }

      const response = await axios.get(`${this.baseURL}/forecast`, {
        params: {
          q: location,
          appid: this.apiKey,
          units: 'metric'
        }
      });

      const data = response.data;
      const forecast = [];

      // Process forecast data (every 3 hours for 5 days)
      for (let i = 0; i < data.list.length; i += 8) { // Daily data (8 * 3 hours = 24 hours)
        const dayData = data.list[i];
        if (dayData) {
          forecast.push({
            date: new Date(dayData.dt * 1000).toDateString(),
            temperature: {
              max: Math.round(dayData.main.temp_max),
              min: Math.round(dayData.main.temp_min)
            },
            humidity: dayData.main.humidity,
            description: dayData.weather[0].description,
            rainfall: dayData.rain ? dayData.rain['3h'] || 0 : 0
          });
        }
      }

      return forecast;

    } catch (error) {
      logger.error('Error fetching weather forecast:', error.message);
      return this.getMockForecastData();
    }
  }

  /**
   * Generate farming alerts based on weather conditions
   */
  generateFarmingAlert(weatherData) {
    const temp = weatherData.main.temp;
    const humidity = weatherData.main.humidity;
    const description = weatherData.weather[0].description.toLowerCase();
    
    let alerts = [];

    // Temperature alerts
    if (temp > 40) {
      alerts.push('🌡️ Very hot weather! Increase irrigation frequency');
    } else if (temp < 10) {
      alerts.push('❄️ Cold weather alert! Protect crops from frost');
    }

    // Humidity alerts
    if (humidity > 85) {
      alerts.push('💧 High humidity! Monitor for fungal diseases');
    } else if (humidity < 30) {
      alerts.push('🌵 Low humidity! Increase watering');
    }

    // Weather condition alerts
    if (description.includes('rain')) {
      alerts.push('🌧️ Rain expected! Ensure proper drainage');
    } else if (description.includes('storm')) {
      alerts.push('⛈️ Storm alert! Secure crops and equipment');
    } else if (description.includes('clear') && temp > 35) {
      alerts.push('☀️ Hot and sunny! Morning irrigation recommended');
    }

    return alerts.length > 0 ? alerts[0] : '🌱 Weather conditions are favorable for farming';
  }

  /**
   * Get crop-specific weather recommendations
   */
  getCropWeatherRecommendations(cropType, weatherData) {
    const recommendations = {
      rice: {
        idealTemp: { min: 20, max: 35 },
        idealHumidity: { min: 70, max: 90 },
        waterNeeds: 'high',
        alerts: {
          highTemp: 'Maintain 2-5cm water level to cool the field',
          lowHumidity: 'Increase irrigation frequency',
          rain: 'Ensure proper drainage to prevent waterlogging'
        }
      },
      wheat: {
        idealTemp: { min: 10, max: 25 },
        idealHumidity: { min: 40, max: 70 },
        waterNeeds: 'medium',
        alerts: {
          highTemp: 'Early morning irrigation recommended',
          highHumidity: 'Monitor for rust diseases',
          rain: 'Harvest immediately if grain is mature'
        }
      },
      cotton: {
        idealTemp: { min: 20, max: 35 },
        idealHumidity: { min: 50, max: 80 },
        waterNeeds: 'medium',
        alerts: {
          highHumidity: 'Watch for bollworm activity',
          lowHumidity: 'Increase irrigation during flowering',
          rain: 'Avoid pesticide spraying for 2 days after rain'
        }
      }
    };

    const cropReq = recommendations[cropType] || recommendations.wheat;
    const temp = weatherData.main.temp;
    const humidity = weatherData.main.humidity;
    
    let advice = [];

    // Temperature advice
    if (temp > cropReq.idealTemp.max) {
      advice.push(cropReq.alerts.highTemp);
    } else if (temp < cropReq.idealTemp.min) {
      advice.push('Consider protective measures for cold weather');
    }

    // Humidity advice
    if (humidity > cropReq.idealHumidity.max) {
      advice.push(cropReq.alerts.highHumidity);
    } else if (humidity < cropReq.idealHumidity.min) {
      advice.push(cropReq.alerts.lowHumidity);
    }

    // Weather condition advice
    if (weatherData.weather[0].description.toLowerCase().includes('rain')) {
      advice.push(cropReq.alerts.rain);
    }

    return advice.length > 0 ? advice : ['Weather conditions are suitable for this crop'];
  }

  /**
   * Mock weather data for testing/demo purposes
   */
  getMockWeatherData(location = 'Demo Location') {
    const mockData = [
      {
        location: location,
        temperature: 28,
        humidity: 65,
        rainfall: 0,
        description: 'Partly cloudy',
        windSpeed: 5.2,
        pressure: 1013,
        alert: '🌱 Weather conditions are favorable for farming'
      },
      {
        location: location,
        temperature: 32,
        humidity: 78,
        rainfall: 15,
        description: 'Light rain',
        windSpeed: 3.8,
        pressure: 1010,
        alert: '🌧️ Light rain expected! Good for kharif crops'
      },
      {
        location: location,
        temperature: 25,
        humidity: 55,
        rainfall: 0,
        description: 'Clear sky',
        windSpeed: 4.5,
        pressure: 1015,
        alert: '☀️ Clear weather! Good for harvesting'
      }
    ];

    // Return random mock data
    return mockData[Math.floor(Math.random() * mockData.length)];
  }

  /**
   * Mock forecast data for testing
   */
  getMockForecastData() {
    const forecast = [];
    const today = new Date();

    for (let i = 0; i < 5; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      forecast.push({
        date: date.toDateString(),
        temperature: {
          max: Math.round(25 + Math.random() * 10),
          min: Math.round(15 + Math.random() * 8)
        },
        humidity: Math.round(50 + Math.random() * 30),
        description: ['Clear sky', 'Partly cloudy', 'Light rain', 'Overcast'][Math.floor(Math.random() * 4)],
        rainfall: Math.random() > 0.7 ? Math.round(Math.random() * 20) : 0
      });
    }

    return forecast;
  }

  /**
   * Convert coordinates to location name (reverse geocoding)
   */
  async getLocationFromCoordinates(lat, lng) {
    try {
      if (!this.apiKey) {
        return `Lat: ${lat}, Lng: ${lng}`;
      }

      const response = await axios.get(`${this.baseURL}/weather`, {
        params: {
          lat: lat,
          lon: lng,
          appid: this.apiKey,
          units: 'metric'
        }
      });

      return response.data.name;
    } catch (error) {
      logger.error('Error getting location from coordinates:', error.message);
      return `Lat: ${lat}, Lng: ${lng}`;
    }
  }
}

module.exports = { WeatherService };