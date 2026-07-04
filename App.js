// =======================================================
// App.js
// Entry point aplikasi.
// Mengatur Bottom Tab Navigation dengan 3 halaman:
// Ringkasan, Pertemuan, dan Jadwal.
// =======================================================

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Import ketiga halaman
import CourseSummaryScreen from './screens/CourseSummaryScreen';
import MeetingListScreen from './screens/MeetingListScreen';
import ScheduleScreen from './screens/ScheduleScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          // Menyembunyikan header bawaan navigasi, karena tiap screen
          // sudah punya header custom sendiri
          headerShown: false,

          // Warna tab aktif dan tidak aktif (tema biru & putih)
          tabBarActiveTintColor: '#1E5FBF',
          tabBarInactiveTintColor: '#9AA6BA',
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopWidth: 0,
            elevation: 10,
            height: 62,
            paddingBottom: 8,
            paddingTop: 6,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },

          // Ikon tiap tab, berubah tergantung nama route aktif
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Ringkasan') {
              iconName = focused ? 'book' : 'book-outline';
            } else if (route.name === 'Pertemuan') {
              iconName = focused ? 'list' : 'list-outline';
            } else if (route.name === 'Jadwal') {
              iconName = focused ? 'calendar' : 'calendar-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Ringkasan" component={CourseSummaryScreen} />
        <Tab.Screen name="Pertemuan" component={MeetingListScreen} />
        <Tab.Screen name="Jadwal" component={ScheduleScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
