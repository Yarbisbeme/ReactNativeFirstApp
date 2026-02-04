import { BlurView } from 'expo-blur';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';

export default function VideoScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.blob} />

      <Text style={styles.title}>MI EXPERIENCIA</Text>

      <BlurView intensity={20} tint="dark" style={styles.videoContainer}>
        
        <WebView 
          style={styles.webview}
          source={{ uri: 'https://www.youtube.com/embed/dQw4w9WgXcQ' }} 
          javaScriptEnabled={true}
          domStorageEnabled={true}
        />
        
      </BlurView>

      <Text style={styles.subtitle}>Tarea de React Native</Text>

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
    width: 500,
    height: 500,
    borderRadius: 250,
    backgroundColor: '#ff0000', 
    opacity: 0.1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    letterSpacing: 2,
  },
  videoContainer: {
    width: '90%',
    aspectRatio: 16 / 9, 
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    backgroundColor: '#000', 
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  subtitle: {
    marginTop: 20,
    color: '#94a3b8',
    fontSize: 14,
  }
});