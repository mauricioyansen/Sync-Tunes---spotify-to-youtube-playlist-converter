import { NextResponse } from "next/server";
import { getGoogleOAuthClient, GOOGLE_SCOPES } from "@/lib/services/youtube";

export async function GET() {
  const oauth2Client = getGoogleOAuthClient();

  const authorizeUrl = oauth2Client.generateAuthUrl({
    access_type: "offline", // Obrigatório para receber Refresh Token
    scope: GOOGLE_SCOPES,
    include_granted_scopes: true,
    prompt: "consent", // Força a tela de permissão para garantir que o refresh token venha
  });

  return NextResponse.redirect(authorizeUrl);
}
