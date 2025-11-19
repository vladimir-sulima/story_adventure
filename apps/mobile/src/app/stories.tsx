import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';

export default function StoriesScreen() {
  return (
    <View style={styles.container}>
      <Text variant="headlineLarge">My Stories</Text>
      <Text variant="bodyMedium">Stories list coming soon...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
});
