const apiUrl = process.env.EXPO_PUBLIC_API_URL;

if (!apiUrl) {
  throw new Error(
    "EXPO_PUBLIC_API_URL não foi definida. Configure o arquivo frontend/.env.",
  );
}

export const API_URL = apiUrl.replace(/\/$/, "");
