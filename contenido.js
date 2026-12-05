/* CRYPTIX — contenido del curso.
   Cada lección tiene objetivos, contenido, un caso práctico, marco normativo,
   referencias y un banco de cuatro preguntas (la evaluación presenta tres al azar).
   Cada pregunta incluye la explicación que se muestra tras responderla. */
const CURSO={
modulo:"Criptografía aplicada",
institucion:"Ingeniería en Ciberseguridad · ULACIT · Grupo 3",
lecciones:[
{title:"Autenticación y almacenamiento de contraseñas",code:"AUTH / PBKDF2",level:"Básico",dur:"15 min",
obj:["Diferenciar el almacenamiento seguro de contraseñas del texto plano.","Aplicar derivación de clave con sal e iteraciones.","Comprender el control de acceso y el registro de intentos."],
desc:"Registre un participante y verifique su contraseña. El sistema guarda solo un hash derivado con PBKDF2-HMAC-SHA-256.",
learn:"La contraseña nunca se guarda en texto plano. Se deriva un hash con una sal aleatoria y muchas iteraciones, de modo que un robo de la base de datos no revela la contraseña original.",
caso:"Una organización descubre que una copia de su base de usuarios fue robada. ¿Qué diferencia hay entre encontrar contraseñas en texto plano y encontrar hashes derivados con PBKDF2 y sal?",
norm:["NIST SP 800-63B","NIST SP 800-132","ISO/IEC 27001 A.5.17","ISO/IEC 27001 A.8.5"],
refs:["NIST. (2017). NIST SP 800-63B: Digital identity guidelines (Rev. 3). National Institute of Standards and Technology.","NIST. (2010). NIST SP 800-132: Recommendation for password-based key derivation. National Institute of Standards and Technology."],
quiz:[
{q:"¿Por qué el sistema guarda solo un hash PBKDF2 y no la contraseña?",o:["Para que la base de datos ocupe menos espacio","Para que un robo de la base no revele la contraseña original","Porque los navegadores lo exigen"],a:1,exp:"Un hash derivado no permite recuperar la contraseña. El atacante debe probar candidatos uno por uno, y las iteraciones encarecen cada intento."},
{q:"¿Qué significa la sal (salt) en el almacenamiento de contraseñas?",o:["Un valor aleatorio único por usuario que evita tablas precalculadas","Un algoritmo de cifrado simétrico","La contraseña en formato cifrado"],a:0,exp:"Con una sal distinta por usuario, la misma contraseña produce hashes distintos y no sirven las tablas precalculadas."},
{q:"¿Qué recomienda NIST SP 800-63B sobre los cambios periódicos de contraseña?",o:["Cambiarlas cada 30 días","Cambiarlas solo cuando hay evidencia de compromiso","Nunca permitir cambios"],a:1,exp:"NIST desaconseja los cambios periódicos arbitrarios, porque tienden a producir contraseñas más débiles. Sí se debe cambiar ante evidencia de compromiso."},
{q:"¿Qué tipo de ataque mitiga limitar los intentos fallidos de acceso?",o:["Ataque de fuerza bruta en línea contra una cuenta","Ataque de intermediario en la red","Desbordamiento de búfer"],a:0,exp:"Limitar y registrar intentos fallidos dificulta que un atacante pruebe muchas contraseñas contra una misma cuenta."}
]},
{title:"Biometría de voz y ataques de presentación",code:"VOICE / AUDIO",level:"Intermedio",dur:"20 min",
obj:["Reconocer la biometría de voz como dato personal sensible.","Distinguir verificación de identificación.","Identificar riesgos de falsa aceptación y de ataques de presentación."],
desc:"Grabe una frase de autorización dos veces y compare sus características acústicas. Esta demostración es experimental y no identifica de forma fiable a una persona.",
learn:"La biometría es información personal sensible. Un sistema real debe proteger la plantilla biométrica, detectar ataques de presentación (grabaciones o imitaciones) y no mostrar puntajes internos que faciliten ajustar un ataque.",
caso:"Un banco quiere autorizar transferencias con la voz del cliente. ¿Qué riesgos debe evaluar antes de implementarlo y qué datos debe proteger?",
norm:["ISO/IEC 24745","ISO/IEC 30107-3","Ley 8968 (Costa Rica)"],
refs:["ISO/IEC. (2022). ISO/IEC 24745: Information security, cybersecurity and privacy protection — Biometric information protection.","ISO/IEC. (2023). ISO/IEC 30107-3: Biometric presentation attack detection — Part 3: Testing and reporting."],
quiz:[
{q:"¿Qué busca la detección de ataques de presentación (anti-spoofing)?",o:["Mejorar la calidad del audio","Detectar si la muestra es falsa (grabación, máscara, foto)","Cifrar la voz antes de enviarla"],a:1,exp:"Un ataque de presentación engaña al sensor con una copia del rasgo. ISO/IEC 30107-3 define cómo probar esa detección."},
{q:"¿Qué mide la tasa de falsa aceptación (FAR) en biometría?",o:["Cuántos intentos impostores son aceptados por error","Cuántos usuarios legítimos son rechazados","El tiempo de respuesta del sensor"],a:0,exp:"FAR cuantifica las falsas aceptaciones. Se equilibra con la tasa de falso rechazo (FRR) al elegir el umbral."},
{q:"¿Qué diferencia hay entre verificación (1:1) e identificación (1:N)?",o:["La verificación compara con un solo registro declarado; la identificación busca entre muchos","Son lo mismo","La identificación no usa biometría"],a:0,exp:"La verificación confirma que alguien es quien dice ser. La identificación busca quién es entre todos los registros, y por eso tiene más riesgo de falsas coincidencias."},
{q:"¿Por qué no debe almacenarse el audio original de la voz?",o:["Porque es dato personal sensible y basta con una plantilla protegida","Porque el audio ocupa mucho espacio","Porque los navegadores lo prohíben"],a:0,exp:"Por minimización de datos: la plantilla protegida o el resultado son suficientes. El audio original revela más de lo necesario."}
]},
{title:"Firma manuscrita frente a firma digital",code:"SIGN / MATCH",level:"Básico",dur:"15 min",
obj:["Diferenciar firma manuscrita, firma electrónica y firma digital.","Comprender la relación entre la firma digital y la clave privada."],
desc:"Registre una firma de referencia y vuelva a dibujarla para su comparación. El ejercicio es educativo y no constituye una firma digital legal.",
learn:"Una firma digital legal usa un par de claves y un certificado emitido por una autoridad. Una firma dibujada solo sirve de ejercicio visual, porque cualquiera puede copiarla.",
caso:"Un proveedor envía un contrato como imagen escaneada de una firma manuscrita. ¿Qué le falta para tener validez de firma digital?",
norm:["Ley 8454 (Costa Rica)","ISO/IEC 27001 A.5.14"],
refs:["Asamblea Legislativa de la República de Costa Rica. (2005). Ley 8454: Ley de certificados, firmas digitales y documentos electrónicos."],
quiz:[
{q:"¿Por qué la firma dibujada de esta lección NO es una firma digital legal?",o:["Porque no tiene clave privada ni certificado emitido por una autoridad","Porque el trazo es negro","Porque se dibuja con el mouse"],a:0,exp:"La firma digital requiere una clave privada que solo posee el firmante y un certificado que vincula esa clave con su identidad."},
{q:"¿Qué diferencia una firma electrónica simple de una firma digital avanzada?",o:["La firma digital usa criptografía de clave pública y certificado","La firma electrónica siempre es más segura","No hay diferencia"],a:0,exp:"La firma digital avanzada se basa en criptografía de clave pública y un certificado, como establece la Ley 8454."},
{q:"¿Qué garantiza el no repudio en una firma digital?",o:["Que el firmante no puede negar haber firmado, porque solo él posee la clave privada","Que el documento es confidencial","Que la firma caduca"],a:0,exp:"El no repudio atribuye la firma al titular de la clave privada, siempre que esa clave esté protegida."},
{q:"¿Qué debe hacerse si la clave privada de firma se compromete?",o:["Revocar el certificado y emitir uno nuevo","Compartir la clave con el equipo","Ignorarlo si el documento es breve"],a:0,exp:"Un certificado con clave comprometida debe revocarse para que ya no pueda usarse con validez."}
]},
{title:"Protección de datos en reconocimiento facial",code:"CAM / PRESENCE",level:"Intermedio",dur:"20 min",
obj:["Aplicar el principio de minimización de datos en biometría facial.","Reconocer la prueba de vida como control contra suplantación."],
desc:"Active la cámara y capture una imagen para el control de presencia. La demostración no realiza reconocimiento biométrico ni prueba de vida certificada.",
learn:"La imagen del rostro es un dato sensible. El principio de minimización indica que solo debe usarse lo necesario y no almacenarse ni subirse sin base legal.",
caso:"Un edificio instala un control de acceso que toma fotos de los visitantes. ¿Qué debe informarse antes de la captura y qué datos conviene conservar?",
norm:["ISO/IEC 30107-3","ISO/IEC 24745","Ley 8968 (Costa Rica)"],
refs:["Asamblea Legislativa de la República de Costa Rica. (2011). Ley 8968: Protección de la persona frente al tratamiento de sus datos personales.","ISO/IEC. (2023). ISO/IEC 30107-3: Biometric presentation attack detection — Part 3: Testing and reporting."],
quiz:[
{q:"¿Qué principio de protección de datos aplica a la imagen de la cámara en esta lección?",o:["Minimización: la imagen se procesa localmente y no se sube","Publicidad: se comparte con todos los usuarios","Retención: se guarda durante diez años"],a:0,exp:"Minimización significa usar solo lo necesario. Aquí la imagen se procesa en el navegador y no se envía ni se almacena."},
{q:"¿Qué medida reduce el riesgo de almacenar datos biométricos?",o:["Guardar solo plantillas protegidas o no guardar la imagen","Guardar la imagen en texto plano","Compartir la imagen con terceros"],a:0,exp:"Una plantilla protegida revela menos que la imagen original, y no almacenar nada es la opción de menor riesgo."},
{q:"¿Qué es una prueba de vida (liveness)?",o:["Verificar que el rasgo proviene de una persona presente y no de una copia","Medir la edad del usuario","Cifrar la imagen en vivo"],a:0,exp:"La prueba de vida es un control contra ataques de presentación. ISO/IEC 30107-3 contempla su evaluación."},
{q:"¿Qué debe incluir un aviso de consentimiento antes de capturar el rostro?",o:["Finalidad, datos capturados, plazo de conservación y derechos del titular","Solo el logotipo de la empresa","Nada, porque la cámara es del usuario"],a:0,exp:"La Ley 8968 exige informar la finalidad y los derechos del titular antes de tratar sus datos personales."}
]},
{title:"Cifrado asimétrico RSA-OAEP",code:"RSA-OAEP / WEBCRYPTO",level:"Intermedio",dur:"25 min",
obj:["Explicar el cifrado asimétrico y el uso de cada clave.","Aplicar relleno OAEP y la protección de la clave privada."],
desc:"Genere un par RSA-OAEP en el navegador, cifre un mensaje con la clave pública y recupérelo con la clave privada.",
learn:"En cifrado asimétrico, cualquiera puede cifrar con la clave pública, pero solo el dueño de la clave privada puede descifrar. La clave privada es el activo que hay que proteger.",
caso:"Un proveedor envía datos cifrados con la clave pública de la empresa. ¿Quién puede leerlos y qué clave debe custodiarse con más cuidado?",
norm:["RFC 8017 (PKCS #1 v2.2)","NIST SP 800-57","ISO/IEC 27001 A.8.24"],
refs:["Moriarty, K., Kaliski, B., Jonsson, J., & Rusch, A. (2016). RFC 8017: PKCS #1: RSA cryptography specifications version 2.2. IETF.","NIST. (2020). NIST SP 800-57 Part 1, Rev. 5: Recommendation for key management. National Institute of Standards and Technology."],
quiz:[
{q:"En RSA-OAEP, ¿qué clave se usa para cifrar el mensaje?",o:["La clave privada","La clave pública","Una clave simétrica compartida"],a:1,exp:"La clave pública cifra y la privada descifra. Por eso la clave pública puede difundirse sin comprometer el mensaje."},
{q:"¿Por qué RSA-OAEP usa relleno aleatorio?",o:["Para evitar que el mismo mensaje produzca siempre el mismo cifrado","Para aumentar el tamaño de la clave","Para acelerar el cifrado"],a:0,exp:"El relleno aleatorio hace que cada cifrado sea distinto y protege contra ataques sobre el texto plano."},
{q:"¿Qué tamaño de clave RSA se considera aceptable para sistemas nuevos?",o:["2048 bits","512 bits","1024 bits en cualquier caso"],a:0,exp:"NIST recomienda al menos 2048 bits para RSA. Las claves de 1024 bits ya no se aceptan en sistemas nuevos."},
{q:"¿Qué clave debe protegerse con más cuidado en un sistema RSA?",o:["La clave privada","La clave pública","El tamaño del mensaje"],a:0,exp:"La clave privada permite descifrar y firmar. La pública puede publicarse sin riesgo."}
]},
{title:"Derivación de claves y funciones hash",code:"PBKDF2 / SHA-256",level:"Intermedio",dur:"20 min",
obj:["Explicar la función de derivación de claves basada en contraseña.","Verificar la integridad de un mensaje mediante una función hash."],
desc:"Derive una clave AES a partir de un secreto y una sal mediante PBKDF2-SHA-256. Después calcule la huella SHA-256 del mensaje.",
learn:"Las contraseñas humanas son débiles. PBKDF2 encarece cada intento de adivinar el secreto con muchas iteraciones y una sal única, y SHA-256 permite comprobar la integridad de un mensaje.",
caso:"Un desarrollador guarda contraseñas con SHA-256 sin sal ni iteraciones. ¿Qué ataque lo vuelve vulnerable y por qué PBKDF2 lo mitiga?",
norm:["NIST SP 800-132","FIPS 180-4 (SHA-256)","ISO/IEC 27001 A.8.24"],
refs:["NIST. (2010). NIST SP 800-132: Recommendation for password-based key derivation.","NIST. (2015). FIPS 180-4: Secure Hash Standard (SHS)."],
quiz:[
{q:"¿Para qué sirven las muchas iteraciones de PBKDF2?",o:["Para encarecer cada intento de adivinar el secreto","Para cifrar el mensaje más rápido","Para generar la sal"],a:0,exp:"Cada iteración añade trabajo. Un atacante paga ese costo por cada candidato que pruebe."},
{q:"¿Qué garantiza la huella SHA-256 de un mensaje?",o:["Que cualquier cambio en el mensaje produce una huella distinta","Que el mensaje está cifrado","Que el emisor es auténtico"],a:0,exp:"Una función hash detecta cambios de integridad. No cifra el mensaje ni prueba quién lo envió."},
{q:"¿Por qué PBKDF2 necesita una sal única por secreto?",o:["Para que dos secretos iguales no produzcan la misma clave derivada","Para acelerar el cálculo","Para cifrar el secreto"],a:0,exp:"Sin sal, dos usuarios con la misma contraseña obtendrían el mismo hash, y se pueden usar tablas precalculadas."},
{q:"¿Cuál es el error al guardar contraseñas solo con SHA-256 sin sal ni iteraciones?",o:["Se pueden probar muchas contraseñas por segundo con tablas o fuerza bruta","SHA-256 es lento","SHA-256 no es un hash"],a:0,exp:"SHA-256 es rápido por diseño. Sin sal ni iteraciones, un atacante prueba miles de millones de candidatos con poco costo."}
]},
{title:"Cifrado autenticado AES-256-GCM",code:"AES-256-GCM",level:"Avanzado",dur:"25 min",
obj:["Explicar el cifrado autenticado con AES-GCM.","Detectar alteraciones mediante la etiqueta de autenticación.","Evitar la reutilización del vector de inicialización (IV)."],
desc:"Proteja un mensaje con AES-GCM y descífrelo con la clave correcta. Después simule una alteración: la autenticación debe fallar.",
learn:"Cifrar no basta: también hay que detectar alteraciones. GCM añade una etiqueta de autenticación; si un solo bit cambia, el descifrado se rechaza.",
caso:"Un sistema reutiliza el mismo IV en dos mensajes cifrados con la misma clave. ¿Qué riesgo introduce y cómo se evita?",
norm:["NIST SP 800-38D","FIPS 197 (AES)","ISO/IEC 27001 A.8.24"],
refs:["NIST. (2007). NIST SP 800-38D: Recommendation for block cipher modes of operation: Galois/Counter Mode (GCM) and GMAC.","NIST. (2001). FIPS 197: Advanced Encryption Standard (AES)."],
quiz:[
{q:"Si cambia un byte del texto cifrado con AES-GCM, ¿qué ocurre?",o:["Se descifra igual","La verificación de autenticación falla y no se entrega el texto","El IV cambia automáticamente"],a:1,exp:"La etiqueta de autenticación no coincide con los datos alterados. GCM rechaza el resultado en lugar de entregar texto dañado."},
{q:"¿Qué es un IV (vector de inicialización) en AES-GCM?",o:["Un valor que no debe reutilizarse con la misma clave","La clave secreta","La firma del mensaje"],a:0,exp:"Reutilizar un IV con la misma clave compromete la confidencialidad y la autenticación de GCM."},
{q:"¿Qué tamaño de IV recomienda NIST para GCM?",o:["96 bits","8 bits","1024 bits"],a:0,exp:"NIST SP 800-38D recomienda un IV de 96 bits para GCM."},
{q:"¿Qué diferencia hay entre cifrado y autenticación?",o:["El cifrado oculta el contenido; la autenticación detecta alteraciones y verifica el origen","Son el mismo proceso","La autenticación oculta el contenido"],a:0,exp:"Un mensaje puede estar cifrado y aun así ser alterado. Por eso GCM combina ambas propiedades."}
]},
{title:"Firma digital RSA-PSS y verificación",code:"RSA-PSS / FINAL",level:"Avanzado",dur:"25 min",
obj:["Distinguir autenticidad, integridad y no repudio.","Verificar una firma RSA-PSS con la clave pública."],
desc:"Firme un mensaje con RSA-PSS y verifique la firma con la clave pública para confirmar su autenticidad e integridad.",
learn:"Una firma digital demuestra quién firmó (autenticidad) y que el mensaje no cambió (integridad). Solo quien tiene la clave privada puede firmar.",
caso:"Un comprador recibe un documento firmado y necesita confirmar quién lo firmó y que no fue modificado. ¿Qué verifica exactamente?",
norm:["RFC 8017 (PKCS #1 v2.2)","FIPS 186-5","ISO/IEC 27001 A.8.24"],
refs:["NIST. (2023). FIPS 186-5: Digital Signature Standard (DSS).","Moriarty, K., Kaliski, B., Jonsson, J., & Rusch, A. (2016). RFC 8017: PKCS #1: RSA cryptography specifications version 2.2. IETF."],
quiz:[
{q:"¿Qué garantiza una firma RSA-PSS verificada con la clave pública?",o:["Confidencialidad del mensaje","Autenticidad e integridad del mensaje firmado","Que el mensaje llegó en poco tiempo"],a:1,exp:"La verificación prueba el origen y que el contenido no cambió. No oculta el mensaje."},
{q:"¿Qué es el no repudio en una firma digital?",o:["Que el firmante no puede negar haber firmado, porque solo él posee la clave privada","Que el mensaje no puede leerse","Que la firma no caduca"],a:0,exp:"El no repudio depende de que la clave privada esté protegida. Si se compromete, la atribución ya no es fiable."},
{q:"¿Por qué se prefiere RSA-PSS sobre PKCS #1 v1.5 para firmas nuevas?",o:["Tiene una sal aleatoria y un análisis de seguridad más sólido","Es más rápido","Usa claves más cortas"],a:0,exp:"RSA-PSS incorpora sal aleatoria y tiene una prueba de seguridad más fuerte, como lo define RFC 8017."},
{q:"¿Qué se firma en la práctica cuando el documento es grande?",o:["Una huella hash del documento","El documento completo cifrado","Solo el nombre del archivo"],a:0,exp:"Se firma el hash: la firma es compacta y cualquier cambio en el documento invalida la verificación."}
]}
]};
