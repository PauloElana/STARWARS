import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProfileScreen = ({ user, selectedCharacter, setCurrentScreen, setUser, setSelectedCharacter, setFormData, setSearchQuery, setSearchResults }) => {
  const handleLogout = () => {
    Alert.alert(
      'Confirmar Logout',
      'Tem certeza que deseja sair? Todos os dados serão removidos.',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Confirmar',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.multiRemove(['userData', 'selectedCharacter']);
              setUser(null);
              setSelectedCharacter(null);
              setFormData({ name: '', email: '' });
              setSearchQuery('');
              setSearchResults([]);
              setCurrentScreen('register');
            } catch (error) {
              console.error('Erro ao fazer logout:', error);
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <View style={styles.header}>
        <Text style={styles.title}>Seu Perfil Jedi</Text>
        <Text style={styles.subtitle}>Informações do seu cadastro</Text>
      </View>

      <View style={styles.profileContainer}>
        <View style={styles.profileSection}>
          <Text style={styles.profileLabel}>👤 Nome:</Text>
          <Text style={styles.profileValue}>{user?.name}</Text>
        </View>

        <View style={styles.profileSection}>
          <Text style={styles.profileLabel}>📧 E-mail:</Text>
          <Text style={styles.profileValue}>{user?.email}</Text>
        </View>

        <View style={styles.profileSection}>
          <Text style={styles.profileLabel}>🌟 Personagem Favorito:</Text>
          <Text style={styles.profileValue}>
            {selectedCharacter?.name || 'Nenhum selecionado'}
          </Text>
        </View>

        {user?.registeredAt && (
          <View style={styles.profileSection}>
            <Text style={styles.profileLabel}>📅 Membro desde:</Text>
            <Text style={styles.profileValue}>
              {new Date(user.registeredAt).toLocaleDateString('pt-BR')}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => setCurrentScreen('home')}
        >
          <Text style={styles.secondaryButtonText}>🏠 VOLTAR AO INÍCIO</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.secondaryButton, styles.logoutButton]}
          onPress={handleLogout}
        >
          <Text style={styles.logoutButtonText}>🚪 FAZER LOGOUT</Text>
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
  profileContainer: {
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 25,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#333',
  },
  profileSection: {
    marginBottom: 20,
  },
  profileLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFE81F',
    marginBottom: 8,
  },
  profileValue: {
    fontSize: 16,
    color: '#FFF',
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
  logoutButton: {
    backgroundColor: '#4a1a1a',
    borderColor: '#FF6B6B',
  },
  logoutButtonText: {
    color: '#FF6B6B',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ProfileScreen;


