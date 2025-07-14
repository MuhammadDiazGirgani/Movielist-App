import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useTranslation } from '../hooks/useTranslation';

const API_KEY = '8592d644e58383b25388e3c700760961';

export default function SearchScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { query } = route.params;
  const t = useTranslation();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await axios.get(
          `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
        );
        if (res.data.results.length === 0) {
          setError(t('movieNotFound'));
        }
        setResults(res.data.results);
      } catch (err) {
        setError(t('fetchFailed'));
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [query]);

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('Detail', { movieId: item.id })}
      style={styles.card}
    >
      <Image
        source={{ uri: `https://image.tmdb.org/t/p/w500${item.poster_path}` }}
        style={styles.poster}
      />
      <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#fff" style={{ marginTop: 30 }} />
      ) : error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          numColumns={3}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1E1E1E', padding: 10 },
  card: { flex: 1, margin: 5, alignItems: 'center' },
  poster: { width: 100, height: 160, borderRadius: 10 },
  title: { color: '#fff', marginTop: 5, width: 100, textAlign: 'center' },
  errorText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 30,
    textAlign: 'center',
  },
});
