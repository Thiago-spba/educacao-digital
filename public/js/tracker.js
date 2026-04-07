// public/js/tracker.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// Configuração Real do seu projeto OlloApp
const firebaseConfig = {
  apiKey: "AIzaSyDllOADsJ90lXOkV1k2BHMkeGisnkgLmRc",
  authDomain: "olloapp-egl2025.firebaseapp.com",
  projectId: "olloapp-egl2025",
  storageBucket: "olloapp-egl2025.firebasestorage.app",
  messagingSenderId: "336979715437",
  appId: "1:336979715437:web:a4022f282b2ac4777e2664",
  measurementId: "G-71HS58TERT"
};

// Inicializa o Firebase e o Banco de Dados
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Função que registra a visita automaticamente
document.addEventListener('DOMContentLoaded', async () => {
    try {
        await addDoc(collection(db, "edu_visitas"), {
            pagina: window.location.pathname.split('/').pop() || 'index.html',
            dispositivo: window.innerWidth < 768 ? 'mobile' : 'desktop',
            timestamp: serverTimestamp()
        });
        console.log("✅ Visita registrada no OlloApp Lab!");
    } catch (e) { 
        console.error("Erro no rastreio:", e); 
    }
});