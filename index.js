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

venom.create({
  session: 'botolimpia',
  browserArgs: ['--headless=new']
}).then((client) => {
  client.onMessage((message) => {
    const msg = message.body.toLowerCase();
    const numero = message.from;

    let conversaciones = cargarConversaciones();
    const estado = conversaciones[numero]?.estado || 'activo';

    if (estado === 'persona') {
      // Si ya pidió hablar con persona, no responder más mensajes automáticamente
      return;
    }

    if (msg.includes('hola')) {
      client.sendText(numero, `¡Hola! Gracias por interesarte en nuestro servicio de alquiler de hidrolavadoras y aspiradoras. ¿Qué deseas alquilar? Recodá que este numero no recibe llamadas!
1️⃣ Aspiradora industrial de polvo y líquidos
2️⃣ Hidrolavadora Profesional 
3️⃣ Hidrolavadora + Aspiradora
(Respondé solo el número)`);

    } else if (msg === '1') {
      client.sendText(numero, `Valores del alquiler (no incluye costo de envío)
ASPIRADORA DE POLVO Y LÍQUIDO (NO ES LAVATAPIZADO)
• 1 día: $16.900
• 2 días: $27.000
• 3 días: $38.000
-------------------
¿Querés más información?
4️⃣ Ver otros temas (ubicación, envío, etc.)
🧑 Escribí "persona" o "representante" para hablar con alguien.`);

    } else if (msg === '2') {
      client.sendText(numero, `Valores del alquiler (no incluye costo de envío)
HIDROLAVADORA PROFESIONAL
• 1 día: $18.800
• 2 días: $28.000
• 3 días: $39.500
-------------------
¿Querés más información?
4️⃣ Ver otros temas (ubicación, envío, etc.)
🧑 Escribí "persona" o "representante" para hablar con alguien.`);

    } else if (msg === '3') {
      client.sendText(numero, `Combo Aspiradora + Hidrolavadora (no incluye envío)
• 1 día: $32.000
• 2 días: $53.500
• 3 días: $70.000
-------------------
¿Querés más información?
4️⃣ Ver otros temas (ubicación, envío, etc.)
🧑 Escribí "persona" o "representante" para hablar con alguien.`);

    } else if (msg === '4') {
      client.sendText(numero, `📍 UBICACIÓN:
Estamos en Liniers, CABA (sin local a la calle).

🚚 ENVÍOS:
Hacemos entregas y retiros. El costo depende de tu zona.

📅 HORARIOS:
Lunes a viernes de 9 a 17 hs. Sábados de 10 a 12 hs.

🧑 Si querés hablar con alguien, escribí "persona" o "representante".`);

    } else if (msg.includes('persona') || msg.includes('representante')) {
      client.sendText(numero, `🙋‍♀️ Aguarda un momento... en unos minutos serás atendido por un representante.`);
      conversaciones[numero] = { estado: 'persona' };
      guardarConversaciones(conversaciones);

    } else {
      client.sendText(numero, `Disculpá, no entendí tu mensaje. Por favor respondé con un número del 1 al 4 o escribí "persona".`);
    }
  });
});
