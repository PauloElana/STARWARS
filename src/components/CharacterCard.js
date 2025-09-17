import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const CharacterCard = ({ character, onSelect, formatCharacterInfo }) => {
  const characterInfo = formatCharacterInfo(character);

  return (
    <TouchableOpacity
      style={styles.characterItem}
      onPress={() => onSelect(character)}
    >
      <Text style={styles.characterName}>{character.name}</Text>
      <View style={styles.characterDetails}>
        <Text style={styles.characterDetail}>⚡ Altura: {characterInfo.height}</Text>
        <Text style={styles.characterDetail}>⚖️ Peso: {characterInfo.mass}</Text>
        <Text style={styles.characterDetail}>👁️ Olhos: {characterInfo.eyeColor}</Text>
        <Text style={styles.characterDetail}>🎭 Gênero: {characterInfo.gender}</Text>
        {character.birth_year !== 'unknown' && (
          <Text style={styles.characterDetail}>🎂 Nascimento: {character.birth_year}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  characterItem: {
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  characterName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFE81F',
    marginBottom: 12,
    textAlign: 'center',
  },
  characterDetails: {
    marginTop: 10,
  },
  characterDetail: {
    fontSize: 14,
    color: '#CCC',
    marginBottom: 6,
    paddingLeft: 5,
  },
});

export default CharacterCard;


