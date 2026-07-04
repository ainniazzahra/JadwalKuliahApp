// =======================================================
// ScheduleCard.js
// Komponen kartu untuk menampilkan satu item jadwal kuliah dalam sehari.
// Dipakai di ScheduleScreen (Halaman Jadwal) di dalam SectionList.
// =======================================================

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Menerima 1 objek "item" jadwal sebagai props
export default function ScheduleCard({ item }) {
  return (
    <View style={styles.card}>
      {/* Kolom jam di sisi kiri */}
      <View style={styles.timeBox}>
        <Text style={styles.timeText}>{item.jamMulai}</Text>
        <View style={styles.dot} />
        <Text style={styles.timeText}>{item.jamSelesai}</Text>
      </View>

      {/* Garis pemisah vertikal */}
      <View style={styles.divider} />

      {/* Info mata kuliah dan ruangan di sisi kanan */}
      <View style={styles.info}>
        <Text style={styles.nama}>{item.nama}</Text>
        <Text style={styles.ruangan}>Ruang: {item.ruangan}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 6,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },
  timeBox: {
    alignItems: 'center',
    width: 55,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E5FBF',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#B9C6DD',
    marginVertical: 3,
  },
  divider: {
    width: 1,
    height: '80%',
    backgroundColor: '#E4EAF3',
    marginHorizontal: 12,
  },
  info: {
    flex: 1,
  },
  nama: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0D2E5C',
    marginBottom: 4,
  },
  ruangan: {
    fontSize: 13,
    color: '#5A6B85',
  },
});
