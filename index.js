const venom = require('venom-bot');
const fs = require('fs');

const PATH_CONVERSACIONES = './conversaciones.json';

// Asegurarse de que el archivo conversaciones.json exista
if (!fs.existsSync(PATH_CONVERSACIONES)) {
  fs.writeFileSync(PATH_CONVERSACIONES, '{}');
}

function cargarConversaciones() {
  return JSON.parse(fs.readFileSync(PATH_CONVERSACIONES));
}

function guardarConversaciones(data) {
  fs.writeFileSync(PATH_CONVERSACIONES, JSON.stringify(data, null, 2));
}

// Función para enviar mensajes de forma segura
async function sendSafeMessage(client, to, message) {
  try {
    await client.sendText(to, message);
  } catch (error) {
    console.error(`Error al enviar mensaje a ${to}:`, error);
  }
}

venom.create({
  session: 'botolimpia',
  browserArgs: ['--headless=new']
}).then((client) => {
  client.onMessage(async (message) => {
    const msg = message.body.toLowerCase();
    const numero = message.from;

    let conversaciones = cargarConversaciones();
    const estado = conversaciones[numero]?.estado || 'activo';

    if (estado === 'persona') {
      // Si ya pidió hablar con persona, no responder más mensajes automáticamente
      return;
    }

    if (msg.includes('hola')) {
      await sendSafeMessage(client, numero, `¡Hola! Gracias por interesarte en nuestro servicio de alquiler de hidrolavadoras y aspiradoras. ¿Qué deseas alquilar? Recordá que este número no recibe llamadas.
1️⃣ Aspiradora industrial de polvo y líquidos
2️⃣ Hidrolavadora Profesional 
3️⃣ Hidrolavadora + Aspiradora
(Respondé solo el número)`);

    } else if (msg === '1') {
      await sendSafeMessage(client, numero, `Valores del alquiler (no incluye costo de envío)
ASPIRADORA DE POLVO Y LÍQUIDO (NO ES LAVATAPIZADO)
• 1 día: $16.900
• 2 días: $27.000
• 3 días: $38.000
-------------------
¿Querés más información?
4️⃣ Ver otros temas (ubicación, envío, etc.)
🧑 Escribí "persona" o "representante" para hablar con alguien.`);

    } else if (msg === '2') {
      await sendSafeMessage(client, numero, `Valores del alquiler (no incluye costo de envío)
HIDROLAVADORA PROFESIONAL
• 1 día: $18.800
• 2 días: $28.000
• 3 días: $39.500
-------------------
¿Querés más información?
4️⃣ Ver otros temas (ubicación, envío, etc.)
🧑 Escribí "persona" o "representante" para hablar con alguien.`);

    } else if (msg === '3') {
      await sendSafeMessage(client, numero, `Combo Aspiradora + Hidrolavadora (no incluye envío)
• 1 día: $32.000
• 2 días: $53.500
• 3 días: $70.000
-------------------
¿Querés más información?
4️⃣ Ver otros temas (ubicación, envío, etc.)
🧑 Escribí "persona" o "representante" para hablar con alguien.`);

    } else if (msg === '4') {
      await sendSafeMessage(client, numero, `📍 UBICACIÓN:
Estamos en Liniers, CABA (sin local a la calle).

🚚 ENVÍOS:
Hacemos entregas y retiros. El costo depende de tu zona.

📅 HORARIOS:
Lunes a viernes de 9 a 17 hs. S
