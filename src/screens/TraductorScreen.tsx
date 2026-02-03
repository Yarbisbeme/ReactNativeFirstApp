import { BlurView } from 'expo-blur';
import React, { useState } from 'react';
import { Keyboard, StyleSheet, Text, View } from 'react-native';

// Importamos nuestros componentes reutilizables
import GlassInput from '../components/GlassInput';
import NeonButton from '../components/NeonButton';

// Importamos la lógica que acabamos de crear
import { numeroALetras } from '../utils/numberLogic';

export default function TraductorScreen() {
  const [numero, setNumero] = useState('');
  const [resultado, setResultado] = useState('');

  const convertir = () => {
    Keyboard.dismiss();
    const n = parseInt(numero);

    if (isNaN(n)) {
      setResultado("Por favor ingresa un número válido");
    } else {
      // Usamos la función importada
      const texto = numeroALetras(n);
      setResultado(texto);
    }
  };

  return (
    <View style={styles.container}>
      {/* Decoración de fondo (Luz Verde Matrix) */}
      <View style={styles.blob} />

      <Text style={styles.title}>TRADUCTOR</Text>
      <Text style={styles.subtitle}>Números a Letras</Text>

      {/* Formulario de Cristal */}
      <BlurView intensity={25} tint="dark" style={styles.glassCard}>
        
        <GlassInput 
          placeholder="Ingresa número (1-1000)" 
          keyboardType="numeric"
          maxLength={4} // Limitamos a 4 dígitos
          value={numero}
          onChangeText={setNumero}
        />

        <NeonButton title="TRADUCIR" onPress={convertir} />

      </BlurView>

      {/* Área de Resultado */}
      {resultado !== '' && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultLabel}>SE LEE:</Text>
          {/* El texto se ajusta automáticamente si es muy largo */}
          <Text style={styles.resultText}>
            {resultado}
          </Text>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a', // Fondo oscuro base
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  blob: {
    position: 'absolute',
    width: 350,
    height: 350,
    borderRadius: 175,
    backgroundColor: '#00ff9d', // Verde Neón (Matrix Style)
    opacity: 0.15,
    top: 50,
    right: -100,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 3,
  },
  subtitle: {
    fontSize: 14,
    color: '#00ff9d',
    marginBottom: 40,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  glassCard: {
    width: '100%',
    padding: 25,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 157, 0.2)', // Borde verdoso sutil
    alignItems: 'center',
  },
  resultContainer: {
    marginTop: 40,
    width: '90%',
    alignItems: 'center',
  },
  resultLabel: {
    color: '#94a3b8',
    fontSize: 12,
    letterSpacing: 2,
    marginBottom: 10,
  },
  resultText: {
    color: '#00ff9d', // Texto Verde Neón
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0, 255, 157, 0.5)',
    textShadowRadius: 10,
  },
});