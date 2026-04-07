const checkboxes = document.querySelectorAll('.check-item');
const progressBar = document.getElementById('progress-bar');
const progressVal = document.getElementById('progress-val');
const statusText = document.getElementById('status-text');

function updateSecurity() {
    const total = checkboxes.length;
    const checked = Array.from(checkboxes).filter(i => i.checked).length;
    const percent = Math.round((checked / total) * 100);

    progressBar.style.width = `${percent}%`;
    progressVal.innerText = `${percent}%`;

    if (percent === 0) {
        statusText.innerText = "Risco Alto";
        statusText.className = "text-xs font-black py-1 px-2 uppercase rounded-full text-white bg-red-500";
    } else if (percent < 100) {
        statusText.innerText = "Proteção Média";
        statusText.className = "text-xs font-black py-1 px-2 uppercase rounded-full text-slate-900 bg-yellow-400";
    } else {
        statusText.innerText = "Rede Segura";
        statusText.className = "text-xs font-black py-1 px-2 uppercase rounded-full text-slate-900 bg-ollo";
    }
}

checkboxes.forEach(cb => {
    cb.addEventListener('change', updateSecurity);
});

updateSecurity();
