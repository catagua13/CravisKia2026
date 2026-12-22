@echo off
rem Abre CRAVIS 1600 para todos los equipos de tu red. Deja esta ventana abierta; Ctrl+C la detiene.
title CRAVIS 1600 en la red
cd /d "%~dp0"
node servidor.js
echo.
echo El servidor se detuvo.
pause
