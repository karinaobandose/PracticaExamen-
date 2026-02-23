import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import FontAwesome6Icon from 'react-native-vector-icons/FontAwesome6';

/* Screens */
import SearchScreen from './src/views/SearchScreen';
import HomeScreen from './src/views/HomeScreen';
import DetailsScreen from './src/views/DetailsScreen';
import FavoritesScreen from './src/views/FavoritesScreen';
import AboutScreen from './src/views/AboutScreen';

/* Redux */
import { Provider } from 'react-redux';
import configureStore from './src/components/store';

const store = configureStore();
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HEADER_STYLE = {
  headerStyle: { backgroundColor: '#FFFFFF', elevation: 1, shadowOpacity: 0.05 },
  headerTintColor: '#2563EB',
  headerTitleStyle: { fontWeight: '700', fontSize: 17, color: '#1E293B' },
  headerBackTitleVisible: false,
};

/* Stack para la funcionalidad de búsqueda */
const SearchStack = () => (
  <Stack.Navigator screenOptions={HEADER_STYLE}>
    <Stack.Screen name="Buscar" component={SearchScreen} options={{ headerShown: false }} />
    <Stack.Screen name="Resultados" component={HomeScreen} options={{ title: 'Lugares encontrados' }} />
    <Stack.Screen name="Detalles" component={DetailsScreen} options={{ title: 'Detalle del lugar' }} />
  </Stack.Navigator>
);

/* Stack para la funcionalidad de favoritos */
const FavoritesStack = () => (
  <Stack.Navigator screenOptions={HEADER_STYLE}>
    <Stack.Screen name="Favoritos" component={FavoritesScreen} options={{ headerShown: false }} />
    <Stack.Screen name="Detalles" component={DetailsScreen} options={{ title: 'Detalle del lugar' }} />
  </Stack.Navigator>
);

/* Stack para la funcionalidad de información */
const AboutStack = () => (
  <Stack.Navigator screenOptions={HEADER_STYLE}>
    <Stack.Screen name="Acerca de" component={AboutScreen} options={{ headerShown: false }} />
  </Stack.Navigator>
);

/* Configuración del Tab.Navigator */
export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#2563EB',
            tabBarInactiveTintColor: '#94A3B8',
            tabBarStyle: {
              backgroundColor: '#FFFFFF',
              borderTopColor: '#E2E8F0',
              borderTopWidth: 1,
              paddingBottom: 6,
              paddingTop: 6,
              height: 60,
            },
            tabBarLabelStyle: {
              fontSize: 11,
              fontWeight: '600',
              marginTop: 2,
            },
          }}
        >
          <Tab.Screen
            name="Buscar"
            component={SearchStack}
            options={{
              tabBarIcon: ({ color, size }) => (
                <FontAwesome6Icon name="magnifying-glass-location" color={color} size={size - 2} />
              ),
            }}
          />
          <Tab.Screen
            name="Favoritos"
            component={FavoritesStack}
            options={{
              tabBarIcon: ({ color, size }) => (
                <FontAwesome6Icon name="heart" color={color} size={size - 2} />
              ),
            }}
          />
          <Tab.Screen
            name="Acerca de"
            component={AboutStack}
            options={{
              tabBarIcon: ({ color, size }) => (
                <FontAwesome6Icon name="circle-user" color={color} size={size - 2} />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
