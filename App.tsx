import React from 'react';
import 'react-native-gesture-handler'; // <--- IMPORTANTE: Siempre debe ser la línea 1
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <AppNavigator />
  );
}