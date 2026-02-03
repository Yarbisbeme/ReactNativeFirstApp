import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function VideoScreen() { 
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Pantalla: Video</Text> 
      {/* CAMBIA EL TEXTO DE ARRIBA TAMBIÉN */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});