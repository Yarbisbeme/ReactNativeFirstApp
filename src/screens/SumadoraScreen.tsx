import { BlurView } from 'expo-blur';
import React, { useState } from 'react';
import { Keyboard, StyleSheet, Text, View } from 'react-native';
import GlassInput from '../components/GlassInput';
import NeonButton from '../components/NeonButton';

export default function SumadoraScreen() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState<number | null>(null);

  const sumar = () => {
    Keyboard.dismiss(); // Ocultar teclado
    const suma = parseFloat(num1) + parseFloat(num2);
    if (!isNaN(suma)) {
      setResultado(suma);
    } else {
      setResultado(null);
    }
  };

  return (
    <View style={styles.container}>
      {/* Decoración de fondo (Luz Azul) */}
      <View style={styles.blob} />

      <Text style={styles.title}>SUMADORA</Text>

      {/* Contenedor de Cristal para el formulario */}
      <BlurView intensity={20} tint="dark" style={styles.glassForm}>
        
        <GlassInput 
          placeholder="Primer Número" 
          keyboardType="numeric"
          value={num1}
          onChangeText={setNum1}
        />
        
        <GlassInput 
          placeholder="Segundo Número" 
          keyboardType="numeric"
          value={num2}
          onChangeText={setNum2}
        />

        <NeonButton title="CALCULAR" onPress={sumar} />

      </BlurView>

      {/* Muestra el resultado solo si existe */}
      {resultado !== null && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultLabel}>RESULTADO</Text>
          <Text style={styles.resultValue}>{resultado}</Text>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  blob: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#00f2ff',
    opacity: 0.2,
    top: -50,
    left: -100,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 4,
    marginBottom: 40,
  },
  glassForm: {
    width: '85%',
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    overflow: 'hidden',
  },
  resultContainer: {
    marginTop: 40,
    alignItems: 'center',
  },
  resultLabel: {
    color: '#94a3b8',
    fontSize: 14,
    letterSpacing: 2,
    marginBottom: 5,
  },
  resultValue: {
    color: '#00f2ff',
    fontSize: 48,
    fontWeight: 'bold',
    textShadowColor: '#00f2ff',
    textShadowRadius: 10,
  },
});