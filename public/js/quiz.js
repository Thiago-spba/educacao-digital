const bancoDeQuestoes = [
    // --- REDES (30 QUESTÕES) ---
    { modulo: 'redes', dificuldade: 'iniciante', pergunta: "O que significa a sigla IP?", opcoes: ["Internet Protocol", "Internal Printer", "Instant Page", "Information Power"], correta: 0, dica: "É o seu endereço único na rede." },
    { modulo: 'redes', dificuldade: 'iniciante', pergunta: "O Wi-Fi usa o que para transmitir dados?", opcoes: ["Fios de cobre", "Ondas de rádio", "Luz visível", "Som"], correta: 1, dica: "Por isso ele viaja pelo ar!" },
    { modulo: 'redes', dificuldade: 'iniciante', pergunta: "Qual a função do roteador?", opcoes: ["Limpar o PC", "Direcionar dados entre redes", "Gerar eletricidade", "Aumentar a memória"], correta: 1, dica: "Ele é o guarda de trânsito dos dados." },
    { modulo: 'redes', dificuldade: 'iniciante', pergunta: "O que é a 'Nuvem'?", opcoes: ["Internet que só funciona na chuva", "Servidores acessados via internet", "Um satélite", "Um cabo submarino"], correta: 1, dica: "Seus dados ficam em computadores remotos." },
    { modulo: 'redes', dificuldade: 'iniciante', pergunta: "Qual cabo é usado em redes locais?", opcoes: ["HDMI", "RJ45 (Ethernet)", "USB-C", "VGA"], correta: 1, dica: "Aquele cabo azul ou cinza com trava." },
    { modulo: 'redes', dificuldade: 'iniciante', pergunta: "O que é um navegador?", opcoes: ["O Google", "Chrome, Firefox ou Safari", "O Windows", "Um vírus"], correta: 1, dica: "É o programa que abre sites." },
    { modulo: 'redes', dificuldade: 'iniciante', pergunta: "O que é o Google?", opcoes: ["Um sistema operacional", "Um motor de busca", "Um cabo de rede", "O dono da internet"], correta: 1, dica: "Ele ajuda você a achar informações." },
    { modulo: 'redes', dificuldade: 'iniciante', pergunta: "O que é uma URL?", opcoes: ["Um vírus", "O endereço de um site", "Um tipo de monitor", "Um cabo"], correta: 1, dica: "Exemplo: www.google.com" },
    { modulo: 'redes', dificuldade: 'iniciante', pergunta: "Para que serve a senha do Wi-Fi?", opcoes: ["Para ficar mais rápido", "Para proteger sua rede de invasores", "Para economizar luz", "Não serve para nada"], correta: 1, dica: "Segurança básica!" },
    { modulo: 'redes', dificuldade: 'iniciante', pergunta: "O que é um download?", opcoes: ["Enviar arquivos", "Baixar arquivos da internet", "Desligar o PC", "Formatar o disco"], correta: 1, dica: "Trazer dados para o seu dispositivo." },
    { modulo: 'redes', dificuldade: 'intermediario', pergunta: "O que faz o servidor DNS?", opcoes: ["Protege contra vírus", "Traduz nomes (site.com) em IPs", "Limpa o histórico", "Aumenta a velocidade"], correta: 1, dica: "Computadores só entendem números, o DNS nos ajuda a usar nomes." },
    { modulo: 'redes', dificuldade: 'intermediario', pergunta: "O que é latência (Lag)?", opcoes: ["Velocidade de download", "O tempo de atraso na resposta da rede", "O tamanho do roteador", "A cor dos cabos"], correta: 1, dica: "Crucial para jogos online e chamadas de vídeo." },
    { modulo: 'redes', dificuldade: 'intermediario', pergunta: "Qual a diferença entre 2.4GHz e 5GHz?", opcoes: ["5GHz é mais lento", "5GHz é mais rápido mas tem menor alcance", "2.4GHz é para Apple apenas", "Não há diferença"], correta: 1, dica: "Frequências diferentes oferecem vantagens diferentes." },
    { modulo: 'redes', dificuldade: 'intermediario', pergunta: "O que é um Firewall?", opcoes: ["Um vírus de fogo", "Uma barreira de segurança de rede", "Um ventilador", "Um cabo blindado"], correta: 1, dica: "Ele filtra o que pode entrar e sair da sua rede." },
    { modulo: 'redes', dificuldade: 'intermediario', pergunta: "O que é o protocolo HTTP?", opcoes: ["Regras de comunicação para a Web", "Um tipo de cabo", "Um satélite", "Um sistema operacional"], correta: 0, dica: "É a base da navegação em sites." },
    { modulo: 'redes', dificuldade: 'intermediario', pergunta: "O que é largura de banda?", opcoes: ["A largura do roteador", "Capacidade máxima de transmissão de dados", "O brilho da tela", "Peso dos arquivos"], correta: 1, dica: "Pense como a largura de uma estrada." },
    { modulo: 'redes', dificuldade: 'intermediario', pergunta: "Para que serve o comando PING?", opcoes: ["Para baixar fotos", "Para testar se um servidor está online", "Para formatar o PC", "Para ligar o Wi-Fi"], correta: 1, dica: "Ele mede o tempo de ida e volta de um pacote." },
    { modulo: 'redes', dificuldade: 'intermediario', pergunta: "O que é uma VPN?", opcoes: ["Um antivírus", "Rede Privada Virtual", "Internet pirata", "Um cabo de alta tensão"], correta: 1, dica: "Cria um túnel seguro para seus dados." },
    { modulo: 'redes', dificuldade: 'intermediario', pergunta: "O que é um Switch?", opcoes: ["Um videogame", "Aparelho que conecta vários cabos de rede local", "Um botão de luz", "Um monitor"], correta: 1, dica: "Gerencia a rede local cabeada." },
    { modulo: 'redes', dificuldade: 'intermediario', pergunta: "O que é o protocolo DHCP?", opcoes: ["Carrega a bateria", "Distribui IPs automaticamente", "Apaga fotos", "Reinicia o Wi-Fi"], correta: 1, dica: "Evita que você tenha que configurar o IP na mão." },
    { modulo: 'redes', dificuldade: 'avancado', pergunta: "O que é o Modelo OSI?", opcoes: ["Novo Windows", "Referência de 7 camadas para redes", "Fibra óptica", "Antena satelital"], correta: 1, dica: "Divide a comunicação em camadas lógicas." },
    { modulo: 'redes', dificuldade: 'avancado', pergunta: "O que é IPv6?", opcoes: ["6ª versão do Windows", "Novo sistema de endereços com 128 bits", "Cabo de 6 núcleos", "Vírus de roteador"], correta: 1, dica: "O IPv4 (32 bits) acabou, o IPv6 é o futuro." },
    { modulo: 'redes', dificuldade: 'avancado', pergunta: "O que é BGP?", opcoes: ["Protocolo de roteamento da Internet global", "Backup de arquivos", "Sistema de áudio", "Filtro de luz"], correta: 0, dica: "É o GPS que decide os caminhos da internet." },
    { modulo: 'redes', dificuldade: 'avancado', pergunta: "O que é criptografia ponta-a-ponta?", opcoes: ["Cabos de ouro", "Apenas emissor e receptor leem a mensagem", "Internet que não cai", "Antena de longo alcance"], correta: 1, dica: "O WhatsApp usa isso para privacidade." },
    { modulo: 'redes', dificuldade: 'avancado', pergunta: "O que é um ataque DDoS?", opcoes: ["Download rápido", "Sobrecarga de acesso para derrubar um site", "Vírus de celular", "Reinicialização forçada"], correta: 1, dica: "Vários computadores acessando o mesmo site ao mesmo tempo." },
    { modulo: 'redes', dificuldade: 'avancado', pergunta: "O que é Subnetting?", opcoes: ["Dividir uma rede em sub-redes menores", "Enterrar cabos", "Rede subterrânea", "Wi-Fi de baixo sinal"], correta: 0, dica: "Melhora o gerenciamento e segurança." },
    { modulo: 'redes', dificuldade: 'avancado', pergunta: "Qual a função da camada de transporte (TCP)?", opcoes: ["Mudar a cor dos dados", "Garantir a entrega correta e ordenada dos dados", "Ligar o roteador", "Aumentar a bateria"], correta: 1, dica: "Ela controla o fluxo e corrige erros." },
    { modulo: 'redes', dificuldade: 'avancado', pergunta: "O que é fibra óptica?", opcoes: ["Cabo de plástico", "Cabo que transmite dados via luz", "Internet via rádio", "Fio de energia"], correta: 1, dica: "O meio de transmissão mais rápido hoje." },
    { modulo: 'redes', dificuldade: 'avancado', pergunta: "O que é NAT?", opcoes: ["Marca de roteador", "Técnica de tradução de IPs locais para um IP público", "Cabo longo", "Antena de teto"], correta: 1, dica: "Permite que sua casa use um único IP da operadora." },
    { modulo: 'redes', dificuldade: 'avancado', pergunta: "O que é Topologia Mesh?", opcoes: ["Rede em linha", "Rede onde todos os pontos se conectam entre si", "Internet lenta", "Cabo trançado"], correta: 1, dica: "Garante que se um ponto falha, a rede continua." },

    // --- ELETRÔNICA (30 QUESTÕES) ---
    { modulo: 'eletronica', dificuldade: 'iniciante', pergunta: "O que é um Bit?", opcoes: ["Uma peça grande", "A menor unidade de informação (0 ou 1)", "Um monitor", "O teclado"], correta: 1, dica: "É como um interruptor." },
    { modulo: 'eletronica', dificuldade: 'iniciante', pergunta: "Quantos bits tem 1 Byte?", opcoes: ["10", "8", "100", "4"], correta: 1, dica: "O padrão da arquitetura de computadores." },
    { modulo: 'eletronica', dificuldade: 'iniciante', pergunta: "O que o computador entende?", opcoes: ["Apenas binário (0 e 1)", "Português", "Fotos", "Cores"], correta: 0, dica: "Tudo é convertido em eletricidade." },
    { modulo: 'eletronica', dificuldade: 'iniciante', pergunta: "O que é o Hardware?", opcoes: ["A parte física", "A parte lógica", "Os jogos", "O Windows"], correta: 0, dica: "Tudo o que você pode tocar." },
    { modulo: 'eletronica', dificuldade: 'iniciante', pergunta: "O que é o Software?", opcoes: ["A parte física", "Os programas e apps", "O mouse", "Os cabos"], correta: 1, dica: "É a inteligência que roda no hardware." },
    { modulo: 'eletronica', dificuldade: 'iniciante', pergunta: "Para que serve o processador?", opcoes: ["Para limpar o PC", "É o cérebro que executa ordens", "Para guardar fotos", "Para carregar a bateria"], correta: 1, dica: "CPU significa Central Processing Unit." },
    { modulo: 'eletronica', dificuldade: 'iniciante', pergunta: "O que é a Memória RAM?", opcoes: ["Onde ficam as fotos para sempre", "Memória temporária para trabalho", "Um tipo de vírus", "O carregador"], correta: 1, dica: "Limpada quando o PC desliga." },
    { modulo: 'eletronica', dificuldade: 'iniciante', pergunta: "O que é um transistor?", opcoes: ["Um rádio antigo", "Um interruptor eletrônico minúsculo", "Um cabo", "O monitor"], correta: 1, dica: "A base de toda a eletrônica moderna." },
    { modulo: 'eletronica', dificuldade: 'iniciante', pergunta: "O que é um circuito integrado (Chip)?", opcoes: ["Um pedaço de batata", "Vários transistores em uma peça pequena", "Um cabo de rede", "O teclado"], correta: 1, dica: "Fez os computadores ficarem pequenos." },
    { modulo: 'eletronica', dificuldade: 'iniciante', pergunta: "O que é uma placa-mãe?", opcoes: ["Quem fabrica o PC", "A placa que conecta todos os componentes", "Onde carrega a bateria", "O HD"], correta: 1, dica: "A central de conexões interna." },
    { modulo: 'eletronica', dificuldade: 'intermediario', pergunta: "O que faz a Porta Lógica AND?", opcoes: ["Saída ligada se AMBAS entradas forem 1", "Soma os números", "Divide a energia", "Inverte o sinal"], correta: 0, dica: "Só é verdade se TUDO for verdade." },
    { modulo: 'eletronica', dificuldade: 'intermediario', pergunta: "O que faz a Porta Lógica NOT?", opcoes: ["Inverte o sinal (0 vira 1)", "Apaga os dados", "Soma os valores", "Dobra a voltagem"], correta: 0, dica: "Ela é o opositor." },
    { modulo: 'eletronica', dificuldade: 'intermediario', pergunta: "Qual a diferença entre analógico e digital?", opcoes: ["Digital é luz, Analógico é cabo", "Analógico varia continuamente, Digital usa degraus (0/1)", "Não há diferença", "Analógico é mais rápido"], correta: 1, dica: "O mundo é analógico, o computador é digital." },
    { modulo: 'eletronica', dificuldade: 'intermediario', pergunta: "O que é um LED?", opcoes: ["Luz que gasta muito", "Diodo Emissor de Luz", "Um tipo de bateria", "Cabo de rede"], correta: 1, dica: "Eletrônica que emite luz com baixo consumo." },
    { modulo: 'eletronica', dificuldade: 'intermediario', pergunta: "Para que serve um capacitor?", opcoes: ["Para fritar o PC", "Para armazenar pequenas cargas de energia", "Para aumentar o Wi-Fi", "Para limpar o monitor"], correta: 1, dica: "Pense como uma mini-bateria de resposta rápida." },
    { modulo: 'eletronica', dificuldade: 'intermediario', pergunta: "O que é um resistor?", opcoes: ["Componente que dificulta a passagem da corrente", "Luz que brilha forte", "Carregador", "Monitor"], correta: 0, dica: "Ele controla o fluxo de elétrons." },
    { modulo: 'eletronica', dificuldade: 'intermediario', pergunta: "O que é a tabela ASCII?", opcoes: ["Um jogo", "Padrão que associa números a letras", "Tipo de cabo", "Antivírus"], correta: 1, dica: "Graças a ela você lê este texto." },
    { modulo: 'eletronica', dificuldade: 'intermediario', pergunta: "O que é Hertz (Hz)?", opcoes: ["Peso do PC", "Unidade de frequência (ciclos por segundo)", "Preço do hardware", "Comprimento do cabo"], correta: 1, dica: "Mede a velocidade do processador." },
    { modulo: 'eletronica', dificuldade: 'intermediario', pergunta: "O que é um sensor?", opcoes: ["Uma bateria", "Componente que reage ao ambiente (luz, calor)", "Um mouse", "O Windows"], correta: 1, dica: "Traduz fenômenos físicos em sinais elétricos." },
    { modulo: 'eletronica', dificuldade: 'intermediario', pergunta: "Para que serve a pasta térmica?", opcoes: ["Colar o monitor", "Ajudar na dissipação de calor do processador", "Lavar o teclado", "Consertar cabos"], correta: 1, dica: "Fica entre o processador e o cooler." },
    { modulo: 'eletronica', dificuldade: 'avancado', pergunta: "O que é um sinal PWM?", opcoes: ["Som de rádio", "Modulação por Largura de Pulso para controle", "Cabo blindado", "Sinal de vídeo 4K"], correta: 1, dica: "Usado para controlar velocidade de motores e brilho de LEDs." },
    { modulo: 'eletronica', dificuldade: 'avancado', pergunta: "O que faz a Porta Lógica XOR?", opcoes: ["Soma tudo", "Saída 1 apenas se as entradas forem DIFERENTES", "Inverte o sinal", "Divide a tensão"], correta: 1, dica: "Exclusivo: um ou outro, mas não ambos." },
    { modulo: 'eletronica', dificuldade: 'avancado', pergunta: "O que é um microcontrolador (ex: Arduino)?", opcoes: ["Um computador completo em um único chip", "Um cabo de força", "Um monitor", "Uma bateria"], correta: 0, dica: "Possui CPU, memória e entradas/saídas num chip só." },
    { modulo: 'eletronica', dificuldade: 'avancado', pergunta: "Qual a função de um osciloscópio?", opcoes: ["Para ver filmes", "Para visualizar ondas elétricas no tempo", "Para carregar o celular", "Para medir o peso"], correta: 1, dica: "Olhos do engenheiro eletrônico." },
    { modulo: 'eletronica', dificuldade: 'avancado', pergunta: "O que é um Flip-Flop?", opcoes: ["Um tipo de chinelo", "Circuito que armazena 1 bit de memória", "Um ventilador", "Cabo de rede"], correta: 1, dica: "Bloco básico de construção de memórias." },
    { modulo: 'eletronica', dificuldade: 'avancado', pergunta: "O que é a Lei de Moore?", opcoes: ["Lei da gravidade", "Previsão de que o nº de transistores dobra a cada 2 anos", "Lei do trânsito", "Regra de design de sites"], correta: 1, dica: "Explica por que o hardware evolui tão rápido." },
    { modulo: 'eletronica', dificuldade: 'avancado', pergunta: "O que é arquitetura x86?", opcoes: ["Tamanho do gabinete", "Conjunto de instruções de processadores (Intel/AMD)", "Velocidade da internet", "Tipo de cabo"], correta: 1, dica: "Padrão da maioria dos PCs de mesa." },
    { modulo: 'eletronica', dificuldade: 'avancado', pergunta: "O que faz um Conversor AD?", opcoes: ["Transforma sinal Analógico em Digital", "Aumenta a bateria", "Limpa o cooler", "Muda a cor do LED"], correta: 0, dica: "Permite que o PC 'ouça' o mundo real." },
    { modulo: 'eletronica', dificuldade: 'avancado', pergunta: "O que é o Clock do processador?", opcoes: ["O relógio do Windows", "Frequência de pulso que sincroniza as ordens", "Despertador", "Cronômetro de jogos"], correta: 1, dica: "Dita o ritmo de trabalho do chip." },
    { modulo: 'eletronica', dificuldade: 'avancado', pergunta: "O que é um Sistema Embarcado?", opcoes: ["Computador em um navio", "Computador dedicado a uma função específica (ex: micro-ondas)", "Vírus marinho", "Cabo de rede"], correta: 1, dica: "Eletrônica invisível que controla aparelhos." },

    // --- CIRCUITOS (30 QUESTÕES) ---
    { modulo: 'circuitos', dificuldade: 'iniciante', pergunta: "O que é Tensão Elétrica (Volts)?", opcoes: ["A velocidade dos elétrons", "A pressão ou força que empurra os elétrons", "O calor do fio", "O peso da bateria"], correta: 1, dica: "Pense na pressão da água em um cano." },
    { modulo: 'circuitos', dificuldade: 'iniciante', pergunta: "O que é Corrente Elétrica (Amperes)?", opcoes: ["A cor da luz", "O fluxo de elétrons pelo fio", "O tamanho da tomada", "A marca da energia"], correta: 1, dica: "É a quantidade de elétrons passando." },
    { modulo: 'circuitos', dificuldade: 'iniciante', pergunta: "Qual material é um bom condutor?", opcoes: ["Borracha", "Cobre", "Madeira", "Plástico"], correta: 1, dica: "Metais geralmente deixam a energia passar fácil." },
    { modulo: 'circuitos', dificuldade: 'iniciante', pergunta: "O que é um curto-circuito?", opcoes: ["Um fio muito curto", "Caminho de baixa resistência que gera calor e faíscas", "Internet rápida", "Lâmpada queimada"], correta: 1, dica: "Perigoso! Pode causar incêndios." },
    { modulo: 'circuitos', dificuldade: 'iniciante', pergunta: "Para que serve o disjuntor?", opcoes: ["Para economizar luz", "Para desligar a rede em caso de sobrecarga", "Para aumentar a voltagem", "Para iluminar a casa"], correta: 1, dica: "É a segurança da sua instalação elétrica." },
    { modulo: 'circuitos', dificuldade: 'iniciante', pergunta: "Qual a unidade de Resistência?", opcoes: ["Watts", "Ohms", "Volts", "Amperes"], correta: 1, dica: "Mede o quanto o material dificulta a passagem." },
    { modulo: 'circuitos', dificuldade: 'iniciante', pergunta: "O que é um circuito aberto?", opcoes: ["Circuito que funciona bem", "Circuito onde o caminho está interrompido (luz apaga)", "Tomada aberta", "Cabo descascado"], correta: 1, dica: "A energia não consegue circular." },
    { modulo: 'circuitos', dificuldade: 'iniciante', pergunta: "O que acontece se você tocar em um condutor energizado?", opcoes: ["Fica mais inteligente", "Leva um choque elétrico", "Não acontece nada", "Sua bateria carrega"], correta: 1, dica: "A corrente passa pelo seu corpo." },
    { modulo: 'circuitos', dificuldade: 'iniciante', pergunta: "Para que serve a bateria?", opcoes: ["Armazenar energia química para gerar eletricidade", "Aumentar a internet", "Limpar o PC", "Esfriar os fios"], correta: 0, dica: "Uma fonte de energia portátil." },
    { modulo: 'circuitos', dificuldade: 'iniciante', pergunta: "O que é a Potência (Watts)?", opcoes: ["A cor da energia", "Trabalho realizado pela energia por segundo", "Tamanho da tomada", "Peso do cabo"], correta: 1, dica: "Mede o consumo real do aparelho." },
    { modulo: 'circuitos', dificuldade: 'intermediario', pergunta: "Qual a Lei de Ohm?", opcoes: ["V = R x I", "V = R + I", "P = V + I", "E = mc²"], correta: 0, dica: "Tensão é igual a Resistência vezes Corrente." },
    { modulo: 'circuitos', dificuldade: 'intermediario', pergunta: "O que é o Efeito Joule?", opcoes: ["Energia vira som", "Energia elétrica vira calor ao passar por uma resistência", "Internet rápida", "Fio que brilha"], correta: 1, dica: "É como o chuveiro e o ferro de passar funcionam." },
    { modulo: 'circuitos', dificuldade: 'intermediario', pergunta: "Qual a diferença entre Corrente Contínua (CC) e Alternada (CA)?", opcoes: ["Não há diferença", "CA muda de sentido periodicamente; CC flui sempre no mesmo sentido", "CC é para casas, CA é para pilhas", "CA é azul, CC é vermelho"], correta: 1, dica: "Tomada é CA, Pilha é CC." },
    { modulo: 'circuitos', dificuldade: 'intermediario', pergunta: "O que é um circuito em série?", opcoes: ["Vários caminhos para a energia", "Energia passa por um componente após o outro em um único caminho", "Circuito de rádio", "Tomada inteligente"], correta: 1, dica: "Se um quebra, todos param." },
    { modulo: 'circuitos', dificuldade: 'intermediario', pergunta: "O que é um circuito em paralelo?", opcoes: ["Um único caminho", "Energia se divide em vários caminhos independentes", "Dois fios grudados", "Circuito de pilha"], correta: 1, dica: "É como as lâmpadas da sua casa são ligadas." },
    { modulo: 'circuitos', dificuldade: 'intermediario', pergunta: "Para que serve o multímetro?", opcoes: ["Medir distâncias", "Medir tensão, corrente e resistência", "Medir o peso", "Medir a temperatura do café"], correta: 1, dica: "Ferramenta essencial do eletricista." },
    { modulo: 'circuitos', dificuldade: 'intermediario', pergunta: "O que é o Fio Terra?", opcoes: ["Fio enterrado no jardim", "Fio de segurança que desvia fugas de corrente para o solo", "Cabo de internet", "Fio que traz energia da rua"], correta: 1, dica: "Protege contra choques na carcaça dos aparelhos." },
    { modulo: 'circuitos', dificuldade: 'intermediario', pergunta: "O que é um fusível?", opcoes: ["Um cabo longo", "Componente que 'queima' para proteger o circuito de excesso de corrente", "Uma lâmpada pequena", "Um tipo de bateria"], correta: 1, dica: "Sacrifício para salvar o resto do aparelho." },
    { modulo: 'circuitos', dificuldade: 'intermediario', pergunta: "O que é um semicondutor?", opcoes: ["Metade de um fio", "Material que conduz apenas sob certas condições", "Isolante perfeito", "Cabo de rede"], correta: 1, dica: "O silício é o exemplo mais famoso." },
    { modulo: 'circuitos', dificuldade: 'intermediario', pergunta: "O que é frequência (Hz) na rede elétrica?", opcoes: ["Preço da conta de luz", "Nº de vezes que a corrente alternada inverte o sentido por segundo", "Grossura do fio", "Peso do transformador"], correta: 1, dica: "No Brasil, o padrão é 60Hz." },
    { modulo: 'circuitos', dificuldade: 'avancado', pergunta: "O que é a Reatância Indutiva?", opcoes: ["Resistência ao calor", "Oposição à mudança de corrente causada por bobinas", "Fio solto", "Cor da faísca"], correta: 1, dica: "Ocorre em motores e transformadores." },
    { modulo: 'circuitos', dificuldade: 'avancado', pergunta: "O que é Fator de Potência?", opcoes: ["Tamanho da bateria", "Relação entre energia real usada e energia total fornecida", "Preço do KWh", "Velocidade da luz"], correta: 1, dica: "Indica quão eficiente é o uso da energia." },
    { modulo: 'circuitos', dificuldade: 'avancado', pergunta: "O que faz um Transformador?", opcoes: ["Muda a cor da luz", "Altera os níveis de tensão e corrente usando magnetismo", "Gera energia do nada", "Conecta o Wi-Fi"], correta: 1, dica: "Pode aumentar ou diminuir a voltagem." },
    { modulo: 'circuitos', dificuldade: 'avancado', pergunta: "O que é um Tiristor (SCR)?", opcoes: ["Um tipo de parafuso", "Semicondutor que funciona como uma chave controlada", "Fio de alta tensão", "Lâmpada potente"], correta: 1, dica: "Usado em controles de potência industrial." },
    { modulo: 'circuitos', dificuldade: 'avancado', pergunta: "O que é impedância?", opcoes: ["Atraso na internet", "A oposição total ao fluxo de corrente em circuitos de CA", "Peso do motor", "Calor da fiação"], correta: 1, dica: "Combina resistência, indutância e capacitância." },
    { modulo: 'circuitos', dificuldade: 'avancado', pergunta: "O que é Harmônica em sistemas elétricos?", opcoes: ["Música ambiente", "Distorções na onda senoidal da corrente", "Fios que balançam", "Lâmpadas que piscam"], correta: 1, dica: "Causada por aparelhos eletrônicos modernos, pode aquecer cabos." },
    { modulo: 'circuitos', dificuldade: 'avancado', pergunta: "O que faz um Inversor de Frequência?", opcoes: ["Muda o relógio", "Controla a velocidade de motores variando a frequência", "Gera Wi-Fi", "Muda a voltagem da pilha"], correta: 1, dica: "Muito usado em ar-condicionados 'Inverter'." },
    { modulo: 'circuitos', dificuldade: 'avancado', pergunta: "O que é o Teorema de Kirchhoff?", opcoes: ["Energia se perde no fio", "A soma das correntes que entram em um nó é igual à soma das que saem", "Lei de trânsito", "Regra de cores de cabos"], correta: 1, dica: "Nada se cria, tudo se distribui no nó." },
    { modulo: 'circuitos', dificuldade: 'avancado', pergunta: "O que é a Ponte de Graetz?", opcoes: ["Ponte de travessia", "Circuito que converte Corrente Alternada em Contínua", "Cabo de rede", "Tipo de bateria"], correta: 1, dica: "Presente dentro de quase todo carregador." },
    { modulo: 'circuitos', dificuldade: 'avancado', pergunta: "O que é a constante de tempo (RC)?", opcoes: ["Hora de dormir", "Tempo que um capacitor leva para carregar até certo nível", "Velocidade do mouse", "Duração da bateria"], correta: 1, dica: "Crucial em circuitos de temporização." }
];

let moduloSelecionado = '';
let questoesAtuais = [];
let indiceAtual = 0;
let acertos = 0;
let erros = 0;
let historico = [];

function selecionarModulo(m) {
    moduloSelecionado = m;
    document.querySelectorAll('.btn-modulo').forEach(b => b.classList.remove('border-ollo', 'bg-ollo/10'));
    event.currentTarget.classList.add('border-ollo', 'bg-ollo/10');
    document.getElementById('area-dificuldade').classList.remove('hidden');
}

function iniciarQuiz(d) {
    questoesAtuais = bancoDeQuestoes.filter(q => q.modulo === moduloSelecionado && q.dificuldade === d);
    indiceAtual = 0; acertos = 0; erros = 0; historico = [];
    document.getElementById('tela-selecao').classList.add('hidden');
    document.getElementById('tela-quiz').classList.remove('hidden');
    renderizarPergunta();
}

function renderizarPergunta() {
    document.getElementById('feedback-imediato').classList.add('hidden');
    const q = questoesAtuais[indiceAtual];
    document.getElementById('progresso-texto').innerText = `Questão ${indiceAtual + 1} de ${questoesAtuais.length}`;
    document.getElementById('placar-acertos').innerText = acertos;
    document.getElementById('placar-erros').innerText = erros;
    document.getElementById('pergunta-texto').innerText = q.pergunta;
    const container = document.getElementById('opcoes-container');
    container.innerHTML = '';
    q.opcoes.forEach((opcao, index) => {
        const btn = document.createElement('button');
        btn.className = 'w-full text-left p-4 bg-slate-50 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-2xl font-bold hover:border-ollo transition-all';
        btn.innerText = opcao;
        btn.onclick = () => processar(index, btn);
        container.appendChild(btn);
    });
}

function processar(idx, btn) {
    const q = questoesAtuais[indiceAtual];
    const acertou = (idx === q.correta);
    if(acertou) { acertos++; btn.classList.add('bg-green-500/10', 'border-green-500'); }
    else { erros++; btn.classList.add('bg-red-500/10', 'border-red-500'); }
    historico.push({pergunta: q.pergunta, acertou, dica: q.dica});
    setTimeout(() => mostrarFeedback(acertou, q.dica), 600);
}

function mostrarFeedback(acertou, dica) {
    const f = document.getElementById('feedback-imediato');
    f.classList.remove('hidden');
    document.getElementById('feedback-titulo').innerText = acertou ? "Correto!" : "Ops, quase...";
    document.getElementById('feedback-mensagem').innerText = acertou ? "Você domina o assunto." : `Dica: ${dica}`;
}

function proximaPergunta() {
    indiceAtual++;
    if(indiceAtual >= questoesAtuais.length) final(); else renderizarPergunta();
}

function final() {
    document.getElementById('tela-quiz').classList.add('hidden');
    document.getElementById('tela-resultado').classList.remove('hidden');
    document.getElementById('pontuacao-texto').innerText = `${acertos}/${questoesAtuais.length}`;
}
