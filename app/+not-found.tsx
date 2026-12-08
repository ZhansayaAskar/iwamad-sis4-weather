import { StyleSheet, Text, View } from 'react-native';
import { Link, Stack } from 'expo-router';
import { useTheme } from '../src/theme';

export default function NotFoundScreen() {
  const { colors, sizes, spacing, font } = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background, padding: spacing.m }]}>
      <Stack.Screen options={{ title: 'Not found' }} />
      <Text style={{ color: colors.text, fontSize: sizes.title, fontFamily: font }}>This page does not exist</Text>
      <Link href="/" style={{ color: colors.primary, fontSize: sizes.body, fontFamily: font, marginTop: spacing.m }}>
        Go to the search
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
