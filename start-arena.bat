@echo off
cd /d "%~dp0"
echo Starting Demon Arena Club (port 4476)...
start "" "http://127.0.0.1:4476/web/arena.html"
node m0/tools/arena/server.mjs --port 4476
pause
