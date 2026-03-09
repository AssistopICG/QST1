import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
// Importamos los módulos de autenticación
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";

// TU OBJETO DE CONFIGURACIÓN
const firebaseConfig = {
    apiKey: "AIzaSyAB0wJv0jWGNXYEOhGjeUpOVfoQfMyBJ10",
    authDomain: "qsdb-t1.firebaseapp.com",
    projectId: "qsdb-t1",
    storageBucket: "qsdb-t1.firebasestorage.app",
    messagingSenderId: "451612389684",
    appId: "1:451612389684:web:5c9b0de68c52db89b77561",
    measurementId: "G-89QWQ2CBJM"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const formularioLogin = document.getElementById('formulario-login');
const btnLogin = document.getElementById('btn-login');
const mensajeError = document.getElementById('mensaje-error');

formularioLogin.addEventListener('submit', async (e) => {
    e.preventDefault();

    btnLogin.textContent = "Verificando...";
    btnLogin.disabled = true;
    mensajeError.textContent = "";

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        // Intentar iniciar sesión
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        // Si es exitoso, redirigir al dashboard
        window.location.href = "dashboard.html";
        
    } catch (error) {
        console.error("Error de autenticación:", error.code);
        // Manejo básico de errores para el usuario
        if (error.code === 'auth/invalid-credential') {
            mensajeError.textContent = "Correo o contraseña incorrectos.";
        } else {
            mensajeError.textContent = "Hubo un error al intentar ingresar.";
        }
        
        btnLogin.textContent = "Ingresar";
        btnLogin.disabled = false;
    }
});