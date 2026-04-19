# Guia de Deploy do BraidVibe

Este guia assume que o repositório GitHub `https://github.com/drodoval/braidvibe` já existe (vazio).

## Opção 1 (RECOMENDADA): Upload pelo site do GitHub + Vercel Import

É a mais simples, não precisa instalar nada.

### Passo 1 — Enviar os arquivos ao GitHub (via navegador)

1. Abra `https://github.com/drodoval/braidvibe` no navegador
2. Clique no link **"uploading an existing file"** (na caixinha azul "Quick setup")
3. Abra outra janela do Explorador de Arquivos em `C:\Users\danie\OneDrive\Daniel\BraidVibe`
4. Selecione TODOS os arquivos e pastas (exceto `BraidVibeApp.original.backup.jsx` — opcional) e arraste para a página do GitHub
   - Certifique-se de incluir a pasta `src` inteira
5. Na parte de baixo da página, em "Commit changes":
   - Mensagem: `Initial project scaffolding (Vite + React + Tailwind)`
   - Mantenha "Commit directly to the main branch"
6. Clique em **"Commit changes"**
7. Pronto — o repositório vai encher com os arquivos do projeto

### Passo 2 — Deploy na Vercel

1. Abra `https://vercel.com/new` no navegador
2. Se pedir para entrar: clique em **"Continue with GitHub"** (mesma conta `drodoval`)
3. Autorize o Vercel a acessar seu GitHub
4. Na lista de repositórios, encontre `braidvibe` e clique em **"Import"**
5. Na tela de configuração:
   - **Framework Preset:** "Vite" (já vem selecionado sozinho)
   - **Build Command:** `npm run build` (já vem preenchido)
   - **Output Directory:** `dist` (já vem preenchido)
   - Pode deixar tudo como está
6. Clique em **"Deploy"**
7. Aguarde 1-2 minutos — a Vercel vai rodar `npm install` e `npm run build`
8. Quando terminar, sua URL aparece (algo como `https://braidvibe.vercel.app` ou `https://braidvibe-drodoval.vercel.app`)

Pronto! De agora em diante, todo commit que você fizer no GitHub vai gerar um novo deploy automaticamente.

---

## Opção 2: Usar linha de comando (se tiver Git instalado)

Se você tem Git no seu PC, basta clicar duas vezes no arquivo `push-to-github.bat` que está nesta pasta.

Depois siga o Passo 2 da Opção 1 pra deployar na Vercel.

---

## Rodar localmente antes do deploy (opcional)

Se quiser testar o app no seu PC antes de subir:

1. Instale o Node.js: `https://nodejs.org` (versão LTS)
2. Clique duas vezes em `start-local.bat` (na pasta do projeto)
3. Abra no navegador: `http://localhost:5173`

---

## Em caso de erro no deploy da Vercel

O erro mais comum é "dependency not found". Se isso acontecer, abra o Settings do projeto na Vercel → "Build & Output Settings" → confirme:

- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`
