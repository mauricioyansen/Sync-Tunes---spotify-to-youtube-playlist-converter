import { NextResponse } from "next/server";
import { getSpotifyClient, SPOTIFY_SCOPES } from "@/lib/services/spotify";

export async function GET() {
  const spotifyApi = getSpotifyClient();

  // Cria a URL de autorização (inclui state opcional se quiser segurança extra depois)
  const authorizeURL = spotifyApi.createAuthorizeURL(
    SPOTIFY_SCOPES,
    "state-do-app"
  );

  return NextResponse.redirect(authorizeURL);
}
