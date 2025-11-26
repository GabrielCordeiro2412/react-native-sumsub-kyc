import { defaultSumsubConfig } from '@/config/sumsub-theme.config';
import axios from 'axios';
// @ts-ignore
import SNSMobileSDK from '@sumsub/react-native-mobilesdk-module';

const BACKEND_URL = __DEV__ ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

export interface SumsubTokenResponse {
  success: boolean;
  token: string;
  userId: string;
}

async function getNewAccessToken(): Promise<string> {
  const newToken = await generateSumsubToken();
  return newToken;
}

export async function generateSumsubToken(userId?: string): Promise<string> {
  try {
    const response = await axios.post<SumsubTokenResponse>(
      `${BACKEND_URL}/api/generate-token`,
      { userId }
    );
    
    if (!response.data.success) {
      throw new Error('Falha ao gerar token');
    }
    
    return response.data.token;
    
  } catch (error) {
    throw error;
  }
}

export async function startSumsubKYC(locale?: 'pt' | 'en' | 'es' | 'de' | 'fr' | 'it' | 'ja' | 'ko' | 'ru' | 'zh'): Promise<void> {
  try {
    if (!SNSMobileSDK || typeof SNSMobileSDK.init !== 'function') {
      throw new Error('Módulo Sumsub não encontrado. Verifique se o prebuild foi executado.');
    }

    const accessToken = await generateSumsubToken();
    
    const sdk = SNSMobileSDK
      .init(accessToken, getNewAccessToken)
      .withLocale(locale || defaultSumsubConfig.locale || 'en')
      .withTheme(defaultSumsubConfig.theme)
      .build();
    
    await sdk.launch();
    
  } catch (error) {
    throw error;
  }
}

export async function checkBackendHealth(): Promise<boolean> {
  try {
    const response = await axios.get(`${BACKEND_URL}/health`, {
      timeout: 5000
    });
    return response.data.status === 'ok';
  } catch {
    return false;
  }
}

