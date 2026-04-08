@echo off
echo --- GitHub'a Yukleniyor ---
"C:\Program Files\Git\bin\git.exe" add .
set /p msg="Commit mesaji girin (Bos birakirsaniz tarih kullanilir): "
if "%msg%"=="" set msg="Guncelleme: %date% %time%"
"C:\Program Files\Git\bin\git.exe" commit -m "%msg%"
"C:\Program Files\Git\bin\git.exe" push origin main
echo --- Islem Tamam! ---
pause
