import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { fetchMovieDetail } from '../api/tmdb';
import { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useWatchlist } from '../context/WatchlistContext';
import { fetchMovieVideos } from '../api/tmdb';
import { useNavigation } from '@react-navigation/native';
import { useLanguage } from '../context/LanguageContext'; 
import { useTranslation } from '../hooks/useTranslation';


type Props = {
  route: RouteProp<{ params: { movieId: number } }, 'params'>;
};

export default function DetailScreen({ route }: Props) {
  const { movieId } = route.params;
  const [movie, setMovie] = useState<any>(null);
  const navigation = useNavigation();
  const [isOverviewFallback, setIsOverviewFallback] = useState(false);
  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  const { language } = useLanguage();
  const t = useTranslation();


 useEffect(() => {
    const loadMovie = async () => {
      const langCode = language === 'id' ? 'id-ID' : 'en-US';
      const response = await fetchMovieDetail(movieId, langCode);

      if (!response.data.overview && language === 'id') {
        const fallback = await fetchMovieDetail(movieId, 'en-US');
        setMovie({ ...response.data, overview: fallback.data.overview });
        setIsOverviewFallback(true);
      } else {
        setMovie(response.data);
        setIsOverviewFallback(false);
      }
    };

    loadMovie();
  }, [language, movieId]);


  if (!movie) return <Text style={{ color: '#fff' }}>Loading...</Text>;

const isBookmarked = watchlist.some((m) => m.id === movie.id);

  return (
    <ScrollView style={styles.container}>
      {/* Backdrop */}
      <View>
        <Image
          source={{ uri: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}` }}
          style={styles.backdrop}
        />
<TouchableOpacity
  style={styles.bookmarkIcon}
  onPress={() => {
    if (isBookmarked) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist({
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
      });
    }
  }}
>
  <Ionicons
    name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
    size={26}
    color={isBookmarked ? '#FFD700' : '#fff'}
  />
</TouchableOpacity>
      </View>

      {/* Poster & Detail */}
      <View style={styles.detailsRow}>
        <Image
          source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
          style={styles.poster}
        />
        <View style={styles.textContent}>
          <Text style={styles.title}>{movie.title}</Text>
          <View style={styles.starRow}>{renderStars(movie.vote_average)}</View>
          <View style={styles.infoRow}>
            <Text style={styles.infoText}>{new Date(movie.release_date).getFullYear()}</Text>
            <Text style={styles.infoText}>{movie.runtime} min</Text>
            <Text style={styles.infoText}>{movie.genres?.[0]?.name}</Text>
          </View>
        </View>
      </View>
      {/* Overview & Fallback Info */}
      <Text style={styles.overview}>{movie.overview}</Text>
      {language === 'id' && isOverviewFallback && (
        <Text style={styles.languageNote}>
          *Deskripsi belum tersedia dalam Bahasa Indonesia. Menampilkan versi Bahasa Inggris.
        </Text>
      )}
      <TouchableOpacity style={styles.trailerButton} 
      onPress={async () => {
  try {
    const res = await fetchMovieVideos(movieId);
    const trailer = res.data.results.find(
      (vid: any) => vid.type === 'Trailer' && vid.site === 'YouTube'
    );
    if (trailer) {
      navigation.navigate('Trailer' as never, { videoKey: trailer.key } as never);
    } else {
      alert(t('trailerUnavailable'));
    }
  } catch (error) {
    console.error(error);
    alert(t('trailerLoadFailed'));
  }
}}
>
  <Ionicons name="play-circle-outline" size={20} color="#000" style={{ marginRight: 6 }} />
  <Text style={styles.trailerButtonText}>{t('watchTrailer')}</Text>
</TouchableOpacity>

    </ScrollView>
  );
}

function renderStars(rating: number) {
  const filledStars = Math.round(rating / 2);
  return Array.from({ length: 5 }).map((_, i) => (
    <Ionicons
      key={i}
      name="star"
      size={18}
      color={i < filledStars ? '#FFD700' : '#555'}
      style={{ marginRight: 4 }}
    />
  ));
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1E1E1E' },
  backdrop: {
    width: Dimensions.get('window').width,
    height: 200,
  },
  bookmarkIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
    padding: 6,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 20,
  },
  detailsRow: {
    flexDirection: 'row',
    marginTop: -60,
    paddingHorizontal: 15,
  },
  poster: {
    width: 120,
    height: 180,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#fff',
  },
  textContent: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    marginTop: 60,
  },
  starRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  infoText: {
    color: '#ccc',
    fontSize: 14,
    marginRight: 12,
  },
  overview: {
    color: '#ddd',
    fontSize: 16,
    lineHeight: 22,
    paddingRight: 10,
    marginTop: 20,
    paddingHorizontal: 15,
    textAlign: 'justify',
  },
trailerButton: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#FF6B00',
  marginHorizontal: 15,
  marginTop: 20,
  paddingVertical: 12,
  borderRadius: 8,
  width: '90%',
},
trailerButtonText: {
  color: '#000',
  fontSize: 16,
  fontWeight: 'bold',
},
languageNote: {
    fontSize: 12,
    color: '#ccc',
    fontStyle: 'italic',
    paddingHorizontal: 10,
    marginTop: 10,
  },

});
