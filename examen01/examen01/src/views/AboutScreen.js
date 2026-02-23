import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { AboutStyles } from '../styles/style_01';

const AboutScreen = () => {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#F0F4F8' }}
      contentContainerStyle={AboutStyles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Logo */}
      <View style={AboutStyles.logoWrapper}>
        <Text style={AboutStyles.logoEmoji}>🌍</Text>
      </View>

      <Text style={AboutStyles.appName}>TurisMap</Text>
      <Text style={AboutStyles.appVersion}>Versión 1.0.0</Text>

      {/* Desarrolladores */}
      <View style={AboutStyles.card}>
        <Text style={AboutStyles.cardLabel}>Desarrolladora</Text>
        <Text style={AboutStyles.cardTitle}>Karina </Text>
        <View style={AboutStyles.divider} />
        <Text style={AboutStyles.cardText}>Diseño, desarrollo e implementación de la aplicación móvil.</Text>
      </View>

      {/* Curso */}
      <View style={AboutStyles.card}>
        <Text style={AboutStyles.cardLabel}>Información Académica</Text>
        <Text style={AboutStyles.cardTitle}>Desarrollo de Aplicaciones Móviles II</Text>
        <View style={AboutStyles.divider} />
        <Text style={AboutStyles.cardText}>Universidad Técnica Nacional{`\n`}Ciclo lectivo I · 2025</Text>
      </View>

      {/* API */}
      <View style={AboutStyles.card}>
        <Text style={AboutStyles.cardLabel}>Fuente de Datos</Text>
        <Text style={AboutStyles.cardTitle}>OpenERVM API</Text>
        <View style={AboutStyles.divider} />
        <Text style={AboutStyles.cardText}>Datos de lugares turísticos proporcionados por el IIT del CNR (Italia).</Text>
      </View>

      <Text style={AboutStyles.footerText}>Hecho con ❤️ · 2025</Text>
    </ScrollView>
  );
};

export default AboutScreen;
