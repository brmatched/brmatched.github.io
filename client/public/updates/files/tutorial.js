/* BRMATCHED Beta 9.0 — Tutorial Visual & Interativo (28 Heróis, 15 Arenas, PRIMAL, Tokyo Origin, Torre do Destino, quiz 20/20 e treino 1-clique). */
(() => {
  'use strict';

  const CHAPTERS = [
    { key: 'basic',  start: 0,  end: 6 },
    { key: 'combat', start: 7,  end: 13 },
    { key: 'arenas', start: 14, end: 16 },
    { key: 'heroes', start: 17, end: 24 },
    { key: 'online', start: 25, end: 27 },
  ];

  const COMBAT_SIM_PHASES = [
    {
      label: '1. Revelar',
      text: '🃏 Medusa joga [Segundo Golpe] (ATAQUE 3) e Alice responde com [Finta] (VERSÁTIL 2). Ambas as cartas viram juntas na mesa antes de qualquer escolha!',
    },
    {
      label: '2. Instantâneo',
      text: '🛡️ DEFENSOR PRIMEIRO: [Finta] tem efeito INSTANTÂNEO — cancela todo o texto de [Segundo Golpe]! O valor numérico impresso (3) e bônus do mapa nunca são cancelados.',
    },
    {
      label: '3. Durante',
      text: '⚡ Como o texto de [Segundo Golpe] foi cancelado pela Finta, Medusa NÃO pode reforçar o ataque DURANTE O COMBATE.',
    },
    {
      label: '4. Dano',
      text: '💥 Valores finais: Ataque 3 vs Defesa 2 (ou +1 se Alice estiver Pequena = 3!). Se Ataque 3 > Defesa 2, Alice sofre 1 de dano e Medusa vence o combate.',
    },
    {
      label: '5. Após',
      text: '🔄 Efeitos APÓS O COMBATE não cancelados são resolvidos (defensor primeiro, atacante depois): compras de carta, movimentações extras, curas e Ataques Bônus!',
    },
  ];

  const steps = [
    {
      chapter: 'basic',
      title: 'OBJETIVO E PREPARAÇÃO',
      body: 'Derrote o herói adversário reduzindo seus pontos de vida a zero. Cada baralho tem 30 cartas. O herói e seus ajudantes são seus combatentes; a vida, o movimento e o alcance (corpo a corpo ou à distância) variam conforme cada personagem.',
      example: '🎯 A derrota do herói encerra a partida imediatamente, mesmo que ainda existam ajudantes vivos no tabuleiro.',
      visual: {
        kind: 'cards',
        caption: 'EXEMPLOS DE FICHAS DE HERÓIS (clique para ampliar)',
        items: [
          { img: 'LAYOUT/HABILIDADES/arthur_habilidade.png', tag: '⚔️ Rei Arthur (18 PV)' },
          { img: 'LAYOUT/HABILIDADES/medusa_habilidade.png', tag: '🐍 Medusa (16 PV)' },
          { img: 'LAYOUT/HABILIDADES/tesla_habilidade.png', tag: '⚡ Nikola Tesla (14 PV)' },
        ],
      },
    },
    {
      chapter: 'basic',
      title: 'ESCOLHA SEU PERSONAGEM (28 HERÓIS)',
      body: 'O BRMATCHED reúne 28 heróis de 8 expansões — estreando T-Rex, Raptors, Chefe Neandertal e Mulher-Lagarto no Beta 9.0 (PRIMAL)! Use a grade rápida de 28 retratos na Seleção para escolher qualquer herói ou uma das 15 arenas em 1 clique.',
      example: '🃏 Na Coleção de Baralhos você consulta todas as 30 cartas, a habilidade e os Acessórios Exclusivos de cada herói.',
      visual: {
        kind: 'cards',
        caption: 'DESTAQUES DO BETA 9.0 — PRIMAL (clique para ampliar)',
        items: [
          { img: 'LAYOUT/HABILIDADES/t rex_habilidade.png', tag: '🦖 T-Rex (27 PV)' },
          { img: 'LAYOUT/HABILIDADES/raptors_habilidade.png', tag: '🦖 Raptors (3×7 PV)' },
          { img: 'LAYOUT/HABILIDADES/neandertal_habilidade.png', tag: '🪓 Chefe Neandertal' },
          { img: 'LAYOUT/HABILIDADES/mulher largato_habilidade.png', tag: '🦎 Mulher-Lagarto' },
        ],
      },
    },
    {
      chapter: 'basic',
      title: 'POSICIONAMENTO INICIAL',
      body: 'Coloque seu herói na casa inicial permitida da arena. Os ajudantes são posicionados em casas livres válidas conforme a preparação: adjacentes ao herói ou em qualquer casa livre que compartilhe uma das zonas do herói (mesmo em áreas desconectadas da mesma cor).',
      example: '🦅 Harpias, Irmãs de Drácula, Foras-da-Lei e Arqueiras seguem o posicionamento por zona; Sun Wukong entra sozinho e invoca Clones durante a partida.',
    },
    {
      chapter: 'basic',
      title: 'CASAS, CONEXÕES E ZONAS',
      body: 'Para se mover, siga as linhas de conexão entre as casas; não confunda conexão com zona. Uma casa multicolorida pertence a todas as cores nela exibidas. Ataques corpo a corpo exigem adjacência. Combatentes à distância podem atacar qualquer alvo que compartilhe pelo menos uma cor de zona.',
      example: '🟤+🔵 ↔ 🟤+🟣: compartilham a zona marrom (alcance à distância), mesmo sem ligação direta para andar.',
    },
    {
      chapter: 'basic',
      title: 'COMO FUNCIONA O TURNO',
      body: 'A cada turno você realiza duas ações. Pode repetir a mesma ação: duas manobras, dois ataques, dois esquemas ou qualquer combinação válida. Ações extras só acontecem quando o texto de uma carta ou habilidade (como Bloody Mary, O Gênio ou Irmãos de Armas) conceder +1 ação.',
      example: '2 AÇÕES POR TURNO: Manobra • Ataque • Esquema (o indicador no canto direito mostra ações extras quando ganhas).',
    },
    {
      chapter: 'basic',
      title: 'MANOBRA E REFORÇO DE MOVIMENTO',
      body: 'Ao manobrar, compre obrigatoriamente uma carta do baralho. Em seguida, você pode mover seus combatentes dentro do limite de movimento (sem precisar mover todos). Antes de mover, você pode descartar uma carta da mão para somar seu valor de REFORÇO (círculo no canto direito) ao movimento de todos os seus lutadores.',
      example: '👣 Primeiro compre; depois decida se quer reforçar e onde mover. Você pode optar por não mover ninguém.',
    },
    {
      chapter: 'basic',
      title: 'OS 4 TIPOS DE CARTAS',
      body: 'ATAQUE (vermelha) serve apenas para atacar; DEFESA (azul) serve apenas para defender; VERSÁTIL (roxa) pode atacar ou defender; ESQUEMA (amarela, ícone de raio) é jogada fora de combate como ação de esquema. Respeite sempre a restrição HERÓI, AJUDANTE ou QUALQUER.',
      example: '⚔️ Uma carta vermelha de ATAQUE nunca pode ser usada para DEFESA.',
      visual: {
        kind: 'cards',
        caption: 'ANATOMIA DOS 4 TIPOS DE CARTAS (clique em qualquer carta para ampliar)',
        items: [
          { img: 'BARALHOS/rei arthur/excalibur.png', tag: '⚔️ ATAQUE (6)' },
          { img: 'BARALHOS/rei arthur/divine intervention.png', tag: '🛡️ DEFESA (3)' },
          { img: 'BARALHOS/alice/feint.png', tag: '🟪 VERSÁTIL (2)' },
          { img: 'BARALHOS/sinbad/riches beyond compare.png', tag: '⚡ ESQUEMA' },
        ],
      },
    },
    {
      chapter: 'combat',
      title: 'COMO COMEÇA UM COMBATE',
      body: 'O atacante escolhe o combatente, a carta de ataque e um alvo válido. O defensor decide se joga uma carta de defesa/versátil ou se sofre o golpe sem defender. Ambas as cartas são reveladas simultaneamente na mesa antes de qualquer escolha de efeito, para que os dois jogadores tomem decisões vendo as cartas.',
      example: '🃏 ATACANTE ESCOLHE → DEFENSOR RESPONDE → REVELAÇÃO SIMULTÂNEA → EFEITOS → DANO → PÓS-COMBATE.',
      visual: { kind: 'combatSim', initialPhase: 0 },
    },
    {
      chapter: 'combat',
      title: 'REGRA GERAL: QUEM RESOLVE PRIMEIRO?',
      body: 'Cada efeito é resolvido na janela indicada no texto da carta: INSTANTÂNEO, DURANTE O COMBATE ou APÓS O COMBATE. Sempre que os dois lados tiverem efeitos na mesma janela, resolve-se primeiro o efeito do DEFENSOR e depois o do ATACANTE.',
      example: '🛡️ DEFENSOR PRIMEIRO → ⚔️ ATACANTE DEPOIS (dentro da mesma janela de combate).',
      visual: { kind: 'combatSim', initialPhase: 1 },
    },
    {
      chapter: 'combat',
      title: 'INSTANTÂNEO — ANTES DOS DEMAIS EFEITOS',
      body: 'O efeito INSTANTÂNEO ocorre logo após a revelação das cartas e antes da etapa DURANTE O COMBATE. Uma Finta (Feint) é instantânea: cancela todos os efeitos de texto da carta adversária, mas não apaga o valor numérico impresso nem bônus externos do tabuleiro (como Terreno Elevado).',
      example: '🛡️ Finta como defesa → cancela o texto da carta de ataque antes dos efeitos DURANTE e APÓS O COMBATE.',
      visual: { kind: 'combatSim', initialPhase: 1 },
    },
    {
      chapter: 'combat',
      title: 'DURANTE O COMBATE — ANTES DO DANO',
      body: 'Resolva os efeitos DURANTE O COMBATE antes de comparar os valores finais. Primeiro o defensor; depois o atacante. Aqui entram modificadores de valor (como Vidro Estilhaçado, Raio da Morte ou Golpes Infinitos), condições e reforços autorizados pelo texto da carta. Só então o dano de combate é calculado.',
      example: '🪞 Vidro Estilhaçado (Bloody Mary): ambas as cartas viram primeiro para você decidir entre -1, 0 ou +1 de valor.',
      visual: { kind: 'combatSim', initialPhase: 2 },
    },
    {
      chapter: 'combat',
      title: 'APÓS O COMBATE — DEPOIS DO CONFRONTO',
      body: 'Depois de determinar o vencedor do combate e aplicar o dano normal, resolva os efeitos APÓS O COMBATE (defensor primeiro, depois atacante). Aqui acontecem compras de cartas, movimentações extras, curas, dano adicional, ganhos de ação extra e Ataques Bônus.',
      example: '⚔️ Irmãos de Armas (Aquiles): se Pátroclo ainda estiver vivo, você ganha +1 ação após o combate.',
      visual: { kind: 'combatSim', initialPhase: 4 },
    },
    {
      chapter: 'combat',
      title: 'EXEMPLO COMPLETO DE ORDEM',
      body: 'Clique nas 5 etapas acima para simular passo a passo: Medusa ataca com Segundo Golpe e Alice defende com Finta. Veja como a Finta do defensor anula o texto do ataque antes da etapa Durante o Combate!',
      example: 'REVELAR → INSTANTÂNEO (defensor) → DURANTE (defensor) → DANO → APÓS (defensor).',
      visual: { kind: 'combatSim', initialPhase: 3 },
    },
    {
      chapter: 'combat',
      title: 'VENCER UM COMBATE NÃO É VENCER A PARTIDA',
      body: 'O atacante vence o combate quando causa pelo menos 1 ponto de dano de combate. Se a defesa igualar ou superar o ataque (0 de dano de combate), o defensor vence o combate. Condições como “se venceu o combate” referem-se apenas àquele confronto.',
      example: '🛡️ Defesa 3 contra Ataque 3 = 0 de dano de combate → o DEFENSOR venceu o combate.',
    },
    {
      chapter: 'arenas',
      title: 'MECÂNICAS ESPECIAIS DAS 15 ARENAS',
      body: 'Em HEOROT, portas fechadas bloqueiam movimento e ataques até serem abertas. Na MANSÃO BASKERVILLE e na MINA DO REI SALOMÃO, Passagens Secretas conectam salas distantes em 1 passo. Nos JARDINS SUSPENSOS, atacar seguindo uma seta amarela +1 de Terreno Elevado soma +1 ATK incancelável! Além de POINT PLEASANT, MCMINNVILLE e CASTELO DE AZUCHI, o Beta 9.0 (PRIMAL) estreia 3 arenas selvagens: RECINTO DO T-REX, RECINTO DOS RAPTORS e VALE PRIMITIVO!',
      example: '🔑 Passagens Secretas valem para movimento (1 passo), nunca para ataques corpo a corpo.',
      visual: {
        kind: 'arenas',
        caption: 'NOVAS ARENAS PRIMAL & TOKYO ORIGIN (clique para ampliar)',
        ids: ['recinto_trex', 'recinto_raptores', 'vale_primitivo', 'castelo_azuchi'],
      },
    },
    {
      chapter: 'arenas',
      title: 'ATAQUES BÔNUS (COMBOS SEM GASTAR AÇÃO)',
      body: 'Cartas com “ATAQUE BÔNUS” disparam um segundo ataque imediato dentro da mesma ação, sem gastar uma nova ação do turno. O defensor pode jogar uma nova carta de defesa (ou optar por não defender), e os bônus contínuos válidos (como Terreno Elevado ou Fúria de Aquiles) continuam valendo.',
      example: '⚡ Ataque Bônus: resolve o 1º combate completo → dispara o 2º ataque imediatamente → defensor escolhe se defende de novo.',
    },
    {
      chapter: 'arenas',
      title: 'EXEMPLOS DE EFEITOS DE CARTAS',
      body: 'Leia sempre na ordem: MOMENTO → CONDIÇÃO → RESULTADO. Exemplos: Golpes Infinitos (Sun Wukong) soma +1 para cada outro aliado adjacente ao defensor DURANTE O COMBATE; Raio da Morte (Tesla) sobe de valor 3 para 5 ou 7 ao descarregar Bobinas; Vidro Estilhaçado (Bloody Mary) ajusta o próprio valor em -1, 0 ou +1.',
      example: '📖 Passe o mouse ou clique em qualquer carta para abrir a Caixa de Leitura Padronizada em fonte ampliada.',
      visual: {
        kind: 'cards',
        caption: 'CARTAS ICÔNICAS DO BETA 7.0 (clique para ler em HD)',
        items: [
          { img: 'BARALHOS/nikola tesla/death ray.png', tag: '⚡ Raio da Morte' },
          { img: 'BARALHOS/dra. jill trent/hypnotist.png', tag: '🔬 Hipnotista' },
          { img: 'BARALHOS/fantomas/super strength.png', tag: '💀 Superforça' },
        ],
      },
    },
    {
      chapter: 'heroes',
      title: 'HERÓIS CLÁSSICOS & ACESSÓRIOS',
      body: 'Alice alterna entre GRANDE (+2 ataque) e PEQUENA (+1 defesa) apenas para si. Rei Arthur pode reforçar seus ataques descartando uma carta oculta. Medusa causa 1 de dano no início do turno a um inimigo na sua zona. Sinbad ganha +1 de movimento por Viagem no descarte. Robin Hood move-se 1 casa após atacar; Pé Grande compra carta se estiver sozinho na zona.',
      example: '✨ Diferencie sempre a habilidade fixa do herói dos efeitos temporários das cartas.',
      visual: {
        kind: 'accessories',
        caption: 'ACESSÓRIOS VISUAIS NA ARENA (clique para ampliar)',
        items: [
          { img: 'LAYOUT/ACESSÓRIOS/alicegrande.png', tag: '⬆️ Alice Grande' },
          { img: 'LAYOUT/ACESSÓRIOS/alicepequena.png', tag: '⬇️ Alice Pequena' },
          { img: 'LAYOUT/ACESSÓRIOS/acessorio_beowulf.png', tag: '🔥 Fúria Beowulf' },
          { img: 'LAYOUT/ACESSÓRIOS/acessorio_cestadachapeuzinho.png', tag: '🧺 Cesta' },
        ],
      },
    },
    {
      chapter: 'heroes',
      title: 'NÉVOA, FÚRIA, CESTA & SOMBRAS (EXPANSÕES)',
      body: 'Homem Invisível manipula 3 Fichas de Névoa (transporta-se entre elas e ganha +1 defesa sobre a névoa). Drácula drena 1 de vida de inimigo adjacente no início do turno para comprar 1 carta. Jekyll & Hyde alterna formas (Hyde causa +2 de dano mas sofre 1 de dano após manobrar). Beowulf acumula pontos de Fúria ao sofrer dano. Chapeuzinho ativa bônus pelo ícone no topo do descarte (Cesta).',
      example: '🌫️ Fique atento aos acessórios ao lado da ficha para acompanhar Névoa, Fúria, Forma Jekyll/Hyde e Cesta.',
      visual: {
        kind: 'accessories',
        caption: 'MOEDA JEKYLL / HYDE & SÍMBOLOS DA CESTA',
        items: [
          { img: 'LAYOUT/ACESSÓRIOS/acessorio_jekyll.png', tag: '🧪 Dr. Jekyll' },
          { img: 'LAYOUT/ACESSÓRIOS/acessorio_hyde.png', tag: '😈 Sr. Hyde' },
          { img: 'LAYOUT/ACESSÓRIOS/acessorio_simbolo lobo.png', tag: '🐺 Lobo' },
          { img: 'LAYOUT/ACESSÓRIOS/acessorio_simbolo flor.png', tag: '🌸 Flor' },
        ],
      },
    },
    {
      chapter: 'heroes',
      title: 'AQUILES & BLOODY MARY (BETA 5.0)',
      body: 'Aquiles luta com Pátroclo: quando Pátroclo é derrotado, Aquiles descarta 2 cartas aleatórias e desperta sua Fúria — recebendo +2 em TODOS os seus ataques e comprando 1 carta sempre que vencer um combate. Bloody Mary luta sozinha com movimento 3: se começar seu turno com exatamente 3 cartas na mão, ganha +1 ação extra naquele turno (3 ações no total)!',
      example: '🩸 Dica de Bloody Mary: gerencie a mão para fechar o turno adversário com 3 cartas e abrir o seu com 3 ações.',
      visual: {
        kind: 'cards',
        caption: 'BETA 5.0 — BATALHA DAS LENDAS VOL. 2',
        items: [
          { img: 'LAYOUT/HABILIDADES/aquiles_habilidade.png', tag: '⚔️ Aquiles & Pátroclo' },
          { img: 'LAYOUT/HABILIDADES/bloody mary_habilidade.png', tag: '🪞 Bloody Mary' },
        ],
      },
    },
    {
      chapter: 'heroes',
      title: 'SUN WUKONG & YENNENGA (BETA 5.0)',
      body: 'No início do turno, Sun Wukong pode sofrer 1 de dano para invocar um Clone (1 PV, até 3 no tabuleiro) em casa vazia adjacente; Clones atacam, defendem e usam as cartas de Sun Wukong normalmente. Yennenga lidera 2 Arqueiras (2 PV cada, à distância): sempre que ela ou uma Arqueira sofrer dano, você pode dividir esse dano livremente entre aliadas na mesma zona.',
      example: '🏹 Dica de Yennenga: mantenha ao menos uma Arqueira na mesma zona para absorver dano letal e salvar sua heroína.',
      visual: {
        kind: 'cards',
        caption: 'BETA 5.0 — CLONES & ARQUEIRAS',
        items: [
          { img: 'LAYOUT/HABILIDADES/sun wukong_habilidade.png', tag: '🐒 Sun Wukong' },
          { img: 'LAYOUT/HABILIDADES/yennenga_habilidade.png', tag: '🏹 Yennenga' },
        ],
      },
    },
    {
      chapter: 'heroes',
      title: 'HOUDINI & O GÊNIO (BETA 6.0)',
      body: 'Houdini & Bess (14/5 PV): ao realizar Manobra e usar REFORÇO, você pode colocar Houdini em QUALQUER espaço vazio do mapa em vez de movê-lo — e cartas com faixa de REFORÇO disparam efeitos bônus extras ao serem usadas como reforço! O Gênio (16 PV, mov. 3, à distância): no início do turno pode descartar 1 carta para ganhar +1 ação, e usa TRÊS DESEJOS para virar o jogo!',
      example: '🎩 Houdini: guarde cartas com faixa de REFORÇO. 🧞 Gênio: combine Poder Infinito com Três Desejos!',
      visual: {
        kind: 'cards',
        caption: 'BETA 6.0 — ILUSIONISMO & MAGIA CÓSMICA',
        items: [
          { img: 'LAYOUT/HABILIDADES/houdini_habilidade.png', tag: '🎩 Houdini & Bess' },
          { img: 'LAYOUT/HABILIDADES/genio_habilidade.png', tag: '🧞 O Gênio' },
        ],
      },
    },
    {
      chapter: 'heroes',
      title: 'TESLA, JILL TRENT, ANNIE & FANTOMAS (BETA 7.0)',
      body: 'Nikola Tesla (14 PV, à distância) carrega 1 Bobina no fim de cada turno (máx. 2): ao começar o turno com 2 carregadas, causa 1 de dano e empurra inimigos adjacentes, podendo descarregar 1 ou 2 Bobinas nas cartas. Dra. Jill Trent & Daisy (13/6 PV) alterna no início do turno entre Raio Hipnótico e Tônico Ultrabiótico. Annie Christmas & Charlie (14/8 PV) soma +2 ATK quando tem menos vida que o defensor. Fantomas (18 PV, mov. 3) soma +2 ATK se ainda não manobrou no turno!',
      example: '⚡ Tesla: gerencie suas 2 Bobinas. 🔬 Jill: passe o mouse nos dispositivos para ampliar. ⚓ Annie: brilha na virada. 💀 Fantomas: ataque antes de manobrar!',
      visual: {
        kind: 'accessories',
        caption: 'ACESSÓRIOS DO BETA 7.0 (clique para ler em HD)',
        items: [
          { img: 'LAYOUT/ACESSÓRIOS/bobina carregada acessorio_tesla.png', tag: '⚡ Bobina ON' },
          { img: 'LAYOUT/ACESSÓRIOS/bobina descarregada acessorio_tesla.png', tag: '🔌 Bobina OFF' },
          { img: 'LAYOUT/ACESSÓRIOS/hypnoray blaster_acessorio jill trent.png', tag: '🔫 Raio Hipnótico' },
          { img: 'LAYOUT/ACESSÓRIOS/ultrabiotic tonic_acessorio jill trent.png', tag: '🧪 Tônico' },
        ],
      },
    },
    {
      chapter: 'heroes',
      title: 'ODA NOBUNAGA & TOMOE GOZEN (BETA 8.0 — TOKYO ORIGIN)',
      body: 'Oda Nobunaga (13 PV, mov. 2) lidera 2 Guardas de Honra (6 PV cada, com marcadores próprios): outros lutadores aliados na zona do Oda recebem +1 no valor de suas cartas de combate! Seu baralho brilha quando o rival está FLANQUEADO (adjacente a 2+ aliados do Oda — indicado pelo selo 🔥 FLANQUEADO no mapa). Tomoe Gozen (14 PV, à distância, solo) causa 1 de dano automático (Ataque de Oportunidade) sempre que um herói oponente sai da zona dela, e possui Testemunhe Minha Última Batalha (Ataque 7 jogado com a face para cima somente contra alvo adjacente!).',
      example: '⚔️ Oda: cerque o alvo para ativar Flanqueado (+dano, cancelar defesa e ignorar valor!). 🏹 Tomoe: empurre heróis para fora da sua zona!',
      visual: {
        kind: 'cards',
        caption: 'BETA 8.0 — TOKYO ORIGIN & CASTELO DE AZUCHI (clique para ampliar)',
        items: [
          { img: 'LAYOUT/HABILIDADES/oda nobunaga_habilidade.png', tag: '⚔️ Oda Nobunaga' },
          { img: 'LAYOUT/HABILIDADES/tomoe gozen_habilidade.png', tag: '🏹 Tomoe Gozen' },
          { img: 'LAYOUT/MAPAS/castelo de azuchi.png', tag: '🏯 Castelo Azuchi' },
          { img: 'BARALHOS/tomoe gozen/witness my last battle.png', tag: '🌸 Ataque 7 Face↑' },
        ],
      },
    },
    {
      chapter: 'heroes',
      title: 'T-REX, RAPTORS, NEANDERTAL & MULHER-LAGARTO (BETA 9.0 — PRIMAL)',
      body: 'T-Rex (27 PV, Mov. 1) é a 1ª LUTADORA GRANDE: ocupa 2 espaços adjacentes ao mesmo tempo (cabeça + cauda), ataca corpo a corpo a até 2 espaços de distância e compra 1 carta obrigatória ao fim do turno! Raptors são 3 HERÓIS (7 PV cada — você só perde quando os 3 caem!) e somam +1 ATK para cada outro Raptor adjacente ao defensor. Chefe Neandertal (14 PV, à distância + 3 Guerreiros) espalha até 8 Armadilhas (inimigo que pisa sofre 1 dano e para!). Mulher-Lagarto & Homem-Lagarto (14/6 PV) colocam até 5 Fichas de Percepção para curas, compras e explosões táticas!',
      example: '🦖 T-Rex: pressione com 27 PV mas cuide da exaustão! 🦖 Raptors: cerque em matilha (+2 ATK). 🪓 Neandertal: feche gargalos com Armadilhas. 🦎 Mulher-Lagarto: acumule Percepção!',
      visual: {
        kind: 'cards',
        caption: 'BETA 9.0 — PRIMAL: FICHAS & ACESSÓRIOS (clique para ampliar)',
        items: [
          { img: 'LAYOUT/HABILIDADES/t rex_habilidade.png', tag: '🦖 T-Rex (2 Casas)' },
          { img: 'LAYOUT/HABILIDADES/raptors_habilidade.png', tag: '🦖 Raptors (3 Heróis)' },
          { img: 'LAYOUT/ACESSÓRIOS/neandertal_acessorio.png', tag: '🪤 Armadilha' },
          { img: 'LAYOUT/ACESSÓRIOS/mulher largato_acessorio.png', tag: '🌿 Percepção' },
        ],
      },
    },
    {
      chapter: 'online',
      title: 'FIM DO TURNO, EXAUSTÃO & ORGANIZAR MÃO',
      body: 'Ao encerrar seu turno com mais de 7 cartas na mão, você deve descartar o excesso até ficar com 7. Se precisar comprar uma carta com o baralho vazio, todos os seus combatentes vivos sofrem 2 pontos de dano por exaustão. Use a barra dourada ⇅ ORGANIZAR (ou a tecla O) acima da sua mão para ordenar por Tipo, Valor ou Reforço a qualquer momento!',
      example: '🃏 Mão máxima: 7 cartas · Baralho zerado: -2 PV por compra obrigatória · Tecla O: organiza sua mão na hora!',
    },
    {
      chapter: 'online',
      title: 'ONLINE 24H (MD3) & ATALHOS DE TECLADO',
      body: 'Nas Salas Online 24h você pode abrir Salas Públicas ou Privadas, escolher entre Duelo Livre ou Melhor de 3 (MD3 — quem vencer 2 leva o título de Campeão da Série!), ativar relógio de turno (60s/90s), usar emotes rápidos e revanche em 1 clique. Este tutorial pode ser consultado a qualquer momento apertando T na arena.',
      example: '🏆 Dica: clique em "TESTAR NA ARENA (PARTIDA TREINO)" ao lado para jogar sua 1ª partida contra a IA Fácil!',
      visual: {
        kind: 'keys',
        caption: 'ATALHOS RÁPIDOS DE TECLADO NA ARENA',
        keys: [
          { k: 'M', d: 'Manobra' },
          { k: 'O', d: 'Organizar Mão' },
          { k: 'Espaço', d: 'Encerrar Turno' },
          { k: 'H', d: 'Histórico' },
          { k: 'T', d: 'Tutorial' },
          { k: 'Esc', d: 'Cancelar / Fechar' },
        ],
      },
    },
    {
      chapter: 'online',
      title: 'MODO TORRE DO DESTINO (OFFLINE SURVIVAL)',
      body: 'Em 🎮 MODO OFFLINE → 🏰 TORRE DO DESTINO, escolha 1 dos 28 heróis e encare 3 Torres Pagode com adversários e mapas sorteados aleatoriamente após cada luta! Torre Pequena (Guerreiro): 10 heróis e 3 Continues. Torre Média (Mestre): 15 heróis e 1 Continue. Torre Grande (Imortal): 20 heróis únicos e 0 Continues (perdeu = Game Over!). A dificuldade da IA escala (Fácil → Média → Difícil) até o Chefe Final, com Auto-Save entre andares e troféus Bronze/Prata/Ouro por herói!',
      example: '🏯 Dica: cada vitória restaura vida/baralho e sorteia uma nova arena — conquiste todas as 3 Torres para ganhar o troféu máximo 🏆 no seu herói!',
    },
  ];

  const exercises = [
    { at: 4,  q: 'Você ainda tem duas ações. Qual sequência é permitida?', choices: ['Manobra e manobra', 'Só um ataque', 'Três esquemas sem habilidade'], correct: 0, why: 'Você pode repetir uma ação; cada turno tem duas ações (salvo bônus de carta ou habilidade).' },
    { at: 5,  q: 'Qual é a ordem correta da manobra?', choices: ['Mover antes de comprar', 'Comprar 1 carta e então decidir reforço e movimento', 'Mover todos obrigatoriamente'], correct: 1, why: 'A compra vem primeiro; reforço e movimento são opcionais.' },
    { at: 6,  q: 'Uma carta vermelha de ATAQUE pode ser usada na defesa?', choices: ['Sim', 'Não'], correct: 1, why: 'Defesa aceita apenas cartas de DEFESA (azul) ou VERSÁTEIS (roxa) válidas.' },
    { at: 8,  q: 'Dois efeitos na mesma janela: quem resolve primeiro?', choices: ['Atacante', 'Defensor'], correct: 1, why: 'Na mesma janela, o efeito do defensor sempre resolve antes do atacante.' },
    { at: 9,  q: 'Finta (Feint) cancela o bônus +1 de Terreno Elevado em Jardins Suspensos?', choices: ['Sim, cancela tudo', 'Não, cancela apenas os efeitos da carta adversária'], correct: 1, why: 'Finta é instantânea e cancela efeitos da carta adversária, mas nunca o bônus de terreno do mapa.' },
    { at: 10, q: 'Quando você decide ajustar o valor de Vidro Estilhaçado (-1, 0 ou +1)?', choices: ['Antes de ver a carta inimiga', 'Depois que ambas as cartas são reveladas, DURANTE O COMBATE'], correct: 1, why: 'Ambas as cartas viram simultaneamente antes das escolhas INSTANTÂNEO e DURANTE O COMBATE.' },
    { at: 11, q: 'Quando acontecem os efeitos APÓS O COMBATE?', choices: ['Antes de calcular dano', 'Depois de resolver o confronto e o dano normal'], correct: 1, why: 'Os efeitos após o combate só ocorrem depois do cálculo de dano.' },
    { at: 14, q: 'Em Heorot, um combatente pode atravessar ou atacar através de uma porta fechada?', choices: ['Não, portas fechadas bloqueiam passagem e ataques', 'Sim, portas são apenas visuais'], correct: 0, why: 'Portas fechadas bloqueiam movimento e ataques até serem abertas.' },
    { at: 17, q: 'O bônus Grande (+2 ataque) de Alice também se aplica ao Coelho?', choices: ['Sim', 'Não'], correct: 1, why: 'Os bônus Grande/Pequena são exclusivos da Alice.' },
    { at: 19, q: 'Quantas cartas na mão a Bloody Mary precisa ter no INÍCIO do turno para ganhar 1 ação extra?', choices: ['Exatamente 3 cartas', '3 ou mais cartas', 'Menos de 3 cartas'], correct: 0, why: 'A habilidade da Bloody Mary exige exatamente 3 cartas na mão ao iniciar seu turno.' },
    { at: 20, q: 'Quando Yennenga pode dividir dano com uma Arqueira?', choices: ['Sempre, de qualquer lugar do mapa', 'Quando Yennenga e a Arqueira estiverem na mesma zona'], correct: 1, why: 'A divisão de dano de Yennenga funciona entre combatentes aliados na mesma zona.' },
    { at: 21, q: 'O que acontece quando Houdini usa REFORÇO durante uma Manobra?', choices: ['Ele pode ser colocado em QUALQUER espaço vazio do tabuleiro', 'Ele apenas ganha +1 de defesa'], correct: 0, why: 'Artista da Fuga permite teletransportar Houdini para qualquer casa vazia ao reforçar uma Manobra!' },
    { at: 22, q: 'Como Nikola Tesla ativa a Sobrecarga Elétrica no início do turno?', choices: ['Começando o turno com ambas as 2 Bobinas carregadas', 'Descartando 3 cartas'], correct: 0, why: 'Com 2/2 Bobinas carregadas no início do turno, Tesla causa 1 de dano e empurra inimigos adjacentes!' },
    { at: 22, q: 'Como Fantomas ativa o bônus +2 de ataque de sua habilidade especial?', choices: ['Atacando antes de fazer uma Manobra neste turno', 'Depois de manobrar duas vezes'], correct: 0, why: 'Fantomas recebe +2 no valor de seus ataques enquanto ainda não tiver realizado uma Manobra no turno atual.' },
    { at: 23, q: 'Quando um lutador inimigo é considerado FLANQUEADO por Oda Nobunaga?', choices: ['Quando está adjacente a 2 ou mais lutadores aliados do Oda', 'Quando está em qualquer casa da mesma zona'], correct: 0, why: 'Um lutador está Flanqueado quando tem 2 ou mais lutadores adversários adjacentes a ele (destacado por 🔥 FLANQUEADO no mapa)!' },
    { at: 15, q: 'Qual é a característica única da T-Rex (Lutadora Grande do Beta 9.0 — PRIMAL)?', choices: ['Ocupa 2 espaços adjacentes ao mesmo tempo e ataca a até 2 espaços', 'Ocupa apenas 1 espaço e não pode mover'], correct: 0, why: 'Como Lutadora Grande, a T-Rex ocupa até 2 casas conectadas, ataca a até 2 espaços e compra 1 carta no fim do turno!' },
    { at: 24, q: 'Como você derrota o jogador dos Raptors (Matilha de 3 Heróis com 7 PV cada)?', choices: ['Derrotando todos os 3 Raptors, pois os três são Heróis', 'Derrotando apenas 1 Raptor qualquer'], correct: 0, why: 'Todos os 3 Raptors contam como Heróis — o jogador só é derrotado quando os 3 Raptors chegam a 0 PV!' },
    { at: 25, q: 'Você terminou o turno com 9 cartas. O que deve fazer?', choices: ['Descartar até ficar com 7', 'Manter todas', 'Comprar mais uma'], correct: 0, why: 'Ao fim do turno, o limite máximo da mão é 7 cartas.' },
    { at: 26, q: 'No Modo Melhor de 3 (MD3) Online, quantas vitórias coroam o Campeão da Série?', choices: ['2 vitórias', '3 vitórias seguidas'], correct: 0, why: 'Na Melhor de 3 (MD3), quem alcançar 2 vitórias primeiro conquista a série!' },
    { at: 27, q: 'O que acontece se você perder uma luta na Torre Grande (Imortal — 20 heróis) da Torre do Destino?', choices: ['Game Over imediato — precisa recomeçar do 1º andar', 'Você ganha 3 Continues grátis'], correct: 0, why: 'Na Torre Grande não há Continues (0 Continues): 1 derrota encerra a escalada!' },
  ];

  // Garante 1 exercício único por passo para renderização limpa (move o 2º do passo 22 para o passo 16)
  exercises[13].at = 16;

  let index = 0;
  let simPhase = 0;
  let lastFocus = null;
  const solvedQuiz = new Set();
  const $ = id => document.getElementById(id);

  function openZoomImage(imgPath, caption) {
    if (!imgPath) return;
    if (typeof brm7InspectAccessory === 'function') {
      brm7InspectAccessory(imgPath, caption || 'PRÉVIA DO TUTORIAL', 'Clique fora ou aperte Esc para voltar ao Tutorial.');
      return;
    }
    const modal = $('ability-modal');
    const img = $('ability-modal-img');
    if (modal && img) {
      img.src = imgPath;
      modal.classList.add('active');
    }
  }

  function updateQuizScoreUI() {
    const el = $('brm-tut-quiz-score');
    if (!el) return;
    const total = exercises.length;
    const done = solvedQuiz.size;
    const master = done >= total;
    el.classList.toggle('is-master', master);
    el.textContent = master
      ? `🎓 MESTRE DAS REGRAS (${done}/${total})!`
      : `🎓 QUIZ: ${done} / ${total}`;
  }

  function renderVisual(step) {
    const box = $('brm-tutorial-visual');
    if (!box) return;
    const vis = step?.visual;
    if (!vis) {
      box.hidden = true;
      box.innerHTML = '';
      return;
    }
    box.hidden = false;
    box.innerHTML = '';

    if (vis.kind === 'cards' || vis.kind === 'accessories') {
      const cap = document.createElement('div');
      cap.className = 'brm-tut-vis-cap';
      cap.textContent = vis.caption || '';
      const row = document.createElement('div');
      row.className = 'brm-tut-cards-row';
      (vis.items || []).forEach(it => {
        const fig = document.createElement('button');
        fig.type = 'button';
        fig.className = 'brm-tut-card-fig';
        fig.title = `${it.tag} — clique para ampliar`;
        const imgDiv = document.createElement('div');
        imgDiv.className = 'brm-tut-card-img' + (vis.kind === 'accessories' ? ' is-square' : '');
        imgDiv.style.backgroundImage = typeof formatCardUrl === 'function'
          ? formatCardUrl(it.img)
          : `url("${encodeURI(it.img)}")`;
        const tag = document.createElement('span');
        tag.className = 'brm-tut-card-tag';
        tag.textContent = it.tag;
        fig.append(imgDiv, tag);
        fig.onclick = () => openZoomImage(it.img, it.tag);
        row.appendChild(fig);
      });
      box.append(cap, row);
      return;
    }

    if (vis.kind === 'arenas') {
      const cap = document.createElement('div');
      cap.className = 'brm-tut-vis-cap';
      cap.textContent = vis.caption || 'ARENAS';
      const row = document.createElement('div');
      row.className = 'brm-tut-cards-row';
      (vis.ids || []).forEach(aid => {
        const arena = typeof ARENAS_DATA !== 'undefined' ? ARENAS_DATA[aid] : null;
        if (!arena || !arena.image) return;
        const fig = document.createElement('button');
        fig.type = 'button';
        fig.className = 'brm-tut-card-fig';
        fig.title = `${arena.name} — clique para ampliar`;
        const imgDiv = document.createElement('div');
        imgDiv.className = 'brm-tut-card-img is-wide';
        imgDiv.style.backgroundImage = typeof formatCardUrl === 'function'
          ? formatCardUrl(arena.image)
          : `url("${encodeURI(arena.image)}")`;
        const tag = document.createElement('span');
        tag.className = 'brm-tut-card-tag';
        tag.textContent = arena.name;
        fig.append(imgDiv, tag);
        fig.onclick = () => openZoomImage(arena.image, `🗺️ ARENA: ${arena.name.toUpperCase()}`);
        row.appendChild(fig);
      });
      box.append(cap, row);
      return;
    }

    if (vis.kind === 'combatSim') {
      const cap = document.createElement('div');
      cap.className = 'brm-tut-vis-cap';
      cap.textContent = '⚔️ SIMULADOR INTERATIVO DE COMBATE (clique nas 5 etapas)';
      const btnRow = document.createElement('div');
      btnRow.className = 'brm-tut-sim-steps';
      COMBAT_SIM_PHASES.forEach((ph, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'brm-tut-sim-btn' + (idx === simPhase ? ' is-active' : '');
        b.textContent = ph.label;
        b.onclick = () => { simPhase = idx; renderVisual(step); };
        btnRow.appendChild(b);
      });
      const cardsRow = document.createElement('div');
      cardsRow.className = 'brm-tut-cards-row';
      [
        { img: 'BARALHOS/medusa/second shot.png', tag: '⚔️ Atacante: Segundo Golpe' },
        { img: 'BARALHOS/alice/feint.png', tag: '🛡️ Defensor: Finta' },
      ].forEach(it => {
        const fig = document.createElement('button');
        fig.type = 'button';
        fig.className = 'brm-tut-card-fig';
        const imgDiv = document.createElement('div');
        imgDiv.className = 'brm-tut-card-img';
        imgDiv.style.backgroundImage = typeof formatCardUrl === 'function'
          ? formatCardUrl(it.img)
          : `url("${encodeURI(it.img)}")`;
        const tag = document.createElement('span');
        tag.className = 'brm-tut-card-tag';
        tag.textContent = it.tag;
        fig.append(imgDiv, tag);
        fig.onclick = () => openZoomImage(it.img, it.tag);
        cardsRow.appendChild(fig);
      });
      const detail = document.createElement('div');
      detail.className = 'brm-tut-sim-detail';
      detail.textContent = COMBAT_SIM_PHASES[simPhase]?.text || '';
      box.append(cap, btnRow, cardsRow, detail);
      return;
    }

    if (vis.kind === 'keys') {
      const cap = document.createElement('div');
      cap.className = 'brm-tut-vis-cap';
      cap.textContent = vis.caption || 'ATALHOS';
      const grid = document.createElement('div');
      grid.className = 'brm-tut-keys-grid';
      (vis.keys || []).forEach(item => {
        const pill = document.createElement('div');
        pill.className = 'brm-tut-key-pill';
        const kbd = document.createElement('kbd');
        kbd.textContent = item.k;
        const sp = document.createElement('span');
        sp.textContent = item.d;
        pill.append(kbd, sp);
        grid.appendChild(pill);
      });
      box.append(cap, grid);
    }
  }

  function renderPractice() {
    const container = $('brm-practice'), answers = $('brm-practice-choices');
    if (!container || !answers || typeof answers.replaceChildren !== 'function') return;
    const exercise = exercises.find(e => e.at === index);
    container.hidden = !exercise;
    answers.replaceChildren();
    if (!exercise) return;
    $('brm-practice-question').textContent = exercise.q;
    const feedback = $('brm-practice-feedback');
    const alreadyDone = solvedQuiz.has(index);
    feedback.textContent = alreadyDone ? `✓ Respondido! ${exercise.why}` : '';
    feedback.dataset.result = alreadyDone ? 'correct' : '';
    exercise.choices.forEach((label, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = label;
      if (alreadyDone) btn.disabled = true;
      btn.addEventListener('click', () => {
        const correct = i === exercise.correct;
        feedback.textContent = (correct ? '✓ Correto! ' : 'Tente novamente. ') + exercise.why;
        feedback.dataset.result = correct ? 'correct' : 'retry';
        if (correct) {
          solvedQuiz.add(index);
          updateQuizScoreUI();
          answers.querySelectorAll('button').forEach(b => b.disabled = true);
        }
      });
      answers.appendChild(btn);
    });
  }

  function render() {
    const step = steps[index];
    if (step?.visual?.kind === 'combatSim' && Number.isInteger(step.visual.initialPhase)) {
      simPhase = step.visual.initialPhase;
    }
    $('brm-tutorial-progress').textContent = `PASSO ${index + 1} DE ${steps.length}`;
    const fill = $('brm-tut-progress-fill');
    if (fill) fill.style.width = `${Math.round(((index + 1) / steps.length) * 100)}%`;
    $('brm-tutorial-title').textContent = step.title;
    $('brm-tutorial-description').textContent = step.body;
    $('brm-tutorial-example').textContent = step.example;
    $('brm-tutorial-prev').disabled = index === 0;
    $('brm-tutorial-next').textContent = index === steps.length - 1 ? 'CONCLUIR' : 'PRÓXIMO ▶';
    const nav = $('brm-tutorial-jump');
    if (nav) nav.value = String(index);
    document.querySelectorAll('#brm-tut-tabs .brm-tut-tab').forEach(tab => {
      tab.classList.toggle('is-active', tab.dataset.chapter === step.chapter);
    });
    renderVisual(step);
    renderPractice();
    updateQuizScoreUI();
    if (typeof window !== 'undefined') window.BRMatchedPolishFX?.tutorialStep(step.title);
  }

  function open(topic = 'start') {
    lastFocus = document.activeElement;
    const named = { start: 0, rules: 0, combat: 7, immediate: 9, during: 10, after: 11, arenas: 14, maps: 14, bonus: 15, abilities: 17, beta5: 20, beta6: 21, beta7: 22, beta8: 23, beta9: 24, online: 26, tower: 27 };
    index = typeof topic === 'number' ? Math.max(0, Math.min(steps.length - 1, topic)) : (named[topic] ?? 0);
    render();
    $('brm-tutorial').hidden = false;
    if (typeof window !== 'undefined') window.BRMatchedPolishFX?.tutorialStep(steps[index].title);
    $('brm-tutorial-close')?.focus();
  }

  function close() { $('brm-tutorial').hidden = true; lastFocus?.focus?.(); }
  function next() { if (index === steps.length - 1) close(); else { index++; render(); } }
  function previous() { if (index > 0) { index--; render(); } }
  function jump(to) { const idx = Number(to); if (Number.isInteger(idx) && idx >= 0 && idx < steps.length) { index = idx; render(); } }
  function jumpChapter(key) {
    const ch = CHAPTERS.find(c => c.key === key);
    if (ch) { index = ch.start; render(); }
  }

  function startPracticeMatch() {
    const arenaActive = $('arena-screen')?.classList.contains('active');
    if (arenaActive && !window.confirm('Deseja iniciar uma Partida de Treino (Rei Arthur × Sinbad em Marmoreal, IA Fácil)? A partida atual será substituída.')) {
      return;
    }
    close();
    const diffSel = $('cfg-ai-difficulty');
    if (diffSel) {
      diffSel.value = 'easy';
      diffSel.dispatchEvent(new Event('change'));
    }
    if (typeof openHeroSelect === 'function') openHeroSelect('solo');
    if (typeof HEROES_DATA !== 'undefined' && typeof selectHeroByIndex === 'function') {
      const arthurIdx = HEROES_DATA.findIndex(h => h.id === 'arthur');
      const sinbadIdx = HEROES_DATA.findIndex(h => h.id === 'sinbad');
      if (arthurIdx >= 0) selectHeroByIndex('p1', arthurIdx);
      if (sinbadIdx >= 0) selectHeroByIndex('p2', sinbadIdx);
    }
    if (typeof selectBattleArena === 'function') selectBattleArena('marmoreal');
    if (typeof toggleConfirm === 'function') {
      const btnP1 = $('btn-confirm-p1');
      if (btnP1 && !btnP1.classList.contains('confirmed')) toggleConfirm('p1');
    }
    if (typeof launchBattle === 'function') launchBattle();
  }

  function init() {
    const select = $('brm-tutorial-jump');
    if (!select) return;
    select.textContent = '';
    steps.forEach((s, i) => {
      const opt = document.createElement('option');
      opt.value = String(i);
      opt.textContent = `${i + 1}. ${s.title}`;
      select.appendChild(opt);
    });
    select.addEventListener('change', event => jump(event.target.value));
    updateQuizScoreUI();
  }

  document.addEventListener('keydown', event => {
    if ($('brm-tutorial')?.hidden !== false) return;
    if (event.key === 'Escape') { event.preventDefault(); close(); return; }
    if (event.key === 'Tab') {
      const dialog = $('brm-tutorial');
      const focusable = [...dialog.querySelectorAll('button:not(:disabled),select')].filter(el => el.offsetParent !== null);
      if (focusable.length) {
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
      return;
    }
    if (['SELECT', 'BUTTON'].includes(event.target?.tagName)) return;
    if (event.key === 'ArrowRight') { event.preventDefault(); next(); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); previous(); }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.BRMatchedTutorial = Object.freeze({ open, close, next, previous, jump, jumpChapter, startPracticeMatch, count: steps.length });
})();
