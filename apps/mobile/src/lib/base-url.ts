import Constants from "expo-constants";

export function getBaseUrl() {
  const configuredUrl = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, "");
  if (configuredUrl) return configuredUrl;

  const developmentHost = Constants.expoConfig?.hostUri?.split(":")[0];
  return developmentHost ? `http://${developmentHost}:3000` : "http://localhost:3000";
}
