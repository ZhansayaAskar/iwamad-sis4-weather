import { useQuery } from '@tanstack/react-query';
import { searchCity, getCurrentWeather, CurrentWeather } from './weather';

export function useCityWeather(name: string) {
  return useQuery<CurrentWeather, Error>({
    queryKey: ['weather', name.toLowerCase()],
    queryFn: async () => {
      const city = await searchCity(name);
      return getCurrentWeather(city.latitude, city.longitude, city);
    },
    staleTime: 1000 * 60 * 5,
    retry: (count, error) => 
      error.message !== 'City not found' && count < 2,
  });
}