@echo off
cd /d %~dp0
start http://localhost:4321/
powershell -ExecutionPolicy Bypass -File build.ps1 -Serve

