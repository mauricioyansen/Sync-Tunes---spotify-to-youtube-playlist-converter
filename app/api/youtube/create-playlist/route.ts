import { NextResponse } from "next/server";
import { google } from "googleapis";
import { getGoogleTokens } from "@/lib/auth-helper";

export async function POST(request: Request) {
  try {
    // 1. Autenticação e Verificação de Tokens
    const tokens = await getGoogleTokens();

    if (!tokens.access_token) {
      console.error("❌ Erro: Access Token não encontrado nos cookies.");
      return NextResponse.json(
        { error: "Não autenticado no YouTube" },
        { status: 401 }
      );
    }

    // 2. Configura cliente Google com REFRESH TOKEN
    // Isso é crucial: se o access_token expirou, o cliente usa o refresh_token para gerar um novo.
    const auth = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET
    );

    auth.setCredentials({
      access_token: tokens.access_token,
      refresh_token: tokens.refresh_token, // <--- ADICIONADO: Permite renovação automática
    });

    const youtube = google.youtube({ version: "v3", auth });

    // 3. Recebe dados do body
    const body = await request.json();
    const { name, description } = body;

    console.log(`📝 Tentando criar playlist: "${name}"`);

    // 4. Cria a playlist
    const response = await youtube.playlists.insert({
      part: ["snippet", "status"],
      requestBody: {
        snippet: {
          title: name,
          description: description || "Criada via Spotify Migrator",
        },
        status: {
          privacyStatus: "private",
        },
      },
    });

    console.log(`✅ Playlist criada com sucesso! ID: ${response.data.id}`);

    return NextResponse.json({
      playlistId: response.data.id,
      message: "Playlist criada com sucesso",
    });
  } catch (error: any) {
    // LOG DETALHADO NO TERMINAL DO SERVIDOR
    console.error("❌ ERRO CRÍTICO AO CRIAR PLAYLIST:", error.message);
    if (error.response) {
      console.error(
        "Detalhes da API do Google:",
        JSON.stringify(error.response.data, null, 2)
      );
    }

    // Retorna o erro real para o frontend
    return NextResponse.json(
      {
        error: "Falha na criação da playlist",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
