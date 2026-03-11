@echo off
title Sports E-Commerce - Starting...
echo.
echo =======================================================
echo     SPORTS E-COMMERCE APP - DEFINITIVE LAUNCHER
echo =======================================================
echo.

SET "JAVA_HOME=c:\Program Files\Java\jdk-23"
SET "MAVEN_HOME=c:\Program Files\NetBeans-23\netbeans\java\maven"
SET "PATH=%JAVA_HOME%\bin;%MAVEN_HOME%\bin;%PATH%"

echo [1/4] Killing all existing Java and Maven processes...
taskkill /F /IM java.exe /T >nul 2>&1
taskkill /F /IM mvn.exe /T >nul 2>&1
taskkill /F /IM mvnd.exe /T >nul 2>&1
timeout /t 3 /nobreak >nul

echo [2/4] Verifying Java and Maven are ready...
java -version 2>&1 | findstr /i "version" >nul && echo   Java: OK || echo   ERROR: Java not found!
mvn -version 2>&1 | findstr /i "Apache Maven" >nul && echo   Maven: OK || echo   ERROR: Maven not found!

echo [3/4] Starting Backend on port 8081...
start "BACKEND - Spring Boot (port 8081)" cmd /k "cd /d "%~dp0backend" && mvn spring-boot:run -Dspring-boot.run.jvmArguments="-Dserver.port=8081""

echo [4/4] Waiting for backend to be ready...
:check_api
curl -s http://localhost:8081/api/categories >nul 2>&1
if errorlevel 1 (
    echo   Still waiting for API...
    timeout /t 2 /nobreak >nul
    goto check_api
)
echo   Backend is ready!

echo Starting Frontend...
start "FRONTEND - React (port 5173)" cmd /k "cd /d "%~dp0frontend" && npm run dev"

echo Opening website...
timeout /t 3 /nobreak >nul
start http://localhost:5173

echo.
echo =======================================================
echo   SUCCESS! Application is live.
echo   Backend API : http://localhost:8081/api/categories
echo   Frontend    : http://localhost:5173
echo =======================================================
echo.
echo NOTE: Keep the terminal windows open while using the app.
pause
