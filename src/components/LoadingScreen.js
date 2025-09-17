import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet, StatusBar } from 'react-native';

const LoadingScreen = () => (
  <View style={styles.container}>
    <StatusBar barStyle="light-content" backgroundColor="#000" />
    <View style={styles.loadingContent}>
      <Text style={styles.starWarsTitle}>STAR WARS</Text>
      <Text style={styles.loadingSubtitle}>Uma galáxia muito, muito distante...</Text>
      <ActivityIndicator size="large" color="#FFE81F" style={{ marginTop: 30 }} />
      <Text style={styles.loadingText}>Carregando...</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  starWarsTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFE81F',
    letterSpacing: 8,
    marginBottom: 10,
  },
  loadingSubtitle: {
    fontSize: 16,
    color: '#CCC',
    fontStyle: 'italic',
    marginBottom: 20,
  },
  loadingText: {
    color: '#CCC',
    fontSize: 16,
    marginTop: 10,
    textAlign: 'center',
  },
});

export default LoadingScreen;


