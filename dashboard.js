import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";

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

// Escuchar el estado de la autenticación en tiempo real
onAuthStateChanged(auth, (user) => {
  if (user) {
    // El usuario está logueado, mostrar su correo
    document.getElementById('user-email').textContent = user.email;
  } else {
    // NO hay usuario logueado, expulsarlo al login
    window.location.replace("login.html");
  }
});

// Lógica para cerrar sesión
const btnLogout = document.getElementById('btn-logout');
btnLogout.addEventListener('click', async (e) => {
    e.preventDefault();
    try {
        await signOut(auth);
        // onAuthStateChanged detectará el cambio y redirigirá al login automáticamente
    } catch (error) {
        console.error("Error al cerrar sesión", error);
    }
});