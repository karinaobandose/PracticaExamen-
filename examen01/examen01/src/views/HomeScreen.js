import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { useSelector } from 'react-redux';
import { HomeStyles } from '../styles/style_01';

const HomeScreen = ({ navigation }) => {
  const placesList = useSelector((state) => state.placeReducer.placesList);

  const handlePressItem = (item) => {
    navigation.navigate('Detalles', { place: item });
  };

  if (placesList.length === 0) {
    return (
      <View style={[HomeStyles.container, HomeStyles.noDataContainer]}>
        <Text style={{ fontSize: 48, marginBottom: 12 }}>🔍</Text>
        <Text style={HomeStyles.noDataText}>No se encontraron resultados.</Text>
      </View>
    );
  }

  return (
    <View style={HomeStyles.container}>
      <Text style={HomeStyles.resultCount}>{placesList.length} lugar(es) encontrado(s)</Text>

      <FlatList
        data={placesList}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={HomeStyles.listItem}
            onPress={() => handlePressItem(item)}
            activeOpacity={0.75}
          >
            {item.icon
              ? <Image source={{ uri: item.icon }} style={HomeStyles.listItemIcon} />
              : (
                <View style={[HomeStyles.listItemIcon, { alignItems: 'center', justifyContent: 'center' }]}>
                  <Text style={{ fontSize: 26 }}>📍</Text>
                </View>
              )
            }

            <View style={HomeStyles.listItemInfo}>
              <Text style={HomeStyles.listItemTitle} numberOfLines={1}>{item.name}</Text>
              <Text style={HomeStyles.listItemSubtitle} numberOfLines={1}>
                {item.address || 'Sin dirección disponible'}
              </Text>
              {item.category && (
                <View style={{ marginTop: 4 }}>
                  <Text style={HomeStyles.listItemCategory}>{item.category}</Text>
                </View>
              )}
            </View>

            <Text style={HomeStyles.listItemChevron}>›</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default HomeScreen;
