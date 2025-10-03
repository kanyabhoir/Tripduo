import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../Tripduo/screens/Home/HomeScreen'
import SplashScreen from '../Tripduo/screens/SplashScreen'
import OnboardingScreen from '../Tripduo/screens/OnboardingScreen'
import RegistrationScreen from '../Tripduo/screens/Registration/RegistrationScreen'

const Stack = createNativeStackNavigator();

const App = () => {
  return (
     <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Registration" component={RegistrationScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App
