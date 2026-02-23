import React, { useEffect, useState } from 'react';
import {
  View, Text, TouchableOpacity, Alert, Linking,
  ActivityIndicator, Image, ScrollView,
} from 'react-native';
import axios from 'axios';
import { DetailsStyles } from '../styles/style_01';
import { addFavoritePlace, getFavoritePlaces, deleteFavoritePlace } from '../components/localFavs';

const InfoRow = ({ label, value, isLast }) => (
  <View style={isLast ? DetailsStyles.detailRowLast : DetailsStyles.detailRow}>
    <Text style={DetailsStyles.detailLabel}>{label}</Text>
    <Text style={DetailsStyles.detailText}>{value || 'No disponible'}</Text>
  </View>
);

const SectionCard = ({ children }) => (
  <View style={DetailsStyles.detailSection}>{children}</View>
);

const DetailsScreen = ({ route }) => {
  const { place } = route.params || {};
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [details, setDetails] = useState(null);
  const [visibleReviews, setVisibleReviews] = useState(5);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchDetailsAndReviews = async () => {
      try {
        if (place.details) {
          const responseDetails = await axios.get(place.details);
          setDetails(responseDetails.data);
        }
        if (place.reviews) {
          const responseReviews = await axios.get(place.reviews);
          if (Array.isArray(responseReviews.data)) {
            setReviews(responseReviews.data);
          } else {
            setReviews([]);
          }
        }
      } catch (error) {
        console.error('Error cargando detalles o reseñas:', error);
        setReviews([]);
      }
      setLoading(false);
    };

    const checkIfFavorite = async () => {
      const favorites = await getFavoritePlaces();
      setIsFavorite(favorites.some(fav => fav.name === place.name));
    };

    fetchDetailsAndReviews();
    checkIfFavorite();
  }, [place]);

  const handleToggleFavorite = async () => {
    if (isFavorite) {
      const success = await deleteFavoritePlace(place.name);
      if (success) {
        setIsFavorite(false);
        Alert.alert('Eliminado', 'Se eliminó de tus favoritos.');
      } else {
        Alert.alert('Error', 'No se pudo eliminar de favoritos.');
      }
    } else {
      const success = await addFavoritePlace(place);
      if (success) {
        setIsFavorite(true);
        Alert.alert('¡Guardado!', 'Lugar agregado a tus favoritos.');
      } else {
        Alert.alert('Límite alcanzado', 'Ya tienes 5 favoritos guardados. Elimina uno para agregar más.');
      }
    }

    const updatedFavorites = await getFavoritePlaces();
    setIsFavorite(updatedFavorites.some(fav => fav.name === place.name));
  };

  const handleOpenWebsite = (url) => {
    if (url) {
      Linking.openURL(url);
    } else {
      Alert.alert('Enlace no disponible', 'Este lugar no tiene sitio web registrado.');
    }
  };

  if (!place) {
    return (
      <View style={[DetailsStyles.container, { alignItems: 'center', justifyContent: 'center' }]}>
        <Text style={{ fontSize: 40 }}>😕</Text>
        <Text style={DetailsStyles.detailText}>No hay datos del lugar.</Text>
      </View>
    );
  }

  const websiteUrl = details?.website || place.website;

  return (
    <ScrollView
      style={DetailsStyles.container}
      contentContainerStyle={DetailsStyles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Imagen / ícono del lugar */}
      {place.icon
        ? <Image source={{ uri: place.icon }} style={DetailsStyles.iconImage} />
        : (
          <View style={[DetailsStyles.iconImage, { alignItems: 'center', justifyContent: 'center' }]}>
            <Text style={{ fontSize: 40 }}>🏙</Text>
          </View>
        )
      }

      <Text style={DetailsStyles.headerText}>{place.name}</Text>

      {/* Botón favorito – elevado para visibilidad inmediata */}
      <TouchableOpacity
        style={isFavorite ? DetailsStyles.unfavoriteButton : DetailsStyles.favoriteButton}
        onPress={handleToggleFavorite}
        activeOpacity={0.8}
      >
        <Text style={DetailsStyles.favoriteButtonText}>
          {isFavorite ? '💔 Quitar de Favoritos' : '❤️ Agregar a Favoritos'}
        </Text>
      </TouchableOpacity>

      {/* Información general */}
      <Text style={DetailsStyles.sectionTitle}>Información</Text>
      <SectionCard>
        <InfoRow label="📍 Dirección" value={place.address} />
        <InfoRow label="🏷 Categoría" value={place.category} />
        <InfoRow label="🌍 Ciudad" value={place.location} />
        <InfoRow label="🗺 Latitud" value={place.lat} />
        <InfoRow label="🗺 Longitud" value={place.lng} isLast />
      </SectionCard>

      {/* Contacto */}
      <Text style={DetailsStyles.sectionTitle}>Contacto</Text>
      <SectionCard>
        <InfoRow label="📞 Teléfono" value={details?.phone_number} />
        <View style={DetailsStyles.detailRowLast}>
          <Text style={DetailsStyles.detailLabel}>🌐 Sitio Web</Text>
          <TouchableOpacity onPress={() => handleOpenWebsite(websiteUrl)}>
            <Text style={DetailsStyles.linkText}>
              {websiteUrl ? 'Visitar sitio ↗' : 'No disponible'}
            </Text>
          </TouchableOpacity>
        </View>
      </SectionCard>

      {/* Servicios */}
      {details?.services && (
        <>
          <Text style={DetailsStyles.sectionTitle}>Servicios</Text>
          <SectionCard>
            {Object.entries(details.services).map(([key, value], i, arr) => (
              <InfoRow
                key={key}
                label={key.replace(/_/g, ' ').toUpperCase()}
                value={value}
                isLast={i === arr.length - 1}
              />
            ))}
          </SectionCard>
        </>
      )}

      {/* Redes Sociales */}
      {details?.external_urls && (
        <>
          <Text style={DetailsStyles.sectionTitle}>Redes Sociales</Text>
          <SectionCard>
            {Object.entries(details.external_urls).map(([key, url], i, arr) =>
              url ? (
                <View key={key} style={i === arr.length - 1 ? DetailsStyles.detailRowLast : DetailsStyles.detailRow}>
                  <Text style={DetailsStyles.detailLabel}>{key}</Text>
                  <TouchableOpacity onPress={() => handleOpenWebsite(url)}>
                    <Text style={DetailsStyles.linkText}>Ver perfil ↗</Text>
                  </TouchableOpacity>
                </View>
              ) : null
            )}
          </SectionCard>
        </>
      )}

      {/* Estadísticas Foursquare */}
      {details?.statistics?.Foursquare && (
        <>
          <Text style={DetailsStyles.sectionTitle}>Estadísticas (Foursquare)</Text>
          <View style={DetailsStyles.statsRow}>
            <View style={DetailsStyles.statCard}>
              <Text style={DetailsStyles.statValue}>{details.statistics.Foursquare.checkinsCount ?? 'N/A'}</Text>
              <Text style={DetailsStyles.statLabel}>Check-ins</Text>
            </View>
            <View style={DetailsStyles.statCard}>
              <Text style={DetailsStyles.statValue}>{details.statistics.Foursquare.usersCount ?? 'N/A'}</Text>
              <Text style={DetailsStyles.statLabel}>Usuarios</Text>
            </View>
            <View style={DetailsStyles.statCard}>
              <Text style={DetailsStyles.statValue}>{details.statistics.Foursquare.tipCount ?? 'N/A'}</Text>
              <Text style={DetailsStyles.statLabel}>Tips</Text>
            </View>
            <View style={DetailsStyles.statCard}>
              <Text style={DetailsStyles.statValue}>{details.statistics.Foursquare.likes ?? 'N/A'}</Text>
              <Text style={DetailsStyles.statLabel}>Likes</Text>
            </View>
          </View>
        </>
      )}

      {/* Reseñas */}
      <Text style={DetailsStyles.reviewsHeader}>Reseñas</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#2563EB" style={{ marginVertical: 20 }} />
      ) : reviews.length > 0 ? (
        <>
          {reviews.slice(0, visibleReviews).map((item, index) => (
            <View key={index} style={DetailsStyles.reviewItem}>
              <Text style={DetailsStyles.reviewText}>"{item.text}"</Text>
              <Text style={DetailsStyles.reviewSource}>
                {item.source}{item.language ? ` · ${item.language}` : ''}
              </Text>
              {item.time && <Text style={DetailsStyles.reviewDate}>{item.time}</Text>}
            </View>
          ))}
          {visibleReviews < reviews.length && (
            <TouchableOpacity
              style={DetailsStyles.loadMoreButton}
              onPress={() => setVisibleReviews(prev => prev + 5)}
              activeOpacity={0.8}
            >
              <Text style={DetailsStyles.loadMoreText}>Ver más reseñas ({reviews.length - visibleReviews} restantes)</Text>
            </TouchableOpacity>
          )}
        </>
      ) : (
        <View style={DetailsStyles.detailSection}>
          <Text style={[DetailsStyles.detailText, { textAlign: 'center', paddingVertical: 8 }]}>
            No hay reseñas disponibles para este lugar.
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

export default DetailsScreen;
