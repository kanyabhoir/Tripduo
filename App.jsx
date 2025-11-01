import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../Tripduo/screens/Home/HomeScreen'
import SplashScreen from '../Tripduo/screens/SplashScreen'
import OnboardingScreen from '../Tripduo/screens/OnboardingScreen'
import RegistrationScreen from '../Tripduo/screens/Registration/RegistrationScreen'
import CreateTripIndex from '../Tripduo/screens/CreateTrip/CreateTripIndex'
import { StatusBar } from 'react-native';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
     <NavigationContainer>
        <StatusBar
        barStyle="dark-content"   
        backgroundColor="#ffffff" 
        translucent={false} 
      />
      <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Registration" component={RegistrationScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="CreateTripScreen" component={CreateTripIndex} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App
