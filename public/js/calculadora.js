const listaAparelhos = document.getElementById('lista-aparelhos');
const totalCustoDisplay = document.getElementById('total-custo');
const totalKwhDisplay = document.getElementById('total-kwh');
const tarifaInput = document.getElementById('tarifa');

const aparelhos = [
    { nome: 'Chuveiro Elétrico', watts: 5500, horas: 1, icone: 'fa-shower', cor: 'text-blue-500' },
    { nome: 'Ar Condicionado', watts: 1400, horas: 0, icone: 'fa-snowflake', cor: 'text-cyan-400' },
    { nome: 'Geladeira', watts: 150, horas: 24, icone: 'fa-ice-cream', cor: 'text-blue-300' },
    { nome: 'Televisão', watts: 100, horas: 4, icone: 'fa-tv', cor: 'text-indigo-400' },
    { nome: 'Lâmpada LED (x5)', watts: 45, horas: 5, icone: 'fa-lightbulb', cor: 'text-yellow-400' },
    { nome: 'Carregador Celular', watts: 15, horas: 3, icone: 'fa-mobile-alt', cor: 'text-ollo' }
];

function calcular() {
    let totalKwh = 0;
    const tarifa = parseFloat(tarifaInput.value) || 0;

    aparelhos.forEach((ap, idx) => {
        const horas = parseFloat(document.getElementById(`horas-${idx}`).value);
        const kwhMensal = (ap.watts * horas * 30) / 1000;
        totalKwh += kwhMensal;
        
        document.getElementById(`val-${idx}`).innerText = `${horas}h`;
        document.getElementById(`custo-${idx}`).innerText = `R$ ${(kwhMensal * tarifa).toFixed(2)}`;
    });

    const totalCusto = totalKwh * tarifa;
    totalCustoDisplay.innerText = `R$ ${totalCusto.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    totalKwhDisplay.innerText = `${totalKwh.toFixed(1)} kWh`;
}

function render() {
    listaAparelhos.innerHTML = aparelhos.map((ap, idx) => `
        <div class="flex flex-col gap-4">
            <div class="flex justify-between items-center">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center ${ap.cor}">
                        <i class="fas ${ap.icone}"></i>
                    </div>
                    <div>
                        <span class="block font-bold text-slate-800">${ap.nome}</span>
                        <span class="text-xs text-slate-400 font-bold uppercase">${ap.watts}W</span>
                    </div>
                </div>
                <div class="text-right">
                    <span id="custo-${idx}" class="block font-black text-slate-700">R$ 0,00</span>
                </div>
            </div>
            <div class="flex items-center gap-4">
                <input type="range" id="horas-${idx}" min="0" max="24" value="${ap.horas}" 
                    class="flex-grow h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-ollo"
                    oninput="calcular()">
                <span id="val-${idx}" class="w-10 text-right font-bold text-slate-400 text-sm">${ap.horas}h</span>
            </div>
        </div>
    `).join('');
    calcular();
}

tarifaInput.oninput = calcular;
render();
