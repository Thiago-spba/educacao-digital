// public/js/theme.js

/**
 * THEME ENGINE - OlloApp Admin
 * Responsável pela persistência do estado Dark/Light entre todas as páginas.
 */

(function initTheme() {
    // Busca a preferência no LocalStorage
    const savedTheme = localStorage.getItem('admin_theme');
    
    // Engenharia de Decisão: 
    // Se for 'light', remove a classe 'dark'. Se não houver nada ou for 'dark', mantém o padrão.
    if (savedTheme === 'light') {
        document.documentElement.classList.remove('dark');
    } else {
        document.documentElement.classList.add('dark');
    }
})();

// Função Global para os Botões (Toggle)
window.toggleTheme = function() {
    const html = document.documentElement;
    const isDark = html.classList.toggle('dark');
    
    // Persiste a escolha do usuário
    localStorage.setItem('admin_theme', isDark ? 'dark' : 'light');
    
    // Atualização Cirúrgica de Ícones (se existirem na página)
    const icon = document.getElementById('theme-icon');
    if (icon) {
        icon.className = isDark ? "fas fa-moon" : "fas fa-sun text-amber-500";
    }
};