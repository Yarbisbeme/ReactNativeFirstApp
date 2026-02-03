import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import React from 'react';
import { StyleSheet } from 'react-native'; // Importamos View

// Importamos tus pantallas
import HomeScreen from '../screens/HomeScreen';
import SumadoraScreen from '../screens/SumadoraScreen';
import TablaScreen from '../screens/TablaScreen';
import TraductorScreen from '../screens/TraductorScreen';
import VideoScreen from '../screens/VideoScreen';

const Drawer = createDrawerNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Drawer.Navigator 
        initialRouteName="Inicio"
        screenOptions={{
          // 1. HEADER TIPO "CRISTAL OPACO/MATE"
          headerTransparent: true,
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
          
          headerBackground: () => (
            <BlurView 
              tint="dark" 
              intensity={60} // Menos intensidad para que se note más el color de fondo
              style={[
                StyleSheet.absoluteFill, 
                { backgroundColor: 'rgba(15, 23, 42, 0.7)' } // <--- EL TRUCO: Capa de color semitransparente
              ]} 
            />
          ),

          // 2. DRAWER (MENÚ) SÓLIDO PERO INTEGRADO
          // Nota: El Drawer nativo es difícil de desenfocar, así que usamos un color sólido casi opaco
          // para simular ese efecto de "material denso".
          drawerStyle: {
            backgroundColor: 'rgba(15, 23, 42, 0.95)', // Azul muy oscuro, casi sólido
            width: 260,
            borderRightWidth: 1,
            borderRightColor: 'rgba(255, 255, 255, 0.1)', // Borde sutil para definir el límite
          },
          
          // 3. ESTILOS DE LOS ÍTEMS
          drawerActiveTintColor: '#00f2ff', // Cyan Neón
          drawerInactiveTintColor: '#94a3b8', // Gris perla
          
          drawerLabelStyle: { 
            fontSize: 16, 
            marginLeft: 10,
            fontWeight: '600'
          },
          
          // Fondo del ítem activo (Cyan muy suave)
          drawerActiveBackgroundColor: 'rgba(0, 242, 255, 0.15)', 
        }}
      >
        <Drawer.Screen name="Inicio" component={HomeScreen} />
        <Drawer.Screen name="Sumadora" component={SumadoraScreen} />
        <Drawer.Screen name="Traductor" component={TraductorScreen} />
        <Drawer.Screen name="Tabla de Multiplicar" component={TablaScreen} />
        <Drawer.Screen name="Experiencia Personal" component={VideoScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}