const venom = require('venom-bot');

venom.create().then((client) => {
  client.onMessage((message) => {
    const msg = message.body.toLowerCase();

    if (msg.includes('hola')) {
      client.sendText(message.from, `¡Hola! Gracias por interesarte en nuestro servicio de alquiler de hidrolavadoras y aspiradoras! ¿Qué deseas alquilar?
1️⃣ Aspiradora industrial de polvo y liquidos
2️⃣ Hidrolavadora Profesional 
3️⃣ hidrolavadora + aspiradora
(Respondé solo el número)`);
    } else if (msg === '1') {
      client.sendText(message.from, 'Valores del alquiler:(no incluye costo de envío)
ASPIRADORA DE POLVO Y LíQUIDO (NO ES LAVATAPIZADO)
• 1 día: $16.900
• 2 días: $27.000 (20% de descuento “$13.500 x día”)
• 3 días: $38.000 (25% de descuento “$12.600 x día”)
');
    } else if (msg === '2') {
      client.sendText(message.from, 'Valores del alquiler:(no incluye costo de envío) 
HIDROLAVADORA PROFESIONAL
• 1 día: $18.800
• 2 días: $28.000 (25% de descuento “$14.000 x día”)
• 3 días: $39.500 (30% de descuento “$13.000 x día”)');
    } else if (msg === '3') {
      client.sendText(message.from, 'Combo Aspiradora + Hidrolavadora
Valores del Combo:(no incluye precio de envio)
• 1 día: $32.000 (10% de descuento)
• 2 días: $53.500 (25% de descuento)
• 3 días: $70.000 (35% de descuento)
');
    }
  });
});