const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const admin = require("firebase-admin");

admin.initializeApp();

//Helper: enviar push FCM a todos los tokens
async function enviarPush(title, body) {
  const tokensSnap = await admin.firestore().collection("fcm_tokens").get();
  if (tokensSnap.empty) {
    console.log("No hay tokens FCM registrados");
    return;
  }

  const tokens = [];
  tokensSnap.forEach((doc) => {
    if (doc.data().token) tokens.push(doc.data().token);
  });

  if (tokens.length === 0) return;

  const message = {
    notification: { title, body },
    tokens,
  };

  try {
    const response = await admin.messaging().sendEachForMulticast(message);
    console.log(`Push enviados: ${response.successCount}/${tokens.length}`);

    // Limpiar tokens inválidos
    const tokensInvalidos = [];
    response.responses.forEach((resp, idx) => {
      if (!resp.success) tokensInvalidos.push(tokens[idx]);
    });

    if (tokensInvalidos.length > 0) {
      const batch = admin.firestore().batch();
      tokensSnap.forEach((doc) => {
        if (tokensInvalidos.includes(doc.data().token)) batch.delete(doc.ref);
      });
      await batch.commit();
      console.log(`Tokens inválidos eliminados: ${tokensInvalidos.length}`);
    }
  } catch (error) {
    console.error("Error enviando push:", error);
  }
}

//Trigger 1: nueva RESERVA
exports.nuevaReserva = onDocumentCreated("reservas/{reservaId}", async (event) => {
  const reserva  = event.data.data();
  const nombre   = reserva.nombre   || "Alguien";
  const servicio = reserva.servicio || "";
  const fecha    = reserva.fecha    || "";

  // Guardar en notificaciones
  await admin.firestore().collection("notificaciones").add({
    tipo:     "reserva",
    texto:    `Nueva reserva de ${nombre} - ${servicio} el ${fecha}`,
    leida:    false,
    creadoEn: admin.firestore.FieldValue.serverTimestamp(),
  });

  // Enviar push
  await enviarPush(
    "Nueva reserva",
    `${nombre} ha reservado ${servicio} para el ${fecha}`
  );

  return null;
});

//Trigger 2: nuevo CONTACTO
exports.nuevoContacto = onDocumentCreated("notificaciones/{notifId}", async (event) => {
  const notif = event.data.data();

  // Solo actuar si es de tipo contacto (evitar bucle con las notif de reserva)
  if (notif.tipo !== "contacto") return null;

  // Enviar push
  await enviarPush(
    "Nuevo mensaje de contacto",
    notif.texto || "Alguien ha enviado un mensaje desde la web"
  );

  return null;
});