// =======================================================
// MeetingListScreen.js
// Halaman 2: Daftar Pertemuan
// Menggunakan FlatList lengkap dengan:
// - keyExtractor
// - ItemSeparatorComponent
// - ListHeaderComponent
// - ListEmptyComponent
// =======================================================

import React from 'react';
import { View, Text, FlatList, StyleSheet, StatusBar } from 'react-native';
import MeetingCard from '../components/MeetingCard';
import { meetings } from '../data/data';

export default function MeetingListScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E5FBF" />

      <FlatList
        data={meetings}
        // keyExtractor: mengambil id unik tiap item sebagai key
        keyExtractor={(item) => item.id}
        // renderItem: menampilkan komponen MeetingCard untuk tiap data
        renderItem={({ item }) => <MeetingCard meeting={item} />}
        // ItemSeparatorComponent: garis pemisah antar item
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        // ListHeaderComponent: header di bagian paling atas list
        ListHeaderComponent={() => (
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Daftar Pertemuan</Text>
            <Text style={styles.headerSubtitle}>
              Riwayat & jadwal pertemuan perkuliahan
            </Text>
          </View>
        )}
        // ListEmptyComponent: tampil jika data kosong
        ListEmptyComponent={() => (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>Belum ada data pertemuan.</Text>
          </View>
        )}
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
    marginBottom: 14,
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
    paddingBottom: 24,
  },
  separator: {
    height: 10,
  },
  emptyBox: {
    padding: 30,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#8A94A6',
  },
});
