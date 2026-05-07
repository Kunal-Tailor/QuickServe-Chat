import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import ProviderHomeScreen from '../screens/provider/ProviderHomeScreen';
import ProviderJobsScreen from '../screens/provider/ProviderJobsScreen';
import ProviderEarningsScreen from '../screens/provider/ProviderEarningsScreen';
import ProviderProfileScreen from '../screens/provider/ProviderProfileScreen';

const Tab = createBottomTabNavigator();

const ProviderNavigator = () => (
  <Tab.Navigator screenOptions={({ route }) => ({
    headerShown: false,
    tabBarIcon: ({ color, size }) => {
      const map = { Home: 'home', Jobs: 'briefcase', Earnings: 'cash', Profile: 'person' };
      return <Ionicons name={map[route.name]} size={size} color={color} />;
    }
  })}>
    <Tab.Screen name="Home" component={ProviderHomeScreen} />
    <Tab.Screen name="Jobs" component={ProviderJobsScreen} />
    <Tab.Screen name="Earnings" component={ProviderEarningsScreen} />
    <Tab.Screen name="Profile" component={ProviderProfileScreen} />
  </Tab.Navigator>
);

export default ProviderNavigator;
