import { BlurView } from 'expo-blur';
import React, { useState } from 'react';
import { Keyboard, ScrollView, StyleSheet, Text, View } from 'react-native';
import GlassInput from '../components/GlassInput';
import NeonButton from '../components/NeonButton';

export default function TablaScreen() {
  const [numero, setNumero] = useState('');
  const [tabla, setTabla] = useState<string[]>([]);

  const generarTabla = () => {
    Keyboard.dismiss();
    const n = parseInt(numero);
    if (isNaN(n)) return;

    const resultados = [];
    for (let i = 1; i <= 13; i++) {
      resultados.push(`${n}  x  ${i}  =  ${n * i}`);
    }
    setTabla(resultados);
  };

  return (
    <View style={styles.container}>
      {/* Decoración de fondo (Luz Violeta) */}
      <View style={styles.blob} />

      <Text style={styles.title}>TABLA X13</Text>

      <View style={styles.inputContainer}>
        <GlassInput 
          placeholder="Ingresa un número" 
          keyboardType="numeric"
          value={numero}
          onChangeText={setNumero}
        />
        <NeonButton title="GENERAR" onPress={generarTabla} />
      </View>

      {/* Lista de Resultados */}
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {tabla.map((item, index) => (
          <BlurView key={index} intensity={10} tint="dark" style={styles.row}>
            <Text style={styles.rowText}>{item}</Text>
          </BlurView>
        ))}
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    paddingTop: 120, // Espacio para el header transparente
  },
  blob: {
    position: 'absolute',
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: '#bd00ff', // Violeta
    opacity: 0.15,
    bottom: 0,
    right: -100,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 2,
    marginBottom: 20,
  },
  inputContainer: {
    width: '90%',
    alignItems: 'center',
    marginBottom: 20,
  },
  scroll: {
    width: '90%',
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  row: {
    padding: 15,
    marginVertical: 5,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    overflow: 'hidden',
  },
  rowText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    fontVariant: ['tabular-nums'], // Alinea los números verticalmente
  },
});