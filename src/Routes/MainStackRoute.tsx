import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import Home from '../Home/Home';
import Cart from '../cart/Cart';

type RootStackParamList = {
  Home: undefined;
  cart: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RouteStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="cart" component={Cart} />
    </Stack.Navigator>
  );
};

const MainStackRoute = () => {
  return (
    <NavigationContainer>
      <RouteStack />
    </NavigationContainer>
  );
};

export default MainStackRoute;
