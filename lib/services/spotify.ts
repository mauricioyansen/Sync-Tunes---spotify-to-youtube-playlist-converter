import SpotifyWebApi from "spotify-web-api-node";

// Escopos que precisamos
export const SPOTIFY_SCOPES = [
  "user-read-email",
  "user-read-private",
  "playlist-read-private",
  "playlist-read-collaborative",
];

// Função Factory para criar uma nova instância
// (Evita compartilhar instância entre requisições no servidor)
export function getSpotifyClient() {
  return new SpotifyWebApi({
    clientId: process.env.SPOTIFY_CLIENT_ID,
    clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
    redirectUri: process.env.SPOTIFY_REDIRECT_URI,
  });
}

export async function getUserPlaylists(accessToken: string) {
  const spotifyApi = getSpotifyClient();
  spotifyApi.setAccessToken(accessToken);

  try {
    // Busca o perfil do usuário para saber o ID (opcional, mas bom para debug)
    await spotifyApi.getMe();

    // Busca as playlists (limitado a 50 por enquanto)
    const data = await spotifyApi.getUserPlaylists({ limit: 50 });

    // Mapeia para um formato mais limpo para o Frontend
    return data.body.items.map((playlist) => ({
      id: playlist.id,
      name: playlist.name,
      image: playlist.images?.[0]?.url || null, // Pega a capa se existir
      total_tracks: playlist.tracks.total,
      owner: playlist.owner.display_name || "Spotify user",
    }));
  } catch (error) {
    console.error("Erro ao buscar playlists:", error);
    return null; // Retorna null se o token estiver expirado ou inválido
  }
}

export async function getPlaylistTracks(
  accessToken: string,
  playlistId: string
) {
  const spotifyApi = getSpotifyClient();
  spotifyApi.setAccessToken(accessToken);

  let allTracks: any[] = [];
  let offset = 0;
  let hasMore = true;

  try {
    // Loop para pegar TUDO (Paginação)
    while (hasMore) {
      const data = await spotifyApi.getPlaylistTracks(playlistId, {
        limit: 100, // Máximo permitido pelo Spotify
        offset: offset,
      });

      const items = data.body.items;

      // Se não veio nada, para.
      if (!items || items.length === 0) {
        hasMore = false;
        break;
      }

      // Adiciona ao nosso array gigante
      allTracks = [...allTracks, ...items];

      // Se veio menos de 100, significa que acabou a lista
      if (items.length < 100) {
        hasMore = false;
      } else {
        // Se veio 100, prepara para pegar os próximos 100
        offset += 100;
      }
    }

    // Processa os dados limpos
    return allTracks
      .map((item) => {
        if (!item.track) return null;
        return {
          name: item.track.name,
          artist: item.track.artists.map((a: any) => a.name).join(", "),
          album: item.track.album.name,
        };
      })
      .filter((item) => item !== null);
  } catch (error) {
    console.error("Erro ao buscar faixas:", error);
    throw error;
  }
}
