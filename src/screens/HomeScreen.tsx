import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from '../hooks/useTranslation'; // ✅r
import { useLanguage } from '../context/LanguageContext'; // ✅

const API_KEY = '8592d644e58383b25388e3c700760961';

const genres = [
  { id: 28, name: 'Action' },
  { id: 35, name: 'Comedy' },
  { id: 10749, name: 'Romance' },
  { id: 27, name: 'Horror' },
  { id: 18, name: 'Drama' },
  { id: 16, name: 'Animation' },
  { id: 53, name: 'Thriller' },
];

const categories = [
  { key: 'now_playing', label: '🎬 Now Playing' },
  { key: 'popular', label: '🔥 Popular' },
  { key: 'top_rated', label: '🏆 Top Rated' },
  { key: 'upcoming', label: '🔜 Upcoming' },
];

const genreTranslations: Record<string, Record<string, string>> = {
  en: {},
  id: {
    Action: 'Aksi',
    Comedy: 'Komedi',
    Romance: 'Romantis',
    Horror: 'Horor',
    Drama: 'Drama',
    Animation: 'Animasi',
    Thriller: 'Thriller',
  },
};

export default function HomeScreen() {
  const { language } = useLanguage(); // ✅ Dipindahkan ke dalam fungsi komponen
  const t = useTranslation(); // ✅
  const navigation = useNavigation<any>();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [genreMovies, setGenreMovies] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('now_playing');
  const [categoryMovies, setCategoryMovies] = useState([]);

  useEffect(() => {
    loadNowPlaying();
    loadByGenre(16); // Default genre
    loadCategoryMovies('now_playing');
  }, []);

  const searchMovies = () => {
    if (!searchQuery.trim()) return;
    navigation.navigate('Search', { query: searchQuery });
  };

  const loadNowPlaying = async () => {
    const response = await axios.get(
      `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}`
    );
    setCategoryMovies(response.data.results); // ✅ setNowPlaying diubah ke setCategoryMovies karena state setNowPlaying tidak didefinisikan
  };

  const loadCategoryMovies = async (catKey: string) => {
    setSelectedCategory(catKey);
    const res = await axios.get(
      `https://api.themoviedb.org/3/movie/${catKey}?api_key=${API_KEY}`
    );
    setCategoryMovies(res.data.results);
  };

  const loadByGenre = async (genreId: number) => {
    setSelectedGenre(genreId);
    const response = await axios.get(
      `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`
    );
    setGenreMovies(response.data.results);
  };

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('Detail', { movieId: item.id })}
      style={styles.card}
    >
      <Image
        source={{ uri: `https://image.tmdb.org/t/p/w500${item.poster_path}` }}
        style={styles.poster}
      />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* ✅ CUSTOM HEADER */}
      <View style={styles.customHeader}>
        <Image source={require('../../assets/logo.png')} style={styles.logo} />
      </View>

      {/* 🔍 SEARCH */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder={t('searchPlaceholder')}
          placeholderTextColor="#888"
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={searchMovies}
        />
      </View>

      {/* 📁 CATEGORIES */}
      <View style={styles.categoryContainer}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.key}
            style={[
              styles.categoryButton,
              selectedCategory === cat.key && styles.activeCategoryButton,
            ]}
            onPress={() => loadCategoryMovies(cat.key)}
          >
            <Text style={styles.categoryText}>{t(cat.key)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        horizontal
        data={categoryMovies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        style={{ marginTop: 10 }}
      />

      {/* GENRE SECTION */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.genreContainer}>
        {genres.map((genre) => (
          <TouchableOpacity
            key={genre.id}
            onPress={() => loadByGenre(genre.id)}
            style={[
              styles.genreButton,
              selectedGenre === genre.id && styles.activeGenreButton,
            ]}
          >
            <Text style={styles.genreText}>
              {language === 'id'
                ? genreTranslations.id[genre.name] || genre.name
                : genre.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* MOVIES BY GENRE */}
      {selectedGenre && (
        <FlatList
          data={genreMovies}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          numColumns={3}
          scrollEnabled={false}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1E1E1E', padding: 10 },
  heading: { fontSize: 20, color: '#fff', marginVertical: 10 },
  subHeading: { fontSize: 18, color: '#fff', marginVertical: 10 },
  card: {
    flex: 1,
    margin: 5,
    alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  customHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginBottom: 10,
    marginTop: 40,
  },
  categoryContainer: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 10,
  },
  categoryButton: {
    backgroundColor: '#333',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 10,
  },
  activeCategoryButton: {
    backgroundColor: '#FF6B00',
  },
  categoryText: {
    color: '#fff',
    fontWeight: '500',
    fontSize: 14,
  },
  logo: {
    width: 130,
    height: 50,
    marginLeft: -10,
    resizeMode: 'contain',
  },
  poster: {
    width: 100,
    height: 160,
    borderRadius: 10,
  },
  title: { color: '#fff', marginTop: 5, width: 120 },
  genreContainer: { marginTop: 20, marginBottom: 15 },
  genreButton: {
    backgroundColor: '#333',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 10,
  },
  activeGenreButton: {
    backgroundColor: '#FF6B00',
  },
  genreText: {
    color: '#fff',
    fontWeight: '500',
  },
  searchContainer: {
    marginBottom: 15,
  },
  searchInput: {
    backgroundColor: '#2A2A2A',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    color: '#fff',
    fontSize: 16,
  },
});
