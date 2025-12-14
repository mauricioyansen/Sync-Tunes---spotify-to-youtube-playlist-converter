import { cookies } from "next/headers"; // Necessário para usar no Server Side do Next 15

// Configurações do Cookie
const COOKIE_OPTIONS = {
  httpOnly: true, // O JavaScript do navegador não vê o token (proteção XSS)
  secure: process.env.NODE_ENV === "production", // Só HTTPS em prod
  maxAge: 60 * 60 * 24 * 30, // 30 dias
  path: "/",
};

// --- SPOTIFY ---
export async function setSpotifyTokens(
  accessToken: string,
  refreshToken: string
) {
  const cookieStore = await cookies();
  cookieStore.set("spotify_access_token", accessToken, COOKIE_OPTIONS);
  if (refreshToken) {
    cookieStore.set("spotify_refresh_token", refreshToken, COOKIE_OPTIONS);
  }
}

export async function getSpotifyAccessToken() {
  const cookieStore = await cookies();
  return cookieStore.get("spotify_access_token")?.value;
}

// --- YOUTUBE ---
export async function setGoogleTokens(tokens: any) {
  const cookieStore = await cookies();
  cookieStore.set("google_access_token", tokens.access_token, COOKIE_OPTIONS);

  if (tokens.refresh_token) {
    // Importante: O Google só manda refresh_token na primeira vez, a menos que forcemos 'prompt: consent'
    cookieStore.set(
      "google_refresh_token",
      tokens.refresh_token,
      COOKIE_OPTIONS
    );
  }
}

export async function getGoogleTokens() {
  const cookieStore = await cookies();
  return {
    access_token: cookieStore.get("google_access_token")?.value,
    refresh_token: cookieStore.get("google_refresh_token")?.value,
  };
}

// Logout geral
export async function logoutAll() {
  const cookieStore = await cookies();
  cookieStore.delete("spotify_access_token");
  cookieStore.delete("spotify_refresh_token");
  cookieStore.delete("google_access_token");
  cookieStore.delete("google_refresh_token");
}
