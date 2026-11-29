# ⚔️ BRMatched! — A Batalha de Mitos (Beta 3.0 • Londres Meia-Noite)

Site oficial e hub de downloads gratuitos para Windows PC do **BRMatched** — jogo brasileiro **100% gratuito** de **Deck-Building com Tabuleiro (Sistema DBT)** com artes em estilo *graphic novel* e baralhos assimétricos em português.

🌐 **Site oficial no ar:** https://brmatched.github.io/

## 🚀 O que está incluído no Beta 3.0 — Londres Meia-Noite

- **Landing Page estilo HQ (`/`)**:
  - **Destaque imediato de download gratuito** para Windows PC (`BAIXAR GRÁTIS • v3.0-beta`) e galeria interativa com os **10 heróis jogáveis** do Beta 3.0.
  - **Catálogo Padronizado dos 10 Lutadores** (com filtro por coleção e ficha tática completa + baralho de 30 cartas em PT-BR para cada um):
    - **Londres Meia-Noite (Beta 3.0):** *Sherlock Holmes* (Dr. Watson), *Drácula* (3 Irmãs), *Homem Invisível* (3 Névoas) e *Jekyll & Hyde* (Transformação 3D).
    - **Robin Hood vs Pé-Grande (Beta 2.0):** *Pé-Grande* (Jackalope) e *Robin Hood* (4 Foras-da-Lei).
    - **Batalha das Lendas Vol. 1:** *Medusa* (3 Harpias), *Rei Arthur* (Merlin), *Alice* (Jabberwock) e *Sinbad* (Carregador).
  - **6 Arenas Ilustradas:** *Soho*, *Mansão Baskerville* (com 4 Passagens Secretas), *Floresta de Sherwood*, *Yukon*, *Marmoreal* e *Sarpedon*.
  - **Notícias & Roadmap** (com prévias do futuro **Beta 4.0**: *Beowulf*, *Chapeuzinho Vermelho* e *Arena Heorot*).
  - **Regras em 3 Ações + Anatomia das Cartas** (`Ataque`, `Defesa`, `Versátil`, `Estratagema`) e requisitos do sistema.
- **Central de Downloads Windows (`/downloads`)**: Destaque da build mais recente (`v3.0-beta`), contador de downloads, checksum SHA-256 copiável, guia de instalação segura (código aberto GPL-3.0) e histórico filtrável.
- **Login & Cadastro Reais (`/login`, `/cadastro`)**: Autenticação com `scrypt` + token assinado (HMAC-SHA256) e banco local **SQLite** (`server/brmatched.db`).
- **Área de Membros & Painel Dev (`/dashboard`)**:
  - Cartão de Duelista personalizável (cor do avatar e Lutador Favorito).
  - Mural da Comunidade para enviar sugestões, balanceamentos e reportar bugs.
  - **Painel Dev / Upload (Admin)**: upload real de `.exe` / `.zip` (até 2 GB) com cálculo automático de tamanho e SHA-256 + publicação de novos Devlogs.

## 🔐 Contas Pré-Cadastradas

| Perfil | E-mail | Senha |
| --- | --- | --- |
| **Criador / Admin** | `admin@brmatched.com` | `admin123` |
| **Duelista / Membro** | `jogador@brmatched.com` | `player123` |

## 🛠️ Como Rodar

```bash
npm.cmd run dev     # Modo desenvolvimento (API 3001 + Vite 5173)
# ou
npm.cmd run build
npm.cmd start       # Tudo servido em http://localhost:3001
```
