import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { SearchScreen } from '../screens/SearchScreen';
import { DetailScreen } from '../screens/DetailScreen';
import { SavedItemsScreen } from '../screens/SavedItemsScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { COLORS } from '../constants/config';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Root Navigator
 * Defines all screens and their configurations
 */
export const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Search"
        screenOptions={{
          headerStyle: {
            backgroundColor: COLORS.primary,
          },
          headerTintColor: COLORS.background,
          headerTitleStyle: {
            fontWeight: '600',
          },
          animation: 'slide_from_right',
        }}>
        <Stack.Screen
          name="Search"
          component={SearchScreen}
          options={{
            title: 'Discogs Search',
            headerLargeTitle: false,
          }}
        />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{
            title: 'Release Details',
          }}
        />
        <Stack.Screen
          name="SavedItems"
          component={SavedItemsScreen}
          options={{
            title: 'Saved Items',
          }}
        />
        <Stack.Screen
          name="History"
          component={HistoryScreen}
          options={{
            title: 'Search History',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
