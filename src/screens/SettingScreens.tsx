import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';

export default function SettingsScreen() {
  const { language, toggleLanguage } = useLanguage();
  const t = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('settings')}</Text>

      <TouchableOpacity onPress={toggleLanguage} style={styles.langButton}>
        <Text style={styles.langText}>
          {t('switchLanguage')}: {language === 'en' ? t('indonesian') : t('english')}
        </Text>
      </TouchableOpacity>

      <View style={styles.separator} />

      {/* ✅ About Section */}
      <Text style={styles.sectionTitle}>{t('about')}</Text>

      <View style={styles.card}>
        <Text style={styles.cardText}>{t('appDescription')}</Text>
      </View>

      <Text style={styles.info}>{t('version')}: 1.0.0</Text>
      <Text style={styles.info}>{t('developedBy')}:</Text>
      <Text style={styles.info}>{t('developerName')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    padding: 20,
  },
  title: {
    fontSize: 22,
    color: '#fff',
    marginBottom: 20,
    fontWeight: 'bold',
    marginTop: 40,
  },
  langButton: {
    backgroundColor: '#444',
    padding: 12,
    borderRadius: 8,
  },
  langText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  separator: {
    marginVertical: 25,
    borderBottomColor: '#555',
    borderBottomWidth: 1,
  },
  sectionTitle: {
    fontSize: 18,
    color: '#FF6B00',
    marginBottom: 10,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#2A2A2A',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  cardText: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 20,
  },
  info: {
    fontSize: 15,
    color: '#ddd',
    marginBottom: 4,
  },
});
