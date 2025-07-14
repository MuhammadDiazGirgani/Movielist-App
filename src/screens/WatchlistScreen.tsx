import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useWatchlist } from '../context/WatchlistContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from '../hooks/useTranslation'; // ✅

export default function WatchlistScreen() {
  const { watchlist, removeFromWatchlist } = useWatchlist();
  const navigation = useNavigation<any>();
  const t = useTranslation(); 
  return (
    <View style={styles.container}>
      {watchlist.length === 0 ? (
        <Text style={styles.text}>{t('noMovies')}</Text>
      ) : (
        <FlatList
          data={watchlist}
          keyExtractor={(item) => item.id.toString()}
          numColumns={3}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {/* Navigasi ke halaman detail saat poster ditekan */}
              <TouchableOpacity
                onPress={() => navigation.navigate('Detail', { movieId: item.id })}
              >
                <Image
                  source={{ uri: `https://image.tmdb.org/t/p/w500${item.poster_path}` }}
                  style={styles.poster}
                />
              </TouchableOpacity>

              <Text style={styles.title} numberOfLines={1}>{item.title}</Text>

              {/* Tombol Hapus */}
              <TouchableOpacity onPress={() => removeFromWatchlist(item.id)} style={styles.removeButton}>
                <Ionicons name="trash-outline" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1E1E1E', padding: 10 },
  text: { color: '#fff', fontSize: 18, textAlign: 'center', marginTop: 60 },
  card: {
    flex: 1 / 3,
    margin: 5,
    alignItems: 'center',
    marginTop: 50,
    position: 'relative',
  },
  poster: {
    width: 100,
    height: 160,
    borderRadius: 10,
  },
  title: {
    color: '#fff',
    marginTop: 5,
    fontSize: 12,
    textAlign: 'center',
    width: 100,
  },
  removeButton: {
    position: 'absolute',
    top: -10,
    right: -10,
    backgroundColor: '#FF4C4C',
    padding: 4,
    borderRadius: 12,
  },
});
