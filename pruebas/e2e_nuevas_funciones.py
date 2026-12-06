"""Pruebas de las funciones de la versión 2.2: práctica libre, gráfico, biblioteca y evaluación de pares.
Uso: python3 pruebas/e2e_nuevas_funciones.py  (desde la raíz del repositorio)
"""
import asyncio, os
from playwright.async_api import async_playwright

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
URL = "file://" + os.path.join(RAIZ, "index.html")

async def responder_correcto(pg, n=3):
    for _ in range(n):
        correcta = await pg.evaluate("() => Q.items[Q.idx].a")
        await pg.click(f"#quizBox .quizopt[data-k='{correcta}']"); await pg.wait_for_timeout(80)
        await pg.click("#qfb button"); await pg.wait_for_timeout(80)

async def main():
    errores = []
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = await b.new_page()
        pg.on("pageerror", lambda e: errores.append("pageerror: " + str(e)))
        await pg.goto(URL)
        await pg.evaluate("() => localStorage.clear()")
        await pg.reload(); await pg.wait_for_timeout(500)
        await pg.fill("#estNombre", "Prueba Estudiante"); await pg.click("#goEst"); await pg.wait_for_timeout(200)

        # 1. gráfico de progreso presente con 8 barras
        n_barras = await pg.evaluate("() => document.querySelectorAll('#chart .bar-row').length")
        assert n_barras == 8, n_barras
        print("1 OK: gráfico de progreso con 8 lecciones")

        # 2. biblioteca de estudio con 8 bloques de repaso
        await pg.click("#estudioBtn"); await pg.wait_for_timeout(200)
        n_est = await pg.evaluate("() => document.querySelectorAll('#estudioBody details').length")
        assert n_est == 8, n_est
        await pg.click("#estudioModal [data-close='estudioModal']")
        print("2 OK: biblioteca de estudio con 8 lecciones")

        # 3. aprobar lección 1 y practicar sin alterar el puntaje
        await pg.fill("#agent", "PRUEBA-02"); await pg.fill("#pass", "clave-segura-2")
        await pg.click("#auth"); await pg.wait_for_timeout(800)
        await responder_correcto(pg); await pg.wait_for_timeout(200)
        avance_antes = await pg.evaluate("() => JSON.stringify(S)")
        await pg.click("text=Práctica libre (no cuenta)"); await pg.wait_for_timeout(200)
        # responder de forma incorrecta a propósito en la práctica
        for _ in range(3):
            correcta = await pg.evaluate("() => Q.items[Q.idx].a")
            incorrecta = await pg.evaluate("() => (Q.items[Q.idx].a+1)%Q.items[Q.idx].o.length")
            await pg.click(f"#quizBox .quizopt[data-k='{incorrecta}']"); await pg.wait_for_timeout(60)
            await pg.click(f"#quizBox .quizopt[data-k='{correcta}']"); await pg.wait_for_timeout(60)
            await pg.click("#qfb button"); await pg.wait_for_timeout(60)
        texto = await pg.inner_text("#quizBox")
        assert "PRÁCTICA FINALIZADA" in texto.upper(), texto
        avance_despues = await pg.evaluate("() => JSON.stringify(S)")
        assert avance_antes == avance_despues, "la práctica no debe modificar el estado oficial"
        print("3 OK: práctica libre no modifica puntaje ni avance")

        # 4. evaluación de pares exporta texto
        await pg.click("#peerBtn"); await pg.wait_for_timeout(200)
        await pg.check("#pc0")
        async with pg.expect_download() as d:
            await pg.click("#exportPeer")
        dl = await d.value
        assert dl.suggested_filename == "cryptix-evaluacion-pares.txt", dl.suggested_filename
        print("4 OK: evaluación de pares exportada")

        assert not errores, errores
        print("5 OK: sin errores de ejecución")
        await b.close()
    print("TODAS LAS PRUEBAS NUEVAS PASARON")

asyncio.run(main())
