# CRYPTIX — Plataforma de capacitación en ciberseguridad

Plataforma web de capacitación en criptografía aplicada, desarrollada para el curso de Criptografía de la Ingeniería en Ciberseguridad (ULACIT, grupo 3). Se ejecuta en el navegador, sin instalación ni servidor.

## Cómo abrirla

- En línea: https://flamevibes13.github.io/cryptix/
- Localmente: abra `index.html` con Chrome, o sirva la carpeta con `python -m http.server 8000` y entre a `http://localhost:8000`. Las funciones de criptografía y de micrófono o cámara requieren `localhost` o HTTPS.

## Contenido

- **Ocho lecciones** con objetivos, nivel, duración, caso práctico y referencias.
- **Práctica guiada** por lección: autenticación con PBKDF2, voz y firma (experimentales), cámara, RSA-OAEP, derivación de claves, AES-256-GCM y RSA-PSS.
- **Evaluación** de tres preguntas tomadas al azar de un banco de cuatro, con explicación tras cada respuesta. Umbral de aprobación: 70 %.
- **Certificado** de finalización al aprobar las ocho lecciones, con código de verificación.
- **Registro de auditoría** con cadena SHA-256, verificable y exportable.
- **Panel del instructor** que revisa los archivos de progreso exportados por los participantes.
- **Glosario**, documentación del curso y términos de uso y privacidad.

## Estructura

| Archivo | Contenido |
|---|---|
| `index.html` | Interfaz, lógica de evaluación, auditoría, certificado y criptografía (Web Crypto). |
| `contenido.js` | Lecciones, banco de preguntas, casos prácticos y referencias. |
| `laboratorios.js` | Laboratorios de Costa Rica (capacitación y simulacro de phishing, ransomware 2022, madurez, rutas por sector), recursos profesionales, logros y panel de inicio. |
| `auditor.html` | Consola del auditor: verificación de la cadena SHA-256, línea de tiempo, laboratorio de manipulación e informe. Requiere la cuenta de instructor. |
| `estudio.js` | Repaso, palabras clave y lecturas de referencia por lección (Biblioteca de estudio). |
| `pruebas/algo_test.mjs` | Pruebas unitarias en Node.js de los algoritmos principales. |
| `pruebas/e2e_plataforma.py` | Pruebas de extremo a extremo con Playwright y Chrome. |
| `pruebas/e2e_laboratorios.py` | Prueba laboratorios, recursos, logros y persistencia. |
| `pruebas/e2e_demo_archivos.py` | Prueba la demostración con un archivo en las ocho lecciones. |
| `pruebas/e2e_nuevas_funciones.py` | Pruebas de práctica libre, gráfico de progreso, biblioteca y evaluación de pares. |

## Pruebas

```bash
node pruebas/algo_test.mjs
python3 pruebas/e2e_plataforma.py   # requiere Playwright y Google Chrome
python3 pruebas/e2e_nuevas_funciones.py
python3 pruebas/e2e_demo_archivos.py
python3 pruebas/e2e_laboratorios.py
# e2e_plataforma.py necesita CRYPTIX_INSTR_USER y CRYPTIX_INSTR_PASS
```

## Privacidad y seguridad

- Los datos se guardan solo en el navegador (`localStorage`). No se envían a servidores.
- La contraseña se guarda como hash PBKDF2-HMAC-SHA-256 con sal aleatoria.
- El audio y la imagen se procesan localmente, y solo se usan después de que el participante acepte el consentimiento.
- No se muestran puntajes de coincidencia biométrica.
- La página declara una política de seguridad del contenido (Content-Security-Policy) que bloquea conexiones de red.

## Limitaciones

- Es un entorno de práctica. La biometría es experimental y no identifica de forma fiable a una persona.
- La verificación de certificados y el panel del instructor funcionan dentro del navegador. Una verificación pública, cuentas con roles y un progreso firmado requieren un servidor, que no está incluido.
- La firma dibujada no es una firma digital legal.

## Marco normativo

NIST SP 800-63B, 800-132, 800-38D y 800-57; FIPS 180-4, 197 y 186-5; RFC 8017; ISO/IEC 27001:2022 (como referencia de diseño); ISO/IEC 24745 e ISO/IEC 30107-3; Ley 8968 y Ley 8454 de Costa Rica.

## Licencia y autoría

Proyecto académico del grupo 3 del curso de Criptografía. Integrantes: completar.
