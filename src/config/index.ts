/// <reference types="vite/client" />

export interface BackendConfig {
  baseUrl: string;
}

export interface DynamicLocalizationConfig {
  baseUrl: string;
}

export interface ObservabilityConfig {
  connectionString: string;
}

export interface AppConfig {
  backend: BackendConfig;
  dynamicLocalization: DynamicLocalizationConfig;
  observability: ObservabilityConfig;
}

const config: AppConfig = {
  backend: {
    baseUrl:
      (import.meta.env.VITE_BACKEND_BASE_URL ||
        "https://app-backend-besportsmart.azurewebsites.net") + "/api/v1/",
  },
  dynamicLocalization: {
    baseUrl:
      import.meta.env.VITE_DYNAMIC_LOCALIZATION_BASE_URL ||
      // "https://blobbesportsmart.blob.core.windows.net/localization" ||
      "",
  },
  observability: {
    connectionString:
      import.meta.env.VITE_APPLICATIONINSIGHTS_CONNECTION_STRING || "",
  },
};

export default config;
