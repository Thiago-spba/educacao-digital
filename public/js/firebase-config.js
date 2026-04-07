// ============================================
// FIREBASE CONFIGURAÇÃO
// Projeto: OlloApp Engineering Lab
// ============================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, query, orderBy, limit, Timestamp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDllOADsJ90lXOkV1k2BHMkeGisnkgLmRc",
  authDomain: "olloapp-egl2025.firebaseapp.com",
  projectId: "olloapp-egl2025",
  storageBucket: "olloapp-egl2025.firebasestorage.app",
  messagingSenderId: "336979715437",
  appId: "1:336979715437:web:a4022f282b2ac4777e2664",
  measurementId: "G-71HS58TERT"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Nome da coleção para logs
const COLLECTION_VISITAS = "visitas";

// Exportar
export { db, collection, addDoc, getDocs, query, orderBy, limit, Timestamp, COLLECTION_VISITAS };