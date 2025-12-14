import { NextResponse } from "next/server";
import { getSpotifyAccessToken } from "@/lib/auth-helper";
import { getPlaylistTracks } from "@/lib/services/spotify";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const playlistId = searchParams.get("id");

  // Verifica token
  const accessToken = await getSpotifyAccessToken();
  if (!accessToken) {
    return NextResponse.json(
      { error: "Não autenticado no Spotify" },
      { status: 401 }
    );
  }

  if (!playlistId) {
    return NextResponse.json(
      { error: "ID da playlist não fornecido" },
      { status: 400 }
    );
  }

  try {
    const tracks = await getPlaylistTracks(accessToken, playlistId);
    return NextResponse.json({ tracks });
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao buscar faixas" },
      { status: 500 }
    );
  }
}
