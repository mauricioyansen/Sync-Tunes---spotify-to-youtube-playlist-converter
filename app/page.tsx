import { getSpotifyAccessToken, getGoogleTokens } from "@/lib/auth-helper";
import { getUserPlaylists } from "@/lib/services/spotify";
import PlaylistDashboard from "@/components/playlist-dashboard";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function Home() {
  // 1. Tenta pegar os tokens dos cookies
  const spotifyToken = await getSpotifyAccessToken();
  const googleTokens = await getGoogleTokens();
  const isGoogleConnected = !!googleTokens.access_token;

  // 2. Se NÃO tiver token do Spotify, mostra tela de Login Inicial
  if (!spotifyToken) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <CardTitle className="text-3xl font-bold">
              Spotify to YouTube
            </CardTitle>
            <CardDescription>
              Migre suas playlists favoritas em poucos cliques.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-6 bg-muted/50 rounded-lg text-sm text-muted-foreground mb-4">
              Para começar, precisamos acessar sua biblioteca do Spotify.
            </div>
            <Button
              asChild
              size="lg"
              className="w-full bg-[#1DB954] hover:bg-[#1ed760] text-white font-bold"
            >
              <a href="/api/auth/spotify/login">Entrar com Spotify</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // 3. Se TIVER token, busca os dados no servidor
  const playlists = await getUserPlaylists(spotifyToken);

  // Se o token expirou ou deu erro na busca, talvez devêssemos forçar re-login
  // Por enquanto, se vier null, mostramos erro ou redirecionamos (simplificado aqui)
  if (!playlists) {
    return (
      <div className="flex h-screen items-center justify-center flex-col gap-4">
        <p>Sessão expirada.</p>
        <Button asChild variant="outline">
          <a href="/api/auth/spotify/login">Logar novamente</a>
        </Button>
      </div>
    );
  }

  // 4. Renderiza o Dashboard com os dados
  return (
    <main className="min-h-screen p-8 bg-background">
      <div className="max-w-5xl mx-auto mb-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-2">
          Migrador de Playlists
        </h1>
        <p className="text-muted-foreground">
          Selecione, converta e escute no YouTube.
        </p>
      </div>

      <PlaylistDashboard
        playlists={playlists}
        googleConnected={isGoogleConnected}
      />
    </main>
  );
}
