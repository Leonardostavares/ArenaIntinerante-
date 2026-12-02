import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SplashAnimado } from '../components/SplashAnimado';
import { Stack } from 'expo-router';
import { SafeAreaView, StyleSheet } from 'react-native';
import { ParticipanteProvider } from '../contexts/ParticipanteContext';
import { colors } from '../styles/colors';

export default function RootLayout() {
  const [mostrarSplash, setMostrarSplash] = useState(true);
  return (
    <ParticipanteProvider>
      <SafeAreaView style={styles.safeArea}>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        />
        <StatusBar style="light" />
        {mostrarSplash && <SplashAnimado onFim={() => setMostrarSplash(false)} />}
      </SafeAreaView>
    </ParticipanteProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
