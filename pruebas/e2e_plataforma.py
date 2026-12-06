"""Pruebas de extremo a extremo de la plataforma CRYPTIX (requiere Chrome y Playwright).
Uso: CRYPTIX_INSTR_USER=... CRYPTIX_INSTR_PASS=... python3 pruebas/e2e_plataforma.py  (desde la raíz del repositorio)
Las credenciales del instructor (CRYPTIX_INSTR_*) y del auditor (CRYPTIX_AUD_*) no se guardan en el repositorio.
"""
import asyncio, os
from playwright.async_api import async_playwright

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
import threading, http.server, functools, socketserver
_srv = socketserver.TCPServer(("127.0.0.1", 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=RAIZ, **{}))
_srv.RequestHandlerClass.log_message = lambda *a: None
threading.Thread(target=_srv.serve_forever, daemon=True).start()
URL = f"http://127.0.0.1:{_srv.server_address[1]}/index.html"

async def responder_correcto(pg, n_preguntas=3):
    # la respuesta correcta se lee del estado de la evaluación (variable Q de la página)
    for _ in range(n_preguntas):
        correcta = await pg.evaluate("() => Q.items[Q.idx].a")
        await pg.click(f"#quizBox .quizopt[data-k='{correcta}']"); await pg.wait_for_timeout(80)
        await pg.click("#qfb button"); await pg.wait_for_timeout(80)

async def main():
    errores = []
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = await b.new_page(accept_downloads=True)
        pg.on("pageerror", lambda e: errores.append("pageerror: " + str(e)))
        pg.on("console", lambda m: errores.append("console: " + m.text) if m.type == "error" and "Content Security" in m.text else None)
        await pg.goto(URL)
        await pg.evaluate("() => localStorage.clear()")
        await pg.reload(); await pg.wait_for_timeout(500)
        await pg.fill("#estNombre", "Prueba Estudiante"); await pg.click("#goEst"); await pg.wait_for_timeout(200)

        # 1. registro y evaluación de la primera lección
        await pg.fill("#agent", "PRUEBA-01"); await pg.fill("#pass", "clave-segura-1")
        await pg.click("#auth"); await pg.wait_for_timeout(800)
        assert await pg.query_selector("#quizBox"), "debe aparecer la evaluación"
        await responder_correcto(pg)
        await pg.wait_for_timeout(200)
        txt = await pg.inner_text("#quizBox")
        assert "EVALUACIÓN APROBADA" in txt.upper(), txt
        print("1 OK: lección 1 aprobada con 3 de 3")

        # 2. el consentimiento aparece antes de usar el micrófono (lección 2)
        await pg.click("button:has-text(\"Siguiente lección\")"); await pg.wait_for_timeout(300)
        await pg.evaluate("() => localStorage.removeItem('cryptix_consent_bio')")
        await pg.click("#record"); await pg.wait_for_timeout(200)
        assert await pg.is_visible("#consentModal.open, #consentModal.open .panel") or await pg.evaluate("() => document.getElementById('consentModal').classList.contains('open')")
        await pg.click("#conDecline"); await pg.wait_for_timeout(150)
        print("2 OK: consentimiento requerido y rechazo respetado")

        # 3. verificación del registro de auditoría en la consola del auditor
        aud = pg
        await aud.goto(URL.replace("index.html", "auditor.html"))
        await aud.fill("#u", os.environ.get("CRYPTIX_AUD_USER", "")); await aud.fill("#p", os.environ.get("CRYPTIX_AUD_PASS", ""))
        await aud.click("#go"); await aud.wait_for_timeout(1200)
        assert "Cadena íntegra" in await aud.inner_text("#pillT"), await aud.inner_text("#pillT")
        await aud.select_option("#tN", "0"); await aud.click("#tGo"); await aud.wait_for_timeout(600)
        assert "Alteración detectada" in await aud.inner_text("#pillT")
        await pg.goto(URL); await pg.wait_for_timeout(400)
        print("3 OK: cadena de auditoría íntegra")

        # 4. exportación del progreso
        async with pg.expect_download() as d:
            await pg.click("#progExportBtn")
        dl = await d.value
        ruta = os.path.join("/tmp", "cryptix-progreso-test.json")
        await dl.save_as(ruta)
        print("4 OK: progreso exportado:", os.path.getsize(ruta), "bytes")

        # 5. política de seguridad del contenido sin errores de ejecución
        assert not [e for e in errores if e.startswith("pageerror")], errores
        print("5 OK: sin errores de ejecución")
        if [e for e in errores if "Content Security" in e]:
            print("   Aviso CSP:", errores)
        await b.close()

if __name__ == "__main__":
    asyncio.run(main())
    print("TODAS LAS PRUEBAS PASARON")
