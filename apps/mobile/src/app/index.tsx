import { View, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text variant="displayLarge" style={styles.title}>
        Story Adventure
      </Text>
      <Text variant="bodyLarge" style={styles.subtitle}>
        Create your own AI-powered interactive stories
      </Text>
      <View style={styles.buttons}>
        <Button mode="contained" onPress={() => router.push('/stories')} style={styles.button}>
          Get Started
        </Button>
        <Button mode="outlined" onPress={() => router.push('/auth/login')} style={styles.button}>
          Sign In
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    marginBottom: 32,
    textAlign: 'center',
  },
  buttons: {
    width: '100%',
    gap: 12,
  },
  button: {
    marginVertical: 6,
  },
});
