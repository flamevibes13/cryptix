"""Prueba los laboratorios (phishing, ransomware, madurez, rutas), recursos y logros de CRYPTIX 3.0.
Uso: python3 pruebas/e2e_laboratorios.py  (desde la raíz del repositorio)
"""
import asyncio, os
from playwright.async_api import async_playwright

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
URL = "file://" + os.path.join(RAIZ, "index.html")

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = await b.new_page(accept_downloads=True)
        errores = []
        pg.on("pageerror", lambda e: errores.append(str(e)))
        await pg.goto(URL); await pg.evaluate("() => localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(300)
        await pg.fill("#estNombre", "Prueba Laboratorios"); await pg.click("#goEst"); await pg.wait_for_timeout(200)
        assert "Prueba Laboratorios" in await pg.inner_text("#hero")
        print("1 OK: panel de inicio con el nombre del estudiante")

        # Capacitación en phishing
        await pg.click("[data-view=viewLabs]"); await pg.click("[data-lab=phishcurso]"); await pg.wait_for_timeout(200)
        await pg.click("#cuNext")
        for h in ["from","greet","urg","link","att","data"]:
            await pg.click(f".hs[data-h='{h}']")
        await pg.click("#cuNext")
        for _ in range(4):
            k = await pg.evaluate("() => URLS[CU.urlDone][2]")
            await pg.click(f"[data-u='{k}']"); await pg.click("#cuUN")
        await pg.click("#cuNext"); await pg.click("#cuNext")
        for _ in range(4):
            k = await pg.evaluate("() => QZ[CU.qi].a")
            await pg.click(f"[data-q='{k}']"); await pg.click("#cuQN")
        assert await pg.evaluate("() => S.labs.phishcurso.best") == 100
        print("1b OK: capacitación en phishing completada")

        # Phishing: responder todo correctamente
        await pg.click("#cuBack"); await pg.click("[data-lab=phish]"); await pg.wait_for_timeout(200)
        for _ in range(8):
            fraude = await pg.evaluate("() => PHISH[P.order[P.i]].fraude")
            await pg.click("#pF" if fraude else "#pL"); await pg.click("#pNext"); await pg.wait_for_timeout(80)
        assert await pg.evaluate("() => S.labs.phish.best") == 100
        assert "phish" in await pg.evaluate("() => S.badges")
        print("2 OK: simulacro de phishing 100 % e insignia obtenida")

        # Ransomware: elegir siempre la mejor opción
        await pg.click("#pBack"); await pg.click("[data-lab=ransom]"); await pg.click("#rStart"); await pg.wait_for_timeout(200)
        for _ in range(6):
            k = await pg.evaluate("() => RANSOM[R.i].op.findIndex(o => o.p === 2)")
            await pg.click(f".opt[data-k='{k}']"); await pg.click("#rNext"); await pg.wait_for_timeout(80)
        assert await pg.evaluate("() => S.labs.ransom.best") == 100
        async with pg.expect_download() as d:
            await pg.click("#rDl")
        assert (await d.value).suggested_filename == "cryptix-informe-ransomware.txt"
        print("3 OK: laboratorio de ransomware 100 % e informe descargado")

        # Madurez: responder las 12 preguntas
        await pg.click("#rBack"); await pg.click("[data-lab=madurez]"); await pg.wait_for_timeout(200)
        await pg.select_option("#mzSec", "financiero")
        for q in range(12):
            await pg.click(f".seg button[data-q='{q}'][data-v='{q % 4}']")
        await pg.click("#mzGo"); await pg.wait_for_timeout(200)
        texto = await pg.inner_text("#labBody")
        assert "CONASSIF" in texto and "RECOMENDACIONES" in texto.upper()
        assert await pg.evaluate("() => !!S.labs.madurez")
        print("4 OK: evaluación de madurez con informe del sector financiero")

        # Rutas
        await pg.click("#mzBack"); await pg.click("[data-lab=rutas]"); await pg.click("[data-r=publico]"); await pg.wait_for_timeout(200)
        assert await pg.evaluate("() => S.ruta") == "publico"
        print("5 OK: ruta por sector elegida")

        # Recursos: plantilla y mapa
        await pg.click("[data-view=viewRecursos]"); await pg.fill("#tplOrg", "Empresa Ejemplo S.A."); await pg.click("[data-tpl=privacidad]")
        assert "Empresa Ejemplo S.A." in await pg.inner_text("#tplPrev")
        async with pg.expect_download() as d:
            await pg.click("#tplDl")
        assert (await d.value).suggested_filename == "cryptix-plantilla-privacidad.txt"
        async with pg.expect_download() as d:
            await pg.click("#mapCsv")
        assert (await d.value).suggested_filename == "cryptix-mapa-cumplimiento.csv"
        print("6 OK: plantilla personalizada y mapa de cumplimiento exportados")

        # Logros
        await pg.click("[data-view=viewLogros]")
        n = await pg.evaluate("() => document.querySelectorAll('.bdg.on').length")
        assert n >= 4, n
        print(f"7 OK: {n} insignias visibles en Logros")

        # Persistencia tras recargar
        await pg.reload(); await pg.wait_for_timeout(300)
        assert await pg.evaluate("() => S.labs.ransom.best") == 100
        print("8 OK: progreso de laboratorios persistente")
        # Tareas y certificados (rol instructor)
        assert not await pg.is_visible("#verifyCertBtn") and not await pg.is_visible("#instrBtn")
        await pg.evaluate("() => { sessionStorage.setItem('cryptix_instr_ok','1'); document.body.classList.add('instr'); openInstr(); }")
        await pg.wait_for_timeout(200)
        await pg.fill("#tkT", "Aprobar la lección 7"); await pg.select_option("#tkR", "L6"); await pg.fill("#tkD", "2026-12-20")
        await pg.click("#tkAdd")
        await pg.fill("#tkT", "Hacer el simulacro"); await pg.select_option("#tkR", "phish"); await pg.click("#tkAdd")
        assert await pg.evaluate("() => getTasks().length") == 2
        await pg.evaluate("() => { S.done=[0,1,2,3,4,5,6,7]; [0,1,2,3,4,5,6,7].forEach(i=>S.scores[i]={best:90,last:90,attempts:1}); persist(); }")
        await pg.evaluate("() => openCert()"); await pg.wait_for_timeout(500)
        code = await pg.evaluate("() => S.cert.code")
        await pg.evaluate("() => closeModal('certModal')")
        await pg.fill("#insCert", code); await pg.click("#insCertGo")
        assert "Certificado válido" in await pg.inner_text("#insCertOut")
        await pg.fill("#insCert", "0000000000000000"); await pg.click("#insCertGo")
        assert "no coincide" in await pg.inner_text("#insCertOut")
        await pg.evaluate("() => { sessionStorage.removeItem('cryptix_instr_ok'); document.body.classList.remove('instr'); closeModal('instrModal'); renderHero(); }")
        texto = await pg.inner_text("#hero")
        assert "MIS TAREAS" in texto.upper() and "COMPLETADA" in texto.upper(), texto
        print("9 OK: tareas asignadas visibles al estudiante y certificado validado por el instructor")

        assert not errores, errores
        print("TODAS LAS PRUEBAS DE LABORATORIOS PASARON")
        await b.close()

asyncio.run(main())
