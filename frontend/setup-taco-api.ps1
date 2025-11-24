# 🚀 Script de Setup da TACO API para Windows
# Execute este script no PowerShell

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  TACO API - Setup Automático" -ForegroundColor Cyan
Write-Host "  Tabela Brasileira de Composição" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Verificar se o Git está instalado
Write-Host "🔍 Verificando Git..." -ForegroundColor Yellow
$gitInstalled = Get-Command git -ErrorAction SilentlyContinue
if (-not $gitInstalled) {
    Write-Host "❌ Git não encontrado. Por favor, instale o Git primeiro." -ForegroundColor Red
    Write-Host "   Download: https://git-scm.com/download/win" -ForegroundColor Cyan
    pause
    exit 1
}
Write-Host "✅ Git instalado" -ForegroundColor Green

# Verificar se o Bun está instalado
Write-Host "🔍 Verificando Bun..." -ForegroundColor Yellow
$bunInstalled = Get-Command bun -ErrorAction SilentlyContinue
if (-not $bunInstalled) {
    Write-Host "⚠️  Bun não encontrado. Instalando..." -ForegroundColor Yellow
    try {
        Invoke-Expression (Invoke-WebRequest -Uri "https://bun.sh/install" -UseBasicParsing).Content
        Write-Host "✅ Bun instalado com sucesso!" -ForegroundColor Green
        Write-Host "   Por favor, reinicie o PowerShell e execute este script novamente." -ForegroundColor Cyan
        pause
        exit 0
    } catch {
        Write-Host "❌ Erro ao instalar Bun. Instale manualmente:" -ForegroundColor Red
        Write-Host "   powershell -c `"irm bun.sh/install.ps1 | iex`"" -ForegroundColor Cyan
        pause
        exit 1
    }
}
Write-Host "✅ Bun instalado" -ForegroundColor Green

# Definir pasta de projetos
$projectsPath = "C:\Projetos"
$tacoPath = "$projectsPath\taco-api"

# Criar pasta de projetos se não existir
if (-not (Test-Path $projectsPath)) {
    Write-Host "📁 Criando pasta $projectsPath..." -ForegroundColor Yellow
    New-Item -ItemType Directory -Path $projectsPath | Out-Null
    Write-Host "✅ Pasta criada" -ForegroundColor Green
}

# Verificar se o repositório já existe
if (Test-Path $tacoPath) {
    Write-Host "⚠️  TACO API já existe em $tacoPath" -ForegroundColor Yellow
    $response = Read-Host "Deseja reinstalar? (S/N)"
    if ($response -eq "S" -or $response -eq "s") {
        Write-Host "🗑️  Removendo pasta antiga..." -ForegroundColor Yellow
        Remove-Item -Path $tacoPath -Recurse -Force
        Write-Host "✅ Pasta removida" -ForegroundColor Green
    } else {
        Write-Host "⏭️  Pulando clone..." -ForegroundColor Yellow
        Set-Location $tacoPath
    }
} else {
    # Clonar repositório
    Write-Host "📦 Clonando repositório TACO API..." -ForegroundColor Yellow
    Set-Location $projectsPath
    git clone https://github.com/lvieirajr/taco-api.git
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Erro ao clonar repositório" -ForegroundColor Red
        pause
        exit 1
    }
    
    Write-Host "✅ Repositório clonado" -ForegroundColor Green
    Set-Location $tacoPath
}

# Instalar dependências
Write-Host "📥 Instalando dependências..." -ForegroundColor Yellow
bun install

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Erro ao instalar dependências" -ForegroundColor Red
    pause
    exit 1
}

Write-Host "✅ Dependências instaladas" -ForegroundColor Green
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  ✅ INSTALAÇÃO CONCLUÍDA!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Para iniciar o servidor, execute:" -ForegroundColor Yellow
Write-Host "  cd $tacoPath" -ForegroundColor Cyan
Write-Host "  bun run dev --filter=taco-api" -ForegroundColor Cyan
Write-Host ""
Write-Host "Ou execute este comando agora:" -ForegroundColor Yellow
$startNow = Read-Host "Deseja iniciar o servidor agora? (S/N)"

if ($startNow -eq "S" -or $startNow -eq "s") {
    Write-Host ""
    Write-Host "🚀 Iniciando servidor TACO API..." -ForegroundColor Green
    Write-Host "   Servidor rodará em: http://localhost:4000/graphql" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "⚠️  Para parar o servidor, pressione CTRL+C" -ForegroundColor Yellow
    Write-Host ""
    Start-Sleep -Seconds 2
    
    bun run dev --filter=taco-api
} else {
    Write-Host ""
    Write-Host "✅ Setup concluído! Execute o comando acima quando quiser iniciar o servidor." -ForegroundColor Green
    Write-Host ""
    pause
}
