// 1. Importamos las herramientas de Firebase
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // Sumamos esta línea para usar la base de datos
import { getAuth } from "firebase/auth";

// 2. Tu configuración (las llaves de tu proyecto)
const firebaseConfig = {
    apiKey: import.meta.env.VITE_API_KEY,
    authDomain: import.meta.env.VITE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_APP_ID
};

// 3. Inicializamos la aplicación de Firebase
const app = initializeApp(firebaseConfig);

// 4. Inicializamos la base de datos y la "exportamos" (la dejamos disponible para usar en otros componentes)
export const db = getFirestore(app);
export const auth = getAuth(app);