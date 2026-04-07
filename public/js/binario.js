const bitContainer = document.getElementById('bit-container');
const decimalDisplay = document.getElementById('decimal-val');
const charDisplay = document.getElementById('char-val');

let bits = [0, 0, 0, 0, 0, 0, 0, 0];

function updateDisplay() {
    const decimal = bits.slice().reverse().reduce((acc, bit, idx) => acc + (bit * Math.pow(2, idx)), 0);
    decimalDisplay.innerText = decimal;
    if (decimal < 32) { charDisplay.innerText = "Nul"; } 
    else { charDisplay.innerText = String.fromCharCode(decimal); }
}

function createBits() {
    bitContainer.innerHTML = '';
    bits.forEach((value, index) => {
        const btn = document.createElement('button');
        // Adicionamos classes dark: para os botões desligados ficarem harmoniosos no fundo escuro
        btn.className = `w-14 h-20 md:w-16 md:h-24 rounded-2xl font-black text-2xl transition-all shadow-md flex flex-col items-center justify-center border-2 
            ${value === 1 ? 'bg-ollo border-darkollo text-slate-900 shadow-ollo/30' : 'bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-400 dark:text-slate-500'}`;
        
        btn.innerHTML = `<span class="text-[10px] opacity-50 mb-2 font-bold">${Math.pow(2, 7 - index)}</span><span>${value}</span>`;
        btn.onclick = () => {
            bits[index] = bits[index] === 0 ? 1 : 0;
            updateDisplay();
            createBits();
        };
        bitContainer.appendChild(btn);
    });
}
createBits();
updateDisplay();
