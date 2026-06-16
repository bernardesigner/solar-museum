// Dados Educativos do Museu Cósmico - Sistema Solar

export const celestialData = [
  {
    id: "entrada",
    name: "Entrada do Museu",
    type: "Introdução",
    tagline: "Bem-vindo à Jornada Cósmica",
    intro: "Explore o nosso lar no universo. Uma jornada que vai do calor escaldante do Sol até a fronteira gelada de Plutão, revelando os mistérios do espaço e da gravidade.",
    stats: {
      "Idade do Sistema": "4.6 Bilhões de anos",
      "Estrela Principal": "Sol (Anã Amarela)",
      "Número de Planetas": "8 Oficiais",
      "Planetas Anões": "5 Reconhecidos"
    },
    general: "O Sistema Solar se formou a partir do colapso de uma nuvem molecular gigante. A maior parte da massa colapsou no centro, formando o Sol, enquanto o restante se achatou em um disco protoplanetário a partir do qual os planetas, luas, asteroides e outros corpos celestes se formaram. A gravidade governa todos os movimentos neste bailado cósmico, mantendo os planetas em órbitas elípticas ao redor da nossa estrela central.",
    composition: "O Sistema Solar é dividido em duas grandes regiões: o Sistema Solar Interno, composto por quatro planetas rochosos (Mercúrio, Vênus, Terra e Marte) ricos em metais e silicatos, e o Sistema Solar Externo, composto pelos gigantes gasosos (Júpiter e Saturno) e gigantes gelados (Urano e Netuno), ricos em hidrogênio, hélio, água, amônia e metano.",
    curiosities: [
      "Quase toda a massa do Sistema Solar (99,86%) está concentrada no Sol.",
      "A distância média da Terra ao Sol é de 150 milhões de quilômetros, uma unidade conhecida como Unidade Astronômica (UA).",
      "O Sistema Solar orbita o centro da Via Láctea a uma velocidade de aproximadamente 220 km/s, levando cerca de 230 milhões de anos para completar uma órbita."
    ],
    missions: [
      "Voyager 1 e 2 (Lançadas em 1977, as primeiras a explorar os quatro gigantes externos e cruzar a heliopausa).",
      "Hubble (Telescópio espacial que revolucionou nossa compreensão visual e científica do cosmos local)."
    ]
  },
  {
    id: "sol",
    name: "O Sol",
    type: "Estrela anã amarela (G2V)",
    tagline: "O Motor Gravitacional do Sistema",
    intro: "O Sol é o coração energético do nosso sistema. Sua imensa massa gera a força gravitacional que une todos os planetas em órbita.",
    stats: {
      "Distância Média": "Centro",
      "Diâmetro": "1.392.700 km",
      "Temp. Superfície": "5.500 °C",
      "Gravidade Relativa": "28x a da Terra"
    },
    general: "O Sol é uma estrela de sequência principal do tipo G que funde 600 milhões de toneladas de hidrogênio em hélio a cada segundo em seu núcleo, transformando matéria em energia na forma de luz e calor. Esta energia sustenta a fotossíntese e possibilita a existência de água líquida e vida na Terra.",
    composition: "A composição química do Sol é dominada por Hidrogênio (cerca de 73%) e Hélio (cerca de 25%), com vestígios de elementos mais pesados como Oxigênio, Carbono, Néon e Ferro.",
    atmosphere: "A atmosfera solar é composta pela fotosfera (superfície visível), cromosfera e a coroa (a camada mais externa e extremamente quente, que se estende por milhões de quilômetros no espaço).",
    curiosities: [
      "O núcleo solar atinge uma temperatura de 15 milhões de graus Celsius, onde ocorre a fusão nuclear.",
      "O Sol passa por ciclos de atividade de 11 anos, marcados pela inversão de seus polos magnéticos e pelo aumento de manchas solares e erupções.",
      "O vento solar é um fluxo contínuo de partículas carregadas que viaja a velocidades de até 800 km/s por todo o Sistema Solar."
    ],
    missions: [
      "SOHO (Observatório Solar e Heliostático da NASA/ESA).",
      "Parker Solar Probe (A primeira missão a 'tocar' a coroa solar, voando mais perto da estrela do que qualquer outra sonda)."
    ]
  },
  {
    id: "mercurio",
    name: "Mercúrio",
    type: "Planeta Rochoso",
    tagline: "O Mundo de Extremos Térmicos",
    intro: "O planeta mais próximo do Sol é um deserto rochoso sem atmosfera significativa, exibindo as maiores amplitudes térmicas do Sistema Solar.",
    stats: {
      "Distância Média": "0,39 UA",
      "Diâmetro": "4.879 km",
      "Período de Rotação": "59 dias terrestres",
      "Período Orbital": "88 dias terrestres",
      "Temperatura Média": "-180 °C a 430 °C",
      "Gravidade": "0,38 g"
    },
    general: "Mercúrio é o menor planeta do Sistema Solar. Devido à sua proximidade com o Sol e rotação lenta, o lado diurno é cozido a temperaturas que derretem chumbo, enquanto o lado noturno cai para níveis congelantes de frio espacial.",
    composition: "Apresenta um núcleo metálico gigante que ocupa cerca de 85% do seu raio, envolto por um manto e crosta rochosos compostos por silicatos.",
    atmosphere: "Mercúrio não possui atmosfera estável, apenas uma tênue exossfera composta por átomos arrancados de sua superfície pelo vento solar (hélio, sódio, oxigênio).",
    curiosities: [
      "Apesar de estar mais perto do Sol, Mercúrio não é o planeta mais quente (Vênus ganha esse título devido ao efeito estufa).",
      "Existem crateras nos polos de Mercúrio que nunca recebem luz solar e abrigam depósitos de gelo de água puro.",
      "Um dia solar em Mercúrio dura aproximadamente 176 dias terrestres, o dobro do seu ano!"
    ],
    missions: [
      "Mariner 10 (Primeira sonda a sobrevoar o planeta em 1974).",
      "MESSENGER (Orbitou Mercúrio entre 2011 e 2015, mapeando-o em detalhes).",
      "BepiColombo (Missão conjunta ESA/JAXA a caminho do planeta)."
    ]
  },
  {
    id: "venus",
    name: "Vênus",
    type: "Planeta Rochoso",
    tagline: "O Inferno Estufa",
    intro: "Vênus é frequentemente chamado de planeta irmão da Terra devido ao tamanho, mas suas condições na superfície são as mais hostis do sistema.",
    stats: {
      "Distância Média": "0,72 UA",
      "Diâmetro": "12.104 km",
      "Período de Rotação": "243 dias (retrógrado)",
      "Período Orbital": "225 dias terrestres",
      "Temperatura Média": "460 °C",
      "Gravidade": "0,90 g"
    },
    general: "Vênus é envolto por uma densa e opaca camada de nuvens ácidas que aprisiona o calor em um efeito estufa descontrolado. A pressão atmosférica na superfície é 92 vezes maior que a da Terra, o equivalente a estar a 900 metros de profundidade no oceano.",
    composition: "Semelhante à Terra, com núcleo de ferro-níquel, manto de silicato e uma crosta rochosa basáltica com sinais abundantes de vulcanismo passado (ou ativo).",
    atmosphere: "Atmosfera extremamente densa composta por 96,5% de Dióxido de Carbono (CO2) e 3,5% de Nitrogênio, com nuvens espessas de Ácido Sulfúrico.",
    curiosities: [
      "Vênus gira em direção retrógrada (o Sol nasce no oeste e se põe no leste). Seu dia de rotação é maior que seu ano orbital.",
      "É o objeto mais brilhante no céu noturno depois da Lua, popularmente conhecido como 'Estrela d'Alva'.",
      "Sondas enviadas à superfície soviéticas Venera sobreviveram apenas algumas horas antes de serem esmagadas e derretidas."
    ],
    missions: [
      "Venera (Série soviética de pousadores bem-sucedidos nas décadas de 70 e 80).",
      "Magellan (Mapeou a topografia de Vênus usando radar nos anos 90).",
      "Akatsuki (Sonda climática japonesa atualmente estudando a atmosfera venusiana)."
    ]
  },
  {
    id: "terra",
    name: "Terra",
    type: "Planeta Rochoso",
    tagline: "O Oásis de Água Líquida",
    intro: "Nosso lar é o único local conhecido no universo que abriga vida. Sua atmosfera rica em oxigênio e oceanos de água líquida criam as condições perfeitas.",
    stats: {
      "Distância Média": "1,0 UA",
      "Diâmetro": "12.742 km",
      "Período de Rotação": "24 horas",
      "Período Orbital": "365,25 dias",
      "Temperatura Média": "15 °C",
      "Gravidade": "1,0 g"
    },
    general: "A Terra possui uma biosfera dinâmica sustentada por ciclos de água e carbono, placas tectônicas ativas e um forte campo magnético gerado pelo seu núcleo externo metálico em rotação. Esse escudo magnético desvia o vento solar prejudicial, protegendo a atmosfera e a vida.",
    composition: "Núcleo interno metálico sólido (Ferro-Níquel), núcleo externo líquido, manto de silicato viscoso e uma crosta fina de placas tectônicas flutuantes.",
    atmosphere: "Composta principalmente por Nitrogênio (78%) e Oxigênio (21%), com pequenas quantidades de Argônio, Dióxido de Carbono e vapor de água, permitindo a regulação térmica moderada.",
    habitability: "Perfeita. A Terra está no meio da Zona Habitável do Sol, onde a temperatura permite que a água exista em estado líquido estável na superfície, um pré-requisito fundamental para a química orgânica da vida.",
    moons: [
      {
        name: "A Lua",
        details: "O único satélite natural da Terra. Sua força gravitacional cria as marés oceânicas e estabiliza a inclinação axial da Terra, o que garante estações do ano regulares e clima estável. Não possui atmosfera significativa nem água líquida superficial, mas abriga depósitos de gelo em crateras polares permanentemente sombreadas. Foi o único corpo celeste fora da Terra visitado por seres humanos."
      }
    ],
    curiosities: [
      "A Terra não é uma esfera perfeita, mas sim um esferoide oblato devido à força centrífuga de sua rotação.",
      "A maior parte do oxigênio da Terra é produzida por fitoplâncton nos oceanos, não pelas florestas terrestres.",
      "O campo magnético da Terra é dinâmico e seus polos norte e sul magnéticos se movem continuamente."
    ],
    missions: [
      "Apollo (Programa espacial humano que levou 12 astronautas à Lua).",
      "ISS (Estação Espacial Internacional, laboratório de pesquisa orbital tripulado continuamente)."
    ]
  },
  {
    id: "lua",
    name: "A Lua",
    type: "Satélite Natural",
    tagline: "Nossa Companheira Silenciosa",
    intro: "A Lua é o satélite natural da Terra, um mundo estéril marcado por crateras de impacto que guarda registros geológicos intactos da história do sistema solar.",
    stats: {
      "Distância Média": "384.400 km (da Terra)",
      "Diâmetro": "3.474 km",
      "Período de Rotação": "27,3 dias (sincronizada)",
      "Período Orbital": "27,3 dias (sincronizada)",
      "Temperatura Média": "-130 °C a 120 °C",
      "Gravidade": "0,17 g"
    },
    general: "A Lua está em rotação sincronizada com a Terra, o que significa que ela sempre nos mostra a mesma face. Formou-se a partir dos destroços resultantes da colisão de um protoplaneta do tamanho de Marte (chamado Theia) com a Terra primitiva, há cerca de 4,5 bilhões de anos.",
    composition: "A Lua possui uma crosta rica em anortosito e basalto, um manto de silicato e possivelmente um núcleo de ferro muito pequeno.",
    atmosphere: "Praticamente inexistente, contendo apenas uma tênue camada de gases chamada exossfera (sódio, hélio, argônio).",
    curiosities: [
      "A gravidade da Lua é apenas 1/6 da gravidade terrestre.",
      "As planícies escuras que vemos na Lua são chamadas de 'Maria' (mares), que na verdade são bacias de lava vulcânica solidificada.",
      "A Lua afasta-se da Terra cerca de 3,8 centímetros a cada ano devido a transferências de energia de maré."
    ],
    missions: [
      "Apollo 11 (Primeiro pouso tripulado em 1969, Neil Armstrong e Buzz Aldrin).",
      "Chang'e (Programa espacial chinês que pousou no lado oculto da Lua pela primeira vez).",
      "Artemis (Programa atual da NASA para retornar astronautas à superfície lunar)."
    ]
  },
  {
    id: "marte",
    name: "Marte",
    type: "Planeta Rochoso",
    tagline: "O Planeta Vermelho",
    intro: "Marte é um deserto frio e seco com uma atmosfera tênue, apresentando fortes evidências de ter abrigado lagos e rios de água líquida no passado.",
    stats: {
      "Distância Média": "1,52 UA",
      "Diâmetro": "6.779 km",
      "Período de Rotação": "24,6 horas",
      "Período Orbital": "687 dias terrestres",
      "Temperatura Média": "-60 °C",
      "Gravidade": "0,38 g"
    },
    general: "Marte atrai cientistas pela presença de gelo de água sob o solo e calotas polares. A cor avermelhada do planeta vem do óxido de ferro (ferrugem) abundante em seu solo. Apresenta o maior vulcão do Sistema Solar, o Olympus Mons, e um cânion gigante chamado Valles Marineris.",
    composition: "Composto por rocha basáltica e minerais de ferro, com um manto rochoso e um pequeno núcleo metálico que esfriou e perdeu seu campo magnético global.",
    atmosphere: "Atmosfera muito fina, composta por 95% de Dióxido de Carbono (CO2), o que fornece pouco isolamento térmico e nenhuma proteção substancial contra radiação solar.",
    habitability: "Interesse Astrobiológico Alto. A busca por bioassinaturas microscópicas do passado de Marte é o foco das missões atuais. O planeta possui água na forma de gelo, e no passado antigo tinha uma atmosfera mais espessa e água líquida corrente em sua superfície.",
    moons: [
      {
        name: "Fobos",
        details: "A maior das duas luas. Um pequeno corpo irregular com forma de batata que orbita muito perto de Marte, a apenas 6.000 km da superfície. Está gradualmente espiralando em direção ao planeta e pode se romper formando um anel no futuro."
      },
      {
        name: "Deimos",
        details: "A menor e mais externa das duas luas de Marte. É um asteroide capturado com superfície muito lisa devido ao preenchimento de poeira e regolito em suas crateras de impacto."
      }
    ],
    curiosities: [
      "O vulcão Olympus Mons é três vezes mais alto que o Monte Everest (cerca de 25 km de altura).",
      "Marte tem calotas polares que mudam de tamanho com as estações do ano, compostas por uma mistura de gelo de água e gelo seco (CO2 congelado).",
      "O dia em Marte é chamado de 'Sol' e dura quase o mesmo tempo que o dia da Terra."
    ],
    missions: [
      "Curiosity e Perseverance (Rovers da NASA investigando rochas sedimentares em busca de sinais de vida antiga).",
      "Hope (Sonda orbital dos Emirados Árabes Unidos estudando o clima marciano)."
    ]
  },
  {
    id: "asteroides",
    name: "Cinturão de Asteroides",
    type: "Zona de Transição",
    tagline: "Os Destroços da Criação",
    intro: "Entre Marte e Júpiter reside uma vasta coleção de rochas e poeira espacial, restos que nunca conseguiram se aglutinar para formar um planeta.",
    stats: {
      "Distância Média": "2,2 a 3,2 UA",
      "Massa Total": "4% da massa da Lua",
      "Maior Objeto": "Ceres (Planeta Anão)",
      "Asteroides Estimados": "Milhões"
    },
    general: "O Cinturão de Asteroides serve como uma demarcação natural entre o sistema solar interno rochoso e o externo gasoso. A imensa força gravitacional de Júpiter impediu que os blocos de construção planetários nessa região se fundissem em um único planeta, deixando destroços que datam da formação do sistema solar.",
    composition: "Varia de asteroides ricos em carbono (tipo C), silicatos rochosos (tipo S) a ricos em metais como ferro e níquel (tipo M). Ceres, o maior corpo, possui um manto de gelo de água sob sua crosta rochosa.",
    curiosities: [
      "Ao contrário dos filmes de ficção científica, os asteroides no cinturão estão muito distantes uns dos outros — geralmente centenas de milhares de quilômetros.",
      "Ceres abriga pontos brilhantes de sais minerais e suspeita-se que possua um oceano subterrâneo líquido.",
      "A soma de toda a massa do cinturão de asteroides é menor que a massa da nossa pequena Lua."
    ],
    missions: [
      "Dawn (Sonda da NASA que orbitou e investigou detalhadamente o asteroide gigante Vesta e o planeta anão Ceres).",
      "Psyche (Missão da NASA a caminho de um asteroide quase que inteiramente feito de metal)."
    ]
  },
  {
    id: "jupiter",
    name: "Júpiter",
    type: "Gigante Gasoso",
    tagline: "O Rei dos Planetas",
    intro: "Júpiter é o maior planeta do Sistema Solar, possuindo mais que o dobro da massa de todos os outros planetas combinados.",
    stats: {
      "Distância Média": "5,20 UA",
      "Diâmetro": "139.820 km",
      "Período de Rotação": "9,9 horas",
      "Período Orbital": "11,8 anos terrestres",
      "Temperatura Média": "-110 °C",
      "Gravidade": "2,53 g"
    },
    general: "Júpiter é um gigante composto por hidrogênio e hélio. Possui um campo magnético extremamente forte e uma atmosfera turbulenta caracterizada por faixas coloridas de nuvens e tempestades gigantescas, como a famosa Grande Mancha Vermelha, uma tempestade maior que a Terra que ruge há séculos.",
    composition: "Fluido gasoso que se torna hidrogênio metálico líquido sob pressões gigantescas em profundidade, envolvendo um pequeno núcleo rochoso e metálico denso.",
    atmosphere: "Atmosfera espessa composta por Hidrogênio (cerca de 89%) e Hélio (cerca de 10%), com nuvens formadas por cristais de Amônia e Hidrossulfeto de Amônio.",
    habitability: "Nula para o planeta em si. No entanto, suas luas geladas estão entre os alvos mais promissores na busca por vida extraterrestre.",
    moons: [
      {
        name: "Io",
        details: "O corpo vulcanicamente mais ativo do Sistema Solar. Suas centenas de vulcões cospem enxofre a centenas de quilômetros de altura, alimentados pelo calor de maré gerado pela atração gravitacional de Júpiter."
      },
      {
        name: "Europa",
        details: "Interesse Astrobiológico Altíssimo. Sob uma crosta de gelo global, Europa esconde um oceano de água líquida subterrâneo aquecido por forças de maré. É considerada um dos locais mais propícios para abrigar vida microbiana fora da Terra."
      },
      {
        name: "Ganimedes",
        details: "A maior lua do Sistema Solar (maior que o planeta Mercúrio). É a única lua conhecida com campo magnético próprio e também possui indícios de um oceano subterrâneo salgado."
      },
      {
        name: "Calisto",
        details: "Uma lua crivada de crateras, com uma das superfícies mais antigas e menos alteradas do sistema, agindo como um arquivo fóssil da infância cósmica."
      }
    ],
    curiosities: [
      "Júpiter tem o dia mais curto de todos os planetas, girando em seu eixo em pouco menos de 10 horas.",
      "A Grande Mancha Vermelha está encolhendo, mas ainda é grande o suficiente para engolir a Terra inteira.",
      "Funciona como um escudo gravitacional para o Sistema Solar interno, desviando muitos cometas perigosos."
    ],
    missions: [
      "Galileo (Orbitou Júpiter de 1995 a 2003, lançando uma sonda em sua atmosfera).",
      "Juno (Sonda da NASA atualmente estudando a estrutura interna e magnetosfera do planeta).",
      "JUICE (Missão da ESA lançada recentemente para explorar as luas geladas de Júpiter)."
    ]
  },
  {
    id: "saturno",
    name: "Saturno",
    type: "Gigante Gasoso",
    tagline: "A Joia dos Anéis",
    intro: "Famoso por seu sistema espetacular de anéis de gelo e rocha, Saturno é um gigante gasoso leve e o segundo maior planeta do sistema.",
    stats: {
      "Distância Média": "9,58 UA",
      "Diâmetro": "116.460 km",
      "Período de Rotação": "10,7 horas",
      "Período Orbital": "29,5 anos terrestres",
      "Temperatura Média": "-140 °C",
      "Gravidade": "1,06 g"
    },
    general: "Saturno é um planeta gasoso de baixa densidade — se houvesse um oceano grande o suficiente, ele flutuaria. Seus anéis se estendem por 282.000 quilômetros, mas têm apenas cerca de 10 metros de espessura média. Eles são compostos por bilhões de partículas de gelo de água pura, que variam de grãos de poeira a pedregulhos do tamanho de casas.",
    composition: "Semelhante a Júpiter: hidrogênio e hélio que se liquefazem sob pressão, com um núcleo interno de rocha e gelo comprimido.",
    atmosphere: "Predominantemente Hidrogênio (96%) e Hélio (3%), com vestígios de metano e amônia, apresentando neblinas espessas que suavizam suas bandas visuais.",
    habitability: "Nula para o planeta. Porém, suas luas Titã e Encélado possuem condições ideais para estudos astrobiológicos profundos.",
    moons: [
      {
        name: "Titã",
        details: "Interesse Astrobiológico Alto. A segunda maior lua do sistema é a única com uma atmosfera densa (rica em nitrogênio). Possui lagos e rios líquidos estáveis em sua superfície formados por Metano e Etano líquidos, além de um ciclo climático análogo ao da Terra, mas baseado em hidrocarbonetos."
      },
      {
        name: "Encélado",
        details: "Interesse Astrobiológico Altíssimo. Uma pequena lua de gelo que abriga um oceano subterrâneo global. Plumas de vapor de água, compostos orgânicos e sais minerais escapam ativamente por fraturas no polo sul, alimentando um dos anéis de Saturno e revelando energia hidrotérmica interna quente."
      }
    ],
    curiosities: [
      "Apesar de massivo, Saturno é o planeta menos denso do Sistema Solar, sendo menos denso que a própria água líquida.",
      "Os anéis de Saturno são jovens em termos geológicos, formados provavelmente nos últimos 100 milhões de anos a partir da destruição de uma antiga lua de gelo.",
      "Apresenta uma tempestade hexagonal permanente e bizarra girando em seu polo norte."
    ],
    missions: [
      "Voyager 1 e 2 (Forneceram as primeiras imagens detalhadas dos anéis nos anos 80).",
      "Cassini-Huygens (Orbitou Saturno por 13 anos e pousou a sonda Huygens na misteriosa superfície de Titã em 2005)."
    ]
  },
  {
    id: "urano",
    name: "Urano",
    type: "Gigante Gelado",
    tagline: "O Planeta Inclinado",
    intro: "Urano é um gigante gelado com uma atmosfera rica em metano que lhe confere um tom azul-esverdeado pálido e uma inclinação axial única no sistema.",
    stats: {
      "Distância Média": "19,2 UA",
      "Diâmetro": "50.724 km",
      "Período de Rotação": "17,2 horas (retrógrado)",
      "Período Orbital": "84 anos terrestres",
      "Temperatura Média": "-195 °C",
      "Gravidade": "0,89 g"
    },
    general: "Ao contrário dos gigantes gasosos, Urano é composto majoritariamente por 'gelos' (água, amônia e metano) sobre um núcleo rochoso. O que torna Urano único é sua inclinação de quase 98 graus; ele literalmente orbita o Sol 'deitado de lado', o que causa as estações do ano mais extremas do Sistema Solar, durando 21 anos cada.",
    composition: "Manto fluido denso e quente composto por água, amônia e gelos de metano, envolvendo um núcleo rochoso de ferro-silicato de tamanho moderado.",
    atmosphere: "Atmosfera de Hidrogênio, Hélio e Metano. O metano na alta atmosfera absorve a luz vermelha do Sol e reflete a luz azul e verde.",
    curiosities: [
      "Urano possui um sistema de 13 anéis escuros e estreitos, muito mais sutis que os de Saturno.",
      "Sua rotação é retrógrada, assim como a de Vênus.",
      "É o planeta com a atmosfera mais fria registrada no Sistema Solar, chegando a incríveis -224 °C."
    ],
    moons: [
      {
        name: "Miranda",
        details: "A lua mais interna e bizarra de Urano. Apresenta uma das superfícies mais caóticas do Sistema Solar, com desfiladeiros gigantescos de gelo e fraturas geológicas profundas que dão a impressão de que a lua foi quebrada e remontada incorretamente."
      },
      {
        name: "Titânia e Oberon",
        details: "As duas maiores luas de Urano, compostas por quantidades iguais de gelo de água e rocha, marcadas por crateras e sistemas de falhas tectônicas extensional."
      }
    ],
    missions: [
      "Voyager 2 (O único sobrevoo científico de Urano na história, realizado em janeiro de 1986)."
    ]
  },
  {
    id: "netuno",
    name: "Netuno",
    type: "Gigante Gelado",
    tagline: "O Mundo de Ventos Supersônicos",
    intro: "O último planeta oficial do Sistema Solar é um gigante gelado azul escuro fustigado pelos ventos mais violentos de todo o sistema.",
    stats: {
      "Distância Média": "30,0 UA",
      "Diâmetro": "49.244 km",
      "Período de Rotação": "16,1 horas",
      "Período Orbital": "164,8 anos terrestres",
      "Temperatura Média": "-200 °C",
      "Gravidade": "1,14 g"
    },
    general: "Netuno possui uma composição semelhante à de Urano, mas exibe uma dinâmica atmosférica muito mais ativa. Apresenta tempestades ativas que se deslocam rapidamente, alimentadas por um calor interno misterioso maior do que o calor recebido do Sol distante. Seus ventos atingem velocidades absurdas de até 2.100 km/h.",
    composition: "Manto de gelos fluidos quentes (água, metano e amônia) sob alta pressão, acima de um núcleo rochoso denso rico em silicato e metais.",
    atmosphere: "Semelhante à de Urano, composta por Hidrogênio, Hélio e Metano, mas com uma cor azul-anil mais profunda devido a componentes adicionais desconhecidos na atmosfera.",
    moons: [
      {
        name: "Tritão",
        details: "Interesse Astrobiológico Alto. A maior lua de Netuno orbita o planeta em direção retrógrada (oposta à rotação do planeta), sugerindo que ela era um objeto do Cinturão de Kuiper capturado. Tritão tem geiseres ativos que expelem nitrogênio líquido congelado e um oceano de água líquida pode se esconder sob sua crosta gelada."
      }
    ],
    curiosities: [
      "Netuno foi o primeiro planeta descoberto por previsões matemáticas em 1846, após astrônomos notarem desvios inexplicáveis na órbita de Urano.",
      "Devido à órbita elíptica de Plutão, Netuno fica ocasionalmente mais distante do Sol do que Plutão.",
      "Possui anéis fracos e poeirentos estruturados em arcos, onde a gravidade da lua Galatea mantém as partículas agrupadas."
    ],
    missions: [
      "Voyager 2 (Sobrevoou Netuno em agosto de 1989, revelando a Grande Mancha Escura e gêiseres em Tritão)."
    ]
  },
  {
    id: "plutao",
    name: "Plutão",
    type: "Planeta Anão",
    tagline: "O Pioneiro do Cinturão de Kuiper",
    intro: "Reclassificado em 2006, Plutão é um mundo de gelo de nitrogênio e metano que revelou uma complexidade geológica surpreendente para a ciência moderna.",
    stats: {
      "Distância Média": "39,5 UA",
      "Diâmetro": "2.376 km",
      "Período de Rotação": "6,4 dias terrestres",
      "Período Orbital": "248 anos terrestres",
      "Temperatura Média": "-225 °C",
      "Gravidade": "0,06 g"
    },
    general: "Plutão é o maior membro conhecido do Cinturão de Kuiper, uma região além de Netuno repleta de corpos gelados. Em 2015, a humanidade descobriu que Plutão não é um deserto inerte, mas possui planícies ativas de gelo de nitrogênio em fluxo (como a planície Sputnik Planitia, em forma de coração) e criovulcões que cospem gelo viscoso.",
    composition: "Aproximadamente 70% de rocha e 30% de gelo de água, metano e monóxido de carbono, cobertos por uma espessa camada superficial de nitrogênio congelado.",
    atmosphere: "Atmosfera extremamente tênue composta principalmente por Nitrogênio, Metano e Monóxido de Carbono, que se expande quando está mais perto do Sol e entra em colapso congelando sobre a superfície quando se afasta.",
    moons: [
      {
        name: "Caronte",
        details: "A maior lua de Plutão. Tem metade do diâmetro de Plutão, fazendo com que orbitem um baricentro comum fora do corpo físico de Plutão. Trata-se de um sistema binário de planetas anões trancados em rotação mútua sincronizada (ambos mostram sempre a mesma face um para o outro)."
      }
    ],
    curiosities: [
      "A órbita de Plutão é altamente excêntrica e inclinada (17 graus) em relação ao plano eclíptico dos outros planetas.",
      "A feição mais famosa de Plutão é uma vasta planície de gelo brilhante em formato de coração chamada Tombaugh Regio.",
      "Foi descoberto pelo astrônomo americano Clyde Tombaugh em 1930 e considerado o nono planeta até ser reclassificado pela UAI em 2006."
    ],
    missions: [
      "New Horizons (Sonda espacial da NASA que realizou um sobrevoo histórico e revolucionário por Plutão e suas luas em julho de 2015)."
    ]
  },
  {
    id: "encerramento",
    name: "Visão Geral",
    type: "Conclusão",
    tagline: "Nosso Lugar na Imensidão",
    intro: "Reflexão sobre a nossa jornada pelo Sistema Solar, a busca por vida em mundos distantes e o papel fundamental da ciência espacial na preservação da Terra.",
    stats: {
      "Sondas Ativas": "Dezenas",
      "Humanos no Espaço": "Centenas (Órbita)",
      "Próxima Fronteira": "Marte Humano",
      "Destino Cósmico": "Estrelas Próximas"
    },
    general: "Ao contemplarmos a escala e diversidade dos mundos vizinhos — desde os desertos rochosos às tempestades gasosas e oceanos ocultos sob gelo — percebemos que o Sistema Solar é um laboratório cósmico em evolução. A exploração desses mundos nos ajuda a decifrar a história da Terra e a buscar respostas sobre nossa própria origem.",
    composition: "A humanidade está no limiar de se tornar uma espécie multiplanetária. Programas científicos visam colonizar a Lua de forma sustentável e estabelecer as primeiras colônias em Marte, enquanto telescópios espaciais buscam exoplanetas semelhantes à Terra em outros sistemas estelares da galáxia.",
    curiosities: [
      "A sonda Voyager 1 é atualmente o objeto feito pelo homem mais distante, viajando pelo espaço interestelar além da influência solar.",
      "Planetas gelados e luas como Europa, Encélado e Titã provam que a água líquida e as condições químicas propícias para a vida são muito mais comuns do que se imaginava.",
      "Estudar os climas extremos de Vênus e Marte nos fornece lições cruciais e dados práticos para combater o aquecimento global e gerenciar a biosfera da Terra."
    ],
    missions: [
      "James Webb (Telescópio espacial que investiga desde a formação das primeiras galáxias até atmosferas de exoplanetas próximos).",
      "Artemis e Gateway (O esforço internacional para criar uma presença permanente de pesquisa na Lua e no espaço profundo)."
    ]
  }
];
