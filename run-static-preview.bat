@echo off
cd /d "%~dp0static-preview"
py -m http.server 8080
pause
