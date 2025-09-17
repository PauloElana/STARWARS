export const translateColor = (color) => {
  const translations = {
    blue: 'Azul',
    brown: 'Marrom',
    green: 'Verde',
    yellow: 'Amarelo',
    red: 'Vermelho',
    orange: 'Laranja',
    black: 'Preto',
    white: 'Branco',
    blond: 'Loiro',
    blonde: 'Loiro',
    grey: 'Cinza',
    gray: 'Cinza',
    'blue-gray': 'Azul-acinzentado',
    hazel: 'Castanho',
    unknown: 'Desconhecida',
    'n/a': 'N/A',
  };
  return translations[color] || color;
};

export const translateGender = (gender) => {
  const translations = {
    male: 'Masculino',
    female: 'Feminino',
    hermaphrodite: 'Hermafrodita',
    unknown: 'Desconhecido',
    'n/a': 'N/A',
  };
  return translations[gender] || gender;
};

export const formatCharacterInfo = (character) => {
  return {
    height: character.height === 'unknown' ? 'Desconhecida' : `${character.height} cm`,
    mass: character.mass === 'unknown' ? 'Desconhecida' : `${character.mass} kg`,
    eyeColor: translateColor(character.eye_color),
    hairColor: translateColor(character.hair_color),
    gender: translateGender(character.gender),
    birthYear: character.birth_year === 'unknown' ? 'Desconhecido' : character.birth_year,
  };
};


