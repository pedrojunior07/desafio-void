import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './components/HomeScreen';
import SearchScreen from './components/SearchScreen';
import ScanResultScreen from './components/ScanResultScreen';
import PhoneInputScreen from './components/PhoneInputScreen';
import EmailInputScreen from './components/EmailInputScreen';
import CustomerInfoScreen from './components/CustomerInfoScreen';
import ConfirmationScreen from './components/ConfirmationScreen';
import CustomerProfileScreen from './components/CustomerProfileScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Search" 
          component={SearchScreen} 
          options={{ title: 'Pesquisar Cliente' }}
        />
        <Stack.Screen 
          name="ScanResult" 
          component={ScanResultScreen} 
          options={{ title: 'Resultado da Pesquisa' }}
        />
        <Stack.Screen 
          name="PhoneInput" 
          component={PhoneInputScreen} 
          options={{ title: 'Novo Cliente' }}
        />
        <Stack.Screen 
          name="EmailInput" 
          component={EmailInputScreen} 
          options={{ title: 'Novo Cliente' }}
        />
        <Stack.Screen 
          name="CustomerInfo" 
          component={CustomerInfoScreen} 
          options={{ title: 'Novo Cliente' }}
        />
        <Stack.Screen 
          name="Confirmation" 
          component={ConfirmationScreen} 
          options={{ title: 'Novo Cliente' }}
        />
        <Stack.Screen 
          name="CustomerProfile" 
          component={CustomerProfileScreen} 
          options={{ title: 'Perfil do Cliente' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}