import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const apellido = document.getElementById("apellido").value.trim();

  const ci = document.getElementById("ci").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const codigo = document.getElementById("codigo").value.trim();

  if (!ci || !correo || !codigo) {
    alert("Complete todos los campos");
    return;
  }

  const ref = doc(db, "users", ci);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    alert("CI no registrado. Comuníquese por WhatsApp.");
    return;
  }

  const data = snap.data();

  if (!data.activo) {
    alert("Usuario no habilitado. Pago no verificado.");
    return;
  }

  if (data.correo !== correo || data.codigo !== codigo) {
    alert("Correo o código incorrectos.");
    return;
  }

  localStorage.setItem("ci", ci);
  window.location.href = "info.html";
});
