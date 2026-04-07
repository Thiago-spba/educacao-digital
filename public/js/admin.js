import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ESCREVA SEU E-MAIL AUTORIZADO AQUI
const EMAIL_AUTORIZADO = "thiago.rpba@gmail.com"; 

onAuthStateChanged(auth, (user) => {
    if (user && user.email === EMAIL_AUTORIZADO) {
        document.getElementById('login-overlay').classList.add('hidden');
        document.getElementById('admin-content').classList.remove('hidden');
        carregarDados();
    } else if (user) {
        // Se estiver logado com outro e-mail, desloga e avisa
        alert("Acesso Negado: Este e-mail não tem permissão de administrador no Edu.");
        signOut(auth);
    } else {
        document.getElementById('login-overlay').classList.remove('hidden');
        document.getElementById('admin-content').classList.add('hidden');
    }
});

window.handleLogin = async () => {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    try { 
        await signInWithEmailAndPassword(auth, email, password); 
    } catch (e) { 
        document.getElementById('login-error').classList.remove('hidden'); 
    }
}

window.logout = () => signOut(auth);

async function carregarDados() {
    const tabela = document.getElementById('tabela-logs');
    const q = query(collection(db, "edu_visitas"), orderBy("data_hora", "desc"));
    const querySnapshot = await getDocs(q);
    let html = ""; let total = 0; let mobile = 0; let paginas = {};

    querySnapshot.forEach((doc) => {
        const data = doc.data();
        total++;
        if (data.dispositivo === "telemovel") mobile++;
        paginas[data.pagina] = (paginas[data.pagina] || 0) + 1;
        const dataF = data.data_hora ? data.data_hora.toDate().toLocaleString('pt-BR') : "...";
        html += `<tr class="border-t border-slate-700 hover:bg-slate-900/30 transition"><td class="p-6 text-ollo font-bold">${data.pagina}</td><td class="p-6 uppercase text-xs">${data.dispositivo}</td><td class="p-6 text-slate-500 text-xs">${dataF}</td></tr>`;
    });
    tabela.innerHTML = html;
    document.getElementById('stat-visitas').innerText = total;
    document.getElementById('stat-mobile').innerText = total > 0 ? Math.round((mobile/total)*100) + "%" : "0%";
    const maisP = Object.keys(paginas).reduce((a, b) => paginas[a] > paginas[b] ? a : b, "Início");
    document.getElementById('stat-popular').innerText = maisP.replace('.html', '');
}
