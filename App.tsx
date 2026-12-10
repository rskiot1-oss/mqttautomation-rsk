import React from 'react';
import {StatusBar, Text} from 'react-native';
import {NavigationContainer, DarkTheme} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {AppProvider} from './src/context/AppContext';
import {DashboardScreen} from './src/screens/DashboardScreen';
import {ConfigScreen} from './src/screens/ConfigScreen';
import {LogsScreen} from './src/screens/LogsScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <StatusBar barStyle="light-content" backgroundColor="#020617" />
        <NavigationContainer theme={DarkTheme}>
          <Tab.Navigator
            screenOptions={{
              headerStyle: {backgroundColor: '#0f172a'},
              headerTintColor: '#f8fafc',
              tabBarStyle: {
                backgroundColor: '#0f172a',
                borderTopColor: '#1e293b',
              },
              tabBarActiveTintColor: '#38bdf8',
              tabBarInactiveTintColor: '#64748b',
            }}>
            <Tab.Screen
              name="Dashboard"
              component={DashboardScreen}
              options={{
                title: 'MQTT Dashboard',
                tabBarIcon: ({color}) => (
                  <Text style={{color, fontWeight: '700'}}>DB</Text>
                ),
              }}
            />
            <Tab.Screen
              name="Config"
              component={ConfigScreen}
              options={{
                title: 'MQTT Config',
                tabBarIcon: ({color}) => (
                  <Text style={{color, fontWeight: '700'}}>CFG</Text>
                ),
              }}
            />
            <Tab.Screen
              name="Logs"
              component={LogsScreen}
              options={{
                title: 'Event Logs',
                tabBarIcon: ({color}) => (
                  <Text style={{color, fontWeight: '700'}}>LOG</Text>
                ),
              }}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </AppProvider>
    </SafeAreaProvider>
  );
}
