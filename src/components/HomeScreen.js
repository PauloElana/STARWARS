import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';

const HomeScreen = ({ user, selectedCharacter, formatCharacterInfo, setCurrentScreen, setSearchQuery, setSearchResults }) => {
  const characterInfo = selectedCharacter ? formatCharacterInfo(selectedCharacter) : null;

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <View style={styles.header}>
        <Text style={styles.title}>Bem-vindo de volta!</Text>
        <Text style={styles.subtitle}>Que a Força esteja com você, {user?.name}!</Text>
      </View>

      {selectedCharacter && (
        <View style={styles.selectedCharacterContainer}>
          <Text style={styles.favoriteTitle}>🌟 SEU PERSONAGEM FAVORITO</Text>
          <Text style={styles.selectedCharacterName}>{selectedCharacter.name}</Text>

          <View style={styles.characterDetailsContainer}>
            <Text style={styles.detailItem}>⚡ Altura: {characterInfo.height}</Text>
            <Text style={styles.detailItem}>⚖️ Peso: {characterInfo.mass}</Text>
            <Text style={styles.detailItem}>👁️ Cor dos Olhos: {characterInfo.eyeColor}</Text>
            <Text style={styles.detailItem}>💇 Cor do Cabelo: {characterInfo.hairColor}</Text>
            <Text style={styles.detailItem}>🎭 Gênero: {characterInfo.gender}</Text>
            <Text style={styles.detailItem}>🎂 Ano de Nascimento: {characterInfo.birthYear}</Text>
          </View>
        </View>
      )}

      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => {
            setSearchQuery('');
            setSearchResults([]);
            setCurrentScreen('characterSelection');
          }}
        >
          <Text style={styles.secondaryButtonText}>🔄 ALTERAR PERSONAGEM</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => setCurrentScreen('profile')}
        >
          <Text style={styles.secondaryButtonText}>👤 VER PERFIL</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFE81F',
    textAlign: 'center',
    marginBottom: 10,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: '#CCC',
    textAlign: 'center',
    lineHeight: 22,
  },
  selectedCharacterContainer: {
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFE81F',
  },
  favoriteTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFE81F',
    marginBottom: 15,
    letterSpacing: 1,
  },
  selectedCharacterName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  characterDetailsContainer: {
    alignSelf: 'stretch',
  },
  detailItem: {
    fontSize: 16,
    color: '#CCC',
    marginBottom: 8,
    paddingLeft: 10,
  },
  actionButtons: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  secondaryButton: {
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#555',
  },
  secondaryButtonText: {
    color: '#FFE81F',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;


