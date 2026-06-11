import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';
import PortfolioScreen from './src/screens/PortfolioScreen';
import MarketplaceScreen from './src/screens/MarketplaceScreen';
import EventsScreen from './src/screens/EventsScreen';
import WatchlistScreen from './src/screens/WatchlistScreen';
import SearchScreen from './src/screens/SearchScreen';
import AccountScreen from './src/screens/AccountScreen';
import { colors } from './src/theme';

const Tab = createBottomTabNavigator();

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

function tabIcon(focused: boolean, active: IoniconName, inactive: IoniconName) {
  return ({ color, size }: { color: string; size: number }) => (
    <Ionicons name={focused ? active : inactive} size={size} color={color} />
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: colors.surface,
            borderTopColor: colors.borderLight,
            borderTopWidth: 1,
            paddingTop: 6,
            paddingBottom: 10,
          },
          tabBarActiveTintColor: colors.brand,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarLabelStyle: {
            fontSize: 9,
            fontWeight: '700',
            letterSpacing: 0.1,
          },
          tabBarIconStyle: {
            marginBottom: -2,
          },
        }}
      >
        <Tab.Screen
          name="Portfolio"
          component={PortfolioScreen}
          options={({ navigation }) => ({
            tabBarLabel: 'Portfolio',
            tabBarIcon: ({ focused, color, size }) =>
              <Ionicons name={focused ? 'bar-chart' : 'bar-chart-outline'} size={size} color={color} />,
          })}
        />
        <Tab.Screen
          name="Marketplace"
          component={MarketplaceScreen}
          options={{
            tabBarLabel: 'Market',
            tabBarIcon: ({ focused, color, size }) =>
              <Ionicons name={focused ? 'storefront' : 'storefront-outline'} size={size} color={color} />,
          }}
        />
        <Tab.Screen
          name="Search"
          component={SearchScreen}
          options={{
            tabBarLabel: 'Search',
            tabBarIcon: ({ focused, color, size }) =>
              <Ionicons name={focused ? 'search' : 'search-outline'} size={size} color={color} />,
          }}
        />
        <Tab.Screen
          name="Events"
          component={EventsScreen}
          options={{
            tabBarLabel: 'Events',
            tabBarIcon: ({ focused, color, size }) =>
              <Ionicons name={focused ? 'calendar' : 'calendar-outline'} size={size} color={color} />,
          }}
        />
        <Tab.Screen
          name="Watchlist"
          component={WatchlistScreen}
          options={{
            tabBarLabel: 'Watchlist',
            tabBarIcon: ({ focused, color, size }) =>
              <Ionicons name={focused ? 'bookmark' : 'bookmark-outline'} size={size} color={color} />,
          }}
        />
        <Tab.Screen
          name="Account"
          component={AccountScreen}
          options={{
            tabBarLabel: 'Account',
            tabBarIcon: ({ focused, color, size }) =>
              <Ionicons name={focused ? 'person-circle' : 'person-circle-outline'} size={size} color={color} />,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
