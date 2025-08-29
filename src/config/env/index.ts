
interface AppConfig {
  apiUrl: string;
  apiVersion: string;
  analyticsKey: string;
  debugMode: boolean;
  enableAnalytics: boolean;
}

const getConfig = (): AppConfig => {
  const nodeEnv = process.env.NODE_ENV || 'development';
  
  const configs: Record<string, AppConfig> = {
    development: {
      apiUrl: process.env.EXPO_PUBLIC_API_URL || 'https://api-dev.company.com',
      apiVersion: process.env.EXPO_PUBLIC_API_VERSION || 'v1',
      analyticsKey: process.env.EXPO_PUBLIC_ANALYTICS_KEY || 'dev-key',
      debugMode: process.env.EXPO_PUBLIC_ENABLE_DEBUG === 'true',
      enableAnalytics: process.env.EXPO_PUBLIC_ENABLE_ANALYTICS === 'true',
    },
    staging: {
      apiUrl: process.env.EXPO_PUBLIC_API_URL || 'https://api-staging.company.com',
      apiVersion: process.env.EXPO_PUBLIC_API_VERSION || 'v1',
      analyticsKey: process.env.EXPO_PUBLIC_ANALYTICS_KEY || 'staging-key',
      debugMode: false,
      enableAnalytics: true,
    },
    production: {
      apiUrl: process.env.EXPO_PUBLIC_API_URL || 'https://api.company.com',
      apiVersion: process.env.EXPO_PUBLIC_API_VERSION || 'v1',
      analyticsKey: process.env.EXPO_PUBLIC_ANALYTICS_KEY || 'prod-key',
      debugMode: false,
      enableAnalytics: true,
    },
  };

  return configs[nodeEnv] || configs.development;
};

export const config = getConfig();
