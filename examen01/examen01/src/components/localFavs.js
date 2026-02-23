// src/components/localFavs.js
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Agrega un lugar favorito al array de favoritos en AsyncStorage
 * @param {Object} place - Objeto con los datos del lugar (p.e. { name, address, category, website, phone })
 */
export const addFavoritePlace = async (place) => {
  try {
    // 1. Leemos la lista actual de favoritos
    let favorites = await AsyncStorage.getItem('favorites');
    if (!favorites) {
      favorites = [];
    } else {
      favorites = JSON.parse(favorites);
    }

    // 2. Verifica el límite de 5
    if (favorites.length >= 5) {
      // lanza un error o retorna false
      throw new Error('Ya tienes 5 favoritos. Elimina uno para agregar más.');
    }

    // 3. Agregamos el nuevo lugar
    favorites.push(place);

    // 4. Guardamos la nueva lista en AsyncStorage
    await AsyncStorage.setItem('favorites', JSON.stringify(favorites));
    return true;
  } catch (error) {
    console.log('Error al agregar favorito:', error);
    return false;
  }
};

/**
 * Obtiene la lista completa de favoritos desde AsyncStorage
 * @returns {Array} Array de lugares favoritos
 */
export const getFavoritePlaces = async () => {
  try {
    const favorites = await AsyncStorage.getItem('favorites');
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.log('Error al obtener favoritos:', error);
    return [];
  }
};

/**
 * Elimina un lugar favorito (por ejemplo, lo identificamos por `name`)
 * @param {string} placeName - Nombre del lugar a eliminar
 */
export const deleteFavoritePlace = async (placeName) => {
  try {
    let favorites = await AsyncStorage.getItem('favorites');
    if (!favorites) return;

    favorites = JSON.parse(favorites);
    // filtramos la lista quitando el lugar con name = placeName
    favorites = favorites.filter((place) => place.name !== placeName);

    await AsyncStorage.setItem('favorites', JSON.stringify(favorites));
    return true;
  } catch (error) {
    console.log('Error al eliminar favorito:', error);
    return false;
  }
};

/**
 * Elimina TODOS los lugares favoritos
 */
export const clearFavorites = async () => {
  try {
    await AsyncStorage.removeItem('favorites');
    return true;
  } catch (error) {
    console.log('Error al limpiar favoritos:', error);
    return false;
  }
};
