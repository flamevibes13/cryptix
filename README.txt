# CRYPTIX — Retro Cyber Missions

## Ejecutar
1. Extrae el ZIP.
2. Abre una terminal dentro de esta carpeta.
3. Ejecuta: `py -m http.server 8000`
4. Abre `http://localhost:8000` en Chrome o Edge.

También puedes abrir `index.html`, pero algunas funciones de cámara, micrófono y Web Crypto requieren `localhost` o HTTPS.

## Contenido
- 8 misiones con desbloqueo secuencial.
- Progreso guardado en localStorage.
- PBKDF2-HMAC-SHA-256 y SHA-256.
- Grabación y comparación acústica experimental.
- Panel de firma manuscrita y comparación visual aproximada.
- Captura de cámara para comprobación de presencia.
- RSA-OAEP para cifrado/descifrado.
- Derivación PBKDF2 de clave AES-256.
- AES-256-GCM.
- RSA-PSS para firma y verificación final.

## Importante: alcance académico
Esta entrega es un prototipo web local. No sustituye un backend seguro ni implementa autenticación biométrica certificada:
- La voz compara rasgos acústicos simples y NO autentica identidad.
- La cámara solo captura una imagen; NO es Face ID, reconocimiento facial ni prueba de vida.
- La firma manuscrita es una comparación visual, NO una firma digital legal.
- Las claves RSA se generan en memoria y no se registran en un servidor.
- Los datos de progreso se guardan en el almacenamiento local del navegador y pueden borrarse.
- No se debe usar para proteger información real ni desplegarse en producción.

## Siguiente etapa recomendada
Para convertirlo en un sistema real: backend (por ejemplo, FastAPI/Django), base de datos de usuarios, sesiones, retos criptográficos aleatorios, WebAuthn con validación del servidor, TOTP, almacenamiento seguro de claves, controles anti-replay, rate limiting, auditoría y pruebas funcionales.
