import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import SplashScreen from '../screens/auth/SplashScreen';
import AuthNavigator from './AuthNavigator';
import CustomerNavigator from './CustomerNavigator';
import ProviderNavigator from './ProviderNavigator';
import PostJobScreen from '../screens/customer/PostJobScreen';
import JobResponsesScreen from '../screens/customer/JobResponsesScreen';
import ChatScreen from '../screens/shared/ChatScreen';
import SendQuoteScreen from '../screens/provider/SendQuoteScreen';
import ProviderChatScreen from '../screens/provider/ProviderChatScreen';
import RatingScreen from '../screens/shared/RatingScreen';
import ProviderProfileViewScreen from '../screens/shared/ProviderProfileViewScreen';

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  const { user, profile, loading } = useAuth();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {loading ? (
          <Stack.Screen name="Splash" component={SplashScreen} />
        ) : !user ? (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        ) : profile?.role === 'provider' ? (
          <>
            <Stack.Screen name="ProviderTabs" component={ProviderNavigator} />
            <Stack.Screen name="SendQuote" component={SendQuoteScreen} />
            <Stack.Screen name="ProviderChat" component={ProviderChatScreen} />
            <Stack.Screen name="Rating" component={RatingScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="CustomerTabs" component={CustomerNavigator} />
            <Stack.Screen name="PostJob" component={PostJobScreen} />
            <Stack.Screen name="JobResponses" component={JobResponsesScreen} />
            <Stack.Screen name="Chat" component={ChatScreen} />
            <Stack.Screen name="ProviderProfileView" component={ProviderProfileViewScreen} />
            <Stack.Screen name="Rating" component={RatingScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
