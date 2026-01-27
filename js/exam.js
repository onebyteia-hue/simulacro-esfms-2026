// const TOTAL_PREGUNTAS = 100;
// const TIEMPO_TOTAL = 60 * 60;
// let tiempoRestante = TIEMPO_TOTAL;
// let respuestasUsuario = {};
// let preguntasSeleccionadas = [];

// const modo = localStorage.getItem("modo") || "medio";
// const archivo = modo === "dificil"
//   ? "data/questions_dificil.json"
//   : "data/questions_medio.json";

// async function cargarBanco() {
//   const response = await fetch(archivo);
//   return await response.json();
// }

// function balancearPorAreas(banco) {
//   const areas = {};
//   banco.forEach(q => {
//     if (!areas[q.area]) areas[q.area] = [];
//     areas[q.area].push(q);
//   });

//   const porArea = Math.floor(TOTAL_PREGUNTAS / Object.keys(areas).length);
//   let seleccion = [];

//   Object.values(areas).forEach(lista => {
//     const mezcladas = lista.sort(() => 0.5 - Math.random());
//     seleccion.push(...mezcladas.slice(0, porArea));
//   });

//   while (seleccion.length < TOTAL_PREGUNTAS) {
//     const rand = banco[Math.floor(Math.random() * banco.length)];
//     if (!seleccion.includes(rand)) seleccion.push(rand);
//   }

//   return seleccion.slice(0, TOTAL_PREGUNTAS);
// }

// function mostrarNombre() {
//   const nombre = localStorage.getItem("nombre") || "";
//   const apellido = localStorage.getItem("apellido") || "";
//   document.getElementById("userName").innerText = `👤 ${nombre} ${apellido}`;
// }

// function renderizarPreguntas() {
//   const contenedor = document.getElementById("questionsContainer");
//   contenedor.innerHTML = "";

//   const porArea = {};
//   preguntasSeleccionadas.forEach(q => {
//     if (!porArea[q.area]) porArea[q.area] = [];
//     porArea[q.area].push(q);
//   });

//   let contador = 1;

//   for (const area in porArea) {
//     const titulo = document.createElement("h2");
//     titulo.className = "area-title";
//     titulo.innerText = `Área: ${area}`;
//     contenedor.appendChild(titulo);

//     porArea[area].forEach(q => {
//       const div = document.createElement("div");
//       div.className = "question";
//       const idx = contador - 1;

//       div.innerHTML = `
//         <div><strong>${contador}. ${q.pregunta}</strong></div>
//         <div class="options">
//           ${q.opciones.map((op, i) => `
//             <label>
//               <input type="radio" name="q${idx}" value="${i}"
//                      onchange="guardarRespuesta(${idx}, ${i})">
//               ${String.fromCharCode(65 + i)}. ${op}
//             </label>
//           `).join("")}
//         </div>
//       `;

//       contenedor.appendChild(div);
//       contador++;
//     });
//   }

//   document.getElementById("progress").innerText = `Preguntas: ${TOTAL_PREGUNTAS}`;
// }

// window.guardarRespuesta = function (i, v) {
//   respuestasUsuario[i] = v;
// };

// function iniciarCronometro() {
//   const timerElement = document.getElementById("timer");

//   const intervalo = setInterval(() => {
//     tiempoRestante--;
//     const minutos = Math.floor(tiempoRestante / 60);
//     const segundos = tiempoRestante % 60;

//     timerElement.innerText = `${minutos.toString().padStart(2, "0")}:${segundos.toString().padStart(2, "0")}`;

//     if (tiempoRestante <= 0) {
//       clearInterval(intervalo);
//       finalizarExamen();
//     }
//   }, 1000);
// }

// window.finalizarExamen = function () {
//   let aciertos = 0;
//   let errores = 0;
//   let detalleErrores = [];

//   preguntasSeleccionadas.forEach((q, i) => {
//   if (respuestasUsuario[i] === q.correcta) {
//     aciertos++;
//   } else {
//     errores++;
//     detalleErrores.push({
//       pregunta: q.pregunta,  // ← result.html usa "pregunta"
//       tuRespuesta: respuestasUsuario[i] !== undefined 
//         ? q.opciones[respuestasUsuario[i]] 
//         : "No respondió",
//       correcta: q.opciones[q.correcta],  // ← result.html usa "correcta"
//       sustento: q.sustento  // ← result.html usa "sustento"
//     });
//   }
// });

//   const puntaje = Math.round((aciertos / TOTAL_PREGUNTAS) * 100);
//   const estado = puntaje >= 70 ? "APROBADO" : "REPROBADO";

//   let historial = JSON.parse(localStorage.getItem("historialSimulacros")) || [];
//   historial.push({ puntaje, fecha: new Date().toLocaleString() });
//   localStorage.setItem("historialSimulacros", JSON.stringify(historial));


//   localStorage.setItem("resultado", JSON.stringify({
//   puntaje,
//   correctas: aciertos,  // ← result.html busca "correctas"
//   errores: detalleErrores,  // ← result.html busca "errores" (array de detalles)
//   estado,
//   tiempoUsado: TIEMPO_TOTAL - tiempoRestante
// }));  

//   window.location.href = "result.html";
// };

// async function iniciarExamen() {
//   mostrarNombre();
//   const banco = await cargarBanco();
//   preguntasSeleccionadas = balancearPorAreas(banco);
//   renderizarPreguntas();
//   iniciarCronometro();
// }

// iniciarExamen();


























// // Importar Firebase al inicio del archivo
// import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
// import { getFirestore, doc, getDoc, updateDoc, increment } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// // Configuración de Firebase
// const firebaseConfig = {
//   apiKey: "AIzaSyDC9DDyJfTuohHH8cKA10TsOuNXAvOt_10",
//   authDomain: "simulacroesfms2026.firebaseapp.com",
//   projectId: "simulacroesfms2026",
//   storageBucket: "simulacroesfms2026.firebasestorage.app",
//   messagingSenderId: "1076674602133",
//   appId: "1:1076674602133:web:e7d8fd327a584213d7e79c",
//   measurementId: "G-6P5J53P8HN"
// };

// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);

// const TOTAL_PREGUNTAS = 100;
// const TIEMPO_TOTAL = 60 * 60;
// let tiempoRestante = TIEMPO_TOTAL;
// let respuestasUsuario = {};
// let preguntasSeleccionadas = [];

// const modo = localStorage.getItem("modo") || "medio";
// const archivo = modo === "dificil"
//   ? "data/questions_dificil.json"
//   : "data/questions_medio.json";

// async function cargarBanco() {
//   const response = await fetch(archivo);
//   return await response.json();
// }

// function balancearPorAreas(banco) {
//   const areas = {};
//   banco.forEach(q => {
//     if (!areas[q.area]) areas[q.area] = [];
//     areas[q.area].push(q);
//   });

//   const porArea = Math.floor(TOTAL_PREGUNTAS / Object.keys(areas).length);
//   let seleccion = [];

//   Object.values(areas).forEach(lista => {
//     const mezcladas = lista.sort(() => 0.5 - Math.random());
//     seleccion.push(...mezcladas.slice(0, porArea));
//   });

//   while (seleccion.length < TOTAL_PREGUNTAS) {
//     const rand = banco[Math.floor(Math.random() * banco.length)];
//     if (!seleccion.includes(rand)) seleccion.push(rand);
//   }

//   return seleccion.slice(0, TOTAL_PREGUNTAS);
// }

// function mostrarNombre() {
//   const userSessionData = sessionStorage.getItem("userSession");
  
//   if (userSessionData) {
//     const userSession = JSON.parse(userSessionData);
//     const nombre = userSession.nombre || "";
//     const apellido = userSession.apellido || "";
//     document.getElementById("userName").innerText = `👤 ${nombre} ${apellido}`;
//   } else {
//     document.getElementById("userName").innerText = "👤 Usuario";
//   }
// }

// function renderizarPreguntas() {
//   const contenedor = document.getElementById("questionsContainer");
//   contenedor.innerHTML = "";

//   const porArea = {};
//   preguntasSeleccionadas.forEach(q => {
//     if (!porArea[q.area]) porArea[q.area] = [];
//     porArea[q.area].push(q);
//   });

//   let contador = 1;

//   for (const area in porArea) {
//     const titulo = document.createElement("h2");
//     titulo.className = "area-title";
//     titulo.innerText = `Área: ${area}`;
//     contenedor.appendChild(titulo);

//     porArea[area].forEach(q => {
//       const div = document.createElement("div");
//       div.className = "question";
//       const idx = contador - 1;

//       div.innerHTML = `
//         <div><strong>${contador}. ${q.pregunta}</strong></div>
//         <div class="options">
//           ${q.opciones.map((op, i) => `
//             <label>
//               <input type="radio" name="q${idx}" value="${i}"
//                      onchange="guardarRespuesta(${idx}, ${i})">
//               ${String.fromCharCode(65 + i)}. ${op}
//             </label>
//           `).join("")}
//         </div>
//       `;

//       contenedor.appendChild(div);
//       contador++;
//     });
//   }

//   document.getElementById("progress").innerText = `Preguntas: ${TOTAL_PREGUNTAS}`;
// }

// window.guardarRespuesta = function (i, v) {
//   respuestasUsuario[i] = v;
// };

// function iniciarCronometro() {
//   const timerElement = document.getElementById("timer");

//   const intervalo = setInterval(() => {
//     tiempoRestante--;
//     const minutos = Math.floor(tiempoRestante / 60);
//     const segundos = tiempoRestante % 60;

//     timerElement.innerText = `${minutos.toString().padStart(2, "0")}:${segundos.toString().padStart(2, "0")}`;

//     if (tiempoRestante <= 0) {
//       clearInterval(intervalo);
//       finalizarExamen();
//     }
//   }, 1000);
// }

// // FUNCIÓN NUEVA: Actualizar intentos en Firestore
// async function actualizarIntentosFirestore() {
//   try {
//     const userSessionData = sessionStorage.getItem("userSession");
    
//     if (!userSessionData) {
//       console.error("No hay sesión activa");
//       return false;
//     }
    
//     const userSession = JSON.parse(userSessionData);
//     const userId = userSession.ci;
    
//     // Actualizar el contador de intentos en Firestore
//     const userRef = doc(db, "users", userId);
//     await updateDoc(userRef, {
//       intentosRealizados: increment(1) // Incrementa en 1 el contador
//     });
    
//     console.log("✅ Intentos actualizados en Firestore");
//     return true;
//   } catch (error) {
//     console.error("❌ Error al actualizar intentos:", error);
//     return false;
//   }
// }

// window.finalizarExamen = async function () {
//   let aciertos = 0;
//   let errores = 0;
//   let detalleErrores = [];

//   preguntasSeleccionadas.forEach((q, i) => {
//     if (respuestasUsuario[i] === q.correcta) {
//       aciertos++;
//     } else {
//       errores++;
//       detalleErrores.push({
//         pregunta: q.pregunta,
//         tuRespuesta: respuestasUsuario[i] !== undefined 
//           ? q.opciones[respuestasUsuario[i]] 
//           : "No respondió",
//         correcta: q.opciones[q.correcta],
//         sustento: q.sustento
//       });
//     }
//   });

//   const puntaje = Math.round((aciertos / TOTAL_PREGUNTAS) * 100);
//   const estado = puntaje >= 70 ? "APROBADO" : "REPROBADO";

//   // Guardar historial local
//   let historial = JSON.parse(localStorage.getItem("historialSimulacros")) || [];
//   historial.push({ puntaje, fecha: new Date().toLocaleString() });
//   localStorage.setItem("historialSimulacros", JSON.stringify(historial));

//   // Guardar resultado
//   // localStorage.setItem("resultado", JSON.stringify({
//   //   puntaje,
//   //   correctas: aciertos,
//   //   errores: detalleErrores,
//   //   estado,
//   //   tiempoUsado: TIEMPO_TOTAL - tiempoRestante
//   // }));

//   localStorage.setItem("resultado", JSON.stringify({
//   puntaje,
//   correctas: aciertos,
//   incorrectas: TOTAL_PREGUNTAS - aciertos,
//   estado,
//   tiempoUsado: TIEMPO_TOTAL - tiempoRestante,
//   preguntas: preguntasSeleccionadas,
//   respuestas: respuestasUsuario
// }));



//   // ✅ ACTUALIZAR INTENTOS EN FIRESTORE
//   await actualizarIntentosFirestore();

//   // Redirigir a resultados
//   window.location.href = "result.html";
// };

// async function iniciarExamen() {
//   mostrarNombre();
//   const banco = await cargarBanco();
//   preguntasSeleccionadas = balancearPorAreas(banco);
//   renderizarPreguntas();
//   iniciarCronometro();
// }

// iniciarExamen();





















// Importar Firebase al inicio del archivo
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getFirestore, doc, getDoc, updateDoc, increment } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDC9DDyJfTuohHH8cKA10TsOuNXAvOt_10",
  authDomain: "simulacroesfms2026.firebaseapp.com",
  projectId: "simulacroesfms2026",
  storageBucket: "simulacroesfms2026.firebasestorage.app",
  messagingSenderId: "1076674602133",
  appId: "1:1076674602133:web:e7d8fd327a584213d7e79c",
  measurementId: "G-6P5J53P8HN"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const TOTAL_PREGUNTAS = 100;
const TIEMPO_TOTAL = 60 * 60;
let tiempoRestante = TIEMPO_TOTAL;
let respuestasUsuario = {};
let preguntasSeleccionadas = [];

const modo = localStorage.getItem("modo") || "medio";
const archivo = modo === "dificil"
  ? "data/questions_dificil.json"
  : "data/questions_medio.json";

async function cargarBanco() {
  const response = await fetch(archivo);
  return await response.json();
}

function balancearPorAreas(banco) {
  const areas = {};
  banco.forEach(q => {
    if (!areas[q.area]) areas[q.area] = [];
    areas[q.area].push(q);
  });

  const porArea = Math.floor(TOTAL_PREGUNTAS / Object.keys(areas).length);
  let seleccion = [];

  Object.values(areas).forEach(lista => {
    const mezcladas = lista.sort(() => 0.5 - Math.random());
    seleccion.push(...mezcladas.slice(0, porArea));
  });

  while (seleccion.length < TOTAL_PREGUNTAS) {
    const rand = banco[Math.floor(Math.random() * banco.length)];
    if (!seleccion.includes(rand)) seleccion.push(rand);
  }

  return seleccion.slice(0, TOTAL_PREGUNTAS);
}

function mostrarNombre() {
  const userSessionData = sessionStorage.getItem("userSession");
  
  if (userSessionData) {
    const userSession = JSON.parse(userSessionData);
    const nombre = userSession.nombre || "";
    const apellido = userSession.apellido || "";
    document.getElementById("userName").innerText = `👤 ${nombre} ${apellido}`;
  } else {
    document.getElementById("userName").innerText = "👤 Usuario";
  }
}

// ✅ FUNCIÓN CORREGIDA - MANTIENE EL ORDEN ORIGINAL
function renderizarPreguntas() {
  const contenedor = document.getElementById("questionsContainer");
  contenedor.innerHTML = "";

  let areaActual = ""; // Para rastrear cambios de área

  // RECORRER EN ORDEN SECUENCIAL (NO REAGRUPAR)
  preguntasSeleccionadas.forEach((pregunta, indice) => {
    
    // Si cambia el área, mostrar título
    if (pregunta.area !== areaActual) {
      areaActual = pregunta.area;
      
      const titulo = document.createElement("h2");
      titulo.className = "area-title";
      titulo.innerText = `📚 Área: ${areaActual}`;
      contenedor.appendChild(titulo);
    }

    // Crear div de la pregunta
    const div = document.createElement("div");
    div.className = "question";

    div.innerHTML = `
      <div class="question-text">
        <strong>${indice + 1}.</strong> ${pregunta.pregunta}
      </div>
      <div class="options">
        ${pregunta.opciones.map((opcion, idx) => `
          <label>
            <input type="radio" name="q${indice}" value="${idx}"
                   onchange="guardarRespuesta(${indice}, ${idx})">
            <span>${String.fromCharCode(65 + idx)}. ${opcion}</span>
          </label>
        `).join("")}
      </div>
    `;

    contenedor.appendChild(div);
  });

  document.getElementById("progress").innerText = `Preguntas: ${preguntasSeleccionadas.length} / ${TOTAL_PREGUNTAS}`;
}

window.guardarRespuesta = function (indice, valor) {
  respuestasUsuario[indice] = valor;
  
  // Actualizar progreso visual (opcional)
  const respondidas = Object.keys(respuestasUsuario).length;
  document.getElementById("progress").innerText = `Respondidas: ${respondidas} / ${TOTAL_PREGUNTAS}`;
};

function iniciarCronometro() {
  const timerElement = document.getElementById("timer");

  const intervalo = setInterval(() => {
    tiempoRestante--;
    const minutos = Math.floor(tiempoRestante / 60);
    const segundos = tiempoRestante % 60;

    timerElement.innerText = `${minutos.toString().padStart(2, "0")}:${segundos.toString().padStart(2, "0")}`;

    if (tiempoRestante <= 0) {
      clearInterval(intervalo);
      finalizarExamen();
    }
  }, 1000);
}

// FUNCIÓN: Actualizar intentos en Firestore
async function actualizarIntentosFirestore() {
  try {
    const userSessionData = sessionStorage.getItem("userSession");
    
    if (!userSessionData) {
      console.error("No hay sesión activa");
      return false;
    }
    
    const userSession = JSON.parse(userSessionData);
    const userId = userSession.ci;
    
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, {
      intentosRealizados: increment(1)
    });
    
    console.log("✅ Intentos actualizados en Firestore");
    return true;
  } catch (error) {
    console.error("❌ Error al actualizar intentos:", error);
    return false;
  }
}

window.finalizarExamen = async function () {
  let aciertos = 0;
  let errores = 0;

  preguntasSeleccionadas.forEach((pregunta, indice) => {
    if (respuestasUsuario[indice] === pregunta.correcta) {
      aciertos++;
    } else {
      errores++;
    }
  });

  const puntaje = Math.round((aciertos / TOTAL_PREGUNTAS) * 100);
  const estado = puntaje >= 70 ? "APROBADO" : "REPROBADO";

  // Guardar historial local
  let historial = JSON.parse(localStorage.getItem("historialSimulacros")) || [];
  historial.push({ puntaje, fecha: new Date().toLocaleString() });
  localStorage.setItem("historialSimulacros", JSON.stringify(historial));

  // ✅ GUARDAR RESULTADO CON ORDEN PRESERVADO
  localStorage.setItem("resultado", JSON.stringify({
    puntaje,
    correctas: aciertos,
    incorrectas: TOTAL_PREGUNTAS - aciertos,
    estado,
    tiempoUsado: TIEMPO_TOTAL - tiempoRestante,
    preguntas: preguntasSeleccionadas, // ✅ Orden original preservado
    respuestas: respuestasUsuario       // ✅ Mapeo por índice
  }));

  // Actualizar intentos en Firestore
  await actualizarIntentosFirestore();

  // Redirigir a resultados
  window.location.href = "result.html";
};

async function iniciarExamen() {
  mostrarNombre();
  const banco = await cargarBanco();
  preguntasSeleccionadas = balancearPorAreas(banco);
  renderizarPreguntas();
  iniciarCronometro();
}

iniciarExamen();