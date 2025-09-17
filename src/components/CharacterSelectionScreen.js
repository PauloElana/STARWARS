import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  StatusBar,
} from 'react-native';
import CharacterCard from './CharacterCard';

const CharacterSelectionScreen = ({
  searchQuery,
  setSearchQuery,
  searchCharacters,
  isLoading,
  searchResults,
  selectCharacter,
  formatCharacterInfo,
}) => (
  <View style={styles.container}>
    <StatusBar barStyle="light-content" backgroundColor="#000" />
    <View style={styles.header}>
      <Text style={styles.title}>Escolha seu Personagem</Text>
      <Text style={styles.subtitle}>Pesquise e selecione seu favorito da saga</Text>
    </View>

    <View style={styles.searchContainer}>
      <TextInput
        style={styles.searchInput}
        placeholder="Digite o nome do personagem (ex: Luke, Leia, Darth)..."
        placeholderTextColor="#666"
        value={searchQuery}
        onChangeText={(text) => {
          setSearchQuery(text);
          searchCharacters(text);
        }}
        autoCorrect={false}
      />
    </View>

    {isLoading && (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FFE81F" />
        <Text style={styles.loadingText}>Buscando personagens...</Text>
      </View>
    )}

    <FlatList
      data={searchResults}
      keyExtractor={(item, index) => `${item.name}-${index}`}
      renderItem={({ item }) => (
        <CharacterCard
          character={item}
          onSelect={selectCharacter}
          formatCharacterInfo={formatCharacterInfo}
        />
      )}
      ListEmptyComponent={() =>
        !isLoading && searchQuery.length > 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>🔍 Nenhum personagem encontrado</Text>
            <Text style={styles.emptySubtext}>Tente pesquisar por "Luke", "Leia" ou "Darth"</Text>
          </View>
        ) : !isLoading && searchQuery.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>✨ Comece digitando o nome de um personagem</Text>
            <Text style={styles.emptySubtext}>Explore o universo Star Wars!</Text>
          </View>
        ) : null
      }
      style={styles.charactersList}
    />
  </View>
);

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
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: '#1a1a1a',
    color: '#FFF',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  loadingText: {
    color: '#CCC',
    fontSize: 16,
    marginTop: 10,
    textAlign: 'center',
  },
  charactersList: {
    flex: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 50,
    paddingHorizontal: 20,
  },
  emptyText: {
    color: '#666',
    textAlign: 'center',
    fontSize: 18,
    marginBottom: 10,
  },
  emptySubtext: {
    color: '#444',
    textAlign: 'center',
    fontSize: 14,
  },
});

export default CharacterSelectionScreen;


