import time
import pyautogui

INTERVALO_SEGUNDOS = 60
MOVIMIENTO_PIXELES = 10

print("Script iniciado. Presiona CTRL + C para detenerlo.")

try:
    while True:
        x, y = pyautogui.position()

        pyautogui.moveTo(x + MOVIMIENTO_PIXELES, y, duration=0.2)
        pyautogui.moveTo(x, y, duration=0.2)

        print("Mouse movido. Esperando 2 minutos...")
        time.sleep(INTERVALO_SEGUNDOS)

except KeyboardInterrupt:
    print("Script detenido.")