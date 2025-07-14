import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppNavigator from './AppNavigator';
import DetailScreen from '../screens/DetailScreen';
import SearchScreen from '../screens/SearchScreen';
import TrailerScreen from '../screens/TrailerScreen';
import SplashScreen from '../screens/SplashScreen'; // ✅ Import SplashScreen

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
         <Stack.Screen name="Splash" component={SplashScreen} />
  <Stack.Screen name="Main" component={AppNavigator} />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{
            headerShown: true,
            title: 'Movie Details',
            headerStyle: { backgroundColor: '#1E1E1E' },
            headerTintColor: '#fff',
          }}
        />
        <Stack.Screen
          name="Search"
          component={SearchScreen}
          options={{
            headerShown: true,
            title: 'Search Results',
            headerStyle: { backgroundColor: '#1E1E1E' },
            headerTintColor: '#fff',
          }}
        />
        <Stack.Screen name="Trailer" component={TrailerScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
