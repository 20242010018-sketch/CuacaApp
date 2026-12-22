
import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function CariKota({ navigation }) {
  const [kata, setKata] = useState('');
  const [hasil, setHasil] = useState([]);
  const [memuat, setMemuat] = useState(false);
  const [error, setError] = useState('');

  async function cari() {
    const q = kata.trim();

    if (q === '') {
      setError('Ketik nama kota dulu, ya ✦');
      setHasil([]);
      return;
    }

    Keyboard.dismiss();
    setMemuat(true);
    setError('');

    try {
      const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=8&language=id`;

      const res = await fetch(url);
      if (!res.ok) throw new Error('Server bermasalah');

      const data = await res.json();

      setHasil(data.results ?? []);

      if (!data.results?.length) {
        setError('Kota belum ditemukan. Coba nama kota lain ✧');
      }

    } catch (e) {
      setHasil([]);
      setError('Yah, gagal mengambil data. Cek koneksi internet kamu.');
    } finally {
      setMemuat(false);
    }
  }

  return (
    <View style={styles.container}>

      <View style={styles.hero}>
        <Text style={styles.eyebrow}>
          ✦ YOUR DAILY WEATHER CHECK ✦
        </Text>

        <Text style={styles.heading}>
          What's the{"\n"}weather like?
        </Text>

        <Text style={styles.subtitle}>
          Cari kota dan temukan vibe cuacanya hari ini.
        </Text>

        <View style={styles.sparkleOne}>
          <Text style={styles.sparkle}>✳</Text>
        </View>

        <View style={styles.sparkleTwo}>
          <Text style={styles.sparkle}>✦</Text>
        </View>
      </View>

      <View style={styles.searchCard}>
        <Text style={styles.label}>DISCOVER A CITY</Text>

        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            value={kata}
            onChangeText={setKata}
            placeholder="Contoh: Kuningan..."
            placeholderTextColor="#9A8CB5"
            onSubmitEditing={cari}
            returnKeyType="search"
          />

          <TouchableOpacity
            style={styles.button}
            onPress={cari}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>GO ✦</Text>
          </TouchableOpacity>
        </View>
      </View>

      {memuat && (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#F05DB8" />
          <Text style={styles.loadingText}>
            Finding your city...
          </Text>
        </View>
      )}

      {!!error && !memuat && (
        <Text style={styles.error}>{error}</Text>
      )}

      {!memuat && hasil.length > 0 && (
        <Text style={styles.resultsTitle}>
          ✧ CITY MATCHES ({hasil.length})
        </Text>
      )}

      <FlatList
        data={hasil}
        keyExtractor={(item) => String(item.id)}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={styles.item}
            activeOpacity={0.82}
            onPress={() =>
              navigation.navigate('Cuaca', { kota: item })
            }
          >
            <View
              style={[
                styles.numberBubble,
                index % 2 === 0
                  ? styles.pinkBubble
                  : styles.blueBubble,
              ]}
            >
              <Text style={styles.numberText}>
                0{index + 1}
              </Text>
            </View>

            <View style={styles.cityTextWrap}>
              <Text style={styles.nama}>{item.name}</Text>

              <Text style={styles.detail}>
                {[item.admin1, item.country]
                  .filter(Boolean)
                  .join(', ')}
              </Text>
            </View>

            <Text style={styles.arrow}>↗</Text>
          </TouchableOpacity>
        )}
      />

      <Text style={styles.footer}>
        MADE OF SUNSHINE & GOOD VIBES ☁︎
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8F2FF',
    paddingHorizontal: 20,
    paddingTop: 18,
  },

  hero: {
    backgroundColor: '#DCCBFF',
    borderRadius: 30,
    padding: 24,
    minHeight: 220,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    marginBottom: 18,
  },

  eyebrow: {
    color: '#6D4BA6',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
  },

  heading: {
    color: '#211936',
    fontSize: 36,
    lineHeight: 39,
    fontWeight: '900',
    marginTop: 18,
    letterSpacing: -1.2,
  },

  subtitle: {
    color: '#68577F',
    fontSize: 13,
    marginTop: 10,
    maxWidth: '82%',
    lineHeight: 19,
  },

  sparkleOne: {
    position: 'absolute',
    right: 20,
    top: 42,
  },

  sparkleTwo: {
    position: 'absolute',
    right: 48,
    bottom: 28,
  },

  sparkle: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '900',
  },

  searchCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 23,
    padding: 16,
    borderWidth: 1.5,
    borderColor: '#E9DDFB',
    shadowColor: '#A58ACB',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },

  label: {
    color: '#8B70B4',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.8,
    marginBottom: 10,
  },

  searchRow: {
    flexDirection: 'row',
    gap: 9,
  },

  input: {
    flex: 1,
    backgroundColor: '#F7F2FF',
    borderRadius: 15,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 14,
    color: '#211936',
    borderWidth: 1,
    borderColor: '#E7D9FA',
  },

  button: {
    backgroundColor: '#F05DB8',
    borderRadius: 15,
    paddingHorizontal: 18,
    justifyContent: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: '900',
    letterSpacing: 0.5,
    fontSize: 12,
  },

  loading: {
    alignItems: 'center',
    marginTop: 25,
    gap: 8,
  },

  loadingText: {
    color: '#8B70B4',
    fontSize: 12,
    fontWeight: '700',
  },

  error: {
    color: '#B83278',
    backgroundColor: '#FFE1F3',
    padding: 13,
    borderRadius: 14,
    marginTop: 15,
    textAlign: 'center',
    overflow: 'hidden',
  },

  resultsTitle: {
    color: '#8B70B4',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.8,
    marginTop: 22,
    marginBottom: 10,
  },

  list: {
    paddingBottom: 10,
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 13,
    marginBottom: 9,
    borderWidth: 1,
    borderColor: '#EEE4FA',
  },

  numberBubble: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  pinkBubble: {
    backgroundColor: '#FFE0F3',
  },

  blueBubble: {
    backgroundColor: '#DDF5FF',
  },

  numberText: {
    color: '#71568F',
    fontWeight: '900',
    fontSize: 11,
  },

  cityTextWrap: {
    flex: 1,
    marginLeft: 12,
  },

  nama: {
    fontSize: 16,
    fontWeight: '900',
    color: '#211936',
  },

  detail: {
    fontSize: 11,
    color: '#9385A8',
    marginTop: 3,
  },

  arrow: {
    color: '#F05DB8',
    fontSize: 23,
    fontWeight: '900',
    paddingHorizontal: 5,
  },

  footer: {
    color: '#B3A4C8',
    fontSize: 9,
    textAlign: 'center',
    letterSpacing: 1.6,
    paddingVertical: 13,
    fontWeight: '800',
  },

});
