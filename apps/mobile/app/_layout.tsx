import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'jotai';
import { color, typography } from '@pass/tokens';

export default function RootLayout() {
  return (
    <Provider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: color.canvas },
          headerTintColor: color.text,
          headerTitleStyle: { fontSize: typography.size.subtitle, fontWeight: typography.weight.bold },
          contentStyle: { backgroundColor: color.canvas },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="index" options={{ title: '가상계좌' }} />
      </Stack>
    </Provider>
  );
}
