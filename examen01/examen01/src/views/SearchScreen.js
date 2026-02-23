import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, Alert,
  ScrollView, ActivityIndicator, KeyboardAvoidingView, Platform,
} from 'react-native';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addPlacesAction, clearPlacesAction } from '../components/actions/placeAction';
import { SearchStyles } from '../styles/style_01';
import { Picker } from '@react-native-picker/picker';

const locationOptions = ['Amsterdam', 'Barcelona', 'Berlin', 'Dubay', 'London', 'Paris', 'Rome', 'Tuscany'];
const categoryOptions = ['accommodation', 'attraction', 'poi', 'restaurant'];
const sourceOptions = ['Booking', 'Facebook', 'Foursquare', 'GooglePlaces'];

const categoryLabels = {
  accommodation: '🏨 Alojamiento',
  attraction: '🎡 Atracción',
  poi: '📌 Punto de Interés',
  restaurant: '🍽 Restaurante',
};

export default function SearchScreen({ navigation }) {
  const dispatch = useDispatch();

  const [location, setLocation] = useState('Barcelona');
  const [category, setCategory] = useState('restaurant');
  const [keyword, setKeyword] = useState('');
  const [source, setSource] = useState('GooglePlaces');
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    try {
      dispatch(clearPlacesAction());

      const baseURL = 'http://wafi.iit.cnr.it/openervm/api/getPlaces';
      const finalURL = `${baseURL}?location=${location}&category=${category}&keyword=${encodeURI(keyword)}&source=${source}`;

      const response = await axios.get(finalURL);
      const { data } = response;

      if (data && data.length > 0) {
        dispatch(addPlacesAction(data));
        navigation.navigate('Resultados');
      } else {
        Alert.alert('Sin resultados', 'No se encontraron lugares con esos criterios. Intenta con otros filtros.');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error de conexión', 'No se pudo conectar con el servidor. Verifica tu conexión a internet.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={SearchStyles.container}
        contentContainerStyle={SearchStyles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={SearchStyles.heroContainer}>
          <Text style={SearchStyles.heroTitle}>🌍 Explorar Lugares</Text>
          <Text style={SearchStyles.heroSubtitle}>
            Descubre restaurantes, atracciones y más en todo el mundo
          </Text>
        </View>

        {/* Ubicación */}
        <View style={SearchStyles.card}>
          <Text style={SearchStyles.label}>📍 Ciudad</Text>
          <View style={SearchStyles.pickerWrapper}>
            <Picker selectedValue={location} onValueChange={setLocation} style={SearchStyles.picker}>
              {locationOptions.map((opt) => (
                <Picker.Item key={opt} label={opt} value={opt} />
              ))}
            </Picker>
          </View>
        </View>

        {/* Categoría */}
        <View style={SearchStyles.card}>
          <Text style={SearchStyles.label}>🏷 Categoría</Text>
          <View style={SearchStyles.pickerWrapper}>
            <Picker selectedValue={category} onValueChange={setCategory} style={SearchStyles.picker}>
              {categoryOptions.map((opt) => (
                <Picker.Item key={opt} label={categoryLabels[opt] || opt} value={opt} />
              ))}
            </Picker>
          </View>
        </View>

        {/* Palabra clave */}
        <View style={SearchStyles.card}>
          <Text style={SearchStyles.label}>🔑 Palabra Clave (opcional)</Text>
          <TextInput
            style={SearchStyles.input}
            placeholder="Ej: Sagrada Familia, pizza..."
            placeholderTextColor="#94A3B8"
            value={keyword}
            onChangeText={setKeyword}
            returnKeyType="search"
            onSubmitEditing={handleSearch}
          />
        </View>

        {/* Fuente */}
        <View style={SearchStyles.card}>
          <Text style={SearchStyles.label}>🌐 Fuente de Datos</Text>
          <View style={SearchStyles.pickerWrapper}>
            <Picker selectedValue={source} onValueChange={setSource} style={SearchStyles.picker}>
              {sourceOptions.map((opt) => (
                <Picker.Item key={opt} label={opt} value={opt} />
              ))}
            </Picker>
          </View>
        </View>

        {/* Botón */}
        <TouchableOpacity
          style={[SearchStyles.button, loading && { opacity: 0.7 }]}
          onPress={handleSearch}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading
            ? <ActivityIndicator color="#FFF" />
            : <Text style={SearchStyles.buttonText}>Buscar lugares</Text>
          }
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
