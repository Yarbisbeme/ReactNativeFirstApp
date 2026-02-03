import React from 'react';
import { StyleSheet, TextInput, TextInputProps } from 'react-native';

interface Props extends TextInputProps {
  placeholder: string;
}

export default function GlassInput({ placeholder, ...props }: Props) {
  return (
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor="#94a3b8" // Gris claro para el placeholder
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    width: '90%',
    height: 55,
    backgroundColor: 'rgba(255, 255, 255, 0.05)', // Fondo casi transparente
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)', // Borde sutil
    borderRadius: 15,
    paddingHorizontal: 20,
    fontSize: 16,
    color: '#fff', // Texto blanco al escribir
    marginBottom: 20,
  },
});