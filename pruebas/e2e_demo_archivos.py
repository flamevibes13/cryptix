"""Prueba la demostración con archivo de las ocho lecciones (cifrado, firma y huella en el navegador).
Uso: python3 pruebas/e2e_demo_archivos.py  (desde la raíz del repositorio)
"""
import asyncio, os, tempfile
from playwright.async_api import async_playwright

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
URL = "file://" + os.path.join(RAIZ, "index.html")
ESPERADO = {0: "correcta", 1: "Huella SHA-256", 2: "válida", 3: "correcta", 4: "sí",
            5: "Huella SHA-256", 6: "sí, la etiqueta", 7: "válida"}

async def main():
    archivo = tempfile.NamedTemporaryFile(delete=False, suffix=".txt")
    archivo.write(b"Documento de prueba para CRYPTIX\n" * 200); archivo.close()
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = await b.new_page(accept_downloads=True)
        errores = []
        pg.on("pageerror", lambda e: errores.append(str(e)))
        await pg.goto(URL); await pg.evaluate("() => localStorage.clear()"); await pg.reload()
        await pg.wait_for_timeout(300)
        await pg.fill("#estNombre", "Prueba Estudiante"); await pg.click("#goEst")
        await pg.evaluate("() => sessionStorage.setItem('cryptix_instr_ok', '1')")
        await pg.evaluate("() => renderLevels()")
        for i in range(8):
            await pg.evaluate(f"() => showMission({i})")
            await pg.wait_for_timeout(150)
            await pg.set_input_files("#dfile", archivo.name)
            if await pg.query_selector("#dpass"):
                await pg.fill("#dpass", "clave-demo-1")
            await pg.click("#dgo"); await pg.wait_for_timeout(1500)
            texto = await pg.inner_text("#dout")
            assert ESPERADO[i] in texto, (i, texto)
            print(f"Lección {i+1}: OK")
        assert not errores, errores
        print("TODAS LAS DEMOSTRACIONES PASARON")
        await b.close()
    os.unlink(archivo.name)

asyncio.run(main())
