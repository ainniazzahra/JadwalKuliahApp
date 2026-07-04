// =======================================================
// ScheduleScreen.js
// Halaman 3: Jadwal Kuliah per Hari
// Menggunakan SectionList untuk mengelompokkan jadwal berdasarkan hari
// (Senin - Jumat). Header section diberi warna berbeda dari isi item.
// =======================================================

import React from 'react';
import { View, Text, SectionList, StyleSheet, StatusBar } from 'react-native';
import ScheduleCard from '../components/ScheduleCard';
import { schedules } from '../data/data';

export default function ScheduleScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E5FBF" />

      <SectionList
        sections={schedules}
        // keyExtractor untuk tiap item di dalam section
        keyExtractor={(item) => item.id}
        // renderItem: kartu jadwal per mata kuliah
        renderItem={({ item }) => <ScheduleCard item={item} />}
        // renderSectionHeader: header nama hari, warna beda dari isi
        renderSectionHeader={({ section: { title } }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>{title}</Text>
          </View>
        )}
        ListHeaderComponent={() => (
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Jadwal Kuliah</Text>
            <Text style={styles.headerSubtitle}>
              Jadwal per hari, Senin sampai Jumat
            </Text>
          </View>
        )}
        stickySectionHeadersEnabled={true}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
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
    marginBottom: 4,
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
  // Section header (nama hari) sengaja dibuat kontras dari card item
  sectionHeader: {
    backgroundColor: '#0D2E5C',
    paddingVertical: 8,
    paddingHorizontal: 20,
    marginTop: 12,
    marginHorizontal: 16,
    borderRadius: 10,
  },
  sectionHeaderText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  listContent: {
    paddingBottom: 24,
  },
});
