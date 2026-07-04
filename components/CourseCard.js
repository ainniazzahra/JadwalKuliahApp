// =======================================================
// CourseCard.js
// Komponen kartu untuk menampilkan satu data mata kuliah.
// Dipakai di CourseSummaryScreen (Halaman Ringkasan).
// =======================================================

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Menerima 1 objek "course" sebagai props
export default function CourseCard({ course }) {
  return (
    <View style={styles.card}>
      {/* Baris atas: nama mata kuliah dan kode dalam badge */}
      <View style={styles.headerRow}>
        <Text style={styles.nama}>{course.nama}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{course.kode}</Text>
        </View>
      </View>

      {/* Info tambahan: SKS dan dosen pengampu */}
      <View style={styles.infoRow}>
        <Text style={styles.label}>SKS</Text>
        <Text style={styles.value}>{course.sks}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.label}>Dosen</Text>
        <Text style={styles.value}>{course.dosen}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    // Shadow untuk Android
    elevation: 4,
    // Shadow untuk iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    borderLeftWidth: 5,
    borderLeftColor: '#1E5FBF',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  nama: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0D2E5C',
    flex: 1,
    marginRight: 8,
  },
  badge: {
    backgroundColor: '#1E5FBF',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  infoRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
  label: {
    width: 70,
    fontSize: 13,
    color: '#5A6B85',
    fontWeight: '500',
  },
  value: {
    flex: 1,
    fontSize: 13,
    color: '#1C1C1E',
    fontWeight: '600',
  },
});
