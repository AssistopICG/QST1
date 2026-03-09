// 1. Importar las funciones de Firebase (Versión 10 por CDN)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// 2. TU OBJETO DE CONFIGURACIÓN (Reemplaza esto con tus claves reales)
const firebaseConfig = {
    apiKey: "AIzaSyAB0wJv0jWGNXYEOhGjeUpOVfoQfMyBJ10",
    authDomain: "qsdb-t1.firebaseapp.com",
    projectId: "qsdb-t1",
    storageBucket: "qsdb-t1.firebasestorage.app",
    messagingSenderId: "451612389684",
    appId: "1:451612389684:web:5c9b0de68c52db89b77561",
    measurementId: "G-89QWQ2CBJM"
    };

// 3. Inicializar Firebase y Firestore
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 4. Capturar los elementos del DOM (HTML)
const formulario = document.getElementById('formulario-contacto');
const btnEnviar = document.getElementById('btn-enviar');
const mensajeEstado = document.getElementById('mensaje-estado');

// 5. Escuchar el evento "submit" del formulario
formulario.addEventListener('submit', async (e) => {
    e.preventDefault(); // Evita que la página se recargue

    // Cambiar estado del botón mientras procesa
    btnEnviar.textContent = "Enviando solicitud...";
    btnEnviar.disabled = true;

    // Obtener los valores de los inputs
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const servicio = document.getElementById('servicio').value;
    const detalles = document.getElementById('detalles').value;

    try {
        // Guardar en la colección "solicitudes"
        // addDoc genera un ID alfanumérico automático para el documento
        const docRef = await addDoc(collection(db, "solicitudes"), {
            nombreContacto: nombre,
            email: email,
            tipoServicio: servicio,
            descripcionProblema: detalles,
            estado: "nuevo", // Para tu control interno
            fechaCreacion: serverTimestamp() // Hora exacta del servidor de Google
        });

        // Éxito: Limpiar formulario y avisar al usuario
        formulario.reset();
        mensajeEstado.style.color = "green";
        mensajeEstado.textContent = "¡Solicitud enviada con éxito! Nos pondremos en contacto pronto.";

    } catch (error) {
        // Error: Mostrar en consola y avisar al usuario
        console.error("Error al guardar el documento: ", error);
        mensajeEstado.style.color = "red";
        mensajeEstado.textContent = "Hubo un error al enviar la solicitud. Intenta de nuevo.";
    } finally {
        // Restaurar el botón
        btnEnviar.textContent = "Solicitar Contacto";
        btnEnviar.disabled = false;
        
        // Borrar el mensaje después de 5 segundos
        setTimeout(() => {
            mensajeEstado.textContent = "";
        }, 5000);
    }
});