"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ModeToggle } from "@/components/mode-toggle";
import { Youtube, Loader2, CheckCircle2 } from "lucide-react";

interface Playlist {
  id: string;
  name: string;
  image: string | null;
  total_tracks: number;
  owner: string;
}

interface Track {
  name: string;
  artist: string;
  album: string;
}

interface DashboardProps {
  playlists: Playlist[];
  googleConnected: boolean;
}

export default function PlaylistDashboard({
  playlists,
  googleConnected,
}: DashboardProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Estados da Migração
  const [isMigrating, setIsMigrating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentAction, setCurrentAction] = useState("");
  const [logs, setLogs] = useState<string[]>([]);
  const [isDone, setIsDone] = useState(false);

  const toggleSelection = (id: string) => {
    if (isMigrating) return;
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (isMigrating) return;
    if (selectedIds.length === playlists.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(playlists.map((p) => p.id));
    }
  };

  const addLog = (message: string) => {
    setLogs((prev) => [`> ${message}`, ...prev]);
  };

  // --- FUNÇÃO DE RESET AO FECHAR ---
  const handleCloseModal = () => {
    setIsMigrating(false);
    // Pequeno delay para a animação de fechar não mostrar o reset
    setTimeout(() => {
      setIsDone(false);
      setProgress(0);
      setLogs([]);
      setCurrentAction("");
    }, 300);
  };

  const startMigration = async () => {
    // Garante estado limpo ao começar
    setIsDone(false);
    setProgress(0);
    setLogs([]);

    const playlistsToMigrate = playlists.filter((p) =>
      selectedIds.includes(p.id)
    );
    let totalTracksAllPlaylists = playlistsToMigrate.reduce(
      (acc, curr) => acc + curr.total_tracks,
      0
    );

    // Evita divisão por zero se playlists estiverem vazias
    if (totalTracksAllPlaylists === 0) totalTracksAllPlaylists = 1;

    let processedGlobal = 0;

    try {
      for (const playlist of playlistsToMigrate) {
        addLog(`📂 Iniciando Playlist: "${playlist.name}"...`);
        setCurrentAction(`Lendo dados do Spotify: ${playlist.name}`);

        const tracksRes = await fetch(`/api/spotify/tracks?id=${playlist.id}`);
        const tracksData = await tracksRes.json();

        if (!tracksData.tracks || tracksData.tracks.length === 0) {
          addLog(`⚠️ Playlist "${playlist.name}" está vazia ou inacessível.`);
          continue;
        }

        const tracks: Track[] = tracksData.tracks;
        addLog(`✅ ${tracks.length} faixas encontradas.`);

        setCurrentAction(`Criando playlist no YouTube: ${playlist.name}`);
        const createRes = await fetch("/api/youtube/create-playlist", {
          method: "POST",
          body: JSON.stringify({
            name: `[Spotify] ${playlist.name}`,
            description: `Importada do Spotify. Originalmente de ${playlist.owner}.`,
          }),
        });
        const createData = await createRes.json();

        if (!createData.playlistId) {
          addLog(`❌ Erro ao criar playlist. Verifique o console.`);
          continue;
        }
        addLog(`✅ Playlist criada (ID: ${createData.playlistId})`);

        const BATCH_SIZE = 5;
        setCurrentAction(`Migrando faixas...`);

        for (let i = 0; i < tracks.length; i += BATCH_SIZE) {
          const batch = tracks.slice(i, i + BATCH_SIZE);

          await fetch("/api/youtube/process-batch", {
            method: "POST",
            body: JSON.stringify({
              playlistId: createData.playlistId,
              tracks: batch,
            }),
          });

          batch.forEach((t) => addLog(`   🎵 Processado: ${t.name}`));

          processedGlobal += batch.length;
          const percentage = Math.round(
            (processedGlobal / totalTracksAllPlaylists) * 100
          );
          setProgress(percentage);
        }

        addLog(`✨ Playlist "${playlist.name}" finalizada!`);
      }

      addLog("🚀 MIGRACÃO COMPLETA!");
      setIsDone(true);
      setCurrentAction("Tudo pronto!");
      setProgress(100); // Garante barra cheia no final
    } catch (error) {
      console.error(error);
      addLog("❌ Ocorreu um erro crítico. Verifique o console.");
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-secondary/20 p-6 rounded-xl border shadow-sm">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Suas Playlists</h2>
          <p className="text-muted-foreground">
            Selecione o que deseja transferir para o YouTube.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <ModeToggle />
          {!googleConnected ? (
            <Button variant="destructive" asChild>
              <a href="/api/auth/google/login">
                <Youtube className="mr-2 h-4 w-4" /> Conectar YouTube
              </a>
            </Button>
          ) : (
            <Badge
              variant="outline"
              className="text-green-600 border-green-600 bg-green-50 px-3 py-1"
            >
              <Youtube className="mr-2 h-3 w-3" /> YouTube Conectado
            </Badge>
          )}
        </div>
      </div>

      {/* Controles */}
      <div className="flex justify-between items-center px-2">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="select-all"
            checked={
              selectedIds.length === playlists.length && playlists.length > 0
            }
            onCheckedChange={toggleAll}
            disabled={isMigrating}
          />
          <label
            htmlFor="select-all"
            className="text-sm font-medium leading-none cursor-pointer"
          >
            Selecionar todas ({playlists.length})
          </label>
        </div>
        <div className="text-sm text-muted-foreground">
          {selectedIds.length} selecionadas
        </div>
      </div>

      {/* Grid */}
      <ScrollArea className="h-125 w-full rounded-md border p-4 bg-background/50">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {playlists.map((playlist) => (
            <Card
              key={playlist.id}
              className={`relative transition-all cursor-pointer border-2
                    ${
                      selectedIds.includes(playlist.id)
                        ? "border-primary bg-accent/10 shadow-md"
                        : "border-transparent hover:border-border hover:bg-accent/50"
                    }
                `}
              onClick={() => toggleSelection(playlist.id)}
            >
              <CardHeader className="pb-2 flex flex-row items-start justify-between space-y-0">
                <div className="w-12 h-12 rounded overflow-hidden bg-muted shrink-0 shadow-sm">
                  {playlist.image ? (
                    <img
                      src={playlist.image}
                      alt={playlist.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">
                      N/A
                    </div>
                  )}
                </div>
                <Checkbox
                  checked={selectedIds.includes(playlist.id)}
                  className="mt-1 ml-2"
                />
              </CardHeader>
              <CardContent>
                <CardTitle
                  className="text-base truncate font-semibold"
                  title={playlist.name}
                >
                  {playlist.name}
                </CardTitle>
                <CardDescription className="text-xs mt-1 truncate">
                  {playlist.total_tracks} músicas • {playlist.owner}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="flex justify-end pt-4 border-t">
        <Button
          size="lg"
          onClick={() => setIsMigrating(true)}
          disabled={!googleConnected || selectedIds.length === 0}
          className="w-full md:w-auto font-bold"
        >
          {googleConnected
            ? `Migrar ${selectedIds.length} Playlists`
            : "Conecte o YouTube primeiro"}
        </Button>
      </div>

      {/* --- MODAL DE PROGRESSO CORRIGIDO --- */}
      <Dialog
        open={isMigrating}
        onOpenChange={(open) => {
          if (!open && isDone) {
            handleCloseModal();
          }
        }}
      >
        {/* CORREÇÃO 2: max-w ajustado e overflow escondido */}
        <DialogContent className="sm:max-w-lg w-full overflow-hidden">
          <DialogHeader>
            <DialogTitle>
              {isDone ? "Processo Concluído" : "Migrando Playlists..."}
            </DialogTitle>
            <DialogDescription>
              {isDone
                ? "Todas as operações foram finalizadas."
                : "Mantenha esta janela aberta enquanto processamos."}
            </DialogDescription>
          </DialogHeader>

          <div className="py-4 space-y-4 w-full">
            <div className="flex justify-between text-sm font-medium">
              <span className="truncate pr-2">{currentAction}</span>
              <span className="shrink-0">{progress}%</span>
            </div>

            <Progress value={progress} className="h-2 w-full" />

            {/* CORREÇÃO 3: Terminal com quebra de linha (break-words) */}
            <div className="h-64 rounded-md bg-slate-950 text-slate-50 p-3 font-mono text-xs overflow-y-auto border border-slate-800 shadow-inner w-full">
              {logs.length === 0 && !isDone && (
                <div className="flex h-full items-center justify-center">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={startMigration}
                    className="gap-2"
                  >
                    <Loader2 className="h-3 w-3 animate-spin" /> Iniciar
                    Processamento
                  </Button>
                </div>
              )}

              <div className="flex flex-col-reverse w-full">
                {logs.map((log, i) => (
                  <div
                    key={i}
                    className="whitespace-pre-wrap wrap-break-word border-b border-slate-900/50 pb-1 mb-1 last:border-0"
                  >
                    {log}
                  </div>
                ))}
              </div>
            </div>

            {isDone && (
              <Alert className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900 w-full">
                <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                <AlertTitle className="text-green-600 dark:text-green-400">
                  Sucesso!
                </AlertTitle>
                <AlertDescription className="text-green-700 dark:text-green-300">
                  Suas playlists foram criadas no YouTube.
                </AlertDescription>
              </Alert>
            )}
          </div>

          {isDone && (
            <Button onClick={handleCloseModal} className="w-full">
              Fechar
            </Button>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
