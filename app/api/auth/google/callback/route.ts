import { NextResponse } from "next/server";
import { getGoogleOAuthClient } from "@/lib/services/youtube";
import { setGoogleTokens } from "@/lib/auth-helper";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const error = searchParams.get("error");

  if (error || !code) {
    return NextResponse.json(
      { error: "Erro na autenticação do Google" },
      { status: 400 }
    );
  }

  try {
    const oauth2Client = getGoogleOAuthClient();

    // 1. Troca o código pelos tokens
    const { tokens } = await oauth2Client.getToken(code);

    // 2. Salva nos cookies
    // O objeto tokens do Google tem: access_token, refresh_token (se forçado), expiry_date, etc.
    await setGoogleTokens(tokens);

    // 3. Redireciona para Home mantendo o domínio 127.0.0.1
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://127.0.0.1:3000";
    return NextResponse.redirect(`${baseUrl}/`);
  } catch (err) {
    console.error("Erro no callback do Google:", err);
    return NextResponse.json(
      { error: "Falha ao obter tokens do Google" },
      { status: 500 }
    );
  }
}
