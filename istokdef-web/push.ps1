# Git Push Script for ISTOKDEF
# Bu script tüm değişiklikleri otomatik olarak commit eder ve GitHub'a yükler.

Param(
    [string]$message = "Güncelleme: $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
)

Write-Host "--- Git Push Islemi Baslatiliyor ---" -ForegroundColor Cyan

# Degisiklikleri ekle
& "C:\Program Files\Git\bin\git.exe" add .

# Commit olustur
& "C:\Program Files\Git\bin\git.exe" commit -m "$message"

# GitHub'a pushla
& "C:\Program Files\Git\bin\git.exe" push origin main

Write-Host "--- Islem Tamamlandi! ---" -ForegroundColor Green
