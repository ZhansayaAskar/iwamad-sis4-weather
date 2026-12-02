export type City = {
    name: string;
    latitude: number;
    longitude: number;
    country?: string;
  };
  
  export type CurrentWeather = {
    city: City;
    temperature: number;
    humidity: number;
    weatherCode: number;
  };
  
  const GEO_BASE = 'https://geocoding-api.open-meteo.com/v1/search';
  const FORECAST_BASE = 'https://api.open-meteo.com/v1/forecast';
  
  export async function searchCity(name: string): Promise<City> {
    const url = `${GEO_BASE}?name=${encodeURIComponent(name)}&count=1`;
    const res = await fetch(url);
  
    if (!res.ok) {
      throw new Error('Could not load the weather');
    }
  
    const json = await res.json();
    const first = json.results?.[0];
  
    if (!first) {
      throw new Error('City not found');
    }
  
    return {
      name: first.name,
      latitude: first.latitude,
      longitude: first.longitude,
      country: first.country,
    };
  }
  
  export async function getCurrentWeather(
    latitude: number,
    longitude: number,
    city: City
  ): Promise<CurrentWeather> {
    const params = new URLSearchParams({
      latitude: String(latitude),
      longitude: String(longitude),
      current: 'temperature_2m,relative_humidity_2m,weather_code',
    });
  
    const res = await fetch(`${FORECAST_BASE}?${params.toString()}`);
  
    if (!res.ok) {
      throw new Error('Could not load the weather');
    }
  
    const json = await res.json();
    const current = json.current;
  
    return {
      city,
      temperature: current.temperature_2m,
      humidity: current.relative_humidity_2m,
      weatherCode: current.weather_code,
    };
  }