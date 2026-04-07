// public/js/podcasts-data.js

const podcasts = [
    {
        id: "01",
        titulo: "O Segredo do Wi-Fi",
        descricao: "Entenda detalhadamente como os pacotes de dados viajam pelo ar e conectam o seu smartphone ao mundo.",
        arquivo: "podcast01.mp3",
        duracao: "12 min",
        curiosidade: "O Wi-Fi usa as mesmas frequências de rádio de um micro-ondas"
    },
    {
        id: "02",
        titulo: "Eletrônica e Sinais",
        descricao: "Aprenda a diferença fundamental entre sinais analógicos e sinais digitais.",
        arquivo: "podcast02.mp3",
        duracao: "15 min",
        curiosidade: "Quase toda a internet viaja por cabos submarinos em luz analógica"
    },
    {
        id: "03",
        titulo: "A Guerra das Correntes e os Circuitos Virtuais",
        descricao: "Da histórica disputa entre Edison e Tesla aos fundamentos das Leis de Ohm e Kirchhoff! Uma jornada eletrizante unindo passado e futuro.",
        arquivo: "podcast03.mp3",
        duracao: "25 min",
        curiosidade: "A corrente alternada de Tesla venceu a de Edison porque permitia transmitir energia a milhares de quilômetros de distância"
    },
    {
    id: "04",
    titulo: "O Retorno de Edison: A Revolução Smart",
    descricao: "Um estudo de caso sobre como a eletrônica embarcada está transformando nossos lares e criando uma nova dependência tecnológica.",
    arquivo: "podcast04.mp3",
    duracao: "20 min",
    curiosidade: "Embora a tomada entregue Corrente Alternada, o 'cérebro' de todo aparelho inteligente só entende Corrente Contínua!"
},
];

function formatTime(seconds) {
    if (isNaN(seconds) || !isFinite(seconds)) return "00:00";
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
}

class AudioManager {
    constructor() {
        this.currentAudio = null;
        this.currentCard = null;
    }

    play(card, audio, btn, icon) {
        if (this.currentAudio && this.currentAudio !== audio) {
            this.pause(this.currentCard);
        }
        
        audio.play().then(() => {
            this.currentAudio = audio;
            this.currentCard = card;
            icon.className = "fas fa-pause";
            btn.classList.add("playing");
        }).catch(err => console.log("Erro:", err));
    }

    pause(card) {
        if (!card) return;
        const audio = card.querySelector("audio");
        const btn = card.querySelector(".play-btn-circle");
        const icon = btn?.querySelector("i");
        
        if (audio && !audio.paused) {
            audio.pause();
            if (icon) icon.className = "fas fa-play";
            if (btn) btn.classList.remove("playing");
        }
        
        if (this.currentAudio === audio) {
            this.currentAudio = null;
            this.currentCard = null;
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const audioManager = new AudioManager();
    const homeContainer = document.getElementById('home-podcast-container');
    const listContainer = document.getElementById('podcast-list-container');

    // Estilos personalizados otimizados
    if (!document.getElementById('custom-podcast-styles')) {
        const style = document.createElement('style');
        style.id = 'custom-podcast-styles';
        style.innerHTML = `
            /* Container em grid fluido - ajustado para 4 colunas */
            .podcast-grid {
                display: grid;
                /* Ominmax foi ajustado para permitir 4 colunas em telas de 1200px+ */
                grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
                gap: 3rem 2rem; /* Mais espaço vertical para o overlay superior não sobrepor a linha de cima */
                width: 100%;
                max-width: 1200px;
                margin: 0 auto;
                padding: 1rem;
            }
            
            .podcast-circle-card {
                position: relative;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.4s cubic-bezier(0.2, 0.9, 0.4, 1.1);
            }
            
            .circle-wrapper {
                position: relative;
                width: 100%;
                aspect-ratio: 1 / 1;
                max-width: 220px;
                margin: 0 auto;
            }
            
            .circle-base {
                position: absolute;
                inset: 0;
                border-radius: 50%;
                background: linear-gradient(135deg, #10b981, #059669);
                box-shadow: 0 10px 30px -5px rgba(16, 185, 129, 0.3);
                transition: all 0.4s ease;
            }
            
            .dark .circle-base {
                background: linear-gradient(135deg, #10b981, #047857);
                box-shadow: 0 10px 30px -5px rgba(16, 185, 129, 0.2);
            }
            
            .circle-icon {
                position: absolute;
                inset: 0;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 3rem;
                color: white;
                z-index: 2;
                transition: all 0.3s ease;
            }
            
            .circle-base::after {
                content: '';
                position: absolute;
                top: 10%;
                left: 15%;
                width: 30%;
                height: 20%;
                background: radial-gradient(ellipse at center, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 80%);
                border-radius: 50%;
                opacity: 0.7;
                pointer-events: none;
            }
            
            .play-btn-circle {
                position: absolute;
                bottom: 5%;
                right: 5%;
                width: 48px;
                height: 48px;
                background: white;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #10b981;
                font-size: 1.25rem;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                transition: all 0.3s ease;
                z-index: 3;
                cursor: pointer;
                border: 2px solid white;
            }
            
            .dark .play-btn-circle {
                background: #1e293b;
                color: #10b981;
                border-color: #1e293b;
            }
            
            .play-btn-circle.playing {
                background: #10b981;
                color: white;
                animation: pulse-ring 1.5s infinite;
            }
            
            @keyframes pulse-ring {
                0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4); }
                70% { box-shadow: 0 0 0 12px rgba(16, 185, 129, 0); }
                100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
            }
            
            /* Overlay de Informação - AGORA ACIMA DO CARD */
            .info-overlay {
                position: absolute;
                top: -10px;
                left: 50%;
                /* Faz ele subir a partir do topo do card */
                transform: translateX(-50%) translateY(-90%);
                width: 100%;
                min-width: 250px;
                background: white;
                border: 1px solid #e2e8f0;
                border-radius: 1rem;
                padding: 1rem;
                box-shadow: 0 -10px 25px -5px rgba(0,0,0,0.15);
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
                z-index: 10;
                pointer-events: none; /* Deixa o mouse vazar para o card abaixo */
            }
            
            /* O pequeno "triângulo" apontando para o card */
            .info-overlay::after {
                content: '';
                position: absolute;
                bottom: -8px;
                left: 50%;
                transform: translateX(-50%);
                border-width: 8px 8px 0;
                border-style: solid;
                border-color: white transparent transparent transparent;
                display: block;
                width: 0;
            }

            .dark .info-overlay {
                background: #1e293b;
                border-color: #334155;
                box-shadow: 0 -10px 25px -5px rgba(0,0,0,0.4);
            }
            .dark .info-overlay::after {
                border-color: #1e293b transparent transparent transparent;
            }
            
            .podcast-circle-card:hover .info-overlay {
                opacity: 1;
                visibility: visible;
                /* Desliza suavemente para cima */
                transform: translateX(-50%) translateY(-100%);
            }
            
            .podcast-circle-card:hover .circle-base {
                transform: scale(1.02);
                box-shadow: 0 20px 40px -8px rgba(16, 185, 129, 0.4);
            }
            
            .podcast-circle-card:hover .circle-icon {
                transform: scale(1.05);
            }
            
            .podcast-title {
                margin-top: 1.5rem;
                text-align: center;
                font-weight: 700;
                font-size: 1.1rem;
                color: #1f2937;
                transition: color 0.2s;
            }
            
            .dark .podcast-title {
                color: #f1f5f9;
            }
            
            .progress-bar-circle {
                width: 80%;
                height: 4px;
                border-radius: 4px;
                background: #e2e8f0;
                margin: 0.5rem auto;
            }
            
            .dark .progress-bar-circle {
                background: #334155;
            }
            
            .progress-fill {
                width: 0%;
                height: 100%;
                background: #10b981;
                border-radius: 4px;
                transition: width 0.1s linear;
            }
            
            .time-info {
                display: flex;
                justify-content: space-between;
                width: 80%;
                margin: 0 auto;
                font-size: 0.75rem;
                color: #64748b;
                margin-top: 0.25rem;
            }
            
            .dark .time-info {
                color: #94a3b8;
            }
            
            @media (max-width: 768px) {
                .podcast-grid { gap: 3rem 1.5rem; padding: 0.75rem; }
                .circle-icon { font-size: 2.5rem; }
                .play-btn-circle { width: 40px; height: 40px; font-size: 1rem; }
            }
            
            @media (max-width: 640px) {
                .info-overlay {
                    /* No mobile, o overlay aparece bem grande no meio da tela */
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    bottom: auto;
                    transform: translate(-50%, -50%) !important;
                    width: 85%;
                    max-width: 320px;
                    z-index: 100;
                    box-shadow: 0 0 50px rgba(0,0,0,0.5);
                }
                .info-overlay::after { display: none; }
            }

            .home-podcast-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 2rem;
                width: 100%;
                max-width: 1200px;
                margin: 0 auto;
            }
        `;
        document.head.appendChild(style);
    }

    if (homeContainer) {
        homeContainer.className = "home-podcast-grid";
        homeContainer.innerHTML = podcasts.slice(0, 3).map(podcast => `
            <div class="podcast-circle-card" onclick="window.location.href='podcasts.html'">
                <div class="circle-wrapper">
                    <div class="circle-base"></div>
                    <div class="circle-icon"><i class="fas fa-podcast"></i></div>
                </div>
                <div class="podcast-title">${podcast.titulo}</div>
            </div>
        `).join('');
    }

    if (listContainer) {
        listContainer.className = "podcast-grid";
        
        listContainer.innerHTML = podcasts.map(podcast => `
            <div class="podcast-circle-card" data-podcast-id="${podcast.id}">
                
                <div class="info-overlay">
                    <p class="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mb-1 border-b border-gray-100 dark:border-gray-700 pb-1">Sinopse</p>
                    <p class="text-xs text-gray-600 dark:text-gray-300 mb-3">${podcast.descricao}</p>
                    <div class="bg-orange-50 dark:bg-orange-900/20 rounded p-2">
                        <p class="text-[11px] text-orange-600 dark:text-orange-400 italic leading-tight">
                            <i class="fas fa-bolt mr-1"></i> ${podcast.curiosidade}
                        </p>
                    </div>
                </div>

                <div class="circle-wrapper">
                    <div class="circle-base"></div>
                    <div class="circle-icon"><i class="fas fa-headphones-simple"></i></div>
                    <div class="play-btn-circle"><i class="fas fa-play"></i></div>
                </div>
                
                <div class="podcast-title">${podcast.titulo}</div>
                
                <div class="progress-bar-circle"><div class="progress-fill"></div></div>
                <div class="time-info">
                    <span class="current-time-display">00:00</span>
                    <span>${podcast.duracao}</span>
                </div>
                
                <audio src="/podcasts/${podcast.arquivo}" preload="metadata"></audio>
            </div>
        `).join('');
        
        document.querySelectorAll('.podcast-circle-card').forEach(card => {
            const audio = card.querySelector('audio');
            const playBtn = card.querySelector('.play-btn-circle');
            const icon = playBtn.querySelector('i');
            const progressFill = card.querySelector('.progress-fill');
            const currentDisplay = card.querySelector('.current-time-display');
            const durationText = card.querySelector('.time-info span:last-child');
            
            audio.addEventListener('loadedmetadata', () => {
                if (audio.duration && isFinite(audio.duration)) {
                    if (durationText) durationText.textContent = formatTime(audio.duration);
                }
            });
            
            playBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (audio.paused) {
                    audioManager.play(card, audio, playBtn, icon);
                } else {
                    audioManager.pause(card);
                }
            });
            
            audio.addEventListener('timeupdate', () => {
                if (audio.duration && isFinite(audio.duration)) {
                    const percent = (audio.currentTime / audio.duration) * 100;
                    if (progressFill) progressFill.style.width = `${percent}%`;
                    if (currentDisplay) currentDisplay.textContent = formatTime(audio.currentTime);
                }
            });
            
            audio.addEventListener('ended', () => {
                icon.className = 'fas fa-play';
                playBtn.classList.remove('playing');
                if (progressFill) progressFill.style.width = '0%';
                if (currentDisplay) currentDisplay.textContent = '00:00';
            });
            
            const progressBar = card.querySelector('.progress-bar-circle');
            if (progressBar) {
                progressBar.style.cursor = 'pointer';
                progressBar.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const rect = progressBar.getBoundingClientRect();
                    const clickX = e.clientX - rect.left;
                    const percent = clickX / rect.width;
                    if (audio.duration && isFinite(audio.duration)) {
                        audio.currentTime = percent * audio.duration;
                    }
                });
            }
        });
    }
});