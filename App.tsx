import { StatusBar } from 'expo-status-bar';
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// one clean import for RN components
import { StyleSheet, Text, View, Button } from 'react-native';

const Stack = createNativeStackNavigator();

// Home Screen
function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Welcome to My Book App</Text>
      <Text style={styles.subheading}>Your place for awesome books</Text>
      <Text style={styles.text}>
        This is a minimal React Native app created with the help of AI.
      </Text>
      <Button
        title="Go to Books Page"
        onPress={() => navigation.navigate('Books')}
      />
    </View>
  );
}

// Books Screen
function BooksScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Books Page</Text>
      <Text style={styles.text}>Page is coming.</Text>
    </View>
  );
}

export default function App() {
  return (
    <>
      {/* ✅ render the StatusBar so the import isn’t unused */}
      <StatusBar style="auto" />
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Books" component={BooksScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 10,
    textAlign: 'center',
  },
  subheading: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
  text: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
});





