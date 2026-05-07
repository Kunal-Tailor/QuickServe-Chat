import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import CustomerHomeScreen from '../screens/customer/CustomerHomeScreen';
import CustomerBookingsScreen from '../screens/customer/CustomerBookingsScreen';
import CustomerProfileScreen from '../screens/customer/CustomerProfileScreen';
import ChatsListScreen from '../screens/shared/ChatsListScreen';

const Tab = createBottomTabNavigator();

const CustomerNavigator = () => (
  <Tab.Navigator screenOptions={({ route }) => ({
    headerShown: false,
    tabBarIcon: ({ color, size }) => {
      const map = { Home: 'home', Jobs: 'briefcase', Chats: 'chatbubbles', Profile: 'person' };
      return <Ionicons name={map[route.name]} size={size} color={color} />;
    }
  })}>
    <Tab.Screen name="Home" component={CustomerHomeScreen} />
    <Tab.Screen name="Jobs" component={CustomerBookingsScreen} />
    <Tab.Screen name="Chats" component={ChatsListScreen} />
    <Tab.Screen name="Profile" component={CustomerProfileScreen} />
  </Tab.Navigator>
);

export default CustomerNavigator;
