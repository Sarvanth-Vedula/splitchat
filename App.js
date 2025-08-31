import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { View, ActivityIndicator } from 'react-native';
import { useReactiveClient } from '@dynamic-labs/react-hooks';
import { dynamicClient } from './src/services/dynamicClient';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import Context Provider
import { AppProvider } from './src/context/AppContext';

// Import screens
import OnboardingScreen from './src/screens/auth/OnboardingScreen';
import LoginScreen from './src/screens/auth/LoginScreen';
import SignupScreen from './src/screens/auth/SignupScreen';
import MainNavigator from './src/navigation/MainNavigator';

// Theme
import { theme } from './src/constants/theme';

const Stack = createStackNavigator();

function AppContent() {
  const { auth } = useReactiveClient(dynamicClient);
  const [isFirstTime, setIsFirstTime] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is authenticated with Dynamic
  const isAuthenticated = auth?.token && auth?.authenticatedUser;

  useEffect(() => {
    checkFirstTimeStatus();
  }, []);

  // Redirect to main app when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      console.log('User authenticated:', auth.authenticatedUser);
    }
  }, [isAuthenticated]);

  const checkFirstTimeStatus = async () => {
    try {
      const hasSeenOnboarding = await AsyncStorage.getItem('hasSeenOnboarding');
      setIsFirstTime(!hasSeenOnboarding);
    } catch (error) {
      console.error('Error checking first time status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOnboardingComplete = async () => {
    try {
      await AsyncStorage.setItem('hasSeenOnboarding', 'true');
      setIsFirstTime(false);
    } catch (error) {
      console.error('Error saving onboarding status:', error);
    }
  };

  if (isLoading) {
    return (
      <View style={{ 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center',
        backgroundColor: theme.colors.background 
      }}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: theme.colors.background }
        }}
      >
        {!isAuthenticated ? (
          <>
            {isFirstTime && (
              <Stack.Screen name="Onboarding">
                {(props) => (
                  <OnboardingScreen 
                    {...props} 
                    onComplete={handleOnboardingComplete} 
                  />
                )}
              </Stack.Screen>
            )}
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Signup" component={SignupScreen} />
          </>
        ) : (
          <Stack.Screen name="Main" component={MainNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}