# Neon Coast — GTA VI

Companion pessoal para GTA VI: missões por capítulo com dicas, mapa ilustrado de Leonida, 103 oportunidades de roubo com planeador de rotas, checklist de 100% e progresso sincronizado entre aparelhos.

Site estático (HTML + JS, sem build). Instala-se no telemóvel como app (PWA).

## Publicar na Vercel
1. Em vercel.com → **Add New → Project**, importa este repositório.
2. Framework preset: **Other**. Sem build command, output directory `./`.
3. Deploy.

## Sincronização (opcional)
Sem configuração, o progresso fica guardado só no aparelho (localStorage).

1. Cria um projeto em supabase.com.
2. **SQL Editor** → corre `supabase/schema.sql`.
3. **Authentication → URL Configuration**: em *Site URL* e *Redirect URLs* põe o endereço da Vercel (ex. `https://neon-coast.vercel.app`).
4. **Project Settings → API**: copia o *Project URL* e a chave *anon public* para `config.js`.
5. Commit e push. Na app, toca em "Só neste aparelho" ao lado do título, escreve o email e abre o link que recebes, em cada aparelho.

A chave anon é pública por natureza; os dados ficam protegidos pelas políticas RLS do `schema.sql` (cada pessoa só lê e escreve a sua linha).

## Instalar no telemóvel
- iPhone (Safari): Partilhar → **Adicionar ao ecrã principal**.
- Android (Chrome): menu → **Instalar app**.

## Ficheiros
- `index.html` — app (listas, ficha da missão, roubos, 100%)
- `map.js` — mapa SVG de Leonida, clusters, rota
- `sync.js` + `config.js` — login por email e sincronização Supabase
- `gta6-missoes.json`, `roubos.json`, `cem.json` — dados
- `sw.js`, `manifest.webmanifest`, `icons/` — PWA

Quando alterares ficheiros, sobe a versão em `sw.js` (`neon-coast-v1` → `v2`) para os telemóveis apanharem a nova versão.

Posições no mapa são aproximadas e podem ser ajustadas no modo de edição (lápis).
