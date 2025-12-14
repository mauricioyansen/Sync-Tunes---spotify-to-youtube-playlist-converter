# 🎵 Spotify to YouTube Migrator (SyncTunes)

> Uma aplicação Fullstack moderna para transferir suas playlists do Spotify para o YouTube automaticamente, preservando a ordem das músicas e economizando horas de trabalho manual.

![Project Status](https://img.shields.io/badge/status-MVP%20Complete-green)
![Tech Stack](https://img.shields.io/badge/stack-Next.js%2015%20|%20Tailwind%20|%20Shadcn-blue)

## 🎯 O Problema & A Solução

**O Problema:** Migrar de plataforma de streaming é doloroso. Mover uma playlist de 200 músicas manualmente exige pesquisar cada faixa, encontrar a versão oficial e adicionar à nova playlist. Isso leva horas.

**A Solução:** Este app automatiza todo o fluxo.

1.  Conecta com sua conta Spotify para ler suas playlists.
2.  Usa uma **busca híbrida inteligente** para encontrar o áudio oficial no YouTube.
3.  Cria a playlist no sua conta do YouTube e adiciona os vídeos na ordem correta.
4.  Tudo isso em segundo plano, contornando limitações de tempo de execução (timeouts) e cotas de API.

---

## ✨ Funcionalidades Principais

- **Autenticação Dupla (OAuth2):** Login seguro via Spotify e Google/YouTube.
- **Busca Híbrida Inteligente:** Combina _Scraping_ (para economizar cota e achar IDs) com a _API Oficial_ (para criar playlists de forma segura).
- **Processamento em Lotes (Batching):** O Frontend orquestra a migração em pequenos blocos (chunks), permitindo processar playlists gigantes sem sofrer _timeout_ em hospedagens Serverless (como Vercel).
- **Interface Moderna:** Construído com Shadcn UI, Tailwind CSS v4 e suporte nativo a **Dark Mode**.
- **Logs em Tempo Real:** Um terminal visual mostra exatamente o que está acontecendo (músicas encontradas, erros, progresso).

---

## 🛠️ Tecnologias Utilizadas

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Estilização:** [Tailwind CSS](https://tailwindcss.com/) & [Shadcn UI](https://ui.shadcn.com/)
- **APIs:**
  - [Spotify Web API Node](https://github.com/thelinmichael/spotify-web-api-node)
  - [Google APIs Node.js Client](https://github.com/googleapis/google-api-nodejs-client)
  - [yt-search](https://github.com/talmuth/yt-search) (Scraping de busca)
- **Gerenciamento de Estado/Cookies:** Cookies HTTP-Only para segurança dos tokens.

---

## 🚀 Como Executar Localmente

### Pré-requisitos

Antes de começar, você precisa configurar as credenciais nas plataformas de desenvolvedor:

1.  **Node.js** (Versão 18 ou superior).
2.  **Spotify for Developers:**
    - Crie um app em [developer.spotify.com](https://developer.spotify.com/).
    - Configure a Redirect URI para: `http://127.0.0.1:3000/api/auth/spotify/callback`
3.  **Google Cloud Console:**
    - Crie um projeto em [console.cloud.google.com](https://console.cloud.google.com/).
    - Ative a **YouTube Data API v3**.
    - Configure a tela de permissão OAuth (adicione seu e-mail como Test User).
    - Crie credenciais OAuth e configure a Redirect URI para: `http://127.0.0.1:3000/api/auth/google/callback`

### Instalação

1.  **Clone o repositório:**

    ```bash
    git clone [https://github.com/seu-usuario/spotify-to-youtube.git](https://github.com/seu-usuario/spotify-to-youtube.git)
    cd spotify-to-youtube
    ```

2.  **Instale as dependências:**

    ```bash
    npm install
    ```

3.  **Configure as Variáveis de Ambiente:**
    Crie um arquivo `.env.local` na raiz do projeto e preencha com suas chaves:

    ```env
    # URL Base (Use 127.0.0.1 para evitar problemas com Cookies)
    NEXT_PUBLIC_BASE_URL=[http://127.0.0.1:3000](http://127.0.0.1:3000)

    # Spotify
    SPOTIFY_CLIENT_ID=seu_client_id_aqui
    SPOTIFY_CLIENT_SECRET=seu_client_secret_aqui
    SPOTIFY_REDIRECT_URI=[http://127.0.0.1:3000/api/auth/spotify/callback](http://127.0.0.1:3000/api/auth/spotify/callback)

    # Google / YouTube
    GOOGLE_CLIENT_ID=seu_client_id_aqui
    GOOGLE_CLIENT_SECRET=seu_client_secret_aqui
    GOOGLE_REDIRECT_URI=[http://127.0.0.1:3000/api/auth/google/callback](http://127.0.0.1:3000/api/auth/google/callback)

    # Segurança (Cookie) - Digite qualquer string aleatória
    COOKIE_SECRET=segredo-super-secreto-local
    ```

4.  **Execute o projeto:**

    ```bash
    npm run dev
    ```

5.  **Acesse:**
    Abra o navegador em **`http://127.0.0.1:3000`**.
    > **Nota:** É importante usar `127.0.0.1` ao invés de `localhost` para que os cookies de autenticação sejam gravados corretamente entre os redirecionamentos das APIs.

---

## 📖 Como Usar

1.  **Tela Inicial:** Clique em "Entrar com Spotify".
2.  **Dashboard:** Você verá todas as suas playlists.
3.  **Conectar YouTube:** No canto superior direito, clique no botão vermelho para conectar sua conta do Google/YouTube.
4.  **Seleção:** Marque as caixas das playlists que deseja migrar.
5.  **Migrar:** Clique no botão "Migrar".
6.  **Aguarde:** Uma janela se abrirá mostrando o progresso. Mantenha essa janela aberta até ver a mensagem de "Sucesso".

---

## ⚠️ Limitações Conhecidas (API Quotas)

O YouTube possui uma cota diária de uso da API (10.000 unidades/dia para contas gratuitas).

- Este projeto utiliza uma estratégia híbrida para maximizar essa cota, permitindo migrar aproximadamente **~150 a 200 músicas por dia** (dependendo da validação do YouTube).
- Se a cota estourar, o app retornará erro 403 e você deverá esperar até o dia seguinte (reset da cota do Google).

---

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença [MIT](LICENSE).
