import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import TelaPrincipal from './screens/telaprincipal';
import TelaHistorico from './screens/telahistorico';

import { inicializarBanco } from './database';

const Tab = createBottomTabNavigator();

export default function App() {
  
  useEffect(() => {
    inicializarBanco();
  }, []);

  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false, 
          tabBarActiveTintColor: '#E67E22', 
          tabBarInactiveTintColor: '#7F8C8D',
          tabBarStyle: {
            paddingBottom: 5,
            paddingTop: 5,
            height: 60,
            backgroundColor: '#FFF',
          },
          tabBarIcon: ({ color, size }) => {
            let iconName;

            if (route.name === 'NovoCheckin') {
              iconName = 'compass-outline'; 
            } else if (route.name === 'MeuDiario') {
              iconName = 'notebook-outline'; 
            }

            return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen 
          name="NovoCheckin" 
          component={TelaPrincipal} 
          options={{ title: 'Novo Check-in' }}
        />
        <Tab.Screen 
          name="MeuDiario" 
          component={TelaHistorico} 
          options={{ title: 'Meu Diário' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}