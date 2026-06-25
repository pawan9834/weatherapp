// Force cache invalidation
import { WEATHER_API_KEY } from '@env';

const BASE_URL = 'https://api.weatherapi.com/v1';

export const fetchWeatherForecast = async (query: string) => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast.json?key=${WEATHER_API_KEY}&q=${query}&days=6&aqi=yes&alerts=no`
    );

    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
};
