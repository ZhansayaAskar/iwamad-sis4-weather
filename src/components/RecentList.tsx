import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useRecentSearches } from '../storage/RecentSearchesContext';
import { useTheme } from '../theme';

export function RecentList() {
  const { recent, remove } = useRecentSearches();
  const { colors, sizes, spacing, radius, font } = useTheme();

  return (
    <View>
      <Text style={{ color: colors.text, fontSize: sizes.title, fontFamily: font }}>Recent searches</Text>
      <Text style={{ color: colors.muted, fontSize: sizes.small, fontFamily: font, marginBottom: spacing.s }}>
        Tap a city to search again, long-press to remove it.
      </Text>

      {recent.length === 0 ? (
        <Text style={{ color: colors.muted, fontSize: sizes.body, fontFamily: font }}>No searches yet</Text>
      ) : (
        recent.map((city) => (
          <Pressable
            key={city}
            onPress={() => router.push(`/weather/${encodeURIComponent(city)}`)}
            onLongPress={() => remove(city)}
            accessibilityRole="button"
            style={({ pressed }) => ({
              backgroundColor: colors.card,
              borderColor: colors.border,
              borderWidth: 1,
              borderRadius: radius,
              paddingHorizontal: spacing.m,
              paddingVertical: spacing.s,
              marginBottom: spacing.s,
              opacity: pressed ? 0.7 : 1,
            })}
          >
            <Text style={{ color: colors.text, fontSize: sizes.body, fontFamily: font }}>{city}</Text>
          </Pressable>
        ))
      )}
    </View>
  );
}