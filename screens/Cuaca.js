
import { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const HARI = [
  'Min', 'Sen', 'Sel', 'Rab',
  'Kam', 'Jum', 'Sab'
];

function deskripsi(kode) {
  if (kode === 0) return 'Cerah';
  if (kode <= 3) return 'Berawan';
  if (kode === 45 || kode === 48) return 'Berkabut';
  if (kode >= 51 && kode <= 57) return 'Gerimis';
  if (kode >= 61 && kode <= 67) return 'Hujan';
  if (kode >= 71 && kode <= 77) return 'Salju';
  if (kode >= 80 && kode <= 82) return 'Hujan lebat';
  if (kode >= 95) return 'Badai petir';

  return 'Tidak diketahui';
}

function ikonCuaca(kode) {
  if (kode === 0) return '☀';
  if (kode <= 3) return '☁';
  if (kode === 45 || kode === 48) return '〰';
  if (kode >= 51 && kode <= 67) return '☂';
  if (kode >= 71 && kode <= 77) return '❄';
  if (kode >= 80 && kode <= 82) return '🌧';
  if (kode >= 95) return 'ϟ';

  return '✦';
}

export default function Cuaca({ route }) {
  const { kota } = route.params;

  const [data, setData] = useState(null);
  const [memuat, setMemuat] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function ambil() {
      try {
        const url =
          'https://api.open-meteo.com/v1/forecast' +
          `?latitude=${kota.latitude}&longitude=${kota.longitude}` +
          '&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code' +
          '&daily=weather_code,temperature_2m_max,temperature_2m_min' +
          '&timezone=auto';

        const res = await fetch(url);

        if (!res.ok) {
          throw new Error('Server bermasalah');
        }

        setData(await res.json());

      } catch (e) {
        setError(
          'Gagal mengambil data cuaca. Periksa koneksi internet.'
        );

      } finally {
        setMemuat(false);
      }
    }

    ambil();

  }, [kota.latitude, kota.longitude]);

  if (memuat) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#F05DB8" />

        <Text style={styles.loadingText}>
          Loading your weather vibe...
        </Text>
      </View>
    );
  }

  if (error !== '') {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  const { current, daily } = data;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >

      <View style={styles.topLine}>
        <Text style={styles.miniLabel}>
          ✦ LIVE WEATHER REPORT
        </Text>

        <View style={styles.livePill}>
          <View style={styles.liveDot} />

          <Text style={styles.liveText}>LIVE</Text>
        </View>
      </View>

      {/* KARTU CUACA UTAMA */}

      <View style={styles.heroCard}>

        <View style={styles.heroDecorOne} />
        <View style={styles.heroDecorTwo} />

        <Text style={styles.locationLabel}>
          CURRENT LOCATION
        </Text>

        <Text style={styles.kota}>
          {[kota.name, kota.admin1]
            .filter(Boolean)
            .join(', ')}
        </Text>

        <Text style={styles.weatherIcon}>
          {ikonCuaca(current.weather_code)}
        </Text>

        <Text style={styles.suhu}>
          {Math.round(current.temperature_2m)}°
        </Text>

        <Text style={styles.unit}>
          CELSIUS
        </Text>

        <Text style={styles.kondisi}>
          {deskripsi(current.weather_code)}
        </Text>

        <Text style={styles.mood}>
          A LITTLE WEATHER UPDATE FOR YOU ♡
        </Text>

      </View>

      {/* INFORMASI TAMBAHAN */}

      <View style={styles.statsRow}>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>💧</Text>

          <Text style={styles.statLabel}>
            HUMIDITY
          </Text>

          <Text style={styles.statValue}>
            {current.relative_humidity_2m}%
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>〰</Text>

          <Text style={styles.statLabel}>
            WIND SPEED
          </Text>

          <Text style={styles.statValue}>
            {current.wind_speed_10m}
          </Text>

          <Text style={styles.statUnit}>
            km/jam
          </Text>
        </View>

      </View>

      {/* PRAKIRAAN 7 HARI */}

      <View style={styles.sectionHeader}>

        <View>
          <Text style={styles.sectionEyebrow}>
            PLAN YOUR WEEK
          </Text>

          <Text style={styles.judulBagian}>
            7-day forecast ✧
          </Text>
        </View>

        <Text style={styles.weekBadge}>
          THIS WEEK
        </Text>

      </View>

      {daily.time.map((tgl, i) => (

        <View key={tgl} style={styles.dayCard}>

          <View style={styles.dayLeft}>
            <Text style={styles.hari}>
              {HARI[new Date(
                tgl + 'T00:00:00'
              ).getDay()]}
            </Text>

            <Text style={styles.date}>
              {tgl.slice(8, 10)}/{tgl.slice(5, 7)}
            </Text>
          </View>

          <Text style={styles.dayIcon}>
            {ikonCuaca(daily.weather_code[i])}
          </Text>

          <Text style={styles.kondisiHari}>
            {deskripsi(daily.weather_code[i])}
          </Text>

          <View style={styles.temps}>

            <Text style={styles.rentang}>
              {Math.round(
                daily.temperature_2m_min[i]
              )}°
            </Text>

            <Text style={styles.tempSlash}>/</Text>

            <Text style={styles.rentangMax}>
              {Math.round(
                daily.temperature_2m_max[i]
              )}°
            </Text>

          </View>

        </View>

      ))}

      <Text style={styles.footer}>
        STAY COOL, STAY ICONIC ✦
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8F2FF',
  },

  content: {
    padding: 20,
    paddingBottom: 30,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F2FF',
    padding: 24,
  },

  loadingText: {
    color: '#8B70B4',
    marginTop: 12,
    fontWeight: '700',
    fontSize: 12,
  },

  error: {
    color: '#B83278',
    textAlign: 'center',
    backgroundColor: '#FFE1F3',
    padding: 16,
    borderRadius: 16,
  },

  topLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },

  miniLabel: {
    color: '#9277B8',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E2F9EF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 5,
  },

  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#35B77A',
  },

  liveText: {
    color: '#27865C',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },

  heroCard: {
    backgroundColor: '#CDB8FF',
    borderRadius: 30,
    padding: 24,
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    marginBottom: 14,
  },

  heroDecorOne: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#E9DEFF',
    opacity: 0.55,
    top: -70,
    right: -45,
  },

  heroDecorTwo: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFBDE6',
    opacity: 0.55,
    bottom: -50,
    left: -30,
  },

  locationLabel: {
    color: '#765D9E',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 2,
  },

  kota: {
    color: '#241A3A',
    fontSize: 19,
    fontWeight: '900',
    marginTop: 7,
    textAlign: 'center',
  },

  weatherIcon: {
    color: '#FFFFFF',
    fontSize: 64,
    marginTop: 13,
    textShadowColor: '#A58BD6',
    textShadowRadius: 8,
  },

  suhu: {
    color: '#211936',
    fontSize: 76,
    lineHeight: 82,
    fontWeight: '900',
    letterSpacing: -4,
    marginTop: 1,
  },

  unit: {
    color: '#765D9E',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 3,
    marginTop: 1,
  },

  kondisi: {
    color: '#392951',
    fontSize: 19,
    fontWeight: '800',
    marginTop: 9,
  },

  mood: {
    color: '#765D9E',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginTop: 13,
  },

  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 25,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 21,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EEE4FA',
  },

  statIcon: {
    fontSize: 22,
    marginBottom: 8,
  },

  statLabel: {
    color: '#A18CB9',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.2,
  },

  statValue: {
    color: '#211936',
    fontSize: 24,
    fontWeight: '900',
    marginTop: 5,
  },

  statUnit: {
    color: '#9A8CB5',
    fontSize: 10,
    marginTop: 1,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 12,
  },

  sectionEyebrow: {
    color: '#A18CB9',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.6,
  },

  judulBagian: {
    color: '#211936',
    fontSize: 22,
    fontWeight: '900',
    marginTop: 3,
  },

  weekBadge: {
    color: '#A64B91',
    backgroundColor: '#FFE0F3',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1,
  },

  dayCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    paddingVertical: 12,
    paddingHorizontal: 13,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#EEE4FA',
  },

  dayLeft: {
    width: 43,
  },

  hari: {
    color: '#211936',
    fontWeight: '900',
    fontSize: 13,
  },

  date: {
    color: '#A18CB9',
    fontSize: 9,
    marginTop: 2,
  },

  dayIcon: {
    color: '#A56ACB',
    fontSize: 22,
    width: 36,
    textAlign: 'center',
  },

  kondisiHari: {
    flex: 1,
    color: '#77678D',
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 5,
  },

  temps: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  rentang: {
    color: '#A18CB9',
    fontSize: 13,
    fontWeight: '700',
  },

  tempSlash: {
    color: '#D0C3DF',
    fontSize: 11,
  },

  rentangMax: {
    color: '#211936',
    fontSize: 13,
    fontWeight: '900',
  },

  footer: {
    color: '#B3A4C8',
    fontSize: 9,
    textAlign: 'center',
    letterSpacing: 1.7,
    paddingTop: 18,
    fontWeight: '900',
  },

});