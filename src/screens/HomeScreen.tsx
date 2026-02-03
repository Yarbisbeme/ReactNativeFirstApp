import { BlurView } from 'expo-blur';
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      
      {/* --- ELEMENTOS DE FONDO (Para que el cristal tenga qué desenfocar) --- */}
      <View style={[styles.blob, styles.blobCyan]} />
      <View style={[styles.blob, styles.blobPurple]} />

      {/* --- TARJETA DE CRISTAL (Glassmorphism) --- */}
      <BlurView intensity={30} tint="dark" style={styles.glassCard}>
        
        {/* Foto de Perfil (Estilo 2x2 Tech) */}
        <View style={styles.imageContainer}>
            <Image 
                source={require('../../assets/images/yarbis.png')} 
                style={styles.profileImage} 
            />
        </View>

        <Text style={styles.name}>Yarbis</Text>
        <Text style={styles.lastName}>Beltre Mercedes</Text>
        
        <View style={styles.divider} />
        
        <Text style={styles.role}>DEVELOPER</Text>
        <Text style={styles.email}>yarbisbeme@gmail.com</Text>

      </BlurView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a', // Fondo Azul Oscuro "Cyberpunk"
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // --- Estilos de las "Luces" de fondo ---
  blob: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    opacity: 0.6,
  },
  blobCyan: {
    backgroundColor: '#00f2ff', // Cyan Neón
    top: 100,
    left: -50,
  },
  blobPurple: {
    backgroundColor: '#bd00ff', // Violeta Neón
    bottom: 150,
    right: -20,
  },

  // --- Estilo de la Tarjeta de Cristal ---
  glassCard: {
    width: width * 0.85, // 85% del ancho de la pantalla
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    overflow: 'hidden', // Necesario para el borde redondeado en BlurView
    // Borde sutil semi-transparente para definir el cristal
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)', 
  },

  // --- Estilos del Contenido ---
  imageContainer: {
    // Sombra neón alrededor de la foto
    shadowColor: '#00f2ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 10, // Sombra para Android
    marginBottom: 20,
  },
  profileImage: {
    width: 130,
    height: 130,
    borderWidth: 2,
    borderColor: '#fff',
  },
  name: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  lastName: {
    fontSize: 20,
    fontWeight: '300',
    color: '#cbd5e1', // Un gris azulado claro
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  divider: {
    width: '50%',
    height: 1,
    backgroundColor: 'rgba(255,255,255, 0.3)',
    marginVertical: 15,
  },
  role: {
    fontSize: 14,
    color: '#00f2ff', // Texto Cyan
    fontWeight: 'bold',
    marginBottom: 5,
    letterSpacing: 3,
  },
  email: {
    fontSize: 16,
    color: '#94a3b8',
  },
});