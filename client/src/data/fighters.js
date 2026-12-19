import { assetUrl } from '../utils/assets';

const RAW_FIGHTERS = [
  {
    id: 'medusa',
    name: 'MEDUSA',
    subtitle: 'A Górgona Implacável',
    collection: 'Beta 2.0 • Lendas Vol. 1',
    image: '/images/fighter-medusa.jpg',
    color: '#10D876',
    accentSoft: 'rgba(16, 216, 118, 0.18)',
    accentGlow: 'rgba(16, 216, 118, 0.36)',
    textColor: '#05150e',
    hp: 16,
    move: 3,
    range: 'À Distância',
    sidekick: '3 Harpias (1 Vida cada)',
    abilityTitle: 'OLHAR PETRIFICANTE',
    abilityText:
      'No início do seu turno, você pode causar 1 de dano a um lutador adversário que esteja na mesma zona que a Medusa.',
    quote: '"Olhe nos meus olhos e transforme sua estratégia em pedra!"',
    cards: [
      { name: 'OLHAR DE PEDRA', image: '/images/cards/medusa-olhar-de-pedra.jpg' },
      { name: 'SEGUNDO GOLPE', image: '/images/cards/medusa-segundo-tiro.jpg' },
      { name: 'SIBILAR E ESCORREGAR', image: '/images/cards/medusa-sibilo.jpg' },
    ],
  },
  {
    id: 'arthur',
    name: 'REI ARTHUR',
    subtitle: 'O Soberano de Camelot',
    collection: 'Beta 2.0 • Lendas Vol. 1',
    image: '/images/fighter-arthur.jpg',
    color: '#E63946',
    accentSoft: 'rgba(230, 57, 70, 0.2)',
    accentGlow: 'rgba(245, 197, 66, 0.36)',
    textColor: '#ffffff',
    hp: 18,
    move: 2,
    range: 'Corpo a Corpo',
    sidekick: 'Merlin (7 de Vida • À Distância)',
    abilityTitle: 'REFORÇO REAL (BOOST)',
    abilityText:
      'Quando o Rei Arthur atacar, você pode jogar uma carta extra virada para baixo para somar o valor de Reforço (Boost) ao ataque!',
    quote: '"Por Camelot! Com Excalibur e Merlin ao meu lado, nenhum inimigo resiste."',
    cards: [
      { name: 'EXCALIBUR', image: '/images/cards/arthur-excalibur.jpg' },
      { name: 'GOLPE VELOZ', image: '/images/cards/arthur-golpe-veloz.jpg' },
      { name: 'A DAMA DO LAGO', image: '/images/cards/arthur-dama-do-lago.jpg' },
    ],
  },
  {
    id: 'alice',
    name: 'ALICE',
    subtitle: 'Guerreira do País das Maravilhas',
    collection: 'Beta 2.0 • Lendas Vol. 1',
    image: '/images/fighter-alice.jpg',
    color: '#2196F3',
    accentSoft: 'rgba(33, 150, 243, 0.2)',
    accentGlow: 'rgba(33, 150, 243, 0.4)',
    textColor: '#ffffff',
    hp: 13,
    move: 2,
    range: 'Corpo a Corpo',
    sidekick: 'Jabberwock (8 de Vida • Corpo a Corpo)',
    abilityTitle: 'GRANDE & PEQUENA',
    abilityText:
      'Comece o jogo Grande (+2 em todos os seus ataques) ou alterne para Pequena (+1 em todas as suas defesas) através das cartas!',
    quote: '"Através do espelho, o tamanho da sua defesa nunca será suficiente!"',
    cards: [
      { name: 'ATRAVÉS DO ESPELHO', image: '/images/cards/alice-espelho.jpg' },
      { name: 'TRUQUE ASTUTO', image: '/images/cards/alice-vorpal.jpg' },
      { name: 'COMA-ME', image: '/images/cards/alice-coma-me.jpg' },
    ],
  },
  {
    id: 'sinbad',
    name: 'SINBAD',
    subtitle: 'O Navegador das Sete Viagens',
    collection: 'Beta 2.0 • Lendas Vol. 1',
    image: '/images/fighter-sinbad.jpg',
    color: '#FF7A18',
    accentSoft: 'rgba(255, 122, 24, 0.2)',
    accentGlow: 'rgba(255, 122, 24, 0.4)',
    textColor: '#1a0c02',
    hp: 15,
    move: 2,
    range: 'Corpo a Corpo',
    sidekick: 'Carregador (6 de Vida • Corpo a Corpo)',
    abilityTitle: 'VIAJANTE LENDÁRIO',
    abilityText:
      'Ao Manobrar, ganhe +1 de movimento para cada carta de VIAGEM na sua pilha de descarte. Quanto mais longa a batalha, mais imparável Sinbad fica!',
    quote: '"Cada viagem traz uma cicatriz — e ainda mais poder para o próximo golpe!"',
    cards: [
      { name: 'SALTO DISTANTE', image: '/images/cards/sinbad-salto-distante.jpg' },
      { name: 'VIAGEM PARA CASA', image: '/images/cards/sinbad-viagem-casa.jpg' },
      { name: 'VIAGEM À ILHA QUE ERA UMA BALEIA', image: '/images/cards/sinbad-ilha-baleia.jpg' },
    ],
  },
  {
    id: 'pegrande',
    name: 'PÉ-GRANDE',
    subtitle: 'O Colosso Indomável da Floresta',
    collection: 'Beta 2.0 • Robin Hood vs Pé-Grande',
    image: '/images/fighter-pegrande.jpg',
    color: '#F5C542',
    accentSoft: 'rgba(245, 197, 66, 0.18)',
    accentGlow: 'rgba(245, 197, 66, 0.36)',
    textColor: '#171102',
    hp: 16,
    move: 3,
    range: 'Corpo a Corpo',
    sidekick: 'Jackalope / Lebrílope (6 de Vida)',
    abilityTitle: 'REI DA FLORESTA',
    abilityText:
      'No final do seu turno, se não houver nenhum lutador adversário na mesma zona que o Pé-Grande, você pode comprar 1 carta!',
    quote: '"Ninguém vê o Pé-Grande chegar — só sente o impacto da floresta inteira!"',
    cards: [
      { name: 'MAIOR QUE A VIDA', image: '/images/cards/pegrande-maior-que-a-vida.jpg' },
      { name: 'CHIFRES DE JACKALOPE', image: '/images/cards/pegrande-jackalope.jpg' },
      { name: 'ATRAVESSAR AS ÁRVORES', image: '/images/cards/pegrande-arvores.jpg' },
    ],
  },
  {
    id: 'robinhood',
    name: 'ROBIN HOOD',
    subtitle: 'O Arqueiro Fora-da-Lei de Sherwood',
    collection: 'Beta 2.0 • Robin Hood vs Pé-Grande',
    image: '/images/fighter-robinhood.jpg',
    color: '#43B54B',
    accentSoft: 'rgba(67, 181, 75, 0.2)',
    accentGlow: 'rgba(67, 181, 75, 0.38)',
    textColor: '#051507',
    hp: 13,
    move: 2,
    range: 'À Distância',
    sidekick: '4 Foras-da-Lei (1 Vida cada)',
    abilityTitle: 'EMBOSCAR E RECUAR',
    abilityText:
      'Após atacar, você pode mover o lutador atacante até 2 espaços! Acerte de longe e desapareça entre as árvores antes do contra-ataque.',
    quote: '"Uma flecha certeira, dois passos para trás e seu ouro já mudou de dono!"',
    cards: [
      { name: 'TIRO DESARMANTE', image: '/images/cards/robin-tiro-desarmante.jpg' },
      { name: 'EMBOSCADA', image: '/images/cards/robin-emboscada.jpg' },
      { name: 'ROUBAR DOS RICOS', image: '/images/cards/robin-roubar-ricos.jpg' },
    ],
  },
  {
    id: 'sherlock',
    name: 'SHERLOCK HOLMES',
    subtitle: 'O Maior Detetive de Londres',
    collection: 'Beta 3.0 • Londres Meia-Noite',
    image: '/images/fighter-sherlock.jpg?v=302',
    cardPosition: '42% top',
    dossierPosition: 'center 12%',
    color: '#F5C542',
    accentSoft: 'rgba(245, 197, 66, 0.2)',
    accentGlow: 'rgba(245, 197, 66, 0.42)',
    textColor: '#120e02',
    hp: 16,
    move: 2,
    range: 'Corpo a Corpo',
    sidekick: 'Dr. Watson (8 de Vida • À Distância)',
    abilityTitle: 'MENTE IMBATÍVEL',
    abilityText:
      'Os efeitos das cartas exclusivas de Holmes e Dr. Watson NÃO podem ser cancelados! Preveja valores, revele a mão adversária e desmonte qualquer estratégia.',
    quote: '"Elementar! Antes mesmo de jogar sua carta, eu já sei o seu próximo movimento."',
    cards: [
      { name: 'ELEMENTAR', image: '/images/decks/sherlock/elementary.png' },
      { name: 'ESTRATÉGIA DEDUTIVA', image: '/images/decks/sherlock/deduce-strategy.png' },
      { name: 'MESTRE DO DISFARCE', image: '/images/decks/sherlock/master-of-disguise.png' },
    ],
  },
  {
    id: 'dracula',
    name: 'DRÁCULA',
    subtitle: 'O Senhor das Sombras',
    collection: 'Beta 3.0 • Londres Meia-Noite',
    image: '/images/fighter-dracula.jpg?v=302',
    cardPosition: '50% top',
    dossierPosition: 'center 22%',
    color: '#EF233C',
    accentSoft: 'rgba(239, 35, 60, 0.22)',
    accentGlow: 'rgba(239, 35, 60, 0.45)',
    textColor: '#ffffff',
    hp: 13,
    move: 2,
    range: 'Corpo a Corpo',
    sidekick: '3 Irmãs (1 Vida cada • Corpo a Corpo)',
    abilityTitle: 'SEDE DE SANGUE',
    abilityText:
      'No início do seu turno, você pode causar 1 de dano a um lutador adjacente a Drácula. Se causar esse dano, compre 1 carta! Cerque o alvo com as Irmãs e domine o combate.',
    quote: '"A noite me pertence — cada gota de sangue alimenta a minha vitória."',
    cards: [
      { name: 'FORMA BESTIAL', image: '/images/decks/dracula/beastform.png' },
      { name: 'A MEU COMANDO', image: '/images/decks/dracula/do-my-bidding.png' },
      { name: 'NÉVOA FANTASMAGÓRICA', image: '/images/decks/dracula/mistform.png' },
    ],
  },
  {
    id: 'invisible',
    name: 'HOMEM INVISÍVEL',
    subtitle: 'O Espectro da Bruma',
    collection: 'Beta 3.0 • Londres Meia-Noite',
    image: '/images/fighter-invisible.jpg?v=302',
    cardPosition: '50% top',
    dossierPosition: 'center 18%',
    color: '#38BDF8',
    accentSoft: 'rgba(56, 189, 248, 0.22)',
    accentGlow: 'rgba(56, 189, 248, 0.44)',
    textColor: '#041320',
    hp: 15,
    move: 2,
    range: 'Corpo a Corpo',
    sidekick: '3 Fichas de Névoa (Controle de Mapa)',
    abilityTitle: 'MESTRE DA NÉVOA',
    abilityText:
      'Ganhe +1 na defesa ao estar em uma ficha de névoa e mova-se entre quaisquer duas fichas de névoa como se fossem adjacentes! Ataque das sombras e desapareça do tabuleiro.',
    quote: '"Você não pode atingir o que não consegue ver na neblina de Londres!"',
    cards: [
      { name: 'DESAPARECER', image: '/images/decks/invisible/vanish.png' },
      { name: 'ATAQUE SURPRESA', image: '/images/decks/invisible/surprise-attack.png' },
      { name: 'REINADO DO TERROR', image: '/images/decks/invisible/reign-of-terror.png' },
    ],
  },
  {
    id: 'jekyll',
    name: 'JEKYLL & HYDE',
    subtitle: 'Ciência & Fúria Alquímica',
    collection: 'Beta 3.0 • Londres Meia-Noite',
    image: '/images/fighter-jekyll.jpg?v=302',
    cardPosition: '48% top',
    dossierPosition: 'center 16%',
    color: '#84CC16',
    accentSoft: 'rgba(132, 204, 22, 0.22)',
    accentGlow: 'rgba(132, 204, 22, 0.44)',
    textColor: '#081503',
    hp: 16,
    move: 2,
    range: 'Corpo a Corpo',
    sidekick: 'Duas Formas: Dr. Jekyll ↔ Sr. Hyde',
    abilityTitle: 'DUALIDADE ALQUÍMICA',
    abilityText:
      'No início do seu turno, alterne entre Dr. Jekyll (defesa e cura) e Sr. Hyde (ataques devastadores, mas sofre 1 de dano ao manobrar). Domine o momento exato da transformação!',
    quote: '"A mente de Jekyll planeja a armadilha — a fúria de Hyde encerra o duelo!"',
    cards: [
      { name: 'HYDE PARA SEMPRE', image: '/images/decks/jekyll/forever-hyde.png' },
      { name: 'MALDADE PURA', image: '/images/decks/jekyll/pure-evil.png' },
      { name: 'A DUALIDADE DO HOMEM', image: '/images/decks/jekyll/duality-of-man.png' },
    ],
  },
  {
    id: 'beowulf',
    name: 'BEOWULF',
    subtitle: 'O Rei Guerreiro dos Geatas',
    collection: 'Beta 4.0 • Beowulf vs Chapeuzinho',
    image: '/images/fighter-beowulf.jpg?v=401',
    cardPosition: '54% top',
    dossierPosition: 'center 15%',
    color: '#F59E0B',
    accentSoft: 'rgba(245, 158, 11, 0.22)',
    accentGlow: 'rgba(245, 158, 11, 0.46)',
    textColor: '#1a1002',
    hp: 17,
    move: 2,
    range: 'Corpo a Corpo',
    sidekick: 'Wiglaf (9 de Vida • Corpo a Corpo)',
    abilityTitle: 'FÚRIA DE GUERRA (ATÉ 3 PONTOS)',
    abilityText:
      'Começa com 1 ponto de Fúria e ganha +1 Fúria sempre que Beowulf sofre dano (máximo 3). Gaste Fúria para liberar golpes devastadores, cancelar defesas ou curar vida com o Chifre Dourado!',
    quote: '"Cada ferida apenas alimenta minha Fúria — prepare-se para enfrentar o Rei Guerreiro!"',
    cards: [
      { name: 'A ANTIGA HERANÇA', image: '/images/decks/beowulf/the-ancient-heirloom.png' },
      { name: 'O IGUAL DE GRENDEL', image: '/images/decks/beowulf/the-equel-of-grendel.png' },
      { name: 'O REI DA GUERRA', image: '/images/decks/beowulf/the-war-king.png' },
    ],
  },
  {
    id: 'littlered',
    name: 'CHAPEUZINHO VERMELHO',
    subtitle: 'A Caçadora da Floresta Sombria',
    collection: 'Beta 4.0 • Beowulf vs Chapeuzinho',
    image: '/images/fighter-littlered.jpg?v=401',
    cardPosition: '46% top',
    dossierPosition: 'center 18%',
    color: '#EF4444',
    accentSoft: 'rgba(239, 68, 68, 0.22)',
    accentGlow: 'rgba(239, 68, 68, 0.46)',
    textColor: '#ffffff',
    hp: 14,
    move: 2,
    range: 'Corpo a Corpo',
    sidekick: 'Caçador (9 de Vida • À Distância)',
    abilityTitle: 'A CESTA DE SÍMBOLOS',
    abilityText:
      'Começa com a Cesta Inicial (Coringa). O símbolo da carta no topo do seu descarte (Lobo, Flor ou Lâminas) ativa efeitos poderosos de combo na próxima carta jogada!',
    quote: '"Nunca saia do caminho... a menos que queira descobrir o que eu carrego na minha cesta!"',
    cards: [
      { name: 'ERA UMA VEZ', image: '/images/decks/littlered/once-upon-a-time.png' },
      { name: 'QUE BOCA GRANDE VOCÊ TEM', image: '/images/decks/littlered/what-a-terrible-big-mouth-you-have.png' },
      { name: 'A PELE DO LOBO', image: '/images/decks/littlered/the-wolf-s-skin.png' },
    ],
  },
  {
    id: 'aquiles',
    name: 'AQUILES',
    subtitle: 'O Herói Invencível de Troia',
    collection: 'Beta 5.0 • Batalha das Lendas Vol. 2',
    image: '/images/fighter-aquiles.jpg?v=501',
    cardPosition: '54% 24%',
    dossierPosition: 'center 24%',
    color: '#F5C542',
    accentSoft: 'rgba(245, 197, 66, 0.22)',
    accentGlow: 'rgba(245, 197, 66, 0.48)',
    textColor: '#1a1002',
    hp: 18,
    move: 2,
    range: 'Corpo a Corpo',
    sidekick: 'Pátroclo (6 de Vida • Corpo a Corpo)',
    abilityTitle: 'FÚRIA DE AQUILES (+2 ATK INCANCELÁVEL)',
    abilityText:
      'Quando Pátroclo é derrotado, descarte 2 cartas aleatórias. Pelo resto da partida, Aquiles ganha +2 em todos os seus ataques (incancelável!) e compra 1 carta sempre que vencer um combate!',
    quote: '"Tocar em Pátroclo foi o seu último erro — sinta a fúria do campeão de Troia!"',
    cards: [
      { name: 'SOB O ELMO DE AQUILES', image: '/images/decks/aquiles/under-achilles-helm.jpg' },
      { name: 'TESTE DE FRAQUEZA', image: '/images/decks/aquiles/test-for-weakness.jpg' },
      { name: 'O DIA DA SUA PERDIÇÃO', image: '/images/decks/aquiles/the-day-of-your-doom.jpg' },
    ],
  },
  {
    id: 'bloodymary',
    name: 'BLOODY MARY',
    subtitle: 'A Aparição do Espelho Quebrado',
    collection: 'Beta 5.0 • Batalha das Lendas Vol. 2',
    image: '/images/fighter-bloodymary.jpg?v=501',
    cardPosition: '47% 20%',
    dossierPosition: 'center 20%',
    color: '#EF4444',
    accentSoft: 'rgba(239, 68, 68, 0.22)',
    accentGlow: 'rgba(239, 68, 68, 0.5)',
    textColor: '#ffffff',
    hp: 16,
    move: 3,
    range: 'Corpo a Corpo',
    sidekick: 'Solo (Sem Ajudante • Mov. 3)',
    abilityTitle: 'TRÊS CARTAS, TRÊS AÇÕES',
    abilityText:
      'No início do seu turno, se você tiver exatamente 3 cartas na mão, ganha +1 ação (total de 3 ações!) — ativando combos devastadores na 3ª ação como Diga Três Vezes (Valor 7) e Toque Espectral (+3 PV)!',
    quote: '"Diga o meu nome três vezes diante do espelho... se tiver coragem."',
    cards: [
      { name: 'RÉQUIEM SANGRENTO', image: '/images/decks/bloodymary/bloody-requiem.jpg' },
      { name: 'DIGA TRÊS VEZES', image: '/images/decks/bloodymary/speak-three-times.jpg' },
      { name: 'SAINDO DO ESPELHO', image: '/images/decks/bloodymary/out-of-the-mirror.jpg' },
    ],
  },
  {
    id: 'sunwukong',
    name: 'SUN WUKONG',
    subtitle: 'O Rei Macaco das 72 Transformações',
    collection: 'Beta 5.0 • Batalha das Lendas Vol. 2',
    image: '/images/fighter-sunwukong.jpg?v=501',
    cardPosition: '58% 22%',
    dossierPosition: 'center 22%',
    color: '#FB923C',
    accentSoft: 'rgba(251, 146, 60, 0.22)',
    accentGlow: 'rgba(251, 146, 60, 0.48)',
    textColor: '#1a0c02',
    hp: 17,
    move: 2,
    range: 'Corpo a Corpo',
    sidekick: '3 Clones (1 Vida cada • Invocados em Jogo)',
    abilityTitle: 'CLONES DO REI MACACO',
    abilityText:
      'Começa sem Clones no tabuleiro. No início do seu turno, pode sofrer 1 de dano para invocar um Clone em um espaço adjacente. TODAS as 30 cartas do baralho podem ser jogadas por Wukong ou pelos Clones!',
    quote: '"Um golpe para cada clone — tente adivinhar qual de nós é o verdadeiro Rei Macaco!"',
    cards: [
      { name: 'FORMA DE BOI', image: '/images/decks/sunwukong/forma-de-boi.jpg' },
      { name: 'COTA DE MALHA DOURADA', image: '/images/decks/sunwukong/cota-de-malha-dourada.jpg' },
      { name: '72 TRANSFORMAÇÕES', image: '/images/decks/sunwukong/72-transformacoes.jpg' },
    ],
  },
  {
    id: 'yennenga',
    name: 'YENNENGA',
    subtitle: 'A Princesa Guerreira dos Mossi',
    collection: 'Beta 5.0 • Batalha das Lendas Vol. 2',
    image: '/images/fighter-yennenga.jpg?v=501',
    cardPosition: '36% 22%',
    dossierPosition: '35% 22%',
    color: '#22C55E',
    accentSoft: 'rgba(34, 197, 94, 0.22)',
    accentGlow: 'rgba(34, 197, 94, 0.48)',
    textColor: '#05150e',
    hp: 15,
    move: 2,
    range: 'À Distância',
    sidekick: '2 Arqueiras (2 de Vida cada • À Distância)',
    abilityTitle: 'ESCUDO DAS ARQUEIRAS',
    abilityText:
      'Sempre que Yennenga sofrer dano de qualquer fonte, você pode redirecionar parte ou todo o dano às Arqueiras na mesma zona (sem exceder a vida restante de cada uma) — além de encadear Ataques Bônus à distância!',
    quote: '"Nenhuma flecha se perde quando minhas arqueiras dominam o terreno elevado!"',
    cards: [
      { name: 'CHUVA DE FLECHAS', image: '/images/decks/yennenga/rain-of-arrows.jpg' },
      { name: 'CARGA DO GARANHÃO', image: '/images/decks/yennenga/carga-do-garanhao.jpg' },
      { name: 'MESTRA DA CAÇA', image: '/images/decks/yennenga/master-of-the-hunt.jpg' },
    ],
  },
  {
    id: 'houdini',
    name: 'HOUDINI',
    subtitle: 'O Mestre do Ilusionismo & Bess',
    collection: 'Beta 6.0 • Houdini × O Gênio',
    image: '/images/fighter-houdini.jpg?v=604',
    cardPosition: '42% 20%',
    dossierPosition: '42% 18%',
    color: '#F5C542',
    accentSoft: 'rgba(245, 197, 66, 0.22)',
    accentGlow: 'rgba(245, 197, 66, 0.5)',
    textColor: '#120d02',
    hp: 14,
    move: 2,
    range: 'Corpo a Corpo',
    sidekick: 'Bess (5 de Vida • Corpo a Corpo)',
    abilityTitle: 'ARTISTA DA FUGA',
    abilityText:
      'Quando você realizar a ação de Manobra e usar REFORÇO, pode colocar Houdini em qualquer espaço vazio do tabuleiro em vez de movê-lo — além de disparar efeitos extras poderosos sempre que usar cartas com faixa de REFORÇO!',
    quote: '"Nenhuma corrente me prende — e o verdadeiro truque acontece quando você pisca!"',
    cards: [
      { name: 'A GRANDE FUGA', image: '/images/decks/houdini/a-grande-fuga.jpg' },
      { name: 'A GRANDE REVELAÇÃO', image: '/images/decks/houdini/a-grande-revelacao.jpg' },
      { name: 'PARTE DO ESPETÁCULO', image: '/images/decks/houdini/parte-do-espetaculo.jpg' },
    ],
  },
  {
    id: 'genio',
    name: 'O GÊNIO',
    subtitle: 'Entidade Cósmica da Lâmpada',
    collection: 'Beta 6.0 • Houdini × O Gênio',
    image: '/images/fighter-genio.jpg?v=604',
    cardPosition: '36% 24%',
    dossierPosition: '38% 22%',
    color: '#A855F7',
    accentSoft: 'rgba(168, 85, 247, 0.24)',
    accentGlow: 'rgba(168, 85, 247, 0.52)',
    textColor: '#ffffff',
    hp: 16,
    move: 3,
    range: 'À Distância',
    sidekick: 'Lutador Solo (Poder Infinito)',
    abilityTitle: 'PODER INFINITO',
    abilityText:
      'No início do seu turno, você pode descartar 1 carta para ganhar +1 ação extra! Combine turnos explosivos com TRÊS DESEJOS (comprar 5 cartas, travar todas as suas cartas em valor 4 inalterável ou fazer o rival descartar 2 cartas).',
    quote: '"Cuidado com o que deseja — meu poder não conhece limites!"',
    cards: [
      { name: 'TRÊS DESEJOS', image: '/images/decks/genio/tres-desejos.jpg' },
      { name: 'EU ESTOU LIVRE', image: '/images/decks/genio/eu-estou-livre.jpg' },
      { name: 'ISSO NÃO É TRUQUE DE SALÃO', image: '/images/decks/genio/isso-nao-e-truque-de-salao.jpg' },
    ],
  },
];

export const FIGHTERS = RAW_FIGHTERS.map((f) => {
  let editionKey = 'lendas-vol-1';
  let editionShort = 'Lendas Vol. 1';
  let isNewBeta3 = false;
  let isNewBeta4 = false;
  let isNewBeta5 = false;
  let isNewBeta6 = false;

  if (f.collection.includes('Beta 6.0')) {
    editionKey = 'beta-6-0';
    editionShort = 'Beta 6.0';
    isNewBeta6 = true;
  } else if (f.collection.includes('Beta 5.0')) {
    editionKey = 'beta-5-0';
    editionShort = 'Beta 5.0';
    isNewBeta5 = true;
  } else if (f.collection.includes('Beta 4.0')) {
    editionKey = 'beta-4-0';
    editionShort = 'Beta 4.0';
    isNewBeta4 = true;
  } else if (f.collection.includes('Londres Meia-Noite')) {
    editionKey = 'londres-meia-noite';
    editionShort = 'Beta 3.0';
    isNewBeta3 = true;
  } else if (f.collection.includes('Robin Hood')) {
    editionKey = 'robin-pegrande';
    editionShort = 'Sherwood';
  }

  return {
    ...f,
    editionKey,
    editionShort,
    isNewBeta3,
    isNewBeta4,
    isNewBeta5,
    isNewBeta6,
    image: assetUrl(f.image),
    cards: f.cards.map((c) => ({ ...c, image: assetUrl(c.image) })),
  };
});

export const FIGHTER_EDITIONS = [
  { id: 'all', label: 'Todos os Heróis', count: FIGHTERS.length },
  {
    id: 'beta-6-0',
    label: 'Houdini × O Gênio • Beta 6.0',
    count: FIGHTERS.filter((f) => f.editionKey === 'beta-6-0').length,
    highlight: true,
  },
  {
    id: 'beta-5-0',
    label: 'Lendas Vol. 2 • Beta 5.0',
    count: FIGHTERS.filter((f) => f.editionKey === 'beta-5-0').length,
  },
  {
    id: 'beta-4-0',
    label: 'Beowulf vs Chapeuzinho • Beta 4.0',
    count: FIGHTERS.filter((f) => f.editionKey === 'beta-4-0').length,
  },
  {
    id: 'londres-meia-noite',
    label: 'Londres Meia-Noite • Beta 3.0',
    count: FIGHTERS.filter((f) => f.editionKey === 'londres-meia-noite').length,
  },
  {
    id: 'robin-pegrande',
    label: 'Robin Hood vs Pé-Grande',
    count: FIGHTERS.filter((f) => f.editionKey === 'robin-pegrande').length,
  },
  {
    id: 'lendas-vol-1',
    label: 'Lendas Vol. 1',
    count: FIGHTERS.filter((f) => f.editionKey === 'lendas-vol-1').length,
  },
];

export function findFighterByName(name) {
  if (!name) return FIGHTERS[1];
  const lower = name.toLowerCase();
  return (
    FIGHTERS.find(
      (f) => f.name.toLowerCase() === lower || f.id === lower || lower.includes(f.id)
    ) || FIGHTERS[1]
  );
}
