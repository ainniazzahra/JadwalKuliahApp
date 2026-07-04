// =======================================================
// MeetingCard.js
// Komponen kartu untuk menampilkan satu data pertemuan kuliah.
// Dipakai di MeetingListScreen (Halaman Daftar Pertemuan) di dalam FlatList.
// =======================================================

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Menerima 1 objek "meeting" sebagai props
export default function MeetingCard({ meeting }) {
  return (
    <View style={styles.card}>
      {/* Lingkaran nomor pertemuan di sisi kiri */}
      <View style={styles.circle}>
        <Text style={styles.circleText}>{meeting.meeting}</Text>
      </View>

      {/* Konten teks di sisi kanan */}
      <View style={styles.content}>
        <Text style={styles.courseName}>{meeting.course}</Text>
        <Text style={styles.topic}>{meeting.topic}</Text>
        <Text style={styles.date}>{meeting.date}</Text>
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
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },
  circle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#1E5FBF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  circleText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
  content: {
    flex: 1,
  },
  courseName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0D2E5C',
    marginBottom: 2,
  },
  topic: {
    fontSize: 13,
    color: '#3A4A63',
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    color: '#8A94A6',
    fontWeight: '500',
  },
});
