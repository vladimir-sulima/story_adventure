import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { useLocalSearchParams } from 'expo-router';

export default function StoryScreen() {
  const { id } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text variant="headlineLarge">Story {id}</Text>
      <Text variant="bodyMedium">Story detail page coming soon...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
});
