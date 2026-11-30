import { useEffect } from 'react';
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { useCityWeather } from '../../src/api/useWeather';
import { describeWeather } from '../../src/lib/describeWeather';
import { useRecentSearches } from '../../src/storage/RecentSearchesContext';
import { useTheme } from '../../src/theme';

export default function WeatherScreen() {
  const { city } = useLocalSearchParams<{ city: string }>();
  const name = decodeURIComponent(city ?? '');
  const { data, isLoading, isError, error, refetch, isRefetching } = useCityWeather(name);
  const { add } = useRecentSearches();
  const { colors, sizes, spacing, radius, font } = useTheme();

  // Only a city that was found is saved, under the name Open-Meteo gives it.
  useEffect(() => {
    if (data) add(data.city.name);
  }, [data]);

  const text = { color: colors.text, fontFamily: font };
  const title = data?.city.name ?? name;

  let body;
  if (isLoading) {
    body = (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} />
        <Text style={[text, { fontSize: sizes.body, marginTop: spacing.s }]}>Loading weather</Text>
      </View>
    );
  } else if (isError && error.message === 'City not found') {
    body = (
      <View style={styles.center}>
        <Text style={[text, { fontSize: sizes.title }]}>City not found</Text>
        <Link href="/" style={{ color: colors.primary, fontSize: sizes.body, fontFamily: font, marginTop: spacing.m }}>
          Back to search
        </Link>
      </View>
    );
  } else if (isError) {
    body = (
      <View style={styles.center}>
        <Text style={[text, { fontSize: sizes.title }]}>Could not load the weather</Text>
        <Pressable
          onPress={() => refetch()}
          accessibilityRole="button"
          style={({ pressed }) => ({
            backgroundColor: colors.primary,
            borderRadius: radius,
            paddingHorizontal: spacing.l,
            paddingVertical: spacing.s,
            marginTop: spacing.m,
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <Text style={{ color: colors.onPrimary, fontSize: sizes.body, fontFamily: font }}>Retry</Text>
        </Pressable>
      </View>
    );
  } else if (data) {
    const { weather } = data;
    body = (
      <View
        style={{
          backgroundColor: colors.card,
          borderColor: colors.border,
          borderWidth: 1,
          borderRadius: radius,
          padding: spacing.l,
          alignItems: 'center',
        }}
      >
        <Text style={[text, { fontSize: sizes.title }]}>{data.city.name}</Text>
        <Text style={[text, { fontSize: sizes.temperature }]}>{Math.round(weather.temperature)}°C</Text>
        <Text style={[text, { fontSize: sizes.title }]}>{describeWeather(weather.weatherCode)}</Text>
        <Text style={{ color: colors.muted, fontSize: sizes.body, fontFamily: font, marginTop: spacing.s }}>
          Humidity {weather.humidity}%
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.content, { padding: spacing.m }]}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching}
          onRefresh={() => {
            refetch();
          }}
          tintColor={colors.primary}
          colors={[colors.primary]}
        />
      }
    >
      <Stack.Screen options={{ title }} />
      {body}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
