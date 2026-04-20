@echo off
echo ========================================
echo   Golden Gallery - Copiar Imagenes
echo ========================================
echo.

set SRC=..\material audivisual
set DST=public\products

if not exist "%DST%" mkdir "%DST%"

copy "%SRC%\photo_5086942532649815462_y.jpg" "%DST%\anillo-topacio-azul.jpg"
copy "%SRC%\photo_5086942532649815463_y.jpg" "%DST%\anillo-filigrana-diamante.jpg"
copy "%SRC%\photo_5086942532649815464_y.jpg" "%DST%\anillo-cintillo-brillantes.jpg"
copy "%SRC%\photo_5086942532649815465_y.jpg" "%DST%\anillo-corazon-aguamarina.jpg"
copy "%SRC%\photo_5086942532649815466_y.jpg" "%DST%\anillo-cintillo-rosa.jpg"
copy "%SRC%\photo_5086942532649815467_y.jpg" "%DST%\anillo-corazon-abierto.jpg"
copy "%SRC%\photo_5086942532649815468_y.jpg" "%DST%\anillo-onda-triple.jpg"
copy "%SRC%\photo_5086942532649815469_y.jpg" "%DST%\anillo-cinco-brillantes.jpg"
copy "%SRC%\photo_5086942532649815470_y.jpg" "%DST%\anillo-princesa-pave.jpg"
copy "%SRC%\photo_5086942532649815471_y.jpg" "%DST%\anillo-solitario-trenzado.jpg"
copy "%SRC%\photo_5086942532649815472_y.jpg" "%DST%\anillo-baguette-rosa.jpg"
copy "%SRC%\photo_5086942532649815473_y.jpg" "%DST%\anillo-solitario-envolvente.jpg"

echo.
echo ========================================
echo   12 imagenes copiadas exitosamente!
echo ========================================
pause
