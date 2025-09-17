import React, { useState, useEffect } from 'react';
import {
  View,
  Alert,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import LoadingScreen from './src/components/LoadingScreen';
import RegisterScreen from './src/components/RegisterScreen';
import CharacterSelectionScreen from './src/components/CharacterSelectionScreen';
import HomeScreen from './src/components/HomeScreen';
import ProfileScreen from './src/components/ProfileScreen';

import { isValidEmail } from './src/utils/validation';
import { formatCharacterInfo, translateColor, translateGender } from './src/utils/formatters';
import { searchCharactersWithFallback, STAR_WARS_APIS } from './src/services/api';

import AppStyles from './src/styles/AppStyles';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('loading');
  const [user, setUser] = useState(null);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  useEffect(() => {
    checkUserData();
    testAPIConnection(); 
  }, []);

  const testAPIConnection = async () => {
    console.log('🔍 Testando conexão com APIs Star Wars...');
    
    for (const api of STAR_WARS_APIS) {
      try {
        const response = await fetch(`${api.baseURL}${api.peopleEndpoint}1/`, { 
          method: 'GET',
          timeout: 5000 
        });
        
        if (response.ok) {
          const data = await response.json();
          console.log(`✅ ${api.name} está funcionando! (${data.name || 'Dados recebidos'})`);
          return; 
        }
      } catch (error) {
        console.log(`❌ ${api.name} não está acessível:`, error.message);
      }
    }
    
    console.log('⚠️ Nenhuma API Star Wars está respondendo no momento');
  };

  const checkUserData = async () => {
    try {
      const userData = await AsyncStorage.getItem('userData');
      const characterData = await AsyncStorage.getItem('selectedCharacter');
      
      if (userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        
        if (characterData) {
          setSelectedCharacter(JSON.parse(characterData));
          setCurrentScreen('home');
        } else {
          setCurrentScreen('characterSelection');
        }
      } else {
        setCurrentScreen('register');
      }
    } catch (error) {
      console.error('Erro ao verificar dados do usuário:', error);
      setCurrentScreen('register');
    }
  };

  const handleRegister = async () => {
    if (!formData.name.trim()) {
      Alert.alert('Erro', 'Por favor, digite seu nome');
      return;
    }

    if (!formData.email.trim()) {
      Alert.alert('Erro', 'Por favor, digite seu e-mail');
      return;
    }

    if (!isValidEmail(formData.email)) {
      Alert.alert('Erro', 'Por favor, digite um e-mail válido');
      return;
    }

    try {
      const userData = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        registeredAt: new Date().toISOString(),
      };

      await AsyncStorage.setItem('userData', JSON.stringify(userData));
      setUser(userData);
      setCurrentScreen('characterSelection');
      
      Alert.alert(
        'Bem-vindo!', 
        `Olá ${userData.name}! Agora escolha seu personagem favorito de Star Wars.`
      );
    } catch (error) {
      console.error('Erro ao salvar dados:', error);
      Alert.alert('Erro', 'Não foi possível salvar os dados. Tente novamente.');
    }
  };

  const handleSearchCharacters = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsLoading(true);
    try {
      const result = await searchCharactersWithFallback(query);
      
      if (result.success) {
        setSearchResults(result.results || []);
        if (result.results.length === 0) {
          Alert.alert('Nenhum resultado', 'Nenhum personagem encontrado com esse nome.');
        }
      } else {
        Alert.alert(
          'Erro de Conexão', 
          `Não foi possível buscar personagens. ${result.error || 'Verifique sua conexão com a internet.'}`
        );
        setSearchResults([]);
      }
    } catch (error) {
      console.error('Erro ao buscar personagens:', error);
      Alert.alert(
        'Erro Inesperado', 
        'Ocorreu um erro inesperado ao buscar personagens. Tente novamente.'
      );
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const selectCharacter = async (character) => {
    try {
      const characterData = {
        ...character,
        selectedAt: new Date().toISOString(),
      };

      await AsyncStorage.setItem('selectedCharacter', JSON.stringify(characterData));
      setSelectedCharacter(characterData);
      setCurrentScreen('home');
      
      Alert.alert(
        'Personagem Selecionado!', 
        `${character.name} agora é seu personagem favorito!`
      );
    } catch (error) {
      console.error('Erro ao salvar personagem:', error);
      Alert.alert('Erro', 'Não foi possível salvar o personagem selecionado.');
    }
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'loading':
        return <LoadingScreen />;
      case 'register':
        return (
          <RegisterScreen
            formData={formData}
            setFormData={setFormData}
            handleRegister={handleRegister}
          />
        );
      case 'characterSelection':
        return (
          <CharacterSelectionScreen
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            searchCharacters={handleSearchCharacters}
            isLoading={isLoading}
            searchResults={searchResults}
            selectCharacter={selectCharacter}
            formatCharacterInfo={formatCharacterInfo}
          />
        );
      case 'home':
        return (
          <HomeScreen
            user={user}
            selectedCharacter={selectedCharacter}
            formatCharacterInfo={formatCharacterInfo}
            setCurrentScreen={setCurrentScreen}
            setSearchQuery={setSearchQuery}
            setSearchResults={setSearchResults}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            user={user}
            selectedCharacter={selectedCharacter}
            setCurrentScreen={setCurrentScreen}
            setUser={setUser}
            setSelectedCharacter={setSelectedCharacter}
            setFormData={setFormData}
            setSearchQuery={setSearchQuery}
            setSearchResults={setSearchResults}
          />
        );
      default:
        return <LoadingScreen />;
    }
  };

  return renderCurrentScreen();
}

const styles = StyleSheet.create({
  
});


