#!/usr/bin/env powershell
# Start both Spring Boot services

Write-Host "🚀 Starting UserService on port 8081..." -ForegroundColor Cyan
Start-Process -NoNewWindow -FilePath "java" -ArgumentList "-jar", "d:\SpringBootJournalApp\UserService\target\UserService-0.0.1-SNAPSHOT.jar"
Start-Sleep -Seconds 3

Write-Host "🚀 Starting JourneyService on port 8082..." -ForegroundColor Cyan
Start-Process -NoNewWindow -FilePath "java" -ArgumentList "-jar", "d:\SpringBootJournalApp\JourneyyService\target\JourneyService-0.0.1-SNAPSHOT.jar"
Start-Sleep -Seconds 3

Write-Host "✅ Both services started!" -ForegroundColor Green
Write-Host ""
Write-Host "Frontend running at: http://localhost:3001" -ForegroundColor Yellow
Write-Host "UserService API: http://localhost:8081" -ForegroundColor Yellow
Write-Host "JourneyService API: http://localhost:8082" -ForegroundColor Yellow
