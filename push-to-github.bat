@echo off
REM === Script para enviar o projeto ao GitHub ===
REM Requer: Git instalado (https://git-scm.com/)

cd /d "%~dp0"

echo ===============================================
echo   BraidVibe - Push para GitHub
echo ===============================================
echo.

git --version >nul 2>&1
if errorlevel 1 (
    echo [ERRO] Git nao encontrado. Instale em: https://git-scm.com/download/win
    pause
    exit /b 1
)

if not exist ".git" (
    echo Inicializando repositorio git local...
    git init
    git branch -M main
    git remote add origin https://github.com/drodoval/braidvibe.git
)

echo.
echo Adicionando arquivos...
git add .
git reset -- BraidVibeApp.original.backup.jsx 2>nul

echo.
echo Criando commit...
git commit -m "Initial project scaffolding (Vite + React + Tailwind)"

echo.
echo Enviando para o GitHub...
echo (Se pedir login, use seu usuario drodoval e um Personal Access Token como senha)
echo Como criar o token: https://github.com/settings/tokens/new  (marque o escopo "repo")
echo.
git push -u origin main

echo.
echo ===============================================
echo   Pronto! Agora vai em https://vercel.com/new
echo   e importe o repositorio braidvibe.
echo ===============================================
pause
