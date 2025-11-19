import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      refetchOnWindowFocus: false,
    },
  },
});

export default function RootLayout() {
  return (
    <PaperProvider>
      <QueryClientProvider client={queryClient}>
        <Stack>
          <Stack.Screen name="index" options={{ title: 'Home' }} />
          <Stack.Screen name="stories" options={{ title: 'My Stories' }} />
          <Stack.Screen name="story/[id]" options={{ title: 'Story' }} />
          <Stack.Screen name="profile" options={{ title: 'Profile' }} />
        </Stack>
        <StatusBar style="auto" />
      </QueryClientProvider>
    </PaperProvider>
  );
}
