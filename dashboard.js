import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";
import { getFirestore, collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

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
const db = getFirestore(app);

const userEmailSpan = document.getElementById('user-email');
const btnLogout = document.getElementById('btn-logout');
const tablaSolicitudes = document.getElementById('tabla-solicitudes');

// 1. Verificar sesión
onAuthStateChanged(auth, (user) => {
    if (user) {
        userEmailSpan.textContent = user.email;
        // Si el usuario es válido, cargamos los datos
        cargarSolicitudes();
    } else {
        window.location.replace("login.html");
    }
});

// 2. Cerrar sesión
btnLogout.addEventListener('click', async (e) => {
    e.preventDefault();
    try {
        await signOut(auth);
        // onAuthStateChanged detectará el cambio y redirigirá al login automáticamente
    } catch (error) {
        console.error("Error al cerrar sesión", error);
    }
});

// 3. Función para leer datos de Firestore
async function cargarSolicitudes() {
    try {
        // Creamos una consulta ordenando por fecha de creación (los más recientes primero)
        const q = query(collection(db, "solicitudes"), orderBy("fechaCreacion", "desc"));
        const querySnapshot = await getDocs(q);

        // Limpiamos el mensaje de "Cargando..."
        tablaSolicitudes.innerHTML = '';

        if (querySnapshot.empty) {
            tablaSolicitudes.innerHTML = '<tr><td colspan="5" class="text-center">No hay solicitudes aún.</td></tr>';
            return;
        }

        // Iteramos sobre cada documento recibido
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            
            // Formatear la fecha (Firestore usa un objeto Timestamp especial)
            let fechaFormateada = "Fecha desconocida";
            if (data.fechaCreacion) {
                const fecha = data.fechaCreacion.toDate();
                fechaFormateada = fecha.toLocaleDateString('es-ES');
            }

            // Crear una nueva fila en la tabla
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${fechaFormateada}</td>
                <td>
                    <strong>${data.nombreContacto}</strong><br>
                    <small style="color: #7f8c8d;">${data.email}</small>
                </td>
                <td>${data.tipoServicio}</td>
                <td>${data.descripcionProblema}</td>
                <td><span class="badge badge-nuevo">${data.estado || 'nuevo'}</span></td>
            `;
            
            tablaSolicitudes.appendChild(tr);
        });

    } catch (error) {
        console.error("Error obteniendo documentos: ", error);
        tablaSolicitudes.innerHTML = '<tr><td colspan="5" class="text-center" style="color: red;">Error al cargar los datos. Revisa la consola o las reglas de seguridad.</td></tr>';
    }
}