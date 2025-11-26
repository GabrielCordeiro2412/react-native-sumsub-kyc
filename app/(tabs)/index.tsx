import { Image } from 'expo-image';
import { useState } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { checkBackendHealth, startSumsubKYC } from '@/services/sumsub.service';

export default function HomeScreen() {
  const [loading, setLoading] = useState(false);

  const handleStartKYC = async (locale?: 'pt' | 'en') => {
    try {
      setLoading(true);

      const isBackendRunning = await checkBackendHealth();
      
      if (!isBackendRunning) {
        Alert.alert(
          '⚠️ Backend Offline',
          'O backend não está rodando. Por favor, inicie o servidor com:\n\nnode backend/server.js',
          [{ text: 'OK' }]
        );
        return;
      }

      await startSumsubKYC(locale);
      
    } catch (error: any) {
      Alert.alert(
        '❌ Erro',
        error.message || 'Erro ao iniciar o processo de verificação. Tente novamente.',
        [{ text: 'OK' }]
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">PoC Sumsub KYC</ThemedText>
      </ThemedView>

      <ThemedView style={styles.kycContainer}>
        <ThemedText type="subtitle" style={styles.subtitle}>
          Verificação de Identidade
        </ThemedText>
      
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
            loading && styles.buttonDisabled
          ]}
          onPress={() => handleStartKYC()}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <ThemedText style={styles.buttonText}>
              🔐 Iniciar Verificação KYC (Inglês)
            </ThemedText>
          )}
        </Pressable>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 20,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  kycContainer: {
    gap: 20,
    paddingBottom: 40,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 10,
  },
  description: {
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#523D8F',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
    minHeight: 56,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonSecondary: {
    backgroundColor: '#6B52A3',
  },
  buttonPressed: {
    backgroundColor: '#6B52A3',
    transform: [{ scale: 0.98 }],
  },
  buttonDisabled: {
    backgroundColor: '#999',
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  infoBox: {
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 122, 255, 0.3)',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 22,
  },
  devBox: {
    backgroundColor: 'rgba(255, 149, 0, 0.1)',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 149, 0, 0.3)',
    marginTop: 10,
  },
  devTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  devText: {
    fontSize: 13,
    lineHeight: 20,
  },
  devWarning: {
    color: '#FF9500',
    fontWeight: '600',
    marginTop: 8,
  },
});
