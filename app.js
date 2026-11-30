<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyB6NWkmbTUBn50DWvnzcea2WFAou1SuZVA",
    authDomain: "lab-auth-firebase-3a66e.firebaseapp.com",
    projectId: "lab-auth-firebase-3a66e",
    storageBucket: "lab-auth-firebase-3a66e.firebasestorage.app",
    messagingSenderId: "245192816958",
    appId: "1:245192816958:web:64cdd1cfb7e32ad08a946f"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
</script>

// Importar Firebase
import { initializeApp } from
"https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from
"https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";


// Configuración de Firebase
const firebaseConfig = {
    apiKey: "TU_API_KEY",
    authDomain: "TU_AUTH_DOMAIN",
    projectId: "TU_PROJECT_ID",
    storageBucket: "TU_STORAGE_BUCKET",
    messagingSenderId: "TU_MESSAGING_SENDER_ID",
    appId: "TU_APP_ID"
};


// Inicializar Firebase
const app = initializeApp(firebaseConfig);

console.log("Firebase conectado correctamente");


// Inicializar Authentication
const auth = getAuth(app);


// REGISTRO DE USUARIOS

const formRegistro = document.getElementById("form-registro");

if (formRegistro) {

    formRegistro.addEventListener("submit", async (event) => {

        event.preventDefault();

        const email = document.getElementById("email-registro").value;

        const password = document.getElementById("password-registro").value;

        try {

            const userCredential =
                await createUserWithEmailAndPassword(
                    auth,
                    email,
                    password
                );

            alert("Usuario registrado correctamente");

            console.log("Usuario creado:", userCredential.user);

            window.location.href = "index.html";

        } catch (error) {

            console.error("Error al registrar usuario:", error.message);

            alert(
                "Error al registrar usuario: " + error.message
            );
        }
    });
}


// INICIO DE SESIÓN

const formLogin = document.getElementById("form-login");

if (formLogin) {

    formLogin.addEventListener("submit", async (event) => {

        event.preventDefault();

        const email = document.getElementById("email-login").value;

        const password = document.getElementById("password-login").value;

        try {

            const userCredential =
                await signInWithEmailAndPassword(
                    auth,
                    email,
                    password
                );

            console.log("Usuario autenticado:", userCredential.user);

            alert("Inicio de sesión exitoso");

            window.location.href = "dashboard.html";

        } catch (error) {

            console.error(error);

            alert("Correo electrónico o contraseña incorrectos");
        }
    });
}


// GESTIÓN DE SESIÓN Y PROTECCIÓN DE PÁGINAS

const usuarioInfo = document.getElementById("usuario-info");

if (usuarioInfo) {

    onAuthStateChanged(auth, (user) => {

        if (user) {

            usuarioInfo.textContent =
                "Bienvenido: " + user.email;

        } else {

            window.location.href = "index.html";
        }
    });
}


// CIERRE DE SESIÓN

const btnLogout = document.getElementById("btn-logout");

if (btnLogout) {

    btnLogout.addEventListener("click", async () => {

        try {

            await signOut(auth);

            alert("Sesión cerrada correctamente");

            window.location.href = "index.html";

        } catch (error) {

            console.error(error);

            alert("Error al cerrar sesión");
        }
    });
}