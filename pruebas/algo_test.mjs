const c = globalThis.crypto.subtle;
const enc = new TextEncoder(), dec = new TextDecoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2,"0")).join("");
const unhex = h => Uint8Array.from(h.match(/../g).map(x => parseInt(x,16)));
let ok = 0, fail = 0; const t = (n, v) => { if (v) { ok++; console.log("OK  ", n); } else { fail++; console.log("FAIL", n); } };
// auth: register then verify
async function derive(p, salt) { const k = await c.importKey("raw", enc.encode(p), "PBKDF2", false, ["deriveBits"]); return hex(await c.deriveBits({name:"PBKDF2", salt, iterations:120000, hash:"SHA-256"}, k, 256)); }
const salt = crypto.getRandomValues(new Uint8Array(16));
const rec = { user: "NEO-01", salt: hex(salt), hash: await derive("claveSegura1", salt) };
t("auth acepta contraseña correcta", (await derive("claveSegura1", unhex(rec.salt))) === rec.hash);
t("auth rechaza contraseña incorrecta", (await derive("otraClave999", unhex(rec.salt))) !== rec.hash);
// AES-GCM roundtrip + tamper
const aesKey = await c.generateKey({name:"AES-GCM", length:256}, true, ["encrypt","decrypt"]);
const iv = crypto.getRandomValues(new Uint8Array(12));
const ct = new Uint8Array(await c.encrypt({name:"AES-GCM", iv}, aesKey, enc.encode("mensaje")));
t("AES-GCM descifra", dec.decode(await c.decrypt({name:"AES-GCM", iv}, aesKey, ct)) === "mensaje");
ct[0] ^= 1;
let tamperFail = false; try { await c.decrypt({name:"AES-GCM", iv}, aesKey, ct); } catch { tamperFail = true; }
t("AES-GCM detecta alteración", tamperFail);
// RSA-OAEP
const rsa = await c.generateKey({name:"RSA-OAEP", modulusLength:2048, publicExponent:new Uint8Array([1,0,1]), hash:"SHA-256"}, true, ["encrypt","decrypt"]);
const rc = await c.encrypt({name:"RSA-OAEP"}, rsa.publicKey, enc.encode("secreto"));
t("RSA-OAEP descifra", dec.decode(await c.decrypt({name:"RSA-OAEP"}, rsa.privateKey, rc)) === "secreto");
// RSA-PSS sign/verify + tamper
const pss = await c.generateKey({name:"RSA-PSS", modulusLength:2048, publicExponent:new Uint8Array([1,0,1]), hash:"SHA-256"}, true, ["sign","verify"]);
const data = enc.encode("doc"); const sig = await c.sign({name:"RSA-PSS", saltLength:32}, pss.privateKey, data);
t("RSA-PSS verifica firma válida", await c.verify({name:"RSA-PSS", saltLength:32}, pss.publicKey, sig, data));
t("RSA-PSS rechaza documento alterado", !(await c.verify({name:"RSA-PSS", saltLength:32}, pss.publicKey, sig, enc.encode("doc2"))));
console.log(`\n${ok} OK, ${fail} FAIL`);
