import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CheckCircle2,
  ArrowRight,
  Zap,
  Search,
  ListMusic,
  Youtube,
  Music2,
} from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* --- NAVBAR --- */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b sticky top-0 bg-background/80 backdrop-blur-sm z-50">
        <Link className="flex items-center justify-center" href="#">
          {/* Placeholder para Logo */}
          <Music2 className="h-6 w-6 text-primary mr-2" />
          <span className="font-bold text-lg">SyncTunes</span>
        </Link>
        <nav className="ml-auto flex items-center gap-4 sm:gap-6">
          <Link
            className="text-sm font-medium hover:underline underline-offset-4 hidden md:block"
            href="#features"
          >
            Recursos
          </Link>
          <Link
            className="text-sm font-medium hover:underline underline-offset-4 hidden md:block"
            href="#how-it-works"
          >
            Como Funciona
          </Link>
          <ModeToggle />
          <Button asChild>
            <Link href="/">Acessar App</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        {/* --- HERO SECTION --- */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 px-4 md:px-6">
          <div className="container mx-auto flex flex-col items-center text-center space-y-8">
            <div className="space-y-4 max-w-3xl">
              <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-linear-to-r from-green-500 via-primary to-red-500">
                Suas Playlists do Spotify. Agora no YouTube.
              </h1>
              <p className="mx-auto max-w-175 text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Pare de procurar música por música manualmente. Migre suas
                bibliotecas inteiras em segundos, mantendo a ordem original.
                Rápido, fácil e gratuito.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 min-[400px]:flex-row justify-center">
              <Button size="lg" className="font-bold text-md h-12 px-8" asChild>
                <Link href="/">
                  Começar Migração Grátis{" "}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8">
                Ver Demonstração
              </Button>
            </div>

            {/* --- VISUAL MOCKUP HOOK --- */}
            <div className="w-full max-w-5xl mt-12 relative group">
              {/* Efeito de "glow" atrás da imagem */}
              <div className="absolute -inset-1 bg-linear-to-r from-green-500 to-red-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition duration-1000"></div>

              {/* PLACEHOLDER PARA IMAGEM DO DASHBOARD */}
              <div className="relative rounded-2xl border bg-muted/30 shadow-2xl overflow-hidden aspect-video flex items-center justify-center text-muted-foreground">
                <div className="text-center space-y-4">
                  <p className="text-xl font-semibold">
                    [MOCKUP DA TELA DO SEU APP]
                  </p>
                  <p className="text-sm">
                    Tire um print do dashboard com as playlists e coloque aqui
                  </p>
                  <div className="flex justify-center gap-4 opacity-50">
                    <Music2 size={48} className="text-green-500" />
                    <ArrowRight size={32} />
                    <Youtube size={48} className="text-red-500" />
                  </div>
                </div>
                {/* Quando tiver a imagem real, use:
                    <img 
                        src="/dashboard-mockup.png" 
                        alt="Dashboard do App" 
                        className="w-full h-auto object-cover"
                    /> 
                    */}
              </div>
            </div>
          </div>
        </section>

        {/* --- FEATURES SECTION --- */}
        <section
          id="features"
          className="w-full py-12 md:py-24 lg:py-32 bg-muted/50 px-4 md:px-6"
        >
          <div className="container mx-auto space-y-12 text-center">
            <div className="space-y-4">
              <Badge variant="secondary" className="text-primary mb-4">
                RECURSOS
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                Por que usar o SyncTunes?
              </h2>
              <p className="mx-auto max-w-225 text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Desenvolvido para resolver a dor de cabeça de transferir
                milhares de músicas manualmente.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 text-left">
              {/* Feature 1 */}
              <Card className="bg-background/60 backdrop-blur-lg">
                <CardHeader className="pb-2">
                  <Zap className="h-10 w-10 text-yellow-500 mb-2" />
                  <CardTitle>Migração Relâmpago</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Transfira playlists com centenas de músicas em poucos
                    minutos graças ao nosso processamento inteligente em lotes.
                  </CardDescription>
                </CardContent>
              </Card>

              {/* Feature 2 */}
              <Card className="bg-background/60 backdrop-blur-lg">
                <CardHeader className="pb-2">
                  <Search className="h-10 w-10 text-blue-500 mb-2" />
                  <CardTitle>Busca Híbrida Precisa</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Encontramos a versão correta da música (áudio oficial) no
                    YouTube, evitando covers ou versões ao vivo indesejadas.
                  </CardDescription>
                </CardContent>
              </Card>

              {/* Feature 3 */}
              <Card className="bg-background/60 backdrop-blur-lg">
                <CardHeader className="pb-2">
                  <ListMusic className="h-10 w-10 text-green-500 mb-2" />
                  <CardTitle>Ordem Preservada</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    A ordem das faixas que você curou cuidadosamente no Spotify
                    é mantida exatamente igual na nova playlist do YouTube.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* --- HOW IT WORKS SECTION --- */}
        <section
          id="how-it-works"
          className="w-full py-12 md:py-24 lg:py-32 px-4 md:px-6"
        >
          <div className="container mx-auto space-y-12 text-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                Tão simples quanto 1, 2, 3
              </h2>
              <p className="mx-auto max-w-150 text-muted-foreground md:text-xl/relaxed">
                Sem configurações complexas. Apenas conecte e transfira.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {/* Step 1 */}
              <div className="flex flex-col items-center space-y-4 p-4">
                <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center text-primary text-2xl font-bold">
                  1
                </div>
                <h3 className="text-xl font-bold">Conecte suas Contas</h3>
                <p className="text-muted-foreground">
                  Faça login seguro com Spotify para ler sua biblioteca e Google
                  para criar as playlists.
                </p>
              </div>
              {/* Step 2 */}
              <div className="flex flex-col items-center space-y-4 p-4 relative">
                <div className="h-16 w-16 rounded-full flex items-center justify-center text-primary text-2xl font-bold z-10 bg-background border-2 border-primary/20">
                  2
                </div>
                <h3 className="text-xl font-bold">Selecione as Playlists</h3>
                <p className="text-muted-foreground">
                  Nosso dashboard mostra todas as suas playlists. Escolha quais
                  deseja migrar.
                </p>
              </div>
              {/* Step 3 */}
              <div className="flex flex-col items-center space-y-4 p-4">
                <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center text-primary text-2xl font-bold">
                  3
                </div>
                <h3 className="text-xl font-bold">Aguarde a Mágica</h3>
                <p className="text-muted-foreground">
                  Nosso sistema processa tudo em segundo plano e avisa quando
                  sua playlist estiver pronta no YouTube.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* --- FINAL CTA SECTION --- */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground px-4 md:px-6">
          <div className="container mx-auto flex flex-col items-center text-center space-y-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Pronto para mover suas músicas?
            </h2>
            <p className="mx-auto max-w-150 text-primary-foreground/80 md:text-xl">
              Junte-se a milhares de usuários que já economizaram horas de
              trabalho manual. É grátis para começar.
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="font-bold text-md h-12 px-8 text-primary"
              asChild
            >
              <Link href="/">
                Migrar Minhas Playlists Agora{" "}
                <CheckCircle2 className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      {/* --- FOOTER --- */}
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">
          © 2025 SyncTunes. Não afiliado ao Spotify AB ou Google LLC.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Termos de Serviço
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacidade
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Contato
          </Link>
        </nav>
      </footer>
    </div>
  );
}
