import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, Alert, Image, RefreshControl,
} from 'react-native';
import { FavoritesStyles } from '../styles/style_01';
import { useFocusEffect } from '@react-navigation/native';
import { getFavoritePlaces, deleteFavoritePlace, clearFavorites } from '../components/localFavs';

const FavoritesScreen = ({ navigation }) => {
  const [favorites, setFavorites] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    setRefreshing(true);
    const data = await getFavoritePlaces();
    setFavorites(data);
    setRefreshing(false);
  };

  // Recargar automáticamente cuando se navega a la pantalla
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const handleDelete = async (placeName) => {
    const ok = await deleteFavoritePlace(placeName);
    if (ok) {
      loadData();
    } else {
      Alert.alert('Error', 'No se pudo eliminar el favorito');
    }
  };

  const handleClearAll = async () => {
    Alert.alert(
      "Confirmar",
      "¿Estás seguro de que quieres eliminar todos los favoritos?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          onPress: async () => {
            await clearFavorites();
            loadData();
          },
          style: "destructive",
        },
      ]
    );
  };

  const handlePressItem = (item) => {
    navigation.navigate("Detalles", { place: item });
  };

  return (
    <View style={FavoritesStyles.container}>
      <Text style={FavoritesStyles.headerText}>❤️ Mis Favoritos</Text>

      {favorites.length === 0 ? (
        <View style={FavoritesStyles.noDataContainer}>
          <Text style={FavoritesStyles.noDataIcon}>🗺</Text>
          <Text style={FavoritesStyles.noDataTitle}>Aún no tienes favoritos</Text>
          <Text style={FavoritesStyles.noDataText}>
            Busca lugares y guárdalos aquí para acceder rápido. Puedes guardar hasta 5.
          </Text>
        </View>
      ) : (
        <>
          <Text style={FavoritesStyles.countBadge}>{favorites.length} de 5 guardados</Text>
          <FlatList
            data={favorites}
            keyExtractor={(item, index) => index.toString()}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadData} />}
            contentContainerStyle={FavoritesStyles.listContainer}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => handlePressItem(item)}
                style={FavoritesStyles.listItem}
                activeOpacity={0.75}
              >
                {item.icon
                  ? <Image source={{ uri: item.icon }} style={FavoritesStyles.listItemIcon} />
                  : (
                    <View style={[FavoritesStyles.listItemIcon, { alignItems: 'center', justifyContent: 'center' }]}>
                      <Text style={{ fontSize: 24 }}>📍</Text>
                    </View>
                  )
                }
                <View style={FavoritesStyles.listItemInfo}>
                  <Text style={FavoritesStyles.listItemTitle} numberOfLines={1}>{item.name}</Text>
                  <Text style={FavoritesStyles.listItemSubtitle} numberOfLines={1}>
                    {item.address || 'Sin dirección'}
                  </Text>
                </View>
                <TouchableOpacity
                  style={FavoritesStyles.deleteButton}
                  onPress={() => handleDelete(item.name)}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Text style={FavoritesStyles.deleteButtonText}>Borrar</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            )}
          />
        </>
      )}

      {favorites.length > 0 && (
        <TouchableOpacity style={FavoritesStyles.clearAllButton} onPress={handleClearAll} activeOpacity={0.8}>
          <Text style={FavoritesStyles.clearAllButtonText}>🗑 Eliminar todos</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default FavoritesScreen;
