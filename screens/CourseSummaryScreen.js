// =======================================================
// CourseSummaryScreen.js
// Halaman 1: Ringkasan Mata Kuliah
// Menggunakan array.map() untuk merender daftar mata kuliah statis.
// Dibungkus ScrollView karena datanya bisa lebih panjang dari layar.
// =======================================================

import React from 'react';
import { View, Text, ScrollView, StyleSheet, StatusBar } from 'react-native';
import CourseCard from '../components/CourseCard';
import { courses } from '../data/data';

export default function CourseSummaryScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E5FBF" />

      {/* Header halaman */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Ringkasan Mata Kuliah</Text>
        <Text style={styles.headerSubtitle}>
          Total {courses.length} mata kuliah semester ini
        </Text>
      </View>

      {/* ScrollView membungkus hasil map() dari array courses */}
      <ScrollView
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {courses.map((item) => (
          // key unik wajib ada karena hasil map() adalah list komponen
          <CourseCard key={item.id} course={item} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F5FA',
  },
  header: {
    backgroundColor: '#1E5FBF',
    paddingTop: 55,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#DCE7FA',
    marginTop: 4,
  },
  listContent: {
    paddingVertical: 12,
    paddingBottom: 24,
  },
});
