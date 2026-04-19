@echo off
REM === Script para rodar o BraidVibe localmente ===
REM Requer: Node.js instalado (https://nodejs.org/)

cd /d "%~dp0"

echo ===============================================
echo   BraidVibe - Servidor Local de Desenvolvimento
echo ===============================================
echo.

node --version >nul 2>&1
if errorlevel 1 (
    echo [ERRO] Node.js nao encontrado. Instale em: https://nodejs.org/
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo Instalando dependencias pela primeira vez...
    echo Isso pode levar 1-3 minutos.
    echo.
    call npm install
    if errorlevel 1 (
        echo.
        echo [ERRO] Falha no npm install.
        pause
        exit /b 1
    )
)

echo.
echo Iniciando servidor de desenvolvimento...
echo Acesse: http://localhost:5173
echo (Para parar: pressione Ctrl+C)
echo.
call npm run dev
pause
