import { NextResponse } from "next/server";
import { getSpotifyClient } from "@/lib/services/spotify";
import { setSpotifyTokens } from "@/lib/auth-helper";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const error = searchParams.get("error");

  if (error || !code) {
    return NextResponse.json(
      { error: "Erro na autenticação do Spotify" },
      { status: 400 }
    );
  }

  try {
    const spotifyApi = getSpotifyClient();

    // 1. Troca o código por tokens
    const data = await spotifyApi.authorizationCodeGrant(code);
    const accessToken = data.body.access_token;
    const refreshToken = data.body.refresh_token;

    // 2. Salva nos cookies (usando nosso helper limpo)
    await setSpotifyTokens(accessToken, refreshToken);

    // 3. Redireciona de volta para a Home (ou dashboard)
    // Ajuste a URL para onde você quer que o usuário vá após logar
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://127.0.0.1:3000";
    return NextResponse.redirect(`${baseUrl}/`);
  } catch (err) {
    console.error("Erro no callback do Spotify:", err);
    return NextResponse.json(
      { error: "Falha ao obter tokens" },
      { status: 500 }
    );
  }
}
