<p align="center">
  <img src="public/bees/rainha.png" alt="Abelha Rainha da Colmeia" width="160">
</p>

<h1 align="center">Colmeia</h1>

<p align="center">A sua empresa tocada por uma equipe de abelhinhas de IA. Elas trabalham, você decide.</p>

<p align="center">
  <img src="public/bees/exploradora.png" alt="Abelha Exploradora" width="72">
  <img src="public/bees/atendimento.png" alt="Abelha Atendimento" width="72">
  <img src="public/bees/vendas.png" alt="Abelha Vendas" width="72">
  <img src="public/bees/financeiro.png" alt="Abelha Financeiro" width="72">
  <img src="public/bees/operacoes.png" alt="Abelha Operações" width="72">
  <img src="public/bees/seguranca.png" alt="Abelha Segurança" width="72">
  <img src="public/bees/rh.png" alt="Abelha RH" width="72">
</p>

> A Colmeia é construída sobre a **[Central](https://github.com/matheusmongarde/central)**, projeto aberto de **Matheus Mongarde** sob licença MIT. A base funcional é a da Central — as chefes viraram as abelhinhas da Colmeia. Crédito e licença completos em [LICENSE](LICENSE).

## O que é

Você conecta a sua empresa e uma equipe de 7 abelhinhas passa a trabalhar nela. Tudo o que elas fazem chega em **Decisões**: você aprova, pede ajuste ou passa. Nada sai sem você.

| Abelhinha | Cuida de | Exemplos |
| --- | --- | --- |
| **Abelha Exploradora** | Presença | Acha a empresa no Google Maps, compara a nota e as avaliações com os vizinhos |
| **Abelha Atendimento** | Redes | Plano do mês, legenda, carrossel, roteiro de Reels/TikTok/Shorts, YouTube, stories, respostas |
| **Abelha Vendas** | Vendas | Prospecção, conversa no WhatsApp, objeções, follow-up, proposta, contrato, página de vendas |
| **Abelha Financeiro** | Estratégia | Avaliar ideia, concorrentes, oferta, preço, lançamento, marca, marketing, conta do lucro |
| **Abelha Operações** | Operação | Lê os números do mês e aponta o que mudou |
| **Abelha Rainha** | Diretoria | Escolhe a ação da semana e afina os seus pedidos |
| **Abelha Segurança** | Bastidor | Tira a cara de IA e confere os fatos antes de você ver |

A oitava abelhinha, **RH** (`public/bees/rh.png`), fica reservada para um futuro departamento de pessoas.

E ainda:

- **Estúdio de redes**: cronograma do mês, carrosséis com a sua marca, roteiros, referências e as versões de cada peça.
- **Buffer**: peça aprovada e com data no cronograma vai para a fila do Buffer e sai no dia e na hora.
- **Contas das redes**: perfil, seguidores e cada post aberto com as métricas dele contra a média da conta. Vídeo do YouTube abre no player.
- **Sem API das redes**: o seu agente (OpenClaw, Hermes, Claude Code, Codex, um bot do Grok ou do n8n) lê os seus perfis e manda para a Colmeia por uma chave. A tela de Conexões já traz o texto pronto para colar nele.
- **38 skills em português**, para negócio brasileiro (WhatsApp, Pix, MEI, Simples). Ficam na pasta `skills/`: dá para ler e editar.
- **Atualizações**: versão nova da Colmeia, projetos novos e skills novas para instalar com um clique.
- **API e MCP**: tudo o que a tela faz, o seu agente faz por `/api/conta/v1` ou pelo MCP.
- **Projeto aberto**: a seção equivalente ao "pedágio" da Central — estrela na Colmeia, força para a Central original e a licença.

Nada de chave nossa aqui dentro. A IA roda na **sua** chave (Claude, GPT, Gemini, DeepSeek, Grok ou OpenRouter), cobrada direto pelo provedor. As chaves ficam cifradas no seu banco.

## Começar em 3 comandos

Precisa do [Node.js 20.19+](https://nodejs.org) (Mac, Windows ou Linux).

```bash
git clone https://github.com/rhenanteix/colmeia.git
cd colmeia
npm install
npm run setup     # escolhe o banco, gera o .env e instala o serviço da Exploradora
npm run tudo      # sobe a Colmeia + o serviço da Exploradora (Google Maps)
```

Abra **http://localhost:3000**. A primeira tela cria a sua conta (nome, empresa, e-mail e senha). Depois vêm, um por vez, a chave de IA e as redes, a sua empresa (a Exploradora acha ela no Google Maps e preenche a ficha) e o Buffer. **Todo passo tem "pular por agora"**: dá para ligar depois em Conexões.

> Sem paciência? `npm install && npm run dev` já funciona com banco local, sem setup nenhum.

## Banco de dados

| Onde roda | Banco | `DATABASE_URL` |
| --- | --- | --- |
| Seu computador, VPS | SQLite (arquivo em `dados/`) | `file:./dados/colmeia.db` |
| Vercel, ou quer na nuvem | Postgres (Supabase, Neon…) | `postgresql://usuario:senha@host:5432/postgres` |

Trocou a URL? Rode `npm run db` (gera o cliente e cria as tabelas). As imagens (slides, fotos da marca) também ficam no banco, então funcionam igual em qualquer lugar.

## Conexões

| O quê | Para quê | Onde pega |
| --- | --- | --- |
| Chave de IA | As abelhinhas trabalham | Claude, OpenAI, Gemini, DeepSeek, xAI ou OpenRouter (um clique) |
| Redes pela API | Métricas completas (alcance, salvamentos, retenção) | Instagram, YouTube, LinkedIn, X e Perfil da Empresa no Google, com guia passo a passo na tela |
| Redes pelo agente | Dados públicos sem API (seguidores, posts, curtidas) | Uma chave com o escopo **Redes** em Conexões › API e MCP |
| Buffer | Publicar sozinho no horário | [publish.buffer.com/settings/api](https://publish.buffer.com/settings/api) |
| Exploradora (Maps) | Achar a empresa e os vizinhos no Google Maps | Já vem junto (`servicos/rastro`) |
| E-mail | Link de "esqueci a senha" | [Resend](https://resend.com/api-keys). Sem ele, o link aparece no terminal |

O Buffer baixa as imagens da sua Colmeia pelo link. Por isso ele só publica imagem com a Colmeia num endereço público (VPS ou Vercel). No seu computador, o texto vai e a imagem você sobe no app do Buffer.

## Seu agente na Colmeia

Em **Conexões › API e MCP**, crie uma chave e escolha o que ela pode fazer:

| Escopo | O agente pode |
| --- | --- |
| Ler | Ler decisões, entregas e execuções |
| Decidir | Aprovar, passar ou pedir ajuste |
| Pedir | Pedir trabalho a uma abelhinha |
| Redes | Mandar perfil, seguidores e posts de qualquer rede (`POST /redes`) |
| Números | Informar os números do mês (`POST /numeros`) |
| Publicar | Ler a fila de peças aprovadas e marcar o que publicou (`GET /publicar`) |

```bash
curl http://localhost:3000/api/conta/v1 -H "Authorization: Bearer col_..."
```

No Claude Code: `claude mcp add --transport http colmeia http://localhost:3000/api/conta/mcp --header "Authorization: Bearer col_..."`.

## Skills

Os manuais que as abelhinhas leem ficam em `skills/<área>/<skill>/SKILL.md`:

```
skills/
  redes/        11 skills da Abelha Atendimento (servem Instagram, TikTok, YouTube, LinkedIn e X)
  vendas/       proposta, contrato, funil, agenda
  prospeccao/   as 8 da skill-prospeccao
  chicote/      a página de vendas
  estrategia/   8 skills da Abelha Financeiro
  operacao/     conta do lucro, operação do dia, plano de negócio
  bastidor/     afinar pedido, checar fatos, tirar cara de IA
```

Edite à vontade: a abelhinha lê o arquivo na hora. Skills novas chegam em **Atualizações** (o catálogo é o `catalogo.json` deste repositório).

## Subir em produção

### VPS (Ubuntu/Debian)

```bash
npm install && npm run setup     # o endereço público é o seu domínio
npm run build
npm i -g pm2 && pm2 start ecosystem.config.cjs && pm2 save
```

Na VPS, o botão **Atualizar** da tela de Atualizações faz `git pull`, instala, atualiza o banco, refaz o build e reinicia pelo PM2.

### Docker

```bash
npm run setup          # só para gerar o .env com os tokens
docker compose up -d
```

### Vercel

1. Faça um fork deste repositório e importe na Vercel.
2. Crie as variáveis `DATABASE_URL` (Postgres: Supabase ou Neon), `APP_SECRET` (32+ caracteres aleatórios) e `APP_URL` (o endereço do projeto).
3. Deploy. Para atualizar depois: **Sync fork** no GitHub e a Vercel publica sozinha.

O serviço da Exploradora precisa de um navegador de verdade, então não roda na Vercel: suba ele numa VPS (`servicos/rastro`) e aponte em Conexões, ou use a chave reserva da Google Places API.

## Esqueci a senha

Sem e-mail configurado, o link aparece no terminal onde a Colmeia roda. Ou:

```bash
npm run senha
```

## Notas de implementação

- A rota interna do painel segue `/central` e os ids internos das abelhinhas seguem os da base (`rastro`, `pauta`, `trato`, `conselho`, `rotina`, `norte`, `revisor`), para não quebrar banco, CSS nem integrações. Na tela, é tudo Colmeia e abelhinhas.
- As chaves da API da conta usam o prefixo `col_`.
- O banco SQLite local é `dados/colmeia.db`.
- A tela de Atualizações lê o `catalogo.json` de `rhenanteix/colmeia` (branch `master`); dá para trocar com a variável `COLMEIA_REPO`.

## Licença

MIT. Use, mude e venda como quiser, mantendo os avisos de copyright.

- Copyright (c) 2026 **Matheus Mongarde** — [Central](https://github.com/matheusmongarde/central), projeto original.
- Copyright (c) 2026 **rhenanteix** — Colmeia.

## Bugs e PRs

Achou um bug ou um problema? Abra uma [issue](../../issues) contando o que aconteceu e como reproduzir.
