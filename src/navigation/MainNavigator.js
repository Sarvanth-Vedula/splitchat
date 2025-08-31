import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Import screens
import DashboardScreen from '../screens/main/DashboardScreen';
import FriendsScreen from '../screens/main/FriendsScreen';
import GroupsScreen from '../screens/main/GroupsScreen';
import ActivityScreen from '../screens/main/ActivityScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import AddExpenseScreen from '../screens/expense/AddExpenseScreen';
import ExpenseDetailScreen from '../screens/expense/ExpenseDetailScreen';

import { theme } from '../constants/theme';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Custom tab bar icon component
const TabIcon = ({ name, focused, size = 24 }) => (
  <Ionicons 
    name={name} 
    size={size} 
    color={focused ? theme.colors.primary : theme.colors.textLight} 
  />
);

// Plus button component for center tab
const PlusButton = ({ focused }) => (
  <View style={{
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    ...theme.elevation.md
  }}>
    <Ionicons 
      name="add" 
      size={28} 
      color="white" 
    />
  </View>
);

// Main tab navigator
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopWidth: 1,
          borderTopColor: theme.colors.borderLight,
          paddingTop: 8,
          paddingBottom: 8,
          height: 80,
          ...theme.elevation.sm
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          marginTop: 4
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textLight
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused }) => (
            <TabIcon name={focused ? 'home' : 'home-outline'} focused={focused} />
          )
        }}
      />
      
      <Tab.Screen
        name="Friends"
        component={FriendsScreen}
        options={{
          tabBarLabel: 'Friends',
          tabBarIcon: ({ focused }) => (
            <TabIcon name={focused ? 'people' : 'people-outline'} focused={focused} />
          )
        }}
      />
      
      <Tab.Screen
        name="AddExpense"
        component={AddExpenseScreen}
        options={{
          tabBarLabel: '',
          tabBarIcon: ({ focused }) => <PlusButton focused={focused} />
        }}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            e.preventDefault();
            navigation.navigate('AddExpenseModal');
          }
        })}
      />
      
      <Tab.Screen
        name="Groups"
        component={GroupsScreen}
        options={{
          tabBarLabel: 'Groups',
          tabBarIcon: ({ focused }) => (
            <TabIcon name={focused ? 'albums' : 'albums-outline'} focused={focused} />
          )
        }}
      />
      
      <Tab.Screen
        name="Activity"
        component={ActivityScreen}
        options={{
          tabBarLabel: 'Activity',
          tabBarIcon: ({ focused }) => (
            <TabIcon name={focused ? 'list' : 'list-outline'} focused={focused} />
          )
        }}
      />
    </Tab.Navigator>
  );
}

// Main navigator with modals
export default function MainNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Tabs" 
        component={TabNavigator} 
        options={{ headerShown: false }}
      />
      
      {/* Modal screens */}
      <Stack.Group screenOptions={{ presentation: 'modal', headerShown: false }}>
        <Stack.Screen name="AddExpenseModal" component={AddExpenseScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Group>
      
      {/* Regular stack screens */}
      <Stack.Screen 
        name="ExpenseDetail" 
        component={ExpenseDetailScreen}
        options={{ 
          headerShown: true,
          headerTitle: 'Expense Details',
          headerStyle: {
            backgroundColor: theme.colors.background,
            shadowColor: 'transparent',
            elevation: 0
          },
          headerTintColor: theme.colors.textPrimary
        }}
      />
    </Stack.Navigator>
  );
}