import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { RecentList } from '../src/components/RecentList';
import { useTheme } from '../src/theme';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('');
  const { colors, sizes, spacing, radius, font } = useTheme();

  function search() {
    const city = query.trim();
    if (!city) {
      setMessage('Type a city name first');
      return;
    }
    setMessage('');
    router.push(`/weather/${encodeURIComponent(city)}`);
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.background, padding: spacing.m }]}>
      <Text style={{ color: colors.text, fontSize: sizes.title, fontFamily: font, marginBottom: spacing.m }}>
        Find the weather
      </Text>

      <View style={[styles.row, { gap: spacing.s }]}>
        <TextInput
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            if (message) setMessage('');
          }}
          onSubmitEditing={search}
          placeholder="City, e.g. Almaty"
          placeholderTextColor={colors.muted}
          returnKeyType="search"
          autoCorrect={false}
          style={[
            styles.input,
            {
              color: colors.text,
              backgroundColor: colors.card,
              borderColor: colors.border,
              borderRadius: radius,
              fontSize: sizes.body,
              fontFamily: font,
              paddingHorizontal: spacing.m,
              paddingVertical: spacing.s,
            },
          ]}
        />
        <Pressable
          onPress={search}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.button,
            {
              backgroundColor: colors.primary,
              borderRadius: radius,
              paddingHorizontal: spacing.m,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <Text style={{ color: colors.onPrimary, fontSize: sizes.body, fontFamily: font }}>Search</Text>
        </Pressable>
      </View>

      {message ? (
        <Text style={{ color: colors.error, fontSize: sizes.small, fontFamily: font, marginTop: spacing.s }}>
          {message}
        </Text>
      ) : null}

      <View style={{ marginTop: spacing.l }}>
        <RecentList />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'stretch' },
  input: { flex: 1, borderWidth: 1 },
  button: { justifyContent: 'center' },
});
