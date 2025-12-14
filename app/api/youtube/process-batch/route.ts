import { NextResponse } from "next/server";
import { google } from "googleapis";
import { getGoogleTokens } from "@/lib/auth-helper";
import ytSearch from "yt-search";

export async function POST(request: Request) {
  const tokens = await getGoogleTokens();
  if (!tokens.access_token) {
    return NextResponse.json(
      { error: "Não autenticado no YouTube" },
      { status: 401 }
    );
  }

  const body = await request.json();
  const { playlistId, tracks } = body; // tracks é um array de { name, artist }

  if (!playlistId || !tracks || !Array.isArray(tracks)) {
    return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
  }

  const auth = new google.auth.OAuth2();
  auth.setCredentials({ access_token: tokens.access_token });
  const youtube = google.youtube({ version: "v3", auth });

  const results = [];

  // Loop pelo lote de músicas
  for (const track of tracks) {
    try {
      // A. Scraping (yt-search) - Grátis
      const query = `${track.artist} - ${track.name} official audio`;
      // console.log(`🔍 Buscando: ${query}`);

      const searchResult = await ytSearch(query);
      const videoId =
        searchResult.videos.length > 0 ? searchResult.videos[0].videoId : null;

      if (videoId) {
        // B. Inserção (API Oficial) - Custa 50 cotas
        await youtube.playlistItems.insert({
          part: ["snippet"],
          requestBody: {
            snippet: {
              playlistId: playlistId,
              resourceId: {
                kind: "youtube#video",
                videoId: videoId,
              },
            },
          },
        });
        results.push({ track: track.name, status: "success", videoId });
      } else {
        results.push({ track: track.name, status: "not_found" });
      }

      // Delay "anti-bloqueio" de 1s entre cada música do lote
      await new Promise((r) => setTimeout(r, 1000));
    } catch (error: any) {
      console.error(`Erro na faixa ${track.name}:`, error.message);
      results.push({
        track: track.name,
        status: "error",
        error: error.message,
      });
    }
  }

  return NextResponse.json({ results });
}
