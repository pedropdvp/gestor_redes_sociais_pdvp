@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Instala primeiro o Node.js LTS com npm.
 pause
 exit /b 2
)
echo Esta tarefa testa o painel com Playwright e usa o Edge instalado no Windows.
echo Se faltarem ferramentas, instala Playwright por npm em artifacts\ferramentas-painel
echo e, se necessario, descarrega Chromium. O teste de colagem usa a area de transferencia.
choice /C SN /N /M "Continuar? [S/N] "
if errorlevel 2 exit /b 1
node qa\validar-dashboard.cjs --instalar
set "rc=%ERRORLEVEL%"
if exist "artifacts\relatorio-painel\index.html" echo Consulta artifacts\relatorio-painel\index.html e confirma a data do resultado.
if not "%rc%"=="0" echo A validacao terminou com falhas ou bloqueios. Consulta as mensagens acima.
pause
exit /b %rc%
