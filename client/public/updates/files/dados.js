// ====================================================
// BANCO DE DADOS DE HERÓIS, CARTAS E MAPAS (BRMATCHED - BUILD V116)
// ====================================================

function buildSafeBgImage(path) {
  if (!path) return 'none';
  let urls = [`url('${path}')`];
  if (path.includes('.jpg')) urls.push(`url('${path.replace('.jpg', '.png')}')`);
  if (path.includes('.png')) urls.push(`url('${path.replace('.png', '.jpg')}')`);
  
  if (path.includes('harpias.png')) urls.push(`url('${path.replace('harpias.png', 'harpia.png')}')`);
  if (path.includes('harpia.png') && !path.includes('harpias.png')) urls.push(`url('${path.replace('harpia.png', 'harpias.png')}')`);
  if (path.includes('arthur.png')) urls.push(`url('${path.replace('arthur.png', 'arhur.png')}')`);
  if (path.includes('arhur.png')) urls.push(`url('${path.replace('arhur.png', 'arthur.png')}')`);
  if (path.includes('coelho.png')) urls.push(`url('${path.replace('coelho.png', 'jaguadarte.png')}')`);
  if (path.includes('jaguadarte.png')) urls.push(`url('${path.replace('jaguadarte.png', 'coelho.png')}')`);
  if (path.includes('MARMOREAL.png') || path.includes('marmoreal.png')) {
    urls = [
      `url('LAYOUT/MAPAS/MARMOREAL.png')`,
      `url('LAYOUT/MAPAS/marmoreal.png')`,
      `url('LAYOUT/MARMOREAL.png')`,
      `url('LAYOUT/marmoreal.png')`
    ];
  }
  return urls.join(', ');
}

const HABILIDADES_ARTS = {
  medusa: 'LAYOUT/HABILIDADES/medusa_habilidade.png',
  arthur: 'LAYOUT/HABILIDADES/arthur_habilidade.png',
  alice: 'LAYOUT/HABILIDADES/alice_habilidade.png',
  sinbad: 'LAYOUT/HABILIDADES/sinbad_habilidade.png',
  bigfoot: 'LAYOUT/HABILIDADES/pegrande_habilidade.png',
  robinhood: 'LAYOUT/HABILIDADES/robinhood_habilidade.png',
  sherlock: 'LAYOUT/HABILIDADES/sherlock_holmes_habilidade.png',
  dracula: 'LAYOUT/HABILIDADES/dracula_habilidade.png',
  invisible: 'LAYOUT/HABILIDADES/homem_invisivel_habilidade.png',
  jekyll: 'LAYOUT/HABILIDADES/jekyll e hyde_habilidade.png',
  beowulf: 'LAYOUT/HABILIDADES/beowulf_habilidade.png',
  littlered: 'LAYOUT/HABILIDADES/chapeuzinho vermelho_habilidade.png',
  aquiles: 'LAYOUT/HABILIDADES/aquiles_habilidade.png',
  maria_sangrenta: 'LAYOUT/HABILIDADES/bloody mary_habilidade.png',
  sun_wukong: 'LAYOUT/HABILIDADES/sun wukong_habilidade.png',
  yennenga: 'LAYOUT/HABILIDADES/yennenga_habilidade.png',
  houdini: 'LAYOUT/HABILIDADES/houdini_habilidade.png',
  genio: 'LAYOUT/HABILIDADES/genio_habilidade.png',
  nikola_tesla: 'LAYOUT/HABILIDADES/tesla_habilidade.png',
  jill_trent: 'LAYOUT/HABILIDADES/dra jill trent_habilidade.png',
  annie_christmas: 'LAYOUT/HABILIDADES/annie christmas_habilidade.png',
  fantomas: 'LAYOUT/HABILIDADES/fantomas_habilidade.png',
  oda_nobunaga: 'LAYOUT/HABILIDADES/oda nobunaga_habilidade.png',
  tomoe_gozen: 'LAYOUT/HABILIDADES/tomoe gozen_habilidade.png',
  t_rex: 'LAYOUT/HABILIDADES/t rex_habilidade.png',
  raptors: 'LAYOUT/HABILIDADES/raptors_habilidade.png',
  chefe_neandertal: 'LAYOUT/HABILIDADES/neandertal_habilidade.png',
  mulher_lagarto: 'LAYOUT/HABILIDADES/mulher largato_habilidade.png'
};

const MEDUSA_ARTS = {
  back: 'LAYOUT/VERSO DO BARALHO/verso_medusa.png',
  "Second Shot": 'BARALHOS/medusa/second shot.png',
  "Gaze of Stone": 'BARALHOS/medusa/gaze of stone.png',
  "Hiss and Slither": 'BARALHOS/medusa/hiss and slither.png',
  "Snipe": 'BARALHOS/medusa/snipe.png',
  "A Momentary Glance": 'BARALHOS/medusa/a momentary glance.png',
  "Clutching Claws": 'BARALHOS/medusa/clutghing claws.png',
  "The Hounds of Mighty Zeus": 'BARALHOS/medusa/the hounds of mighty zeus.png',
  "Winged Frenzy": 'BARALHOS/medusa/winged frenzy.png',
  "Regroup": 'BARALHOS/medusa/regroup.png',
  "Dash": 'BARALHOS/medusa/dash.png',
  "Feint": 'BARALHOS/medusa/feint.png'
};

const ARTHUR_ARTS = {
  back: 'LAYOUT/VERSO DO BARALHO/verso_reiarthur.png',
  "Excalibur!": 'BARALHOS/rei arthur/excalibur.png',
  "The Aid of Morgana": 'BARALHOS/rei arthur/the aid of morgana.png',
  "Aid the Chosen One": 'BARALHOS/rei arthur/aid the chosen one.png',
  "The Lady of the Lake": 'BARALHOS/rei arthur/the lady of the lake.png',
  "The Holy Grail": 'BARALHOS/rei arthur/the holy grail.png',
  "Noble Sacrifice": 'BARALHOS/rei arthur/noble sacrifice.png',
  "Divine Intervention": 'BARALHOS/rei arthur/divine intervention.png',
  "Swift Strike": 'BARALHOS/rei arthur/swift strike.png',
  "Command the Storms": 'BARALHOS/rei arthur/comand the storms.png',
  "Bewilderment": 'BARALHOS/rei arthur/bewilderment.png',
  "Skirmish": 'BARALHOS/rei arthur/skirmish.png',
  "Momentous Shift": 'BARALHOS/rei arthur/momentous shift.png',
  "Feint": 'BARALHOS/rei arthur/feint.png',
  "Regroup": 'BARALHOS/rei arthur/regroup.png',
  "Restless Spirits": 'BARALHOS/rei arthur/restless spirits.png',
  "Prophecy": 'BARALHOS/rei arthur/prophecy.png'
};

const ALICE_ARTS = {
  back: 'LAYOUT/VERSO DO BARALHO/verso_alice.png',
  "Looking Glass": 'BARALHOS/alice/looking glass.png',
  "Eat Me": 'BARALHOS/alice/eat me.png',
  "Drink Me": 'BARALHOS/alice/drink me.png',
  "Snicker-Snack": 'BARALHOS/alice/snicker-snack.png',
  "Claws That Catch": 'BARALHOS/alice/claws that catch.png',
  "Jaws That Bite": 'BARALHOS/alice/jaws that bite.png',
  "Manxome Foe": 'BARALHOS/alice/manxome foe.png',
  "I'm Late, I'm Late": 'BARALHOS/alice/im late im late.png',
  "Mad as a Hatter": 'BARALHOS/alice/mad as a hatter.png',
  "O Frabjous Day!": 'BARALHOS/alice/o frabjous day.png',
  "The Other Side of the Mushroom": 'BARALHOS/alice/the other side of the mushroom.png',
  "Feint": 'BARALHOS/alice/feint.png',
  "Regroup": 'BARALHOS/alice/regroup.png',
  "Skirmish": 'BARALHOS/alice/skirmish.png',
  "Momentous Shift": 'BARALHOS/alice/momentous shift.png'
};

const SINBAD_ARTS = {
  back: 'LAYOUT/VERSO DO BARALHO/verso_sinbad.png',
  "Voyage to the Island That Was a Whale": 'BARALHOS/sinbad/voyage to the island that was a whale.png',
  "Voyage to the Valley of the Giant Snakes": 'BARALHOS/sinbad/voyage to the valley of the fiant snakes.png',
  "Voyage to the Creature With Eyes Like Coals of Fire": 'BARALHOS/sinbad/voyage to the creature with eyes like coals of fire.png',
  "Voyage to the Cannibals With the Root of Madness": 'BARALHOS/sinbad/voyage to the cannibals with the root of madness.png',
  "Voyage to the City of the Man-Eating Apes": 'BARALHOS/sinbad/voyage to the city of the man-eating apes.png',
  "Voyage to the City of the King of Serendib": 'BARALHOS/sinbad/voyage to the city of the king of serendib.png',
  "Voyage Home": 'BARALHOS/sinbad/voyage home.png',
  "Exploit": 'BARALHOS/sinbad/exploit.png',
  "Toil and Danger": 'BARALHOS/sinbad/toil and danger.png',
  "By Fortune and Fate": 'BARALHOS/sinbad/by fortune and fate.png',
  "Riches Beyond Compare": 'BARALHOS/sinbad/riches beyond compare.png',
  "Commanding Impact": 'BARALHOS/sinbad/commanding impact.png',
  "Leap Away": 'BARALHOS/sinbad/leap away.png',
  "Feint": 'BARALHOS/sinbad/feint.png',
  "Regroup": 'BARALHOS/sinbad/regroup.png',
  "Momentous Shift": 'BARALHOS/sinbad/momentous shift.png'
};

const HEROES_DATA = [
  { 
    id: 'medusa', name: 'Medusa', iconImg: 'LAYOUT/ICONES DOS HEROIS/medusa.png', iconFallback: '🐍', hp: 16, move: 3, range: 2, colorClass: 'color-medusa', cardBack: MEDUSA_ARTS.back, abilityCard: HABILIDADES_ARTS.medusa, 
    passive: 'No início do seu turno, você PODE causar 1 de dano a um oponente na zona da Medusa.', 
    sidekick: { name: 'Harpias', count: 3, hp: 1, range: 1, iconImg: 'LAYOUT/ICONES DOS HEROIS/harpias.png', iconFallback: '🦅' }, cards: [
      { name: "Second Shot", titlePt: 'Segundo Golpe', type: 'ATAQUE', val: 3, who: 'HERO', count: 3, boost: 3, canBoostAtk: true, img: MEDUSA_ARTS["Second Shot"], desc: 'DURANTE: Você pode REFORÇAR este ataque.' },
      { name: "Gaze of Stone", titlePt: 'Olhar de Pedra', type: 'ATAQUE', val: 2, who: 'HERO', count: 3, boost: 4, bonusDmg: 8, img: MEDUSA_ARTS["Gaze of Stone"], desc: 'APÓS: Se vencer o combate, cause 8 de dano ao oponente.' },
      { name: "Hiss and Slither", titlePt: 'Sibilar e Escorregar', type: 'DEFESA', val: 4, who: 'HERO', count: 3, boost: 3, discardOpponent: 1, img: MEDUSA_ARTS["Hiss and Slither"], desc: 'APÓS: Oponente descarta 1 carta.' },
      { name: "Snipe", titlePt: 'Mira Precisa', type: 'VERSATIL', val: 3, who: 'ANY', count: 3, boost: 1, draw: 1, img: MEDUSA_ARTS["Snipe"], desc: 'APÓS: Compre 1 carta.' },
      { name: "A Momentary Glance", titlePt: 'Um Olhar Fugaz', type: 'ESQUEMA', val: 0, who: 'HERO', count: 2, boost: 4, directDmg: 2, img: MEDUSA_ARTS["A Momentary Glance"], desc: 'Cause 2 de dano a qualquer combatente na zona da Medusa.' },
      { name: "Clutching Claws", titlePt: 'Garras Apertadas', type: 'VERSATIL', val: 3, who: 'SIDEKICK', count: 3, boost: 2, discardOpponent: 1, img: MEDUSA_ARTS["Clutching Claws"], desc: 'APÓS: Seu oponente descarta 1 carta.' },
      { name: "The Hounds of Mighty Zeus", titlePt: 'Os Cães do Poderoso Zeus', type: 'VERSATIL', val: 4, who: 'SIDEKICK', count: 2, boost: 3, img: MEDUSA_ARTS["The Hounds of Mighty Zeus"], desc: 'APÓS: Mova cada Harpia em até 3 espaços.' },
      { name: "Winged Frenzy", titlePt: 'Fúria Alada', type: 'ESQUEMA', val: 0, who: 'ANY', count: 2, boost: 2, reviveHarpia: true, isWingedFrenzy: true, pushSelf: 3, img: MEDUSA_ARTS["Winged Frenzy"], desc: 'Mova cada lutador até 3 espaços através de oponentes e retorne 1 Harpia à zona.' },
      { name: "Feint", titlePt: 'Finta', type: 'VERSATIL', val: 2, who: 'ANY', count: 3, boost: 2, isFeint: true, img: MEDUSA_ARTS["Feint"], desc: 'INSTANTÂNEO: Cancele todos os efeitos da carta oponente.' },
      { name: "Regroup", titlePt: 'Reagrupar', type: 'VERSATIL', val: 1, who: 'ANY', count: 3, boost: 2, isRegroup: true, img: MEDUSA_ARTS["Regroup"], desc: 'APÓS: Compre 1 carta. Se vencer, compre 2.' },
      { name: "Dash", titlePt: 'Avanço', type: 'VERSATIL', val: 3, who: 'ANY', count: 3, boost: 1, pushSelf: 3, img: MEDUSA_ARTS["Dash"], desc: 'APÓS: Mova seu lutador em até 3 espaços.' }
    ]
  },
  { 
    id: 'arthur', name: 'Rei Arthur', iconImg: 'LAYOUT/ICONES DOS HEROIS/arthur.png', iconFallback: '👑', hp: 18, move: 2, range: 1, colorClass: 'color-arthur', cardBack: ARTHUR_ARTS.back, abilityCard: HABILIDADES_ARTS.arthur, 
    passive: 'Ao atacar com Rei Arthur, você pode REFORÇAR o ataque descartando 1 carta.', 
    sidekick: { name: 'Merlin', count: 1, hp: 7, range: 2, iconImg: 'LAYOUT/ICONES DOS HEROIS/merlin.png', iconFallback: '🧙‍♂️' }, cards: [
      { name: "Excalibur!", titlePt: 'Excalibur!', type: 'ATAQUE', val: 6, who: 'HERO', count: 1, boost: 3, img: ARTHUR_ARTS["Excalibur!"], desc: 'Espada Lendária (Sem efeitos especiais).' },
      { name: "The Aid of Morgana", titlePt: 'A Ajuda de Morgana', type: 'ATAQUE', val: 4, who: 'HERO', count: 1, boost: 2, draw: 2, img: ARTHUR_ARTS["The Aid of Morgana"], desc: 'APÓS: Compre 2 cartas.' },
      { name: "Aid the Chosen One", titlePt: 'Auxiliar o Escolhido', type: 'ATAQUE', val: 4, who: 'SIDEKICK', count: 1, boost: 2, isAidChosen: true, img: ARTHUR_ARTS["Aid the Chosen One"], desc: 'APÓS: Se você venceu o combate, compre 2 cartas.' },
      { name: "The Lady of the Lake", titlePt: 'A Dama do Lago', type: 'ESQUEMA', val: 0, who: 'HERO', count: 1, boost: 2, searchExcalibur: true, img: ARTHUR_ARTS["The Lady of the Lake"], desc: 'Busque a Excalibur no baralho ou descarte e adicione-a à sua mão.' },
      { name: "The Holy Grail", titlePt: 'O Santo Graal', type: 'DEFESA', val: 1, who: 'HERO', count: 1, boost: 2, isGrail: true, img: ARTHUR_ARTS["The Holy Grail"], desc: 'APÓS: Se PV estiver <= 4, defina PV para 8.' },
      { name: "Noble Sacrifice", titlePt: 'Sacrifício Nobre', type: 'ATAQUE', val: 2, who: 'HERO', count: 3, boost: 3, canBoostAtk: true, img: ARTHUR_ARTS["Noble Sacrifice"], desc: 'DURANTE: Pode REFORÇAR.' },
      { name: "Divine Intervention", titlePt: 'Intervenção Divina', type: 'VERSATIL', val: 3, who: 'HERO', count: 2, boost: 2, pushSelf: 5, img: ARTHUR_ARTS["Divine Intervention"], desc: 'APÓS: Mova o Rei Arthur até 5 espaços.' },
      { name: "Swift Strike", titlePt: 'Golpe Veloz', type: 'ATAQUE', val: 3, who: 'ANY', count: 2, boost: 2, pushSelf: 4, img: ARTHUR_ARTS["Swift Strike"], desc: 'APÓS: Mova seu lutador até 4 espaços.' },
      { name: "Command the Storms", titlePt: 'Comandar as Tempestades', type: 'ESQUEMA', val: 0, who: 'SIDEKICK', count: 2, boost: 2, pushSelf: 3, img: ARTHUR_ARTS["Command the Storms"], desc: 'Mova cada lutador até 3 espaços.' },
      { name: "Bewilderment", titlePt: 'Desconcerto', type: 'DEFESA', val: 0, who: 'SIDEKICK', count: 2, boost: 2, pushSelf: 99, isBewildermentNew: true, img: ARTHUR_ARTS["Bewilderment"], desc: 'DURANTE: Evite todos os danos. APÓS: Você pode posicionar seu lutador em qualquer espaço ou permanecer onde está.' },
      { name: "Skirmish", titlePt: 'Escaramuça', type: 'VERSATIL', val: 4, who: 'ANY', count: 3, boost: 1, isSkirmish: true, img: ARTHUR_ARTS["Skirmish"], desc: 'APÓS: Se você venceu, mova um dos combatentes envolvidos em até 2.' },
      { name: "Momentous Shift", titlePt: 'Mudança Decisiva', type: 'VERSATIL', val: 3, who: 'ANY', count: 3, boost: 1, isMomentous: true, img: ARTHUR_ARTS["Momentous Shift"], desc: 'DURANTE: Se começou o turno em outro espaço, o valor é 5.' },
      { name: "Feint", titlePt: 'Finta', type: 'VERSATIL', val: 2, who: 'ANY', count: 3, boost: 1, isFeint: true, img: ARTHUR_ARTS["Feint"], desc: 'INSTANTÂNEO: Cancele os efeitos da carta oponente.' },
      { name: "Regroup", titlePt: 'Reagrupar', type: 'VERSATIL', val: 1, who: 'ANY', count: 3, boost: 1, isRegroupNew: true, img: ARTHUR_ARTS["Regroup"], desc: 'APÓS: Compre 1 carta. Se venceu, compre 2 em vez disso.' },
      { name: "Restless Spirits", titlePt: 'Espíritos Inquietos', type: 'ESQUEMA', val: 0, who: 'SIDEKICK', count: 1, boost: 2, isRestlessSpirits: true, img: ARTHUR_ARTS["Restless Spirits"], desc: 'Escolha um espaço na zona de Merlin e um espaço adjacente a ele. Cause 2 de dano a cada combatente adversário nesses dois espaços. Se derrotar alguém, compre 1 carta.' },
      { name: "Prophecy", titlePt: 'Profecia', type: 'ESQUEMA', val: 0, who: 'SIDEKICK', count: 1, boost: 2, isProphecyNew: true, img: ARTHUR_ARTS["Prophecy"], desc: 'Olhe 4 cartas do topo. Fique com 2 e coloque 2 de volta no topo em qualquer ordem.' }
    ]
  },
  { 
    id: 'alice', name: 'Alice', iconImg: 'LAYOUT/ICONES DOS HEROIS/alice.png', iconFallback: '🍄', hp: 13, move: 2, range: 1, colorClass: 'color-alice', cardBack: ALICE_ARTS.back, abilityCard: HABILIDADES_ARTS.alice, 
    passive: 'Alterna Tamanho: GIGANTE (+2 Ataque) ou PEQUENA (+1 Defesa).', 
    sidekick: { name: 'Coelho Raivoso', count: 1, hp: 8, range: 1, iconImg: 'LAYOUT/ICONES DOS HEROIS/jaguadarte.png', iconFallback: '🐇' }, cards: [
      { name: "Snicker-Snack", titlePt: 'Tique-Taque Cortante', type: 'ATAQUE', val: 3, who: 'HERO', count: 1, boost: 4, isSnickerSnack: true, img: ALICE_ARTS["Snicker-Snack"], desc: 'APÓS: Se venceu, olhe a mão do oponente e escolha 1 carta para descartar.' },
      { name: "O Frabjous Day!", titlePt: 'Oh, Dia Fabuloso!', type: 'ATAQUE', val: 4, who: 'HERO', count: 1, boost: 4, toggleSize: true, img: ALICE_ARTS["O Frabjous Day!"], desc: 'APÓS: Mude de tamanho.' },
      { name: "The Other Side of the Mushroom", titlePt: 'O Outro Lado do Cogumelo', type: 'ATAQUE', val: 3, who: 'HERO', count: 1, boost: 4, toggleSize: true, pushSelf: 3, img: ALICE_ARTS["The Other Side of the Mushroom"], desc: 'APÓS: Mova até 3 e mude tamanho.' },
      { name: "Claws That Catch", titlePt: 'Garras que Agarram', type: 'ATAQUE', val: 3, who: 'SIDEKICK', count: 2, boost: 2, bonusVsHero: 2, img: ALICE_ARTS["Claws That Catch"], desc: 'DURANTE: Se alvo for Herói, valor é 5.' },
      { name: "Jaws That Bite", titlePt: 'Mandíbulas que Mordem', type: 'ATAQUE', val: 4, who: 'SIDEKICK', count: 2, boost: 2, adjDmgAfter: 2, img: ALICE_ARTS["Jaws That Bite"], desc: 'APÓS: Cause 2 de dano a alguém adjacente.' },
      { name: "Looking Glass", titlePt: 'Através do Espelho', type: 'DEFESA', val: 2, who: 'HERO', count: 2, boost: 4, isLookingGlass: true, img: ALICE_ARTS["Looking Glass"], desc: 'APÓS: Escolha 2 efeitos diferentes: compre 2 cartas; cure 3 PV de Alice; ou posicione Alice em qualquer outra casa.' },
      { name: "Eat Me", titlePt: 'Coma-me', type: 'ESQUEMA', val: 0, who: 'HERO', count: 2, boost: 3, toggleSize: true, pushSelf: 3, img: ALICE_ARTS["Eat Me"], desc: 'Mova Alice até 3 espaços. Altere o tamanho.' },
      { name: "Drink Me", titlePt: 'Beba-me', type: 'ESQUEMA', val: 0, who: 'HERO', count: 2, boost: 2, toggleSize: true, draw: 2, img: ALICE_ARTS["Drink Me"], desc: 'Compre 2 cartas. Altere o tamanho.' },
      { name: "I'm Late, I'm Late", titlePt: 'Estou Atrasada, Estou Atrasada!', type: 'VERSATIL', val: 2, who: 'HERO', count: 3, boost: 3, toggleSize: true, pushSelf: 5, img: ALICE_ARTS["I'm Late, I'm Late"], desc: 'APÓS: Mova Alice até 5 espaços. Altere o tamanho.' },
      { name: "Mad as a Hatter", titlePt: 'Louco como um Chapeleiro', type: 'VERSATIL', val: 3, who: 'HERO', count: 2, boost: 1, toggleSize: true, isMadAsAHatter: true, img: ALICE_ARTS["Mad as a Hatter"], desc: 'APÓS: Mova cada um de seus lutadores até 2 espaços. Altere o tamanho.' },
      { name: "Manxome Foe", titlePt: 'Inimigo Temível', type: 'VERSATIL', val: 3, who: 'ANY', count: 2, boost: 2, isManxomeFoe: true, img: ALICE_ARTS["Manxome Foe"], desc: 'DURANTE: Descarte o topo do baralho e some o BOOST dela a esta carta.' },
      { name: "Skirmish", titlePt: 'Escaramuça', type: 'VERSATIL', val: 4, who: 'ANY', count: 2, boost: 1, isSkirmish: true, img: ALICE_ARTS["Skirmish"], desc: 'APÓS: Se você venceu, mova um dos combatentes envolvidos em até 2.' },
      { name: "Momentous Shift", titlePt: 'Mudança Decisiva', type: 'VERSATIL', val: 3, who: 'ANY', count: 2, boost: 1, isMomentous: true, img: ALICE_ARTS["Momentous Shift"], desc: 'DURANTE: Se começou o turno em outro espaço, o valor é 5.' },
      { name: "Feint", titlePt: 'Finta', type: 'VERSATIL', val: 2, who: 'ANY', count: 3, boost: 2, isFeint: true, img: ALICE_ARTS["Feint"], desc: 'INSTANTÂNEO: Cancele os efeitos.' },
      { name: "Regroup", titlePt: 'Reagrupar', type: 'VERSATIL', val: 1, who: 'ANY', count: 3, boost: 2, isRegroup: true, img: ALICE_ARTS["Regroup"], desc: 'APÓS: Compre 1 (ou 2 se vencer).' }
    ]
  },
  { 
    id: 'sinbad', name: 'Sinbad', iconImg: 'LAYOUT/ICONES DOS HEROIS/sinbad.png', iconFallback: '⛵', hp: 15, move: 2, range: 1, colorClass: 'color-sinbad', cardBack: SINBAD_ARTS.back, abilityCard: HABILIDADES_ARTS.sinbad, 
    passive: 'Manobras: +1 Mov. para cada VIAGEM no descarte.', 
    sidekick: { name: 'Marujo', count: 1, hp: 6, range: 1, iconImg: 'LAYOUT/ICONES DOS HEROIS/marujo.png', iconFallback: '👳' }, cards: [
      { name: "Voyage to the City of the Man-Eating Apes", titlePt: 'Viagem à Cidade dos Macacos Canibais', type: 'ATAQUE', val: 2, who: 'HERO', count: 1, boost: 1, isVoyage: true, damageOpposingFighter: 2, img: SINBAD_ARTS["Voyage to the City of the Man-Eating Apes"], desc: 'DURANTE: +1 por outra Viagem. APÓS: Cause 2 de dano ao combatente adversário deste combate.' },
      { name: "Voyage to the City of the King of Serendib", titlePt: 'Viagem à Cidade do Rei de Serendib', type: 'ATAQUE', val: 2, who: 'HERO', count: 1, boost: 1, isVoyage: true, draw: 1, img: SINBAD_ARTS["Voyage to the City of the King of Serendib"], desc: 'DURANTE: +1 por Viagem. APÓS: Compre 1.' },
      { name: "Voyage to the Valley of the Giant Snakes", titlePt: 'Viagem ao Vale das Serpentes Gigantes', type: 'ATAQUE', val: 2, who: 'HERO', count: 1, boost: 1, isVoyage: true, inspectHand: true, img: SINBAD_ARTS["Voyage to the Valley of the Giant Snakes"], desc: 'DURANTE: +1 por Viagem. APÓS: Observe a mão do oponente.' },
      { name: "Voyage to the Creature With Eyes Like Coals of Fire", titlePt: 'Viagem à Criatura de Olhos de Brasa', type: 'ATAQUE', val: 2, who: 'HERO', count: 1, boost: 1, isVoyage: true, randomDiscardOpponent: 1, img: SINBAD_ARTS["Voyage to the Creature With Eyes Like Coals of Fire"], desc: 'DURANTE: +1 por outra Viagem. APÓS: O adversário descarta 1 carta aleatória.' },
      { name: "Voyage to the Cannibals With the Root of Madness", titlePt: 'Viagem aos Canibais da Raiz da Loucura', type: 'ATAQUE', val: 2, who: 'HERO', count: 1, boost: 1, isVoyage: true, pushSelf: 2, img: SINBAD_ARTS["Voyage to the Cannibals With the Root of Madness"], desc: 'DURANTE: +1 por Viagem. APÓS: Mova 2.' },
      { name: "Voyage to the Island That Was a Whale", titlePt: 'Viagem à Ilha que Era uma Baleia', type: 'ATAQUE', val: 2, who: 'HERO', count: 1, boost: 1, isVoyage: true, heal: 2, img: SINBAD_ARTS["Voyage to the Island That Was a Whale"], desc: 'DURANTE: +1 por Viagem. APÓS: Cura 2.' },
      { name: "Voyage Home", titlePt: 'Viagem de Volta para Casa', type: 'ATAQUE', val: 2, who: 'HERO', count: 1, boost: 1, isVoyage: true, img: SINBAD_ARTS["Voyage Home"], desc: 'DURANTE: +1 por Viagem. APÓS: Pegue as Viagens.' },
      { name: "Exploit", titlePt: 'Explorar Brecha', type: 'VERSATIL', val: 4, who: 'ANY', count: 2, boost: 1, draw: 1, img: SINBAD_ARTS["Exploit"], desc: 'APÓS: Compre 1 carta.' },
      { name: "Toil and Danger", titlePt: 'Labuta e Perigo', type: 'VERSATIL', val: 3, who: 'HERO', count: 4, boost: 1, pushSelf: 3, img: SINBAD_ARTS["Toil and Danger"], desc: 'APÓS: Mova Sinbad em até 3 espaços.' },
      { name: "By Fortune and Fate", titlePt: 'Por Fortuna e Destino', type: 'ATAQUE', val: 3, who: 'SIDEKICK', count: 3, boost: 1, draw: 2, img: SINBAD_ARTS["By Fortune and Fate"], desc: 'APÓS: Compre 2.' },
      { name: "Riches Beyond Compare", titlePt: 'Riquezas Incomparáveis', type: 'ESQUEMA', val: 0, who: 'HERO', count: 2, boost: 1, draw: 3, img: SINBAD_ARTS["Riches Beyond Compare"], desc: 'Compre 3.' },
      { name: "Commanding Impact", titlePt: 'Impacto Comandante', type: 'ATAQUE', val: 5, who: 'ANY', count: 1, boost: 2, draw: 1, img: SINBAD_ARTS["Commanding Impact"], desc: 'APÓS: Compre 1 carta.' },
      { name: "Leap Away", titlePt: 'Salto Distante', type: 'VERSATIL', val: 4, who: 'ANY', count: 2, boost: 1, pushOther: 4, isLeapAwaySinbad: true, img: SINBAD_ARTS["Leap Away"], desc: 'APÓS: Se venceu, escolha um dos lutadores envolvidos e mova-o até 4.' },
      { name: "Momentous Shift", titlePt: 'Mudança Decisiva', type: 'VERSATIL', val: 3, who: 'ANY', count: 3, boost: 1, isMomentous: true, img: SINBAD_ARTS["Momentous Shift"], desc: 'DURANTE: Se começou o turno em outro espaço, o valor é 5.' },
      { name: "Feint", titlePt: 'Finta', type: 'VERSATIL', val: 2, who: 'ANY', count: 3, boost: 1, isFeint: true, img: SINBAD_ARTS["Feint"], desc: 'INSTANTÂNEO: Cancele os efeitos.' },
      { name: "Regroup", titlePt: 'Reagrupar', type: 'VERSATIL', val: 1, who: 'ANY', count: 3, boost: 1, isRegroup: true, img: SINBAD_ARTS["Regroup"], desc: 'APÓS: Compre 1 (ou 2 se vencer).' }
    ]
  }
,  {
    id:'bigfoot', name:'Pé Grande', iconImg:'LAYOUT/ICONES DOS HEROIS/pe_grande.png', iconFallback:'🌲',
    hp:16, move:3, range:1, colorClass:'color-bigfoot',
    cardBack:'LAYOUT/VERSO DO BARALHO/verso_pegrande.png',
    abilityCard:'LAYOUT/HABILIDADES/pegrande_habilidade.png',
    passive:'No final do seu turno, se não houver combatentes adversários na zona do Pé Grande, você pode comprar 1 carta.',
    sidekick:{name:'Jackalope', count:1, hp:6, range:1, iconImg:'LAYOUT/ICONES DOS HEROIS/jackalope.png', iconFallback:'🐇'},
    cards:[
      { name:'Atravessar as Árvores', originalName:'Crash Through the Trees', titlePt:'Atravessar as Árvores', type:"ESQUEMA", val:0, who:"HERO", count:2, boost:3, img:"BARALHOS/pé grande/Crash Through the Trees(1).png", desc:"Mova o Pé Grande até 5 espaços. Você pode mover o Pé Grande através de espaços que contenham lutadores oponentes.", isBigfootTreeCrash:true },
      { name:'Desengajar', originalName:'Disengage', titlePt:'Desengajar', type:"ATAQUE", val:4, who:"ANY", count:2, boost:2, img:"BARALHOS/pé grande/disengage(1).png", desc:"Após o combate: Escolha um espaço vazio na zona deste lutador. Coloque este lutador nesse espaço.", isBigfootDisengage:true },
      { name:'Finta', originalName:'Feint', titlePt:'Finta', type:"VERSATIL", val:2, who:"ANY", count:3, boost:2, img:"BARALHOS/pé grande/Feint(6).png", desc:"Instantâneo: Cancele todos os efeitos da carta do seu oponente.", isFeint:true },
      { name:'Boato', originalName:'Hoax', titlePt:'Boato', type:"VERSATIL", val:4, who:"ANY", count:3, boost:2, img:"BARALHOS/pé grande/HOAX(1).png", desc:"Após o combate: Mova seu lutador até 5 espaços. Você pode mover esse lutador através de espaços que contenham lutadores oponentes.", pushSelf:5, ignoreEnemiesOnMove:true },
      { name:'É Apenas Imaginação Sua', originalName:"It's Just Your Imagination", titlePt:'É Apenas Imaginação Sua', type:"DEFESA", val:3, who:"ANY", count:2, boost:3, img:"BARALHOS/pé grande/It's Just Your Imagination.png", desc:"Instantâneo: Cancele todos os efeitos da carta do seu oponente.", isFeint:true },
      { name:'Chifres de Jackalope', originalName:'Jackalope Horns', titlePt:'Chifres de Jackalope', type:"ESQUEMA", val:0, who:"SIDEKICK", count:3, boost:2, img:"BARALHOS/pé grande/Jackalope Horns(1).png", desc:"Mova o Jackalope até 5 espaços. Você pode mover o Jackalope através de espaços que contenham lutadores oponentes. Em seguida, cause 2 pontos de dano a um único lutador adjacente ao Jackalope, à sua escolha.", isJackalopeHorns:true },
      { name:'Maior que a Vida', originalName:'Larger Than Life', titlePt:'Maior que a Vida', type:"ATAQUE", val:6, who:"HERO", count:3, boost:3, img:"BARALHOS/pé grande/Larger Than Life.png", desc:"Ataque poderoso de valor 6 sem efeito adicional." },
      { name:'Mudança Monumental', originalName:'Momentous Shift', titlePt:'Mudança Monumental', type:"VERSATIL", val:3, who:"ANY", count:3, boost:1, img:"BARALHOS/pé grande/Momentous Shift(5).png", desc:"Durante o combate: Se o seu lutador começou este turno em um espaço diferente, o valor desta carta é 5.", isMomentous:true },
      { name:'Reagrupar', originalName:'Regroup', titlePt:'Reagrupar', type:"VERSATIL", val:1, who:"ANY", count:3, boost:2, img:"BARALHOS/pé grande/Regroup(7).png", desc:"Após o combate: Compre 1 carta. Se você venceu o combate, compre 2 cartas em vez disso.", isRegroup:true },
      { name:'Selvageria', originalName:'Savagery', titlePt:'Selvageria', type:"ATAQUE", val:4, who:"HERO", count:3, boost:3, img:"BARALHOS/pé grande/Savagery(1).png", desc:"Após o combate: Se você venceu o combate, cause 1 ponto de dano a cada lutador adjacente ao Pé Grande.", isBigfootSavagery:true },
      { name:'Escaramuça', originalName:'Skirmish', titlePt:'Escaramuça', type:"VERSATIL", val:4, who:"ANY", count:3, boost:1, img:"BARALHOS/pé grande/Skirmish(4).png", desc:"Após o combate: Se você venceu o combate, escolha um dos lutadores envolvidos e mova-o até 2 espaços.", isSkirmish:true }
    ]
  }
, {
    id:'robinhood', name:'Robin Hood', iconImg:'LAYOUT/ICONES DOS HEROIS/robin_hood.png', iconFallback:'🏹',
    hp:13, move:2, range:2, colorClass:'color-robinhood',
    cardBack:'LAYOUT/VERSO DO BARALHO/verso_robinhood.png',
    abilityCard:'LAYOUT/HABILIDADES/robinhood_habilidade.png',
    passive:'Após atacar, você pode mover o lutador que atacou até 2 espaços (Robin Hood ou Fora da Lei).',
    sidekick:{name:'Fora da Lei', count:4, hp:1, range:1, iconImg:'LAYOUT/ICONES DOS HEROIS/Fora_da_lei.png', iconFallback:'🏹'},
    cards:[
      {name:'Olho de Caçador',originalName:"A Hunter's Eye",titlePt:'Olho de Caçador',type:'ATAQUE',val:5,who:'HERO',count:3,boost:4,desc:'Ataque preciso à distância de valor 5 sem efeito adicional.',img:'BARALHOS/robin hood/A Hunters Eye.png'},
      {name:'Tiro Desarmante',originalName:'Disarming Shot',titlePt:'Tiro Desarmante',type:'ATAQUE',val:4,who:'HERO',count:2,boost:3,isRobinDisarming:true,desc:'Após o combate: Compre uma quantidade de cartas igual ao dano causado ao combatente adversário.',img:'BARALHOS/robin hood/disarming shot.png'},
      {name:'Emboscada',originalName:'Ambush',titlePt:'Emboscada',type:'ATAQUE',val:2,who:'ANY',count:2,boost:3,isRobinAmbush:true,desc:'Durante o combate: O oponente descarta 1 carta aleatória. Adicione o valor de BOOST dela ao valor de ataque desta carta.',img:'BARALHOS/robin hood/Ambush.png'},
      {name:'Assalto na Estrada',originalName:'Highway Robbery',titlePt:'Assalto na Estrada',type:'ATAQUE',val:2,who:'SIDEKICK',count:4,boost:2,isRobinRobbery:true,desc:'Instantâneo: Cancele todos os efeitos da carta adversária e ignore seu valor de defesa.',img:'BARALHOS/robin hood/Highway Robbery.png'},
      {name:'Tiro Perfurante',originalName:'Piercing Shot',titlePt:'Tiro Perfurante',type:'ATAQUE',val:2,who:'HERO',count:2,boost:3,draw:2,desc:'Após o combate: Compre 2 cartas.',img:'BARALHOS/robin hood/piercing shot.png'},
      {name:'Escárnio',originalName:'Snark',titlePt:'Escárnio',type:'VERSATIL',val:3,who:'ANY',count:3,boost:1,isRobinSnark:true,desc:'Após o combate: Se seu lutador estiver adjacente ao adversário, compre 1 carta.',img:'BARALHOS/robin hood/Snark.png'},
      {name:'Luta Astuta',originalName:'Wily Fighting',titlePt:'Luta Astuta',type:'VERSATIL',val:3,who:'ANY',count:3,boost:1,isRobinWily:true,desc:'Após o combate: Cause 1 de dano a cada lutador adversário adjacente ao seu lutador.',img:'BARALHOS/robin hood/Wily Fighting.png'},
      {name:'Finta',originalName:'Feint',titlePt:'Finta',type:'VERSATIL',val:2,who:'ANY',count:3,boost:2,isFeint:true,desc:'Instantâneo: Cancele todos os efeitos da carta do oponente.',img:'BARALHOS/robin hood/feint.png'},
      {name:'Reagrupar',originalName:'Regroup',titlePt:'Reagrupar',type:'VERSATIL',val:1,who:'ANY',count:3,boost:2,isRegroup:true,desc:'Após o combate: Compre 1 carta; se venceu, compre 2 em vez disso.',img:'BARALHOS/robin hood/regroup.png'},
      {name:'Defensores de Sherwood',originalName:'Defenders of Sherwood',titlePt:'Defensores de Sherwood',type:'DEFESA',val:3,who:'ANY',count:2,boost:2,isRobinDefenders:true,desc:'Após o combate: Compre 1 carta. Retorne um Fora da Lei derrotado (se houver) a qualquer espaço na zona de Robin Hood.',img:'BARALHOS/robin hood/Defenders of Sherwood.png'},
      {name:'Roubo dos Ricos',originalName:'Steal From the Rich',titlePt:'Roubo dos Ricos',type:'ESQUEMA',val:0,who:'HERO',count:3,boost:3,isRobinSteal:true,desc:'Compre 1 carta e escolha um oponente. Ele pode descartar 1 carta; se não descartar, compre mais 1 carta.',img:'BARALHOS/robin hood/Steal From the Rich.png'}
    ]
  }

];

const ZONE_COLORS = { 
  'purple': '#9b59b6', 
  'gold': '#ffa502', 
  'green': '#2ed573', 
  'red': '#ff3860', 
  'blue': '#1e90ff',
  'dark_blue': '#1e3a8a',
  'brown': '#8d6e63',
  'pink': '#d81b60',
  'magenta': '#b83280',
  'white': '#e2e8f0',
  'light_gray': '#cbd5e1',
  'dark_gray': '#475569',
  'dark_green': '#166534',
  'light_green': '#86efac',
  'light_brown': '#c69c6d',
  'dark_brown': '#5c4033',
  'orange': '#f97316',
  'cream': '#f5e6c8'
};

let BOARD_NODES = [
  { id: 0 , x: 93 , y: 227, zones: ['gold', 'pink'], divisions: 2, colors: ['gold', 'pink'] },
  { id: 1 , x: 90 , y: 143, zones: ['gold', 'green', 'pink'], divisions: 3, colors: ['gold', 'green', 'pink'] },
  { id: 2 , x: 107, y: 317, zones: ['gold', 'pink'], divisions: 2, colors: ['gold', 'pink'] },
  { id: 3 , x: 113, y: 55 , zones: ['white', 'gold'], divisions: 2, colors: ['white', 'gold'] },
  { id: 4 , x: 198, y: 153, zones: ['gold', 'green'], divisions: 2, colors: ['gold', 'green'] },
  { id: 5 , x: 254, y: 229, zones: ['blue', 'green'], divisions: 2, colors: ['blue', 'green'] },
  { id: 6 , x: 159, y: 444, zones: ['brown'], divisions: 1, colors: ['brown'] },
  { id: 7 , x: 224, y: 45 , zones: ['white'], divisions: 1, colors: ['white'] },
  { id: 8 , x: 442, y: 71 , zones: ['blue', 'green', 'white'], divisions: 3, colors: ['blue', 'green', 'white'] },
  { id: 9 , x: 322, y: 154, zones: ['blue', 'green'], divisions: 2, colors: ['blue', 'green'] },
  { id: 10, x: 208, y: 326, zones: ['pink'], divisions: 1, colors: ['pink'] },
  { id: 11, x: 271, y: 467, zones: ['brown'], divisions: 1, colors: ['brown'] },
  { id: 12, x: 340, y: 46 , zones: ['white'], divisions: 1, colors: ['white'] },
  { id: 13, x: 443, y: 188, zones: ['blue', 'green'], divisions: 2, colors: ['blue', 'green'] },
  { id: 14, x: 362, y: 262, zones: ['blue', 'green', 'magenta'], divisions: 3, colors: ['blue', 'green', 'magenta'] },
  { id: 15, x: 335, y: 379, zones: ['blue', 'green', 'brown'], divisions: 3, colors: ['blue', 'green', 'brown'] },
  { id: 16, x: 547, y: 46 , zones: ['white'], divisions: 1, colors: ['white'] },
  { id: 17, x: 444, y: 316, zones: ['blue', 'green', 'magenta'], divisions: 3, colors: ['blue', 'green', 'magenta'] },
  { id: 18, x: 392, y: 467, zones: ['magenta', 'brown'], divisions: 2, colors: ['magenta', 'brown'] },
  { id: 19, x: 564, y: 156, zones: ['blue', 'green'], divisions: 2, colors: ['blue', 'green'] },
  { id: 20, x: 524, y: 263, zones: ['blue', 'green', 'magenta'], divisions: 3, colors: ['blue', 'green', 'magenta'] },
  { id: 21, x: 555, y: 381, zones: ['blue', 'green', 'brown'], divisions: 3, colors: ['blue', 'green', 'brown'] },
  { id: 22, x: 494, y: 466, zones: ['magenta', 'brown'], divisions: 2, colors: ['magenta', 'brown'] },
  { id: 23, x: 669, y: 45 , zones: ['white'], divisions: 1, colors: ['white'] },
  { id: 24, x: 687, y: 152, zones: ['blue', 'green'], divisions: 2, colors: ['blue', 'green'] },
  { id: 25, x: 633, y: 226, zones: ['blue', 'green'], divisions: 2, colors: ['blue', 'green'] },
  { id: 26, x: 695, y: 331, zones: ['purple'], divisions: 1, colors: ['purple'] },
  { id: 27, x: 645, y: 452, zones: ['purple', 'brown'], divisions: 2, colors: ['purple', 'brown'] },
  { id: 28, x: 794, y: 115, zones: ['blue'], divisions: 1, colors: ['blue'] },
  { id: 29, x: 792, y: 305, zones: ['purple'], divisions: 1, colors: ['purple'] },
  { id: 30, x: 794, y: 215, zones: ['blue', 'purple'], divisions: 2, colors: ['blue', 'purple'] }
];

let BOARD_EDGES = [
  [0, 1], [0, 2], [1, 3], [1, 4], [2, 6], [2, 10], [3, 7], [4, 5], [4, 9], [5, 9], [5, 14], [6, 11], [7, 12], [8, 12], [8, 13], [8, 16], [9, 13], [9, 14], [10, 15], [11, 18], [13, 19], [14, 17], [15, 21], [16, 23], [17, 18], [17, 20], [17, 22], [18, 22], [19, 20], [19, 24], [19, 25], [20, 25], [21, 26], [22, 27], [23, 28], [24, 25], [24, 28], [25, 30], [26, 27], [26, 29], [28, 30], [29, 30]
];

const TOTAL_NODES = 31;
let P1_START_NODE = 0;
let P2_START_NODE = 27;

const ARENAS_DATA = {
  marmoreal: {
    id: 'marmoreal',
    name: 'Marmoreal',
    image: 'LAYOUT/MAPAS/MARMOREAL.png',
    width: 900,
    height: 520,
    calibrationVersion: 2,
    nodes: BOARD_NODES,
    edges: BOARD_EDGES,
    startNodes: [P1_START_NODE, P2_START_NODE],
    ready: true
  },
  sarpedon: {
    id: 'sarpedon', name: 'Sarpedon',
    image: 'MAPAS_BETA/SARPEDON.png', width: 900, height: 520,
    expectedSpaces: 38, expectedZones: 6,
    nodes: [{"id": 0, "x": 54, "y": 56, "zones": ["green"], "divisions": 1, "colors": ["green"]}, {"id": 1, "x": 156, "y": 41, "zones": ["green"], "divisions": 1, "colors": ["green"]}, {"id": 2, "x": 244, "y": 64, "zones": ["green"], "divisions": 1, "colors": ["green"]}, {"id": 3, "x": 338, "y": 45, "zones": ["green"], "divisions": 1, "colors": ["green"]}, {"id": 4, "x": 48, "y": 153, "zones": ["green"], "divisions": 1, "colors": ["green"]}, {"id": 5, "x": 141, "y": 126, "zones": ["green"], "divisions": 1, "colors": ["green"]}, {"id": 6, "x": 230, "y": 159, "zones": ["green"], "divisions": 1, "colors": ["green"]}, {"id": 7, "x": 317, "y": 139, "zones": ["green"], "divisions": 1, "colors": ["green"]}, {"id": 8, "x": 46, "y": 253, "zones": ["blue"], "divisions": 1, "colors": ["blue"]}, {"id": 9, "x": 141, "y": 281, "zones": ["blue"], "divisions": 1, "colors": ["blue"]}, {"id": 10, "x": 227, "y": 244, "zones": ["blue"], "divisions": 1, "colors": ["blue"]}, {"id": 11, "x": 51, "y": 337, "zones": ["blue"], "divisions": 1, "colors": ["blue"]}, {"id": 12, "x": 142, "y": 376, "zones": ["blue"], "divisions": 1, "colors": ["blue"]}, {"id": 13, "x": 54, "y": 421, "zones": ["blue"], "divisions": 1, "colors": ["blue"]}, {"id": 14, "x": 454, "y": 43, "zones": ["gold"], "divisions": 1, "colors": ["gold"]}, {"id": 15, "x": 509, "y": 113, "zones": ["gold"], "divisions": 1, "colors": ["gold"]}, {"id": 16, "x": 422, "y": 154, "zones": ["gold"], "divisions": 1, "colors": ["gold"]}, {"id": 17, "x": 594, "y": 159, "zones": ["gold"], "divisions": 1, "colors": ["gold"]}, {"id": 18, "x": 359, "y": 234, "zones": ["gold", "purple"], "divisions": 2, "colors": ["gold", "purple"]}, {"id": 19, "x": 291, "y": 310, "zones": ["gold", "purple"], "divisions": 2, "colors": ["gold", "purple"]}, {"id": 20, "x": 662, "y": 232, "zones": ["brown", "purple", "gold"], "divisions": 3, "colors": ["brown", "purple", "gold"]}, {"id": 21, "x": 603, "y": 301, "zones": ["brown", "purple", "gold"], "divisions": 3, "colors": ["brown", "purple", "gold"]}, {"id": 22, "x": 247, "y": 393, "zones": ["purple"], "divisions": 1, "colors": ["purple"]}, {"id": 23, "x": 168, "y": 461, "zones": ["purple"], "divisions": 1, "colors": ["purple"]}, {"id": 24, "x": 383, "y": 367, "zones": ["purple"], "divisions": 1, "colors": ["purple"]}, {"id": 25, "x": 465, "y": 421, "zones": ["purple"], "divisions": 1, "colors": ["purple"]}, {"id": 26, "x": 563, "y": 377, "zones": ["purple"], "divisions": 1, "colors": ["purple"]}, {"id": 27, "x": 551, "y": 464, "zones": ["purple"], "divisions": 1, "colors": ["purple"]}, {"id": 28, "x": 713, "y": 304, "zones": ["purple"], "divisions": 1, "colors": ["purple"]}, {"id": 29, "x": 841, "y": 134, "zones": ["red"], "divisions": 1, "colors": ["red"]}, {"id": 30, "x": 840, "y": 221, "zones": ["red"], "divisions": 1, "colors": ["red"]}, {"id": 31, "x": 843, "y": 301, "zones": ["red"], "divisions": 1, "colors": ["red"]}, {"id": 32, "x": 781, "y": 367, "zones": ["red"], "divisions": 1, "colors": ["red"]}, {"id": 33, "x": 766, "y": 450, "zones": ["red"], "divisions": 1, "colors": ["red"]}, {"id": 34, "x": 674, "y": 467, "zones": ["red"], "divisions": 1, "colors": ["red"]}, {"id": 35, "x": 747, "y": 76, "zones": ["brown"], "divisions": 1, "colors": ["brown"]}, {"id": 36, "x": 843, "y": 41, "zones": ["brown"], "divisions": 1, "colors": ["brown"]}, {"id": 37, "x": 696, "y": 147, "zones": ["brown"], "divisions": 1, "colors": ["brown"]}],
    edges: [[0, 1], [0, 4], [0, 5], [1, 2], [1, 5], [2, 3], [2, 6], [2, 7], [3, 7], [3, 14], [4, 5], [4, 8], [5, 6], [6, 7], [6, 10], [7, 16], [7, 18], [8, 9], [8, 11], [9, 10], [9, 11], [10, 18], [10, 19], [11, 12], [11, 13], [12, 13], [12, 22], [12, 23], [13, 23], [14, 15], [14, 16], [15, 16], [15, 17], [16, 18], [17, 20], [17, 37], [18, 19], [18, 24], [19, 22], [19, 24], [20, 21], [20, 28], [20, 37], [21, 26], [21, 28], [22, 23], [22, 24], [24, 25], [25, 27], [26, 27], [27, 34], [28, 32], [29, 30], [29, 35], [29, 36], [30, 31], [31, 32], [32, 33], [33, 34], [35, 36], [35, 37]],
    startNodes: [11, 26], ready: true
  },
  // Sherwood e Yukon: calibração manual fornecida pelo usuário, preservada sem recalibração automática.
  floresta_sherwood: {
    id: 'floresta_sherwood', name: 'Floresta de Sherwood',
    image: 'LAYOUT/MAPAS/FLORESTA_SHERWOOD.png', width: 900, height: 520, calibrationVersion: 2,
    nodes: [{"id":0,"x":300.5,"y":64,"zones":["red"],"colors":["red"],"divisions":1,"diameter":9.4},{"id":1,"x":402.1,"y":55.6,"zones":["light_gray","red"],"colors":["light_gray","red"],"divisions":2,"diameter":9.4},{"id":2,"x":508.6,"y":56.2,"zones":["red","dark_green"],"colors":["red","dark_green"],"divisions":2,"diameter":9.4},{"id":3,"x":610.7,"y":59,"zones":["red","dark_green"],"colors":["red","dark_green"],"divisions":2,"diameter":9.4},{"id":4,"x":724.6,"y":55.6,"zones":["dark_gray","dark_green","red"],"colors":["dark_gray","dark_green","red"],"divisions":3,"diameter":9.4},{"id":5,"x":676.5,"y":144,"zones":["dark_green"],"colors":["dark_green"],"divisions":1,"diameter":9.4},{"id":6,"x":788.2,"y":142.9,"zones":["dark_gray","dark_green"],"colors":["dark_gray","dark_green"],"divisions":2,"diameter":9.4},{"id":7,"x":833.7,"y":235.8,"zones":["dark_green","dark_gray"],"colors":["dark_green","dark_gray"],"divisions":2,"diameter":9.4},{"id":8,"x":824.1,"y":340.9,"zones":["gold","dark_gray"],"colors":["gold","dark_gray"],"divisions":2,"diameter":9.4},{"id":9,"x":776.5,"y":443.8,"zones":["gold","dark_gray"],"colors":["gold","dark_gray"],"divisions":2,"diameter":9.4},{"id":10,"x":720.9,"y":355.4,"zones":["gold"],"colors":["gold"],"divisions":1,"diameter":9.4},{"id":11,"x":663.6,"y":452.7,"zones":["gold"],"colors":["gold"],"divisions":1,"diameter":9.4},{"id":12,"x":561,"y":459.9,"zones":["gold"],"colors":["gold"],"divisions":1,"diameter":9.4},{"id":13,"x":455.6,"y":463.3,"zones":["gold"],"colors":["gold"],"divisions":1,"diameter":9.4},{"id":14,"x":403.7,"y":376,"zones":["gold"],"colors":["gold"],"divisions":1,"diameter":9.4},{"id":15,"x":346,"y":456,"zones":["gold"],"colors":["gold"],"divisions":1,"diameter":9.4},{"id":16,"x":244.4,"y":446,"zones":["green","gold"],"colors":["green","gold"],"divisions":2,"diameter":9.4},{"id":17,"x":144.9,"y":425.5,"zones":["green"],"colors":["green"],"divisions":1,"diameter":9.4},{"id":18,"x":72.2,"y":355.9,"zones":["green"],"colors":["green"],"divisions":1,"diameter":9.4},{"id":19,"x":74.3,"y":254.7,"zones":["green"],"colors":["green"],"divisions":1,"diameter":9.4},{"id":20,"x":148.1,"y":188,"zones":["green","brown"],"colors":["green","brown"],"divisions":2,"diameter":9.4},{"id":21,"x":237.4,"y":235.3,"zones":["brown"],"colors":["brown"],"divisions":1,"diameter":9.4},{"id":22,"x":329.9,"y":268.6,"zones":["brown"],"colors":["brown"],"divisions":1,"diameter":9.4},{"id":23,"x":431,"y":280.3,"zones":["brown","gold"],"colors":["brown","gold"],"divisions":2,"diameter":9.4},{"id":24,"x":527.3,"y":305.9,"zones":["brown","gold","light_gray"],"colors":["brown","gold","light_gray"],"divisions":3,"diameter":9.4},{"id":25,"x":624.1,"y":336.5,"zones":["light_gray","gold","brown"],"colors":["light_gray","gold","brown"],"divisions":3,"diameter":9.4},{"id":26,"x":612.3,"y":240.3,"zones":["light_gray"],"colors":["light_gray"],"divisions":1,"diameter":9.4},{"id":27,"x":521.4,"y":200.2,"zones":["light_gray"],"colors":["light_gray"],"divisions":1,"diameter":9.4},{"id":28,"x":442.2,"y":145.2,"zones":["light_gray"],"colors":["light_gray"],"divisions":1,"diameter":9.4},{"id":29,"x":197.3,"y":100.7,"zones":["green","red"],"colors":["green","red"],"divisions":2,"diameter":9.4}],
    edges: [[0,1],[1,2],[2,3],[3,4],[3,5],[4,5],[5,6],[4,6],[6,7],[7,8],[8,10],[9,10],[8,9],[9,11],[10,11],[11,12],[12,13],[13,14],[14,15],[13,15],[15,16],[16,17],[17,18],[18,19],[19,20],[20,21],[21,22],[22,23],[14,23],[23,24],[24,25],[25,26],[10,25],[26,27],[24,27],[27,28],[1,28],[20,29],[0,29]],
    startNodes: [28, 20], ready: true
  },
  yukon: {
    id: 'yukon', name: 'Yukon',
    image: 'LAYOUT/MAPAS/YUKON.png', width: 900, height: 520,
    nodes: [{"id":0,"x":134,"y":67,"zones":["red"],"colors":["red"],"divisions":1,"diameter":9.2},{"id":1,"x":61,"y":133,"zones":["red"],"colors":["red"],"divisions":1,"diameter":9.2},{"id":2,"x":54,"y":235,"zones":["red","light_gray"],"colors":["red","light_gray"],"divisions":2,"diameter":9.6},{"id":3,"x":63,"y":337,"zones":["red","light_gray"],"colors":["red","light_gray"],"divisions":2,"diameter":9.2},{"id":4,"x":119,"y":427,"zones":["light_gray","purple"],"colors":["light_gray","purple"],"divisions":2,"diameter":9.6},{"id":5,"x":218,"y":447,"zones":["purple"],"colors":["purple"],"divisions":1,"diameter":9.2},{"id":6,"x":320,"y":446,"zones":["purple"],"colors":["purple"],"divisions":1,"diameter":8.8},{"id":7,"x":422,"y":447,"zones":["purple"],"colors":["purple"],"divisions":1,"diameter":9.6},{"id":8,"x":242,"y":350,"zones":["light_gray"],"colors":["light_gray"],"divisions":1,"diameter":9.2},{"id":9,"x":208,"y":254,"zones":["light_gray"],"colors":["light_gray"],"divisions":1,"diameter":9.2},{"id":10,"x":313,"y":246,"zones":["light_gray"],"colors":["light_gray"],"divisions":1,"diameter":9.2},{"id":11,"x":343,"y":342,"zones":["light_gray"],"colors":["light_gray"],"divisions":1,"diameter":9.6},{"id":12,"x":385,"y":167,"zones":["orange","gold","light_gray"],"colors":["orange","gold","light_gray"],"divisions":3,"diameter":9.2},{"id":13,"x":427,"y":268,"zones":["orange","gold","light_gray"],"colors":["orange","gold","light_gray"],"divisions":3,"diameter":9.2},{"id":14,"x":482,"y":354,"zones":["orange","gold","light_gray"],"colors":["orange","gold","light_gray"],"divisions":3,"diameter":9.2},{"id":15,"x":279,"y":145,"zones":["orange"],"colors":["orange"],"divisions":1,"diameter":9.2},{"id":16,"x":234,"y":51,"zones":["red","orange"],"colors":["red","orange"],"divisions":2,"diameter":9.2},{"id":17,"x":337,"y":60,"zones":["orange"],"colors":["orange"],"divisions":1,"diameter":9.6},{"id":18,"x":444,"y":70,"zones":["orange","gold"],"colors":["orange","gold"],"divisions":2,"diameter":9.6},{"id":19,"x":543,"y":62,"zones":["orange","gold"],"colors":["orange","gold"],"divisions":2,"diameter":9.6},{"id":20,"x":491,"y":175,"zones":["gold"],"colors":["gold"],"divisions":1,"diameter":8.8},{"id":21,"x":543,"y":269,"zones":["gold"],"colors":["gold"],"divisions":1,"diameter":9.2},{"id":22,"x":617,"y":346,"zones":["gold"],"colors":["gold"],"divisions":1,"diameter":9.2},{"id":23,"x":558,"y":442,"zones":["gold"],"colors":["gold"],"divisions":1,"diameter":8.8},{"id":24,"x":682,"y":430,"zones":["gold"],"colors":["gold"],"divisions":1,"diameter":9.2},{"id":25,"x":708,"y":66,"zones":["dark_green"],"colors":["dark_green"],"divisions":1,"diameter":9.6},{"id":26,"x":807,"y":113,"zones":["dark_green"],"colors":["dark_green"],"divisions":1,"diameter":9.2},{"id":27,"x":837,"y":215,"zones":["dark_green"],"colors":["dark_green"],"divisions":1,"diameter":9.2},{"id":28,"x":658,"y":154,"zones":["brown"],"colors":["brown"],"divisions":1,"diameter":10.4},{"id":29,"x":727,"y":241,"zones":["brown"],"colors":["brown"],"divisions":1,"diameter":9.6},{"id":30,"x":799,"y":323,"zones":["brown","dark_green"],"colors":["brown","dark_green"],"divisions":2,"diameter":10.0}],
    edges: [[0,1],[0,16],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,14],[7,23],[8,9],[8,11],[9,10],[10,12],[10,13],[11,14],[12,15],[12,20],[13,20],[14,21],[14,22],[15,16],[15,17],[16,17],[17,18],[18,19],[18,20],[19,25],[19,28],[20,21],[21,22],[22,23],[22,24],[23,24],[24,30],[25,26],[26,27],[27,30],[28,29],[29,30]],
    startNodes: [22, 16], ready: true
  },
  // Beta 3.0 — Becos e Brumas: prontos para calibração manual no calibrador (com suporte a Passagens Secretas).
  soho: {
    id: 'soho', name: 'Soho',
    image: 'LAYOUT/MAPAS/SOHO.png', width: 900, height: 520,
    calibrationVersion: 3,
    nodes: [
      { id: 0,  x: 65,  y: 51,  zones: ['blue'], colors: ['blue'], divisions: 1, diameter: 9.2 },
      { id: 1,  x: 168, y: 53,  zones: ['blue'], colors: ['blue'], divisions: 1, diameter: 9.2 },
      { id: 2,  x: 271, y: 56,  zones: ['blue'], colors: ['blue'], divisions: 1, diameter: 9.2 },
      { id: 3,  x: 379, y: 51,  zones: ['blue', 'dark_blue'], colors: ['blue', 'dark_blue'], divisions: 2, diameter: 9.2 },
      { id: 4,  x: 498, y: 46,  zones: ['dark_blue'], colors: ['dark_blue'], divisions: 1, diameter: 9.2 },
      { id: 5,  x: 608, y: 41,  zones: ['dark_blue'], colors: ['dark_blue'], divisions: 1, diameter: 9.2 },
      { id: 6,  x: 727, y: 46,  zones: ['dark_blue', 'pink'], colors: ['dark_blue', 'pink'], divisions: 2, diameter: 9.2 },
      { id: 7,  x: 841, y: 52,  zones: ['dark_blue', 'pink'], colors: ['dark_blue', 'pink'], divisions: 2, diameter: 9.2 },
      { id: 8,  x: 55,  y: 197, zones: ['light_gray'], colors: ['light_gray'], divisions: 1, diameter: 9.2 },
      { id: 9,  x: 196, y: 181, zones: ['blue', 'light_gray'], colors: ['blue', 'light_gray'], divisions: 2, diameter: 9.2 },
      { id: 10, x: 331, y: 182, zones: ['blue', 'light_gray'], colors: ['blue', 'light_gray'], divisions: 2, diameter: 9.2 },
      { id: 11, x: 441, y: 202, zones: ['light_gray'], colors: ['light_gray'], divisions: 1, diameter: 9.2 },
      { id: 12, x: 557, y: 181, zones: ['dark_blue', 'light_gray'], colors: ['dark_blue', 'light_gray'], divisions: 2, diameter: 9.2 },
      { id: 13, x: 668, y: 216, zones: ['dark_blue', 'light_gray', 'pink'], colors: ['dark_blue', 'light_gray', 'pink'], divisions: 3, diameter: 9.2 },
      { id: 14, x: 801, y: 190, zones: ['pink'], colors: ['pink'], divisions: 1, diameter: 9.2 },
      { id: 15, x: 183, y: 293, zones: ['green'], colors: ['green'], divisions: 1, diameter: 9.2 },
      { id: 16, x: 299, y: 276, zones: ['green'], colors: ['green'], divisions: 1, diameter: 9.2 },
      { id: 17, x: 550, y: 258, zones: ['dark_blue', 'gold'], colors: ['dark_blue', 'gold'], divisions: 2, diameter: 9.2 },
      { id: 18, x: 730, y: 287, zones: ['pink', 'gold'], colors: ['pink', 'gold'], divisions: 2, diameter: 9.2 },
      { id: 19, x: 840, y: 270, zones: ['pink'], colors: ['pink'], divisions: 1, diameter: 9.2 },
      { id: 20, x: 63,  y: 366, zones: ['red'], colors: ['red'], divisions: 1, diameter: 9.2 },
      { id: 21, x: 417, y: 383, zones: ['red'], colors: ['red'], divisions: 1, diameter: 9.2 },
      { id: 22, x: 632, y: 383, zones: ['gold'], colors: ['gold'], divisions: 1, diameter: 9.2 },
      { id: 23, x: 838, y: 365, zones: ['pink'], colors: ['pink'], divisions: 1, diameter: 9.2 },
      { id: 24, x: 161, y: 443, zones: ['green', 'red'], colors: ['green', 'red'], divisions: 2, diameter: 9.2 },
      { id: 25, x: 313, y: 437, zones: ['green', 'red'], colors: ['green', 'red'], divisions: 2, diameter: 9.2 },
      { id: 26, x: 497, y: 457, zones: ['gold', 'red'], colors: ['gold', 'red'], divisions: 2, diameter: 9.2 },
      { id: 27, x: 684, y: 454, zones: ['gold', 'red'], colors: ['gold', 'red'], divisions: 2, diameter: 9.2 },
      { id: 28, x: 805, y: 452, zones: ['gold'], colors: ['gold'], divisions: 1, diameter: 9.2 }
    ],
    edges: [
      [0,1],[0,8],[1,2],[2,3],[3,4],[3,10],[4,5],[5,6],[5,12],[6,7],[7,14],
      [8,9],[8,20],[9,10],[10,11],[11,12],[11,21],[12,13],[13,14],[13,22],[14,19],
      [15,16],[15,20],[16,17],[17,18],[18,23],[19,23],
      [20,24],[21,25],[21,26],[22,27],[23,28],[24,25],[25,26],[26,27],[27,28]
    ],
    startNodes: [2, 14], ready: true
  },
  mansao_baskerville: {
    id: 'mansao_baskerville', name: 'Mansão Baskerville',
    image: 'LAYOUT/MAPAS/MANSÃO_BASKERVILLE.png', width: 900, height: 520,
    calibrationVersion: 3,
    secretPassages: [11, 16, 21, 25],
    nodes: [
      { id: 0,  x: 704, y: 305, zones: ['purple'], colors: ['purple'], divisions: 1, diameter: 8.4 },
      { id: 1,  x: 749, y: 225, zones: ['purple'], colors: ['purple'], divisions: 1, diameter: 8.4 },
      { id: 2,  x: 823, y: 285, zones: ['purple'], colors: ['purple'], divisions: 1, diameter: 8.4 },
      { id: 3,  x: 817, y: 386, zones: ['purple', 'dark_gray'], colors: ['purple', 'dark_gray'], divisions: 2, diameter: 8.4 },
      { id: 4,  x: 751, y: 453, zones: ['dark_gray'], colors: ['dark_gray'], divisions: 1, diameter: 8.4 },
      { id: 5,  x: 666, y: 402, zones: ['dark_gray'], colors: ['dark_gray'], divisions: 1, diameter: 8.4 },
      { id: 6,  x: 551, y: 400, zones: ['dark_gray'], colors: ['dark_gray'], divisions: 1, diameter: 8.4 },
      { id: 7,  x: 473, y: 452, zones: ['dark_gray'], colors: ['dark_gray'], divisions: 1, diameter: 8.4 },
      { id: 8,  x: 429, y: 379, zones: ['green', 'dark_gray'], colors: ['green', 'dark_gray'], divisions: 2, diameter: 8.4 },
      { id: 9,  x: 361, y: 447, zones: ['dark_gray'], colors: ['dark_gray'], divisions: 1, diameter: 8.4 },
      { id: 10, x: 272, y: 433, zones: ['dark_gray'], colors: ['dark_gray'], divisions: 1, diameter: 8.4 },
      { id: 11, x: 178, y: 452, zones: ['dark_gray'], colors: ['dark_gray'], divisions: 1, diameter: 8.4, secretPassage: true },
      { id: 12, x: 77,  y: 278, zones: ['dark_blue'], colors: ['dark_blue'], divisions: 1, diameter: 8.4 },
      { id: 13, x: 174, y: 261, zones: ['dark_blue'], colors: ['dark_blue'], divisions: 1, diameter: 8.4 },
      { id: 14, x: 156, y: 164, zones: ['blue'], colors: ['blue'], divisions: 1, diameter: 8.4 },
      { id: 15, x: 59,  y: 162, zones: ['blue'], colors: ['blue'], divisions: 1, diameter: 8.4 },
      { id: 16, x: 70,  y: 71,  zones: ['blue'], colors: ['blue'], divisions: 1, diameter: 8.4, secretPassage: true },
      { id: 17, x: 180, y: 41,  zones: ['blue'], colors: ['blue'], divisions: 1, diameter: 8.4 },
      { id: 18, x: 333, y: 62,  zones: ['brown'], colors: ['brown'], divisions: 1, diameter: 8.4 },
      { id: 19, x: 449, y: 130, zones: ['brown'], colors: ['brown'], divisions: 1, diameter: 8.4 },
      { id: 20, x: 513, y: 60,  zones: ['brown'], colors: ['brown'], divisions: 1, diameter: 8.4 },
      { id: 21, x: 491, y: 237, zones: ['green'], colors: ['green'], divisions: 1, diameter: 8.4, secretPassage: true },
      { id: 22, x: 393, y: 288, zones: ['green'], colors: ['green'], divisions: 1, diameter: 8.4 },
      { id: 23, x: 703, y: 70,  zones: ['gold'], colors: ['gold'], divisions: 1, diameter: 8.4 },
      { id: 24, x: 761, y: 130, zones: ['gold'], colors: ['gold'], divisions: 1, diameter: 8.4 },
      { id: 25, x: 825, y: 72,  zones: ['gold'], colors: ['gold'], divisions: 1, diameter: 8.4, secretPassage: true },
      { id: 26, x: 125, y: 380, zones: ['dark_blue', 'dark_gray'], colors: ['dark_blue', 'dark_gray'], divisions: 2, diameter: 8.4 },
      { id: 27, x: 275, y: 339, zones: ['green', 'dark_blue'], colors: ['green', 'dark_blue'], divisions: 2, diameter: 8.4 },
      { id: 28, x: 246, y: 130, zones: ['brown', 'blue'], colors: ['brown', 'blue'], divisions: 2, diameter: 8.4 },
      { id: 29, x: 610, y: 282, zones: ['green', 'purple'], colors: ['green', 'purple'], divisions: 2, diameter: 8.4 },
      { id: 30, x: 607, y: 128, zones: ['gold', 'green', 'brown'], colors: ['gold', 'green', 'brown'], divisions: 3, diameter: 8.4 },
      { id: 31, x: 277, y: 227, zones: ['blue', 'dark_blue'], colors: ['blue', 'dark_blue'], divisions: 2, diameter: 8.4 }
    ],
    edges: [
      [0,2],[0,29],[1,2],[1,24],[1,29],[2,3],[3,4],[3,5],[4,5],[5,6],[5,29],[6,7],[6,8],[6,29],
      [7,8],[7,9],[8,9],[8,22],[9,10],[10,11],[11,26],[12,13],[12,15],[12,26],[13,31],[14,15],
      [14,28],[14,31],[15,16],[16,17],[17,28],[18,19],[18,20],[18,28],[19,20],[19,30],[20,30],
      [21,22],[21,29],[22,27],[23,24],[23,25],[23,30],[24,25],[24,30],[26,27],[28,31],[29,30]
    ],
    startNodes: [0, 28], ready: true
  },
  // Beta 4.0 — Chapeuzinho Vermelho vs Beowulf: Arena Heorot com 30 espaços e 5 portas táticas (até 3 fechadas simultaneamente).
  heorot: {
    id: 'heorot', name: 'Heorot',
    image: 'LAYOUT/MAPAS/heorot.png', width: 900, height: 520,
    calibrationVersion: 2,
    maxClosedDoors: 3,
    doors: [
      { id: 'west', label: 'Porta Oeste', x: 146, y: 256, orientation: 'vertical', edges: [[2, 13], [2, 14]] },
      { id: 'north', label: 'Porta Norte', x: 477, y: 102, orientation: 'horizontal', edges: [[7, 16], [7, 19]] },
      { id: 'south', label: 'Porta Sul', x: 477, y: 410, orientation: 'horizontal', edges: [[11, 18], [11, 21]] },
      { id: 'east_north', label: 'Porta Nordeste', x: 670, y: 188, orientation: 'vertical', edges: [[19, 23]] },
      { id: 'east_south', label: 'Porta Sudeste', x: 670, y: 310, orientation: 'vertical', edges: [[20, 24], [21, 24]] }
    ],
    nodes: [
      { id: 0,  x: 67,  y: 48,  zones: ['dark_gray', 'light_gray'], colors: ['dark_gray', 'light_gray'], divisions: 2, diameter: 9.2 },
      { id: 1,  x: 97,  y: 154, zones: ['dark_gray', 'light_gray'], colors: ['dark_gray', 'light_gray'], divisions: 2, diameter: 9.2 },
      { id: 2,  x: 58,  y: 253, zones: ['dark_gray', 'gold'],       colors: ['dark_gray', 'gold'],       divisions: 2, diameter: 9.2 },
      { id: 3,  x: 97,  y: 355, zones: ['dark_gray', 'blue'],       colors: ['dark_gray', 'blue'],       divisions: 2, diameter: 9.2 },
      { id: 4,  x: 60,  y: 456, zones: ['dark_gray', 'blue'],       colors: ['dark_gray', 'blue'],       divisions: 2, diameter: 9.2 },
      { id: 5,  x: 199, y: 50,  zones: ['light_gray'],              colors: ['light_gray'],              divisions: 1, diameter: 9.2 },
      { id: 6,  x: 319, y: 49,  zones: ['light_gray'],              colors: ['light_gray'],              divisions: 1, diameter: 9.2 },
      { id: 7,  x: 477, y: 49,  zones: ['red', 'orange'],           colors: ['red', 'orange'],           divisions: 2, diameter: 9.2 },
      { id: 8,  x: 615, y: 51,  zones: ['gold', 'dark_blue'],       colors: ['gold', 'dark_blue'],       divisions: 2, diameter: 9.2 },
      { id: 9,  x: 176, y: 459, zones: ['blue'],                    colors: ['blue'],                    divisions: 1, diameter: 9.2 },
      { id: 10, x: 321, y: 460, zones: ['blue'],                    colors: ['blue'],                    divisions: 1, diameter: 9.2 },
      { id: 11, x: 477, y: 457, zones: ['red', 'orange'],           colors: ['red', 'orange'],           divisions: 2, diameter: 9.2 },
      { id: 12, x: 614, y: 459, zones: ['gold', 'dark_blue'],       colors: ['gold', 'dark_blue'],       divisions: 2, diameter: 9.2 },
      { id: 13, x: 219, y: 201, zones: ['dark_gray', 'gold'],       colors: ['dark_gray', 'gold'],       divisions: 2, diameter: 9.2 },
      { id: 14, x: 218, y: 311, zones: ['dark_gray', 'gold'],       colors: ['dark_gray', 'gold'],       divisions: 2, diameter: 9.2 },
      { id: 15, x: 305, y: 260, zones: ['gold'],                    colors: ['gold'],                    divisions: 1, diameter: 9.2 },
      { id: 16, x: 382, y: 170, zones: ['gold', 'red'],             colors: ['gold', 'red'],             divisions: 2, diameter: 9.2 },
      { id: 17, x: 465, y: 256, zones: ['gold', 'red'],             colors: ['gold', 'red'],             divisions: 2, diameter: 9.2 },
      { id: 18, x: 385, y: 340, zones: ['gold', 'red'],             colors: ['gold', 'red'],             divisions: 2, diameter: 9.2 },
      { id: 19, x: 557, y: 167, zones: ['orange'],                  colors: ['orange'],                  divisions: 1, diameter: 9.2 },
      { id: 20, x: 606, y: 254, zones: ['orange'],                  colors: ['orange'],                  divisions: 1, diameter: 9.2 },
      { id: 21, x: 560, y: 347, zones: ['orange'],                  colors: ['orange'],                  divisions: 1, diameter: 9.2 },
      { id: 22, x: 724, y: 67,  zones: ['dark_blue'],               colors: ['dark_blue'],               divisions: 1, diameter: 9.2 },
      { id: 23, x: 722, y: 200, zones: ['orange', 'dark_blue'],     colors: ['orange', 'dark_blue'],     divisions: 2, diameter: 9.2 },
      { id: 24, x: 733, y: 307, zones: ['orange', 'dark_blue'],     colors: ['orange', 'dark_blue'],     divisions: 2, diameter: 9.2 },
      { id: 25, x: 731, y: 441, zones: ['dark_blue'],               colors: ['dark_blue'],               divisions: 1, diameter: 9.2 },
      { id: 26, x: 833, y: 82,  zones: ['dark_blue'],               colors: ['dark_blue'],               divisions: 1, diameter: 9.2 },
      { id: 27, x: 833, y: 192, zones: ['dark_blue'],               colors: ['dark_blue'],               divisions: 1, diameter: 9.2 },
      { id: 28, x: 836, y: 307, zones: ['dark_blue'],               colors: ['dark_blue'],               divisions: 1, diameter: 9.2 },
      { id: 29, x: 837, y: 421, zones: ['dark_blue'],               colors: ['dark_blue'],               divisions: 1, diameter: 9.2 }
    ],
    edges: [
      [0, 1], [0, 5], [1, 2], [1, 5], [2, 3], [2, 13], [2, 14], [3, 4], [3, 9], [4, 9],
      [5, 6], [6, 7], [7, 8], [7, 16], [7, 19], [8, 22], [9, 10], [10, 11], [11, 12],
      [11, 18], [11, 21], [12, 25], [13, 14], [13, 15], [13, 16], [14, 15], [14, 18],
      [15, 16], [15, 18], [16, 17], [16, 19], [17, 18], [18, 21], [19, 20], [19, 23],
      [20, 21], [20, 24], [21, 24], [22, 23], [22, 26], [22, 27], [23, 24], [23, 27],
      [24, 25], [24, 28], [25, 28], [25, 29], [26, 27], [27, 28], [28, 29]
    ],
    startNodes: [20, 2], ready: true
  }
};
// BRMATCHED Beta 3.0: caixa Becos e Brumas (Drácula e Sherlock Holmes com artes reais PNG + Homem Invisível e Jekyll/Hyde).
HEROES_DATA.push(...[{"id":"sherlock","name":"Sherlock Holmes","iconImg":"LAYOUT/ICONES DOS HEROIS/sherlock holmes.png","iconFallback":"🕵️","hp":16,"move":2,"range":1,"colorClass":"color-sherlock","cardBack":"LAYOUT/VERSO DO BARALHO/sherlock_verso.png","abilityCard":"LAYOUT/HABILIDADES/sherlock_holmes_habilidade.png","passive":"Os efeitos das cartas de HOLMES e DR. WATSON não podem ser cancelados por um oponente. (Os efeitos das cartas QUALQUER podem ser cancelados.)","cards":[{"name":"Service Revolver","titlePt":"Revólver de Serviço","type":"ATAQUE","val":5,"boost":3,"count":2,"who":"SIDEKICK","desc":"Revólver de serviço.","img":"BARALHOS/sherlock holmes/service revolver.png","brm3role":"S","brm3key":"sherlock"},{"name":"The Game is Afoot","titlePt":"O Jogo Está em Andamento","type":"ATAQUE","val":5,"boost":2,"count":2,"who":"HERO","desc":"Após o combate: Mova Holmes até 3 espaços.","img":"BARALHOS/sherlock holmes/the game is afoot.png","brm3role":"H","brm3key":"sherlock","pushSelf":3},{"name":"Elementary","titlePt":"Elementar","type":"DEFESA","val":3,"boost":3,"count":2,"who":"HERO","desc":"Jogue esta carta virada para cima. Preveja o valor de ataque impresso na carta do oponente. Durante o combate: Se você previu o valor correto, cancele todos os efeitos da carta do seu oponente e ignore o valor de ataque dela.","img":"BARALHOS/sherlock holmes/elementary.png","brm3role":"H","brm3key":"sherlock"},{"name":"Counterpunch","titlePt":"Contragolpe","type":"VERSATIL","val":3,"boost":1,"count":3,"who":"HERO","desc":"Após o combate: Se Holmes estiver adjacente ao lutador oponente, cause 2 pontos de dano a esse lutador.","img":"BARALHOS/sherlock holmes/counterpunch.png","brm3role":"H","brm3key":"sherlock"},{"name":"Deduce Strategy","titlePt":"Estratégia Dedutiva","type":"VERSATIL","val":3,"boost":1,"count":3,"who":"HERO","desc":"Durante o combate: Você pode alterar o valor impresso da carta do oponente para o valor de REFORÇO dela. (Se uma carta não tiver um valor de REFORÇO, ela é considerada como 0.)","img":"BARALHOS/sherlock holmes/deduce strategy.png","brm3role":"H","brm3key":"sherlock"},{"name":"Education Never Ends","titlePt":"O Aprendizado Nunca Termina","type":"VERSATIL","val":3,"boost":1,"count":2,"who":"ANY","desc":"Após o combate: Se você venceu o combate, seu oponente compra 1 carta. Se você perdeu o combate, você compra 2 cartas.","img":"BARALHOS/sherlock holmes/education never ends.png","brm3role":"ANY","brm3key":"sherlock","isEducationNeverEnds":true},{"name":"Fixed Point in a Changing Age","titlePt":"Ponto Fixo em uma Época de Mudanças","type":"VERSATIL","val":3,"boost":1,"count":2,"who":"SIDEKICK","desc":"Após o combate: Se o Dr. Watson estiver adjacente a Holmes, ambos recuperam 1 ponto de vida.","img":"BARALHOS/sherlock holmes/fixed point in a changing age.png","brm3role":"S","brm3key":"sherlock"},{"name":"Study Methods","titlePt":"Métodos de Estudo","type":"VERSATIL","val":3,"boost":2,"count":2,"who":"ANY","desc":"Após o combate: Se você venceu o combate, olhe a mão do seu oponente.","img":"BARALHOS/sherlock holmes/study methods.png","brm3role":"ANY","brm3key":"sherlock"},{"name":"Feint","titlePt":"Finta","type":"VERSATIL","val":2,"boost":1,"count":3,"who":"ANY","desc":"Instantâneo: Cancele todos os efeitos da carta do seu oponente.","img":"BARALHOS/sherlock holmes/feint.png","brm3role":"ANY","brm3key":"sherlock","isFeint":true},{"name":"Administer Aid","titlePt":"Auxílio Essencial","type":"ESQUEMA","val":0,"boost":2,"count":2,"who":"SIDEKICK","desc":"Coloque o Dr. Watson em um espaço adjacente a Holmes. Holmes recupera 1 ponto de vida. Compre 1 carta.","img":"BARALHOS/sherlock holmes/administer aid.png","brm3role":"S","brm3key":"sherlock"},{"name":"Confirm Suspicion","titlePt":"Confirmar Suspeita","type":"ESQUEMA","val":0,"boost":1,"count":3,"who":"HERO","desc":"Escolha um oponente e nomeie um valor. Seu oponente deve escolher e descartar uma carta que corresponda ao valor de ataque ou defesa nomeado. O herói dele sofre dano igual ao valor de REFORÇO da carta descartada. Se ele não tiver uma carta com o valor nomeado, ele deve revelar a própria mão.","img":"BARALHOS/sherlock holmes/confirm suspicion.png","brm3role":"H","brm3key":"sherlock"},{"name":"Eliminate the Impossible","titlePt":"Eliminar o Impossível","type":"ESQUEMA","val":0,"boost":2,"count":2,"who":"HERO","desc":"Escolha um oponente. Olhe a mão dele e escolha 1 carta para ele descartar.","img":"BARALHOS/sherlock holmes/eliminate the impossible.png","brm3role":"H","brm3key":"sherlock"},{"name":"Master of Disguise","titlePt":"Mestre do Disfarce","type":"ESQUEMA","val":0,"boost":2,"count":2,"who":"HERO","desc":"Escolha um oponente. Holmes troca de lugar com o herói dele. Cause 1 ponto de dano a esse herói.","img":"BARALHOS/sherlock holmes/master of disguise.png","brm3role":"H","brm3key":"sherlock"}],"sidekick":{"name":"Dr. Watson","count":1,"hp":8,"range":2,"iconImg":"LAYOUT/ICONES DOS HEROIS/watson.png","iconFallback":"🩺"}},{"id":"dracula","name":"Drácula","iconImg":"LAYOUT/ICONES DOS HEROIS/dracula.png","iconFallback":"🧛","hp":13,"move":2,"range":1,"colorClass":"color-dracula","cardBack":"LAYOUT/VERSO DO BARALHO/verso_dracula.png","abilityCard":"LAYOUT/HABILIDADES/dracula_habilidade.png","passive":"No início do seu turno, você pode causar 1 ponto de dano a um lutador adjacente ao Drácula. Se causar esse dano, compre 1 carta.","cards":[{"name":"Beastform","titlePt":"Forma Bestial","type":"ATAQUE","val":6,"boost":4,"count":2,"who":"HERO","desc":"Durante o combate: Você pode descartar qualquer número de cartas da sua mão. O valor desta carta aumenta em +1 para cada carta descartada.","img":"BARALHOS/dracula/beastform.png","brm3role":"H","brm3key":"dracula"},{"name":"Thirst for Sustenance","titlePt":"Sede por Sustento","type":"ATAQUE","val":3,"boost":3,"count":3,"who":"SIDEKICK","desc":"Após o combate: Se você venceu o combate, coloque Drácula em qualquer espaço adjacente ao lutador oponente.","img":"BARALHOS/dracula/Thirst for Sustenance.png","brm3role":"S","brm3key":"dracula"},{"name":"Ambush","titlePt":"Emboscada","type":"ATAQUE","val":2,"boost":3,"count":2,"who":"ANY","desc":"Durante o combate: Seu oponente descarta 1 carta aleatória. Adicione o valor de BOOST dela ao valor de ataque desta carta.","img":"BARALHOS/dracula/ambush.png","brm3role":"ANY","brm3key":"dracula","isRobinAmbush":true},{"name":"Feeding Frenzy","titlePt":"Fúria da Alimentação","type":"ATAQUE","val":2,"boost":3,"count":2,"who":"HERO","desc":"Durante o combate: O valor desta carta aumenta em +1 para cada Irmã na mesma zona que o lutador oponente.","img":"BARALHOS/dracula/Feeding Frenzy.png","brm3role":"H","brm3key":"dracula"},{"name":"Do My Bidding","titlePt":"A Meu Comando","type":"DEFESA","val":3,"boost":3,"count":2,"who":"HERO","desc":"Instantâneo: Devolva a carta de ataque do seu oponente para a mão dele. Olhe a mão dele e escolha uma carta de ataque ou versátil para ele jogar. (Pode ser a mesma carta.)","img":"BARALHOS/dracula/do my bidding.png","brm3role":"H","brm3key":"dracula"},{"name":"Look Into My Eyes","titlePt":"Olhe nos Meus Olhos","type":"DEFESA","val":1,"boost":2,"count":2,"who":"HERO","desc":"Durante o combate: Adicione o valor de REFORÇO da carta de ataque do seu oponente ao valor de defesa desta carta.","img":"BARALHOS/dracula/Look Into My Eyes.png","brm3role":"H","brm3key":"dracula"},{"name":"Exploit","titlePt":"Explorar","type":"VERSATIL","val":4,"boost":1,"count":2,"who":"ANY","desc":"Após o combate: Compre 1 carta.","img":"BARALHOS/dracula/exploit.png","brm3role":"ANY","brm3key":"dracula","draw":1},{"name":"Dash","titlePt":"Investida","type":"VERSATIL","val":3,"boost":1,"count":3,"who":"ANY","desc":"Após o combate: Mova seu lutador até 3 espaços.","img":"BARALHOS/dracula/dash.png","brm3role":"ANY","brm3key":"dracula","pushSelf":3},{"name":"Feint","titlePt":"Finta","type":"VERSATIL","val":2,"boost":2,"count":3,"who":"ANY","desc":"Instantâneo: Cancele todos os efeitos da carta do seu oponente.","img":"BARALHOS/dracula/feint.png","brm3role":"ANY","brm3key":"dracula","isFeint":true},{"name":"Baptism of Blood","titlePt":"Batismo de Sangue","type":"ESQUEMA","val":0,"boost":2,"count":2,"who":"HERO","desc":"Recupere 2 pontos de vida. Retorne uma Irmã derrotada (se houver) para qualquer espaço na zona de Drácula.","img":"BARALHOS/dracula/Baptism of Blood.png","brm3role":"H","brm3key":"dracula","heal":2},{"name":"Mistform","titlePt":"Névoa Fantasmagórica","type":"ESQUEMA","val":0,"boost":2,"count":2,"who":"HERO","desc":"Coloque Drácula em qualquer espaço. Ganhe 1 ação.","img":"BARALHOS/dracula/mistform.png","brm3role":"H","brm3key":"dracula"},{"name":"Prey Upon","titlePt":"Presa Fácil","type":"ESQUEMA","val":0,"boost":4,"count":2,"who":"HERO","desc":"Causa 1 ponto de dano a todos os lutadores oponentes adjacentes a Drácula. Drácula recupera 1 ponto de vida para cada ponto de dano causado.","img":"BARALHOS/dracula/prey upon.png","brm3role":"H","brm3key":"dracula"},{"name":"Ravening Seduction","titlePt":"Sedução Impiedosa","type":"ESQUEMA","val":0,"boost":2,"count":3,"who":"SIDEKICK","desc":"Mova qualquer lutador até 2 espaços. Após o movimento, cause 1 ponto de dano ao lutador movido para cada Irmã adjacente a ele.","img":"BARALHOS/dracula/Ravening Seduction.png","brm3role":"S","brm3key":"dracula"}],"sidekick":{"name":"Irmãs","count":3,"hp":1,"range":1,"iconImg":"LAYOUT/ICONES DOS HEROIS/irma1.png","iconImgs":["LAYOUT/ICONES DOS HEROIS/irma1.png","LAYOUT/ICONES DOS HEROIS/irma2.png","LAYOUT/ICONES DOS HEROIS/irma3.png"],"iconFallback":"🦇"}},{"id":"invisible","name":"Homem Invisível","iconImg":"LAYOUT/ICONES DOS HEROIS/homem invisivel.png","iconFallback":"🫥","hp":15,"move":2,"range":1,"colorClass":"color-invisible","cardBack":"LAYOUT/VERSO DO BARALHO/homeminvisivel_verso.png","abilityCard":"LAYOUT/HABILIDADES/homem_invisivel_habilidade.png","passive":"No início da partida, após posicionar o Homem Invisível, coloque 3 fichas de névoa em espaços diferentes de sua zona. Quando o Homem Invisível estiver em um espaço com uma ficha de névoa, adicione +1 ao valor de suas cartas de defesa. O Homem Invisível pode se mover entre dois espaços com fichas de névoa como se fossem adjacentes.","cards":[{"name":"Surprise Attack","titlePt":"Ataque Surpresa","type":"ATAQUE","val":5,"boost":1,"count":2,"who":"HERO","desc":"Instantâneo: Cancele todos os efeitos da carta do seu oponente. Após o combate: Se o Homem Invisível estiver em um espaço com uma ficha de névoa, mova essa ficha de névoa para outro espaço.","img":"BARALHOS/homem invisivel/surprise attack.png","brm3role":"H","brm3key":"invisible"},{"name":"Emerge From Mist","titlePt":"Surgir da Névoa","type":"ATAQUE","val":3,"boost":2,"count":2,"who":"HERO","desc":"Durante o combate: Se o Homem Invisível começou este turno em um espaço com uma ficha de névoa, o valor desta carta passa a ser 5.","img":"BARALHOS/homem invisivel/emerge from mist.png","brm3role":"H","brm3key":"invisible"},{"name":"Slip Away","titlePt":"Fuga na Névoa","type":"ATAQUE","val":3,"boost":2,"count":3,"who":"HERO","desc":"Após o combate: Mova 1 ficha de névoa para um espaço sem um combatente e, em seguida, coloque o Homem Invisível nesse espaço.","img":"BARALHOS/homem invisivel/slip away.png","brm3role":"H","brm3key":"invisible"},{"name":"Into Thin Air","titlePt":"No Ar Rarefeito","type":"DEFESA","val":4,"boost":1,"count":2,"who":"HERO","desc":"Após o combate: Mova o Homem Invisível até 1 espaço. Seu oponente então move uma ficha de névoa até 3 espaços.","img":"BARALHOS/homem invisivel/into thin air.png","brm3role":"H","brm3key":"invisible","pushSelf":1},{"name":"Coded Notes","titlePt":"Anotações Codificadas","type":"DEFESA","val":3,"boost":2,"count":2,"who":"HERO","desc":"Após o combate: Compre 3 cartas, depois escolha 2 cartas da sua mão e coloque-as no topo do seu baralho em qualquer ordem.","img":"BARALHOS/homem invisivel/coded notes.png","brm3role":"H","brm3key":"invisible","draw":3},{"name":"Lurking","titlePt":"Espreitando","type":"DEFESA","val":2,"boost":2,"count":2,"who":"HERO","desc":"Após o combate: Compre 1 carta e escolha 1 efeito: mova o Homem Invisível para um espaço com uma ficha de névoa OU mova 1 ficha de névoa até 3 espaços.","img":"BARALHOS/homem invisivel/lurking.png","brm3role":"H","brm3key":"invisible","draw":1},{"name":"Confound","titlePt":"Confundir","type":"VERSATIL","val":3,"boost":2,"count":2,"who":"HERO","desc":"Após o combate: Seu oponente pode optar por descartar 1 carta. Caso contrário, você pode mover cada ficha de névoa para qualquer outro espaço.","img":"BARALHOS/homem invisivel/confound.png","brm3role":"H","brm3key":"invisible"},{"name":"Dreaming of Revenge","titlePt":"Sonho de Vingança","type":"VERSATIL","val":3,"boost":1,"count":2,"who":"HERO","desc":"Após o combate: Se o Homem Invisível estiver em um espaço com uma ficha de névoa, todos os combatentes oponentes em espaços com fichas de névoa sofrem 1 ponto de dano.","img":"BARALHOS/homem invisivel/Dreaming of Revenge.png","brm3role":"H","brm3key":"invisible"},{"name":"Covert Preparation","titlePt":"Preparação Secreta","type":"VERSATIL","val":2,"boost":1,"count":3,"who":"HERO","desc":"Após o combate: Compre 1 carta. Mova 1 ficha de névoa até 2 espaços e, em seguida, seu oponente move uma ficha de névoa diferente até 2 espaços.","img":"BARALHOS/homem invisivel/Covert Preparation.png","brm3role":"H","brm3key":"invisible","draw":1},{"name":"Impossible to See","titlePt":"Impossível de Ver","type":"VERSATIL","val":2,"boost":2,"count":2,"who":"HERO","desc":"Instantâneo: O valor do ataque ou da defesa do seu oponente é 0 e não pode ser alterado por efeitos de cartas. (Outros efeitos de cartas ainda ocorrem.)","img":"BARALHOS/homem invisivel/impossible to see.png","brm3role":"H","brm3key":"invisible"},{"name":"Reign of Terror","titlePt":"Reinado do Terror","type":"ESQUEMA","val":0,"boost":1,"count":2,"who":"HERO","desc":"Se o Homem Invisível estiver em um espaço com uma ficha de névoa, cause 2 pontos de dano a qualquer lutador oponente.","img":"BARALHOS/homem invisivel/reign of terror.png","brm3role":"H","brm3key":"invisible"},{"name":"Rolling Fog","titlePt":"Névoa Móvel","type":"ESQUEMA","val":0,"boost":1,"count":2,"who":"HERO","desc":"Mova 1 ficha de névoa para outro espaço. Ganhe 1 ação.","img":"BARALHOS/homem invisivel/rolling fog.png","brm3role":"H","brm3key":"invisible"},{"name":"Step Lightly","titlePt":"Passo Silencioso","type":"ESQUEMA","val":0,"boost":1,"count":2,"who":"HERO","desc":"Cause 1 ponto de dano a um lutador adjacente. Se o Homem Invisível estiver em um espaço com uma ficha de névoa, cause 3 pontos de dano em vez disso. Seu oponente então move uma ficha de névoa até 2 espaços.","img":"BARALHOS/homem invisivel/step lightly.png","brm3role":"H","brm3key":"invisible"},{"name":"Vanish","titlePt":"Desaparecer","type":"ESQUEMA","val":0,"boost":3,"count":2,"who":"HERO","desc":"Recupere 1 ponto de vida. Remova o Homem Invisível do tabuleiro. No início do seu próximo turno, coloque o Homem Invisível em qualquer espaço. (Se você jogou esta carta como sua primeira ação, encerre seu turno.)","img":"BARALHOS/homem invisivel/vanish.png","brm3role":"H","brm3key":"invisible"}]},{"id":"jekyll","name":"Dr. Jekyll / Sr. Hyde","iconImg":"LAYOUT/ICONES DOS HEROIS/jekyll.png","iconFallback":"🧪","hp":16,"move":2,"range":1,"colorClass":"color-jekyll","cardBack":"LAYOUT/VERSO DO BARALHO/jekyllhyde_verso.png","abilityCard":"LAYOUT/HABILIDADES/jekyll e hyde_habilidade.png","passive":"Comece a partida como Dr. Jekyll. No início do seu turno, você pode se transformar em Dr. Jekyll ou Sr. Hyde. Enquanto estiver como Sr. Hyde, após realizar uma ação de MANOBRA, sofra 1 ponto de dano.","cards":[{"name":"Forever Hyde","titlePt":"Hyde Para Sempre","type":"ATAQUE","val":5,"boost":2,"count":2,"who":"HERO","desc":"Durante o combate: Você pode descartar qualquer quantidade de cartas do Dr. Jekyll. Adicione +2 ao valor desta carta para cada carta descartada.","img":"BARALHOS/jekyll e hyde/forever hyde.png","brm3role":"HYDE","brm3key":"jekyll"},{"name":"Recoiling Blow","titlePt":"Golpe de Retorno","type":"ATAQUE","val":5,"boost":2,"count":2,"who":"HERO","desc":"Após o combate: Coloque o Sr. Hyde em qualquer espaço de sua zona. Transforme-se em Dr. Jekyll.","img":"BARALHOS/jekyll e hyde/recoiling blow.png","brm3role":"HYDE","brm3key":"jekyll"},{"name":"With Haste!","titlePt":"Com Pressa!","type":"DEFESA","val":4,"boost":3,"count":2,"who":"HERO","desc":"Após o combate: Mova Dr. Jekyll até 4 espaços.","img":"BARALHOS/jekyll e hyde/with haste!.png","brm3role":"JEKYLL","brm3key":"jekyll","pushSelf":4},{"name":"Scientific Method","titlePt":"Método Científico","type":"DEFESA","val":2,"boost":2,"count":2,"who":"HERO","desc":"Após o combate: Compre um número de cartas igual ao dano que você recebeu neste combate.","img":"BARALHOS/jekyll e hyde/scientific method.png","brm3role":"JEKYLL","brm3key":"jekyll"},{"name":"Madness Relents","titlePt":"A Loucura Reprime","type":"VERSATIL","val":4,"boost":2,"count":2,"who":"HERO","desc":"Após o combate: Transforme-se em Dr. Jekyll.","img":"BARALHOS/jekyll e hyde/madness relents.png","brm3role":"HYDE","brm3key":"jekyll"},{"name":"Skirmish","titlePt":"Escaramuça","type":"VERSATIL","val":4,"boost":1,"count":3,"who":"ANY","desc":"Após o combate: Se você venceu o combate, escolha um dos lutadores envolvidos no combate e mova-o até 2 espaços.","img":"BARALHOS/jekyll e hyde/skirmish.png","brm3role":"ANY","brm3key":"jekyll","isSkirmish":true},{"name":"Distracted Triage","titlePt":"Triagem Distraída","type":"VERSATIL","val":3,"boost":3,"count":2,"who":"HERO","desc":"Após o combate: Se você venceu o combate, recupere 2 pontos de vida.","img":"BARALHOS/jekyll e hyde/distracted triage.png","brm3role":"JEKYLL","brm3key":"jekyll"},{"name":"Duality of Man","titlePt":"A Dualidade do Homem","type":"VERSATIL","val":3,"boost":1,"count":2,"who":"ANY","desc":"Durante o combate: Se você for Dr. Jekyll e estiver usando esta carta para se defender, o valor desta carta é 6. Se você for Sr. Hyde e estiver usando esta carta para atacar, o valor desta carta é 6.","img":"BARALHOS/jekyll e hyde/duality of man.png","brm3role":"ANY","brm3key":"jekyll"},{"name":"Feint","titlePt":"Finta","type":"VERSATIL","val":2,"boost":2,"count":3,"who":"ANY","desc":"Instantâneo: Cancele todos os efeitos da carta do seu oponente.","img":"BARALHOS/jekyll e hyde/feint.png","brm3role":"ANY","brm3key":"jekyll","isFeint":true},{"name":"Succumb to Compulsion","titlePt":"Ceda à Compulsão","type":"VERSATIL","val":2,"boost":2,"count":3,"who":"HERO","desc":"Após o combate: Mova até 2 espaços. Transforme-se em Sr. Hyde.","img":"BARALHOS/jekyll e hyde/succumb to compulsion.png","brm3role":"JEKYLL","brm3key":"jekyll"},{"name":"Calming Research","titlePt":"Pesquisa Calmante","type":"ESQUEMA","val":0,"boost":3,"count":2,"who":"HERO","desc":"Recupere 2 pontos de vida. Compre até 3 cartas. Mantenha 1 delas e coloque quaisquer outras no fundo do seu baralho, em qualquer ordem.","img":"BARALHOS/jekyll e hyde/calming research.png","brm3role":"JEKYLL","brm3key":"jekyll","heal":2},{"name":"Pure Evil","titlePt":"Maldade Pura","type":"ESQUEMA","val":0,"boost":3,"count":3,"who":"HERO","desc":"Coloque o Sr. Hyde em qualquer espaço de sua zona. O Sr. Hyde causa 2 pontos de dano a todos os lutadores adjacentes.","img":"BARALHOS/jekyll e hyde/pure evil.png","brm3role":"HYDE","brm3key":"jekyll"},{"name":"Strange Case","titlePt":"Caso Estranho","type":"ESQUEMA","val":0,"boost":2,"count":2,"who":"HERO","desc":"Revele a carta do topo do seu baralho. Cause dano igual ao valor de REFORÇO dessa carta a um lutador adjacente. Coloque a carta na sua mão.","img":"BARALHOS/jekyll e hyde/strange case.png","brm3role":"HYDE","brm3key":"jekyll"}]}]);

// BRMATCHED Beta 4.0: Beowulf & Wiglaf (Fúria) e Chapeuzinho Vermelho & Caçador (Cesta).
HEROES_DATA.push(
  {
    id: 'beowulf',
    name: 'Beowulf',
    iconImg: 'LAYOUT/ICONES DOS HEROIS/beowulf.png',
    iconFallback: '🪓',
    hp: 17,
    move: 2,
    range: 1,
    colorClass: 'color-beowulf',
    cardBack: 'LAYOUT/VERSO DO BARALHO/beowulf_verso.png',
    abilityCard: HABILIDADES_ARTS.beowulf,
    passive: 'Beowulf inicia a partida com 1 ponto de FÚRIA. Sempre que sofrer dano, recebe mais 1 ponto de FÚRIA, até o limite de 3.',
    sidekick: {
      name: 'Wiglaf',
      count: 1,
      hp: 9,
      range: 1,
      iconImg: 'LAYOUT/ICONES DOS HEROIS/wiglaf.png',
      iconFallback: '🛡️'
    },
    cards: [
      { name: 'Epic Poem', titlePt: 'Poema Épico', type: 'ATAQUE', val: 2, boost: 2, count: 2, who: 'HERO', brm4key: 'beowulf', img: 'BARALHOS/beowulf/epic poem.png', desc: 'INSTANTÂNEO: Ganhe 1 Fúria. DURANTE O COMBATE: O valor desta carta é +1 para cada Fúria que você tiver. (Você não gasta Fúria por este efeito.)' },
      { name: 'Fatal Struggle', titlePt: 'Luta Final', type: 'ATAQUE', val: 4, boost: 2, count: 3, who: 'HERO', brm4key: 'beowulf', img: 'BARALHOS/beowulf/fatal struggle.png', desc: 'APÓS O COMBATE: Se você venceu o combate, compre 2 cartas. Se você perdeu o combate, seu oponente compra 2 cartas.' },
      { name: 'Feint', titlePt: 'Finta', type: 'VERSATIL', val: 2, boost: 1, count: 3, who: 'ANY', isFeint: true, brm4key: 'beowulf', img: 'BARALHOS/beowulf/feint.png', desc: 'INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente.' },
      { name: 'Golden Drinking Horn', titlePt: 'Chifre Dourado', type: 'ESQUEMA', val: 0, boost: 3, count: 2, who: 'HERO', brm4key: 'beowulf', img: 'BARALHOS/beowulf/golden drinking horn.png', desc: 'Gaste qualquer quantidade de Fúria. Escolha um efeito diferente para cada Fúria gasta: compre 2 cartas; mova Beowulf em até 4 espaços; ou Beowulf recupera 2 pontos de vida.' },
      { name: 'Hot for Battle', titlePt: 'Pronto para a Batalha', type: 'ATAQUE', val: 3, boost: 3, count: 2, who: 'SIDEKICK', brm4key: 'beowulf', img: 'BARALHOS/beowulf/hot fot the battle.png', desc: 'APÓS O COMBATE: Wiglaf pode trocar de espaço com Beowulf.' },
      { name: 'No Contest Expecteth', titlePt: 'Sem Contestação', type: 'ATAQUE', val: 3, boost: 3, count: 2, who: 'HERO', brm4key: 'beowulf', img: 'BARALHOS/beowulf/no contest expecteth.png', desc: 'APÓS O COMBATE: Se você atacou um ajudante e venceu o combate, você pode gastar 3 de Fúria para derrotar esse ajudante.' },
      { name: 'Remnant of Valor', titlePt: 'Vestígio de Valor', type: 'ESQUEMA', val: 0, boost: 2, count: 2, who: 'SIDEKICK', brm4key: 'beowulf', img: 'BARALHOS/beowulf/remnant of valor.png', desc: 'Wiglaf causa 1 de dano a cada lutador adjacente. Se Beowulf tiver sofrido dano desta forma, ganhe 1 ação.' },
      { name: 'Skirmish', titlePt: 'Escaramuça', type: 'VERSATIL', val: 4, boost: 1, count: 3, who: 'ANY', isSkirmish: true, brm4key: 'beowulf', img: 'BARALHOS/beowulf/skirmish.png', desc: 'APÓS O COMBATE: Se você venceu o combate, escolha um dos lutadores envolvidos no combate e mova-o em até 2 espaços.' },
      { name: 'The Ancient Heirloom', titlePt: 'A Antiga Herança', type: 'ATAQUE', val: 3, boost: 1, count: 2, who: 'HERO', uncancellable: true, brm4key: 'beowulf', img: 'BARALHOS/beowulf/the ancient heirloom.png', desc: 'Os efeitos desta carta não podem ser cancelados. DURANTE O COMBATE: Você pode gastar 2 de Fúria para que o valor desta carta seja 5 em vez disso. Você pode gastar 1 de Fúria para REFORÇAR esta carta. (Você pode fazer ambas as ações.)' },
      { name: 'The Equal of Grendel', titlePt: 'O Igual de Grendel', type: 'VERSATIL', val: 3, boost: 1, count: 3, who: 'HERO', brm4key: 'beowulf', img: 'BARALHOS/beowulf/the equel of grendel.png', desc: 'INSTANTÂNEO: Você pode gastar 2 de Fúria para causar dano ao lutador oponente igual ao valor impresso na carta dele.' },
      { name: 'The War-King', titlePt: 'O Rei da Guerra', type: 'VERSATIL', val: 1, boost: 3, count: 3, who: 'HERO', brm4key: 'beowulf', img: 'BARALHOS/beowulf/the war-king.png', desc: 'DURANTE O COMBATE: Gaste qualquer quantidade de Fúria. O valor desta carta é +2 para cada Fúria gasta.' },
      { name: 'Vigor and Courage', titlePt: 'Vigor e Coragem', type: 'ESQUEMA', val: 0, boost: 2, count: 3, who: 'HERO', brm4key: 'beowulf', img: 'BARALHOS/beowulf/vigor and courage.png', desc: 'Escolha um oponente. Ele descarta 1 carta aleatória. Ganhe Fúria igual ao valor de REFORÇO dessa carta.' }
    ]
  },
  {
    id: 'littlered',
    name: 'Chapeuzinho Vermelho',
    iconImg: 'LAYOUT/ICONES DOS HEROIS/chapeuzinho vermelho.png',
    iconFallback: '🧺',
    hp: 14,
    move: 2,
    range: 1,
    colorClass: 'color-littlered',
    cardBack: 'LAYOUT/VERSO DO BARALHO/chapeuzinho_verso.png',
    abilityCard: HABILIDADES_ARTS.littlered,
    passive: 'O símbolo no topo do descarte define o item da sua cesta. Efeitos com símbolo só são ativados se o item correspondente estiver na cesta. Inicie com a Cesta Inicial (Coringa) no descarte.',
    sidekick: {
      name: 'Caçador',
      count: 1,
      hp: 9,
      range: 2,
      iconImg: 'LAYOUT/ICONES DOS HEROIS/caçador.png',
      iconFallback: '🏹'
    },
    cards: [
      { name: 'A Grimm Tale', titlePt: 'Um Conto Sombrio', type: 'ESQUEMA', val: 0, boost: 3, count: 2, who: 'SIDEKICK', basketIcon: 'flor', brm4key: 'littlered', img: 'BARALHOS/chapeuzinho vermelho/a grimm tale.png', desc: 'Chapeuzinho Vermelho recupera 2 pontos de vida. [LOBO]: Chapeuzinho Vermelho recupera 4 pontos de vida, em vez disso.' },
      { name: 'Into the Woods', titlePt: 'Para a Floresta', type: 'ESQUEMA', val: 0, boost: 2, count: 3, who: 'HERO', basketIcon: 'lobo', brm4key: 'littlered', img: 'BARALHOS/chapeuzinho vermelho/into the woods.png', desc: 'Mova Chapeuzinho Vermelho até 3 espaços. Ganhe 1 ação.' },
      { name: 'Long Have I Sought You', titlePt: 'Há Muito Procurei Você', type: 'ATAQUE', val: 4, boost: 2, count: 3, who: 'SIDEKICK', basketIcon: 'laminas', brm4key: 'littlered', img: 'BARALHOS/chapeuzinho vermelho/long have i sought you.png', desc: 'DURANTE O COMBATE: Se o Caçador estiver adjacente ao lutador oponente, o valor desta carta é 6, em vez disso.' },
      { name: 'Never Leave the Path', titlePt: 'Nunca Saia do Caminho', type: 'ESQUEMA', val: 0, boost: 1, count: 2, who: 'HERO', basketIcon: 'lobo', brm4key: 'littlered', img: 'BARALHOS/chapeuzinho vermelho/never leave the path.png', desc: '[LOBO]: Coloque Chapeuzinho Vermelho em qualquer espaço e ganhe 1 ação. [LÂMINAS]: Cause 2 de dano a cada lutador oponente na zona de Chapeuzinho Vermelho. [FLOR]: Compre 3 cartas.' },
      { name: 'Once Upon a Time', titlePt: 'Era Uma Vez', type: 'VERSATIL', val: 2, boost: 1, count: 2, who: 'ANY', basketIcon: 'flor', brm4key: 'littlered', img: 'BARALHOS/chapeuzinho vermelho/once upon a time.png', desc: '[LÂMINAS] APÓS O COMBATE: Cause 3 de dano ao lutador oponente.' },
      { name: 'Stones in the Belly', titlePt: 'Pedras no Estômago', type: 'VERSATIL', val: 2, boost: 1, count: 3, who: 'ANY', basketIcon: 'flor', brm4key: 'littlered', img: 'BARALHOS/chapeuzinho vermelho/stones in the belly.png', desc: '[LÂMINAS] DURANTE O COMBATE: Seu oponente descarta 1 carta aleatória. Adicione o valor de REFORÇO dessa carta ao valor desta carta.' },
      { name: "The Wolf's Skin", titlePt: 'A Pele do Lobo', type: 'DEFESA', val: 2, boost: 2, count: 3, who: 'ANY', basketIcon: 'laminas', brm4key: 'littlered', img: "BARALHOS/chapeuzinho vermelho/the wolf's skin.png", desc: '[LOBO] APÓS O COMBATE: Compre 2 cartas.' },
      { name: 'What a Terrible Big Mouth You Have', titlePt: 'Que Boca Grande Você Tem', type: 'DEFESA', val: 2, boost: 2, count: 2, who: 'HERO', basketIcon: 'laminas', brm4key: 'littlered', img: 'BARALHOS/chapeuzinho vermelho/what a terrible big mouth you have.png', desc: '[LOBO] APÓS O COMBATE: Cause ao lutador oponente um dano igual ao valor impresso da carta dele.' },
      { name: 'What Big Ears You Have', titlePt: 'Que Orelhas Grandes Você Tem', type: 'ATAQUE', val: 4, boost: 2, count: 2, who: 'HERO', basketIcon: 'lobo', brm4key: 'littlered', img: 'BARALHOS/chapeuzinho vermelho/what big ears you have.png', desc: '[LÂMINAS]: Você pode jogar esta carta como uma carta de defesa.' },
      { name: 'What Big Eyes You Have', titlePt: 'Que Olhos Grandes Você Tem', type: 'VERSATIL', val: 3, boost: 2, count: 2, who: 'HERO', isFeint: true, basketIcon: 'lobo', brm4key: 'littlered', img: 'BARALHOS/chapeuzinho vermelho/what big eyes you have.png', desc: 'INSTANTÂNEO: Cancele todos os efeitos na carta do seu oponente. [FLOR]: Também ignore o valor da carta do seu oponente.' },
      { name: 'What Large Hands You Have', titlePt: 'Que Mãos Grandes Você Tem', type: 'ATAQUE', val: 2, boost: 3, count: 2, who: 'HERO', basketIcon: 'lobo', brm4key: 'littlered', img: 'BARALHOS/chapeuzinho vermelho/what large hands you have.png', desc: 'APÓS O COMBATE: Você pode retornar esta carta para a sua mão. [FLOR]: Em vez disso, você pode retornar a carta do topo da sua pilha de descarte para a sua mão.' },
      { name: "What's That in My Basket?", titlePt: 'O Que Tem Na Minha Cesta?', type: 'VERSATIL', val: 4, boost: 3, count: 4, who: 'HERO', basketIcon: 'curinga', brm4key: 'littlered', img: "BARALHOS/chapeuzinho vermelho/what's that in my bastket.png", desc: 'CORINGA: Conta como qualquer um símbolo na cesta (Lobo, Flor ou Lâminas).' }
    ]
  }
);

// === BETA 5.0 — BATTLE OF LEGENDS VOL. 2 (4 HERÓIS + JARDINS SUSPENSOS) ===
Object.assign(HABILIDADES_ARTS, {
  "aquiles": "LAYOUT/HABILIDADES/aquiles_habilidade.png",
  "maria_sangrenta": "LAYOUT/HABILIDADES/bloody mary_habilidade.png",
  "sun_wukong": "LAYOUT/HABILIDADES/sun wukong_habilidade.png",
  "yennenga": "LAYOUT/HABILIDADES/yennenga_habilidade.png"
});
ARENAS_DATA.jardins_suspensos = {
  "id": "jardins_suspensos",
  "name": "Jardins Suspensos",
  "subtitle": "Babilônia — Terreno Elevado (+1 ATK)",
  "image": "LAYOUT/MAPAS/jardins suspensos.png",
  "bgImage": "LAYOUT/MAPAS/fundo_jardins_suspensos.png",
  "handArenaImage": "LAYOUT/MAPAS/handarena/jardimsuspenso_handarena.png",
  "width": 900,
  "height": 520,
  "calibrationVersion": 2,
  "calibrated": true,
  "ready": true,
  "mechanic": {
    "id": "high_ground",
    "label": "Terreno Elevado (+1)",
    "description": "Ao atacar um lutador adjacente na direção de uma seta de Terreno Elevado, adicione +1 ao valor do ataque. Este bônus é do tabuleiro e não pode ser cancelado por cartas como Finta."
  },
  "highGroundEdges": [
    [
      1,
      2
    ],
    [
      1,
      7
    ],
    [
      8,
      3
    ],
    [
      9,
      3
    ],
    [
      4,
      5
    ],
    [
      4,
      9
    ],
    [
      6,
      14
    ],
    [
      13,
      14
    ],
    [
      15,
      16
    ],
    [
      15,
      22
    ],
    [
      15,
      23
    ],
    [
      16,
      17
    ],
    [
      11,
      12
    ],
    [
      11,
      18
    ],
    [
      17,
      18
    ],
    [
      24,
      18
    ],
    [
      22,
      29
    ],
    [
      26,
      28
    ],
    [
      28,
      29
    ],
    [
      29,
      30
    ]
  ],
  "nodes": [
    {
      "id": 0,
      "x": 95,
      "y": 62,
      "zones": [
        "pink"
      ],
      "colors": [
        "pink"
      ],
      "divisions": 1,
      "diameter": 9.1
    },
    {
      "id": 1,
      "x": 206,
      "y": 51,
      "zones": [
        "light_gray",
        "green"
      ],
      "colors": [
        "light_gray",
        "green"
      ],
      "divisions": 2,
      "diameter": 9.1,
      "highGround": true
    },
    {
      "id": 2,
      "x": 328,
      "y": 48,
      "zones": [
        "light_gray",
        "green"
      ],
      "colors": [
        "light_gray",
        "green"
      ],
      "divisions": 2,
      "diameter": 9.1
    },
    {
      "id": 3,
      "x": 429,
      "y": 49,
      "zones": [
        "light_gray"
      ],
      "colors": [
        "light_gray"
      ],
      "divisions": 1,
      "diameter": 9.1
    },
    {
      "id": 4,
      "x": 648,
      "y": 54,
      "zones": [
        "light_gray",
        "green",
        "dark_green"
      ],
      "colors": [
        "light_gray",
        "green",
        "dark_green"
      ],
      "divisions": 3,
      "diameter": 9.1,
      "highGround": true
    },
    {
      "id": 5,
      "x": 801,
      "y": 63,
      "zones": [
        "dark_green"
      ],
      "colors": [
        "dark_green"
      ],
      "divisions": 1,
      "diameter": 9.1
    },
    {
      "id": 6,
      "x": 87,
      "y": 165,
      "zones": [
        "pink"
      ],
      "colors": [
        "pink"
      ],
      "divisions": 1,
      "diameter": 9.1,
      "highGround": true
    },
    {
      "id": 7,
      "x": 271,
      "y": 163,
      "zones": [
        "green"
      ],
      "colors": [
        "green"
      ],
      "divisions": 1,
      "diameter": 9.1
    },
    {
      "id": 8,
      "x": 371,
      "y": 162,
      "zones": [
        "green"
      ],
      "colors": [
        "green"
      ],
      "divisions": 1,
      "diameter": 9.1,
      "highGround": true
    },
    {
      "id": 9,
      "x": 472,
      "y": 175,
      "zones": [
        "light_gray",
        "green",
        "blue"
      ],
      "colors": [
        "light_gray",
        "green",
        "blue"
      ],
      "divisions": 3,
      "diameter": 9.1,
      "highGround": true
    },
    {
      "id": 10,
      "x": 608,
      "y": 161,
      "zones": [
        "light_gray"
      ],
      "colors": [
        "light_gray"
      ],
      "divisions": 1,
      "diameter": 9.1
    },
    {
      "id": 11,
      "x": 698,
      "y": 205,
      "zones": [
        "light_gray",
        "cream"
      ],
      "colors": [
        "light_gray",
        "cream"
      ],
      "divisions": 2,
      "diameter": 9.1,
      "highGround": true
    },
    {
      "id": 12,
      "x": 826,
      "y": 158,
      "zones": [
        "dark_green"
      ],
      "colors": [
        "dark_green"
      ],
      "divisions": 1,
      "diameter": 9.1
    },
    {
      "id": 13,
      "x": 84,
      "y": 257,
      "zones": [
        "pink",
        "brown"
      ],
      "colors": [
        "pink",
        "brown"
      ],
      "divisions": 2,
      "diameter": 9.1,
      "highGround": true
    },
    {
      "id": 14,
      "x": 231,
      "y": 240,
      "zones": [
        "green",
        "pink",
        "brown"
      ],
      "colors": [
        "green",
        "pink",
        "brown"
      ],
      "divisions": 3,
      "diameter": 9.1
    },
    {
      "id": 15,
      "x": 369,
      "y": 259,
      "zones": [
        "green",
        "brown",
        "blue"
      ],
      "colors": [
        "green",
        "brown",
        "blue"
      ],
      "divisions": 3,
      "diameter": 9.1,
      "highGround": true
    },
    {
      "id": 16,
      "x": 488,
      "y": 256,
      "zones": [
        "blue"
      ],
      "colors": [
        "blue"
      ],
      "divisions": 1,
      "diameter": 9.1,
      "highGround": true
    },
    {
      "id": 17,
      "x": 607,
      "y": 256,
      "zones": [
        "blue",
        "cream"
      ],
      "colors": [
        "blue",
        "cream"
      ],
      "divisions": 2,
      "diameter": 9.1,
      "highGround": true
    },
    {
      "id": 18,
      "x": 821,
      "y": 265,
      "zones": [
        "dark_green"
      ],
      "colors": [
        "dark_green"
      ],
      "divisions": 1,
      "diameter": 9.1
    },
    {
      "id": 19,
      "x": 83,
      "y": 354,
      "zones": [
        "pink",
        "brown"
      ],
      "colors": [
        "pink",
        "brown"
      ],
      "divisions": 2,
      "diameter": 9.1
    },
    {
      "id": 20,
      "x": 178,
      "y": 314,
      "zones": [
        "pink",
        "brown"
      ],
      "colors": [
        "pink",
        "brown"
      ],
      "divisions": 2,
      "diameter": 9.1
    },
    {
      "id": 21,
      "x": 271,
      "y": 334,
      "zones": [
        "brown",
        "gold"
      ],
      "colors": [
        "brown",
        "gold"
      ],
      "divisions": 2,
      "diameter": 9.1
    },
    {
      "id": 22,
      "x": 369,
      "y": 364,
      "zones": [
        "blue",
        "gold"
      ],
      "colors": [
        "blue",
        "gold"
      ],
      "divisions": 2,
      "diameter": 9.1,
      "highGround": true
    },
    {
      "id": 23,
      "x": 463,
      "y": 337,
      "zones": [
        "blue",
        "gold"
      ],
      "colors": [
        "blue",
        "gold"
      ],
      "divisions": 2,
      "diameter": 9.1
    },
    {
      "id": 24,
      "x": 689,
      "y": 309,
      "zones": [
        "cream"
      ],
      "colors": [
        "cream"
      ],
      "divisions": 1,
      "diameter": 9.1,
      "highGround": true
    },
    {
      "id": 25,
      "x": 827,
      "y": 366,
      "zones": [
        "dark_green"
      ],
      "colors": [
        "dark_green"
      ],
      "divisions": 1,
      "diameter": 9.1
    },
    {
      "id": 26,
      "x": 113,
      "y": 444,
      "zones": [
        "pink",
        "gold"
      ],
      "colors": [
        "pink",
        "gold"
      ],
      "divisions": 2,
      "diameter": 9.1,
      "highGround": true
    },
    {
      "id": 27,
      "x": 633,
      "y": 400,
      "zones": [
        "cream"
      ],
      "colors": [
        "cream"
      ],
      "divisions": 1,
      "diameter": 9.1
    },
    {
      "id": 28,
      "x": 254,
      "y": 463,
      "zones": [
        "gold"
      ],
      "colors": [
        "gold"
      ],
      "divisions": 1,
      "diameter": 9.1,
      "highGround": true
    },
    {
      "id": 29,
      "x": 372,
      "y": 463,
      "zones": [
        "gold"
      ],
      "colors": [
        "gold"
      ],
      "divisions": 1,
      "diameter": 9.1,
      "highGround": true
    },
    {
      "id": 30,
      "x": 540,
      "y": 461,
      "zones": [
        "cream",
        "gold"
      ],
      "colors": [
        "cream",
        "gold"
      ],
      "divisions": 2,
      "diameter": 9.1
    },
    {
      "id": 31,
      "x": 814,
      "y": 455,
      "zones": [
        "dark_green"
      ],
      "colors": [
        "dark_green"
      ],
      "divisions": 1,
      "diameter": 9.1
    },
    {
      "id": 32,
      "x": 531,
      "y": 67,
      "zones": [
        "light_gray"
      ],
      "colors": [
        "light_gray"
      ],
      "divisions": 1,
      "diameter": 9.1
    }
  ],
  "edges": [
    [
      0,
      1
    ],
    [
      0,
      6
    ],
    [
      1,
      2
    ],
    [
      1,
      7
    ],
    [
      2,
      3
    ],
    [
      3,
      8
    ],
    [
      3,
      9
    ],
    [
      3,
      32
    ],
    [
      4,
      5
    ],
    [
      4,
      9
    ],
    [
      5,
      12
    ],
    [
      6,
      13
    ],
    [
      6,
      14
    ],
    [
      7,
      8
    ],
    [
      7,
      14
    ],
    [
      8,
      9
    ],
    [
      9,
      16
    ],
    [
      10,
      11
    ],
    [
      11,
      12
    ],
    [
      11,
      17
    ],
    [
      11,
      18
    ],
    [
      12,
      18
    ],
    [
      13,
      14
    ],
    [
      13,
      19
    ],
    [
      13,
      20
    ],
    [
      14,
      20
    ],
    [
      15,
      16
    ],
    [
      15,
      22
    ],
    [
      15,
      23
    ],
    [
      16,
      17
    ],
    [
      16,
      23
    ],
    [
      17,
      18
    ],
    [
      17,
      24
    ],
    [
      18,
      24
    ],
    [
      18,
      25
    ],
    [
      19,
      20
    ],
    [
      19,
      26
    ],
    [
      20,
      21
    ],
    [
      21,
      22
    ],
    [
      22,
      23
    ],
    [
      22,
      29
    ],
    [
      24,
      27
    ],
    [
      25,
      27
    ],
    [
      25,
      31
    ],
    [
      26,
      28
    ],
    [
      27,
      30
    ],
    [
      27,
      31
    ],
    [
      28,
      29
    ],
    [
      29,
      30
    ]
  ],
  "startNodes": [
    3,
    29
  ],
  "allStartNodes": [
    3,
    29,
    6,
    25
  ]
};
HEROES_DATA.push(...[
  {
    "id": "aquiles",
    "name": "Aquiles",
    "iconImg": "LAYOUT/ICONES DOS HEROIS/aquiles.png",
    "iconFallback": "⚔️",
    "hp": 18,
    "move": 2,
    "range": 1,
    "colorClass": "color-aquiles",
    "cardBack": "LAYOUT/VERSO DO BARALHO/aquiles_verso.png",
    "abilityCard": "LAYOUT/HABILIDADES/aquiles_habilidade.png",
    "passive": "Quando Pátroclo for derrotado, descarte 2 cartas aleatórias. Pelo resto da partida, adicione +2 ao valor de todos os ataques de Aquiles e, sempre que Aquiles vencer um combate, compre 1 carta.",
    "sidekick": {
      "name": "Pátroclo",
      "count": 1,
      "hp": 6,
      "range": 1,
      "iconImg": "LAYOUT/ICONES DOS HEROIS/patroclo.png",
      "iconFallback": "🛡️"
    },
    "cards": [
      {
        "name": "Brothers in Arms",
        "titlePt": "Irmãos de Armas",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "count": 3,
        "who": "ANY",
        "brm5key": "aquiles",
        "img": "BARALHOS/aquiles/BROTHER IN ARMS.PNG",
        "desc": "APÓS O COMBATE: Se Pátroclo não foi derrotado, ganhe 1 ação."
      },
      {
        "name": "Test for Weakness",
        "titlePt": "Teste de Fraqueza",
        "type": "ATAQUE",
        "val": 1,
        "boost": 3,
        "count": 3,
        "who": "ANY",
        "brm5key": "aquiles",
        "bonusAttack": {
          "name": "Relentless Assault",
          "titlePt": "Investida Implacável",
          "val": 3
        },
        "img": "BARALHOS/aquiles/TEST FOR WEAKNESS.PNG",
        "desc": "APÓS O COMBATE: INVESTIDA IMPLACÁVEL (Ataque Bônus de valor 3)."
      },
      {
        "name": "The Day of Your Doom",
        "titlePt": "O Dia da Sua Ruína",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "count": 2,
        "who": "SIDEKICK",
        "brm5key": "aquiles",
        "img": "BARALHOS/aquiles/THE DAY OF YOUT DOOM.PNG",
        "desc": "DURANTE O COMBATE: Você pode causar 2 de dano a Pátroclo. Se fizer isso, o valor deste ataque passa a ser 5."
      },
      {
        "name": "Battle Frenzy",
        "titlePt": "Frenesi de Batalha",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "count": 2,
        "who": "SIDEKICK",
        "brm5key": "aquiles",
        "img": "BARALHOS/aquiles/BATTLE FRENZY.PNG",
        "desc": "APÓS O COMBATE: Cause 2 de dano a ambos os lutadores envolvidos no combate."
      },
      {
        "name": "Achilles' Heel",
        "titlePt": "Calcanhar de Aquiles",
        "type": "DEFESA",
        "val": 4,
        "boost": 2,
        "count": 3,
        "who": "HERO",
        "brm5key": "aquiles",
        "img": "BARALHOS/aquiles/ACHILLES'HELL.PNG",
        "desc": "APÓS O COMBATE: Se você perdeu o combate, seu oponente ganha 1 ação."
      },
      {
        "name": "Under Achilles' Helm",
        "titlePt": "Sob o Elmo de Aquiles",
        "type": "DEFESA",
        "val": 2,
        "boost": 4,
        "count": 3,
        "who": "HERO",
        "brm5key": "aquiles",
        "img": "BARALHOS/aquiles/UNDER ACHILLES' HELM.PNG",
        "desc": "INSTANTÂNEO: Se Pátroclo não tiver sido derrotado, Aquiles pode trocar de espaço com ele. Se o fizer, Pátroclo agora é o defensor."
      },
      {
        "name": "Blessed by Hermes",
        "titlePt": "Bênção de Hermes",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "count": 2,
        "who": "ANY",
        "brm5key": "aquiles",
        "img": "BARALHOS/aquiles/BLESSED BY HERMES.PNG",
        "desc": "APÓS O COMBATE: Mova cada um dos seus combatentes em até 3 espaços. Eles podem se mover através de combatentes oponentes."
      },
      {
        "name": "Battle Hardened",
        "titlePt": "Batalha Endurecida",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "count": 2,
        "who": "ANY",
        "brm5key": "aquiles",
        "img": "BARALHOS/aquiles/BATTLE HARDENED.PNG",
        "desc": "APÓS O COMBATE: Escolha uma carta na sua pilha de descarte e devolva-a para a sua mão."
      },
      {
        "name": "Wily Fighting",
        "titlePt": "Combate Astuto",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "count": 2,
        "who": "ANY",
        "brm5key": "aquiles",
        "img": "BARALHOS/aquiles/WILY FIGHTING.PNG",
        "desc": "APÓS O COMBATE: Cause 1 de dano a cada lutador oponente adjacente ao seu lutador."
      },
      {
        "name": "Skirmish",
        "titlePt": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "count": 3,
        "who": "ANY",
        "isSkirmish": true,
        "brm5key": "aquiles",
        "img": "BARALHOS/aquiles/SKIRMISH.PNG",
        "desc": "APÓS O COMBATE: Se você venceu o combate, escolha um dos combatentes do combate e mova-o em até 2 espaços."
      },
      {
        "name": "Feint",
        "titlePt": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "count": 3,
        "who": "ANY",
        "isFeint": true,
        "brm5key": "aquiles",
        "img": "BARALHOS/aquiles/FEINT.PNG",
        "desc": "INSTANTÂNEO: Cancele todos os efeitos na carta do seu oponente."
      },
      {
        "name": "Spear Throw",
        "titlePt": "Arremesso de Lança",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "count": 2,
        "who": "HERO",
        "brm5key": "aquiles",
        "img": "BARALHOS/aquiles/SPEAR THROW.PNG",
        "desc": "Cause 2 de dano a um combatente oponente na zona de Aquiles."
      }
    ]
  },
  {
    "id": "maria_sangrenta",
    "name": "Bloody Mary",
    "iconImg": "LAYOUT/ICONES DOS HEROIS/bloody mary.png",
    "iconFallback": "🪞",
    "hp": 16,
    "move": 3,
    "range": 1,
    "colorClass": "color-maria-sangrenta",
    "cardBack": "LAYOUT/VERSO DO BARALHO/verso_bloodymary.png",
    "abilityCard": "LAYOUT/HABILIDADES/bloody mary_habilidade.png",
    "passive": "No início do seu turno, se você tiver exatamente 3 cartas na mão, ganhe 1 ação.",
    "sidekick": null,
    "cards": [
      {
        "name": "Bloody Requiem",
        "titlePt": "Réquiem Sangrento",
        "type": "ATAQUE",
        "val": 3,
        "boost": 4,
        "count": 3,
        "who": "HERO",
        "brm5key": "maria_sangrenta",
        "bonusAttack": {
          "name": "Bloody Reprise",
          "titlePt": "Reprise Sangrenta",
          "val": 0,
          "copyOpponentPrintedVal": true
        },
        "img": "BARALHOS/bloody mary/bloody requiem.png",
        "desc": "APÓS O COMBATE: REPRISE SANGRENTA (Ataque Bônus valor 0. DURANTE O COMBATE: Se o oponente jogou uma carta contra Réquiem Sangrento, o valor deste ataque é igual ao valor impresso daquela carta)."
      },
      {
        "name": "Speak Three Times",
        "titlePt": "Diga Três Vezes",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "count": 2,
        "who": "HERO",
        "brm5key": "maria_sangrenta",
        "img": "BARALHOS/bloody mary/speak three times.png",
        "desc": "DURANTE O COMBATE: Se esta for sua terceira ação neste turno, o valor desta carta é 7."
      },
      {
        "name": "Out of the Mirror",
        "titlePt": "Fora do Espelho",
        "type": "ATAQUE",
        "val": 1,
        "boost": 2,
        "count": 2,
        "who": "HERO",
        "brm5key": "maria_sangrenta",
        "img": "BARALHOS/bloody mary/out of the mirror.png",
        "desc": "DURANTE O COMBATE: Seu oponente descarta 1 carta aleatória. Adicione o valor de REFORÇO dela ao valor desta carta. APÓS O COMBATE: Se esta for sua terceira ação, compre 1 carta."
      },
      {
        "name": "Ghostly Touch",
        "titlePt": "Toque Espectral",
        "type": "ATAQUE",
        "val": 1,
        "boost": 2,
        "count": 2,
        "who": "HERO",
        "canBoostAtk": true,
        "brm5key": "maria_sangrenta",
        "img": "BARALHOS/bloody mary/ghostly touch.png",
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR este ataque. APÓS O COMBATE: Se esta for sua terceira ação neste turno, recupere 3 de vida."
      },
      {
        "name": "Jump Scare",
        "titlePt": "Susto Repentino",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "count": 2,
        "who": "HERO",
        "brm5key": "maria_sangrenta",
        "img": "BARALHOS/bloody mary/jump scare.png",
        "desc": "DURANTE O COMBATE: Se Bloody Mary não compartilhar zonas com o espaço onde começou este turno, o valor desta carta passa a ser 6."
      },
      {
        "name": "Mirror Image",
        "titlePt": "Imagem no Espelho",
        "type": "DEFESA",
        "val": 0,
        "boost": 2,
        "count": 2,
        "who": "HERO",
        "brm5key": "maria_sangrenta",
        "img": "BARALHOS/bloody mary/mirror image.png",
        "desc": "DURANTE O COMBATE: O valor desta carta é igual ao valor impresso da carta do seu oponente."
      },
      {
        "name": "Infinity Mirror",
        "titlePt": "Espelho Infinito",
        "type": "VERSATIL",
        "val": 4,
        "boost": 2,
        "count": 2,
        "who": "HERO",
        "brm5key": "maria_sangrenta",
        "img": "BARALHOS/bloody mary/infinity mirror.png",
        "desc": "APÓS O COMBATE: Escolha um dos combatentes envolvidos no combate e mova-o em até 4 espaços."
      },
      {
        "name": "Broken Glass",
        "titlePt": "Vidro Estilhaçado",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "count": 3,
        "who": "HERO",
        "brm5key": "maria_sangrenta",
        "img": "BARALHOS/bloody mary/broken glass.png",
        "desc": "DURANTE O COMBATE: Você pode aumentar ou diminuir o valor desta carta em 1. APÓS O COMBATE: Se o valor desta carta for igual ao da carta do seu oponente, compre 1 carta e o lutador oponente sofre 2 de dano."
      },
      {
        "name": "Trick of the Light",
        "titlePt": "Truque da Luz",
        "type": "VERSATIL",
        "val": 2,
        "boost": 3,
        "count": 3,
        "who": "HERO",
        "brm5key": "maria_sangrenta",
        "img": "BARALHOS/bloody mary/trick of the light.png",
        "desc": "APÓS O COMBATE: Você pode colocar Bloody Mary em um espaço vazio adjacente ao lutador oposto."
      },
      {
        "name": "Evade",
        "titlePt": "Esquiva",
        "type": "DEFESA",
        "val": 3,
        "boost": 1,
        "count": 3,
        "who": "HERO",
        "draw": 1,
        "brm5key": "maria_sangrenta",
        "img": "BARALHOS/bloody mary/evade.png",
        "desc": "APÓS O COMBATE: Compre 1 carta."
      },
      {
        "name": "Feint",
        "titlePt": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "count": 2,
        "who": "HERO",
        "isFeint": true,
        "brm5key": "maria_sangrenta",
        "img": "BARALHOS/bloody mary/feint.png",
        "desc": "IMEDIATAMENTE: Cancele todos os efeitos na carta do seu oponente."
      },
      {
        "name": "Closer Than She Appears",
        "titlePt": "Mais Perto do Que Parece",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "count": 2,
        "who": "HERO",
        "brm5key": "maria_sangrenta",
        "img": "BARALHOS/bloody mary/closer than she appears.png",
        "desc": "Mova Bloody Mary em até 1 espaço. Compre 1 carta. Ganhe 1 ação."
      },
      {
        "name": "Stolen Memories",
        "titlePt": "Memórias Roubadas",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "count": 2,
        "who": "HERO",
        "brm5key": "maria_sangrenta",
        "img": "BARALHOS/bloody mary/stolen memories.png",
        "desc": "Veja a mão de um oponente e escolha 1 carta. Seu oponente pode descartá-la. Caso não descarte, o herói dele sofre dano igual ao valor de REFORÇO dessa carta."
      }
    ]
  },
  {
    "id": "sun_wukong",
    "name": "Sun Wukong",
    "iconImg": "LAYOUT/ICONES DOS HEROIS/sun wukong.png",
    "iconFallback": "🐒",
    "hp": 17,
    "move": 2,
    "range": 1,
    "colorClass": "color-sun-wukong",
    "cardBack": "LAYOUT/VERSO DO BARALHO/sunwukong_verso.png",
    "abilityCard": "LAYOUT/HABILIDADES/sun wukong_habilidade.png",
    "passive": "Você começa a partida sem nenhum Clone no tabuleiro. No início do seu turno, você pode sofrer 1 de dano para invocar um Clone em um espaço vazio adjacente a Sun Wukong. (Qualquer carta do seu baralho pode ser jogada por Sun Wukong ou por um Clone.)",
    "sidekick": {
      "name": "Clones",
      "count": 3,
      "hp": 1,
      "range": 1,
      "startsOffBoard": true,
      "iconImg": "LAYOUT/ICONES DOS HEROIS/sun wukong clone.png",
      "iconFallback": "🐵"
    },
    "cards": [
      {
        "name": "Ox Form",
        "titlePt": "Forma de Boi",
        "type": "ATAQUE",
        "val": 7,
        "boost": 2,
        "count": 2,
        "who": "ANY",
        "uncancellable": true,
        "wukongForm": "ox",
        "brm5key": "sun_wukong",
        "img": "BARALHOS/sun wukong/forma de boi.png",
        "desc": "Os efeitos desta carta não podem ser cancelados. DURANTE O COMBATE: Se o seu oponente jogou uma carta, ele pode REFORÇÁ-LA."
      },
      {
        "name": "Taunting Laughter",
        "titlePt": "Risos Zombeteiros",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "count": 3,
        "who": "ANY",
        "brm5key": "sun_wukong",
        "img": "BARALHOS/sun wukong/risos zombeteiros.png",
        "desc": "INSTANTÂNEO: Seu oponente pode descartar 1 carta da mão. Se não o fizer, ignore o valor da carta dele."
      },
      {
        "name": "Infinite Strikes",
        "titlePt": "Golpes Infinitos",
        "type": "ATAQUE",
        "val": 2,
        "boost": 2,
        "count": 3,
        "who": "ANY",
        "brm5key": "sun_wukong",
        "img": "BARALHOS/sun wukong/golpes infinitos.png",
        "desc": "DURANTE O COMBATE: Para cada outro combatente aliado adjacente ao combatente oponente, aumente o valor desta carta em +1. APÓS O COMBATE: Ganhe 1 ação."
      },
      {
        "name": "Ruyi Jingu Bang",
        "titlePt": "Ruyi Jingu Bang",
        "type": "ATAQUE",
        "val": 0,
        "boost": 3,
        "count": 3,
        "who": "ANY",
        "brm5key": "sun_wukong",
        "bonusAttack": {
          "name": "Tricked You",
          "titlePt": "Você Foi Enganado",
          "val": 4,
          "requiresOpponentDefense": true
        },
        "img": "BARALHOS/sun wukong/ruyi jingo bang.png",
        "desc": "APÓS O COMBATE: Se seu oponente jogou uma carta de defesa, VOCÊ FOI ENGANADO (Ataque Bônus de valor 4)."
      },
      {
        "name": "Tortoise Form",
        "titlePt": "Forma de Tartaruga",
        "type": "DEFESA",
        "val": 5,
        "boost": 2,
        "count": 2,
        "who": "ANY",
        "wukongForm": "tortoise",
        "brm5key": "sun_wukong",
        "img": "BARALHOS/sun wukong/forma de tartaruga.png",
        "desc": "DURANTE O COMBATE: Seu oponente pode REFORÇAR o ataque dele."
      },
      {
        "name": "Golden Chain Mail",
        "titlePt": "Cota de Malha Dourada",
        "type": "DEFESA",
        "val": 4,
        "boost": 2,
        "count": 2,
        "who": "ANY",
        "brm5key": "sun_wukong",
        "img": "BARALHOS/sun wukong/cota de malha dourada.png",
        "desc": "DURANTE O COMBATE: Qualquer dano de combate que você sofreria é causado ao lutador oponente em vez disso."
      },
      {
        "name": "Bewilderment",
        "titlePt": "Duplicidade",
        "type": "DEFESA",
        "val": 0,
        "boost": 2,
        "count": 2,
        "who": "ANY",
        "isBewildermentNew": true,
        "brm5key": "sun_wukong",
        "img": "BARALHOS/sun wukong/duplicidade.png",
        "desc": "DURANTE O COMBATE: Previna todo o dano deste combate. APÓS O COMBATE: Você pode posicionar seu lutador em qualquer espaço."
      },
      {
        "name": "Sly Monkey",
        "titlePt": "Macaco Astuto",
        "type": "VERSATIL",
        "val": 2,
        "boost": 3,
        "count": 4,
        "who": "ANY",
        "brm5key": "sun_wukong",
        "img": "BARALHOS/sun wukong/macaco astuto.png",
        "desc": "APÓS O COMBATE: Se Sun Wukong jogou esta carta, invoque um Clone no espaço de Sun Wukong e, em seguida, coloque Sun Wukong em um espaço na zona dele."
      },
      {
        "name": "72 Transformations",
        "titlePt": "72 Transformações",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "count": 3,
        "who": "ANY",
        "brm5key": "sun_wukong",
        "img": "BARALHOS/sun wukong/72 transformações.png",
        "desc": "APÓS O COMBATE: Pegue uma Forma de Boi, Forma de Tartaruga ou Forma de Fênix da sua pilha de descarte e retorne-a para a sua mão."
      },
      {
        "name": "Wily Fighting",
        "titlePt": "Luta Astuta",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "count": 3,
        "who": "ANY",
        "brm5key": "sun_wukong",
        "img": "BARALHOS/sun wukong/luta astuta.png",
        "desc": "APÓS O COMBATE: Cause 1 ponto de dano a cada lutador oponente adjacente ao seu lutador."
      },
      {
        "name": "Fiery Eyes That See",
        "titlePt": "Olhos Ardentes Que Veem",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "count": 2,
        "who": "ANY",
        "brm5key": "sun_wukong",
        "img": "BARALHOS/sun wukong/olhos ardentes que veem.png",
        "desc": "Olhe a mão de um oponente e escolha uma carta. Coloque essa carta no fundo do baralho dele. Cada um de vocês compra 1 carta."
      },
      {
        "name": "Phoenix Form",
        "titlePt": "Forma de Fênix",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "count": 1,
        "who": "ANY",
        "wukongForm": "phoenix",
        "brm5key": "sun_wukong",
        "img": "BARALHOS/sun wukong/FORMA DE FENIX.png",
        "desc": "Sun Wukong recupera 1 ponto de vida para cada Clone no tabuleiro."
      }
    ]
  },
  {
    "id": "yennenga",
    "name": "Yennenga",
    "iconImg": "LAYOUT/ICONES DOS HEROIS/yennenga.png",
    "iconFallback": "🏹",
    "hp": 15,
    "move": 2,
    "range": 2,
    "colorClass": "color-yennenga",
    "cardBack": "LAYOUT/VERSO DO BARALHO/yennenga_verso.png",
    "abilityCard": "LAYOUT/HABILIDADES/yennenga_habilidade.png",
    "passive": "Sempre que Yennenga sofrer dano, você pode atribuir qualquer parte desse dano a uma ou mais Arqueiras na zona dela (não podendo atribuir mais dano do que os pontos de vida restantes de cada Arqueira).",
    "sidekick": {
      "name": "Arqueiras",
      "count": 2,
      "hp": 2,
      "range": 2,
      "iconImg": "LAYOUT/ICONES DOS HEROIS/arqueiro ajudante yennenga.png",
      "iconFallback": "🎯"
    },
    "cards": [
      {
        "name": "Rain of Arrows",
        "titlePt": "Chuva de Flechas",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "count": 3,
        "who": "HERO",
        "brm5key": "yennenga",
        "bonusAttack": {
          "name": "Volley",
          "titlePt": "Projétil",
          "val": 3
        },
        "img": "BARALHOS/yennenga/rain of arrows.png",
        "desc": "APÓS O COMBATE: PROJÉTIL (Ataque Bônus de valor 3)."
      },
      {
        "name": "Surprise Volley",
        "titlePt": "Voleio Surpresa",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "count": 3,
        "who": "ANY",
        "brm5key": "yennenga",
        "img": "BARALHOS/yennenga/voleio surpresa.png",
        "desc": "INSTANTÂNEO: Você pode retornar um Arqueiro derrotado para um espaço na zona do lutador oponente. Se fizer isso, esse Arqueiro passa a ser o atacante. Caso contrário, ganhe 1 ação."
      },
      {
        "name": "Pin the Prey",
        "titlePt": "Prende a Presa",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "count": 2,
        "who": "SIDEKICK",
        "brm5key": "yennenga",
        "img": "BARALHOS/yennenga/prende a presa.png",
        "desc": "APÓS O COMBATE: Mova o lutador adversário até 4 espaços. Seu oponente descarta 1 carta."
      },
      {
        "name": "Shield Formation",
        "titlePt": "Escudo Protetor",
        "type": "DEFESA",
        "val": 3,
        "boost": 3,
        "count": 2,
        "who": "HERO",
        "brm5key": "yennenga",
        "img": "BARALHOS/yennenga/escudo protetor.png",
        "desc": "INSTANTÂNEO: Seu oponente pode descartar uma carta. Se não o fizer, retorne um Arqueiro derrotado para um espaço na zona de Yennenga."
      },
      {
        "name": "Stallion Charge",
        "titlePt": "Carga do Garanhão",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "count": 3,
        "who": "HERO",
        "brm5key": "yennenga",
        "img": "BARALHOS/yennenga/carga do garanhão.png",
        "desc": "APÓS O COMBATE: Mova Yennenga até 5 espaços. Ela pode atravessar lutadores oponentes. Em seguida, cause 1 ponto de dano a cada lutador oponente que ela atravessou."
      },
      {
        "name": "Jaws of the Beast",
        "titlePt": "Passos da Besta",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "count": 3,
        "who": "HERO",
        "brm5key": "yennenga",
        "img": "BARALHOS/yennenga/passos da besta.png",
        "desc": "DURANTE O COMBATE: Para cada zona em que o lutador oponente estiver, aumente o valor desta carta em +1."
      },
      {
        "name": "Point Blank",
        "titlePt": "Ponto Certo",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "count": 3,
        "who": "HERO",
        "brm5key": "yennenga",
        "img": "BARALHOS/yennenga/ponto certo.png",
        "desc": "APÓS O COMBATE: Se o lutador oponente estiver adjacente a Yennenga, cause-lhe 2 pontos de dano."
      },
      {
        "name": "Divide and Conquer",
        "titlePt": "Dividir e Conquistar",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "count": 2,
        "who": "SIDEKICK",
        "brm5key": "yennenga",
        "img": "BARALHOS/yennenga/divida e conquiste.png",
        "desc": "DURANTE O COMBATE: Se o seu lutador não estiver na zona de Yennenga, o valor desta carta será 4."
      },
      {
        "name": "Momentous Shift",
        "titlePt": "Impulso de Movimento",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "count": 3,
        "who": "ANY",
        "isMomentous": true,
        "brm5key": "yennenga",
        "img": "BARALHOS/yennenga/impulso de movimento.png",
        "desc": "DURANTE O COMBATE: Se o seu lutador começou este turno em um espaço diferente, o valor desta carta é 5."
      },
      {
        "name": "Skirmish",
        "titlePt": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 2,
        "count": 2,
        "who": "ANY",
        "isSkirmish": true,
        "brm5key": "yennenga",
        "img": "BARALHOS/yennenga/escaramuça.png",
        "desc": "APÓS O COMBATE: Se você venceu o combate, escolha um dos lutadores envolvidos e mova-o até 2 espaços."
      },
      {
        "name": "Master of the Hunt",
        "titlePt": "Mestra da Caça",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "count": 2,
        "who": "HERO",
        "brm5key": "yennenga",
        "img": "BARALHOS/yennenga/master of the hunt.png",
        "desc": "Ganhe 2 ações."
      },
      {
        "name": "One With the Land",
        "titlePt": "Um Com a Terra",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "count": 2,
        "who": "HERO",
        "brm5key": "yennenga",
        "img": "BARALHOS/yennenga/um com a terra.png",
        "desc": "Mova cada um de seus lutadores até 2 espaços. Cada um de seus lutadores recupera 1 ponto de vida. Compre 1 carta."
      }
    ]
  }
]);

// ============================================================================
// BETA 6.0 — HOUDINI × O GÊNIO & MINA DO REI SALOMÃO (18 HERÓIS / 9 ARENAS)
// ============================================================================
ARENAS_DATA.mina_rei_salomao = {
  id: 'mina_rei_salomao',
  name: 'Mina do Rei Salomão',
  subtitle: 'Caverna Ancestral — 6 Passagens Secretas',
  image: 'LAYOUT/MAPAS/mina do rei salomão.png',
  bgImage: 'LAYOUT/MAPAS/fundo_mina do rei salomão.png',
  handArenaImage: 'LAYOUT/MAPAS/handarena/minadoreisalomao_handarena.png',
  width: 900,
  height: 520,
  calibrationVersion: 2,
  calibrated: true,
  ready: true,
  secretPassages: [0, 1, 4, 5, 17, 25],
  mechanic: {
    id: 'secret_passages',
    label: 'Passagens Secretas (6 Túneis)',
    description: 'Espaços marcados com fechadura são adjacentes entre si para movimento (1 passo), permitindo cruzar a mina rapidamente — mas não contam como adjacentes para ataques corpo a corpo.'
  },
  nodes: [
    { id: 0,  x: 79,  y: 97,  zones: ['gold'],                    colors: ['gold'],                    divisions: 1, diameter: 9.0, secretPassage: true },
    { id: 1,  x: 175, y: 72,  zones: ['gold'],                    colors: ['gold'],                    divisions: 1, diameter: 9.0, secretPassage: true },
    { id: 2,  x: 130, y: 183, zones: ['gold'],                    colors: ['gold'],                    divisions: 1, diameter: 9.0 },
    { id: 3,  x: 237, y: 187, zones: ['gold'],                    colors: ['gold'],                    divisions: 1, diameter: 9.0 },
    { id: 4,  x: 100, y: 280, zones: ['gold', 'brown'],           colors: ['gold', 'brown'],           divisions: 2, diameter: 9.0, secretPassage: true },
    { id: 5,  x: 79,  y: 421, zones: ['brown'],                   colors: ['brown'],                   divisions: 1, diameter: 9.0, secretPassage: true },
    { id: 6,  x: 153, y: 363, zones: ['brown'],                   colors: ['brown'],                   divisions: 1, diameter: 9.0 },
    { id: 7,  x: 230, y: 306, zones: ['brown', 'blue'],           colors: ['brown', 'blue'],           divisions: 2, diameter: 9.0 },
    { id: 8,  x: 224, y: 434, zones: ['brown', 'blue'],           colors: ['brown', 'blue'],           divisions: 2, diameter: 9.0 },
    { id: 9,  x: 291, y: 81,  zones: ['gold', 'cream', 'red'],    colors: ['gold', 'cream', 'red'],    divisions: 3, diameter: 9.0 },
    { id: 10, x: 361, y: 157, zones: ['cream', 'red'],            colors: ['cream', 'red'],            divisions: 2, diameter: 9.0 },
    { id: 11, x: 455, y: 85,  zones: ['cream', 'red'],            colors: ['cream', 'red'],            divisions: 2, diameter: 9.0 },
    { id: 12, x: 450, y: 194, zones: ['red', 'blue'],             colors: ['red', 'blue'],             divisions: 2, diameter: 9.0 },
    { id: 13, x: 344, y: 281, zones: ['brown', 'red', 'blue'],    colors: ['brown', 'red', 'blue'],    divisions: 3, diameter: 9.0 },
    { id: 14, x: 346, y: 397, zones: ['brown', 'blue'],           colors: ['brown', 'blue'],           divisions: 2, diameter: 9.0 },
    { id: 15, x: 439, y: 319, zones: ['red', 'blue'],             colors: ['red', 'blue'],             divisions: 2, diameter: 9.0 },
    { id: 16, x: 435, y: 450, zones: ['blue'],                    colors: ['blue'],                    divisions: 1, diameter: 9.0 },
    { id: 17, x: 546, y: 196, zones: ['red'],                     colors: ['red'],                     divisions: 1, diameter: 9.0, secretPassage: true },
    { id: 18, x: 548, y: 335, zones: ['blue'],                    colors: ['blue'],                    divisions: 1, diameter: 9.0 },
    { id: 19, x: 558, y: 445, zones: ['blue'],                    colors: ['blue'],                    divisions: 1, diameter: 9.0 },
    { id: 20, x: 573, y: 95,  zones: ['cream', 'dark_gray'],      colors: ['cream', 'dark_gray'],      divisions: 2, diameter: 9.0 },
    { id: 21, x: 699, y: 80,  zones: ['cream', 'dark_gray'],      colors: ['cream', 'dark_gray'],      divisions: 2, diameter: 9.0 },
    { id: 22, x: 808, y: 83,  zones: ['cream', 'dark_gray'],      colors: ['cream', 'dark_gray'],      divisions: 2, diameter: 9.0 },
    { id: 23, x: 702, y: 194, zones: ['dark_gray', 'green'],      colors: ['dark_gray', 'green'],      divisions: 2, diameter: 9.0 },
    { id: 24, x: 823, y: 202, zones: ['dark_gray', 'green'],      colors: ['dark_gray', 'green'],      divisions: 2, diameter: 9.0 },
    { id: 25, x: 677, y: 330, zones: ['blue', 'green'],           colors: ['blue', 'green'],           divisions: 2, diameter: 9.0, secretPassage: true },
    { id: 26, x: 813, y: 332, zones: ['dark_gray', 'green'],      colors: ['dark_gray', 'green'],      divisions: 2, diameter: 9.0 },
    { id: 27, x: 702, y: 439, zones: ['blue', 'green'],           colors: ['blue', 'green'],           divisions: 2, diameter: 9.0 },
    { id: 28, x: 815, y: 445, zones: ['green'],                   colors: ['green'],                   divisions: 1, diameter: 9.0 }
  ],
  edges: [
    [0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [2, 4], [3, 9],
    [4, 5], [4, 6], [4, 7], [5, 6], [5, 8], [6, 7], [6, 8], [7, 8], [8, 14],
    [9, 10], [10, 11], [10, 12], [11, 12], [11, 17], [12, 13], [12, 17], [12, 18],
    [13, 14], [13, 15], [14, 15], [14, 16], [15, 16], [16, 19], [17, 20], [18, 19],
    [20, 21], [21, 22], [21, 23], [22, 23], [22, 24], [23, 24], [24, 26],
    [25, 26], [25, 27], [26, 27], [26, 28], [27, 28]
  ],
  startNodes: [6, 22],
  allStartNodes: [6, 22]
};

HEROES_DATA.push(
  {
    id: 'houdini',
    name: 'Houdini',
    iconImg: 'LAYOUT/ICONES DOS HEROIS/houdini.png',
    iconFallback: '🎩',
    hp: 14,
    move: 2,
    range: 1,
    colorClass: 'color-houdini',
    cardBack: 'LAYOUT/VERSO DO BARALHO/houdini_verso.png',
    abilityCard: HABILIDADES_ARTS.houdini,
    passive: 'ARTISTA DA FUGA: Quando você realizar a ação de manobra e usar REFORÇO, você pode colocar Houdini em qualquer espaço em vez de movê-lo. (Isso não conta como movimento.)',
    sidekick: {
      name: 'Bess',
      count: 1,
      hp: 5,
      range: 1,
      iconImg: 'LAYOUT/ICONES DOS HEROIS/bess.png',
      iconFallback: '🎭'
    },
    cards: [
      {
        name: 'A Magician Never Reveals His Secrets',
        titlePt: 'Um Mágico Nunca Revela Seus Segredos',
        type: 'ESQUEMA',
        val: 0,
        boost: 4,
        count: 1,
        who: 'HERO',
        brm6key: 'houdini',
        img: 'BARALHOS/houdini/a magician never reveals his secrets.png',
        desc: 'Compre 2 cartas. Ganhe 1 ação. Se um efeito permitir que um oponente olhe a sua mão, você pode revelar esta carta e cancelar aquele efeito.'
      },
      {
        name: 'All Part of the Show',
        titlePt: 'Parte do Espetáculo',
        type: 'DEFESA',
        val: 2,
        boost: 2,
        boostEffect: 'HEAL_HOUDINI_2',
        boostDesc: 'REFORÇO: Houdini recupera 2 de vida.',
        uncancellable: true,
        count: 2,
        who: 'ANY',
        brm6key: 'houdini',
        img: 'BARALHOS/houdini/all part of the show.png',
        desc: 'REFORÇO: Houdini recupera 2 de vida. Os efeitos desta carta não podem ser cancelados. APÓS O COMBATE: Se o seu lutador foi derrotado, defina a vida dele como 4 em vez disso e coloque-o em qualquer espaço.'
      },
      {
        name: 'An Illusion of My Own Design',
        titlePt: 'Uma Ilusão do Meu Próprio Desenho',
        type: 'ATAQUE',
        val: 4,
        boost: 1,
        count: 2,
        who: 'HERO',
        brm6key: 'houdini',
        img: 'BARALHOS/houdini/an illusion of my own desing.png',
        desc: 'INSTANTÂNEO: Seu oponente pode REFORÇAR a carta dele. DURANTE O COMBATE: Você pode REFORÇAR esta carta.'
      },
      {
        name: 'And the Beautiful Bess!',
        titlePt: 'E a Bela Bess!',
        type: 'VERSATIL',
        val: 3,
        boost: 1,
        boostEffect: 'GAIN_ACTION_ON_TURN',
        boostDesc: 'REFORÇO: Se for o seu turno, ganhe 1 ação.',
        count: 2,
        who: 'SIDEKICK',
        brm6key: 'houdini',
        img: 'BARALHOS/houdini/and the beatiful bess.png',
        desc: 'REFORÇO: Se for o seu turno, ganhe 1 ação. Se você descartar esta carta como resultado de um efeito de um oponente, compre 1 carta.'
      },
      {
        name: 'Flourish',
        titlePt: 'Floreio',
        type: 'ATAQUE',
        val: 3,
        boost: 2,
        boostEffect: 'DRAW_1',
        boostDesc: 'REFORÇO: Compre 1 carta.',
        count: 4,
        who: 'ANY',
        brm6key: 'houdini',
        img: 'BARALHOS/houdini/flourish.png',
        desc: 'REFORÇO: Compre 1 carta. DURANTE O COMBATE: Você pode REFORÇAR esta carta.'
      },
      {
        name: 'For My Next Trick',
        titlePt: 'Para o Meu Próximo Truque',
        type: 'ATAQUE',
        val: 2,
        boost: 2,
        count: 2,
        who: 'ANY',
        brm6key: 'houdini',
        img: 'BARALHOS/houdini/for my next trick.png',
        desc: 'APÓS O COMBATE: Mova um dos seus lutadores em até 1 espaço. Compre 1 carta. Ganhe 1 ação.'
      },
      {
        name: 'Grand Escape',
        titlePt: 'A Grande Fuga',
        type: 'DEFESA',
        val: 2,
        boost: 3,
        count: 3,
        who: 'HERO',
        brm6key: 'houdini',
        img: 'BARALHOS/houdini/grand escape.png',
        desc: 'DURANTE O COMBATE: Você pode REFORÇAR esta carta. APÓS O COMBATE: Se você venceu o combate, coloque o seu lutador em qualquer espaço.'
      },
      {
        name: 'Misdirection',
        titlePt: 'Desvio de Atenção',
        type: 'VERSATIL',
        val: 2,
        boost: 1,
        boostEffect: 'DEAL_2_ANY',
        boostDesc: 'REFORÇO: Cause 2 de dano a qualquer lutador.',
        isFeint: true,
        count: 3,
        who: 'ANY',
        brm6key: 'houdini',
        img: 'BARALHOS/houdini/misdirection.png',
        desc: 'REFORÇO: Cause 2 de dano a qualquer lutador. INSTANTÂNEO: Cancele todos os efeitos na carta do seu oponente.'
      },
      {
        name: 'Set the Stage',
        titlePt: 'Preparar o Palco',
        type: 'ESQUEMA',
        val: 0,
        boost: 2,
        boostEffect: 'LOOK_DISCARD_OPP',
        boostDesc: 'REFORÇO: Olhe a mão de um oponente e escolha uma carta para ele descartar.',
        count: 2,
        who: 'SIDEKICK',
        brm6key: 'houdini',
        img: 'BARALHOS/houdini/set the stage.png',
        desc: 'REFORÇO: Olhe a mão de um oponente e escolha uma carta para ele descartar. Compre 3 cartas. Em seguida, coloque uma carta da sua mão no topo do seu baralho.'
      },
      {
        name: 'Sleight of Hand',
        titlePt: 'Prestidigitação',
        type: 'ATAQUE',
        val: 1,
        boost: 3,
        boostEffect: 'DRAW_1',
        boostDesc: 'REFORÇO: Compre 1 carta.',
        count: 2,
        who: 'ANY',
        brm6key: 'houdini',
        img: 'BARALHOS/houdini/sleight of hand.png',
        desc: 'REFORÇO: Compre 1 carta. INSTANTÂNEO: Você pode retornar esta carta para a sua mão e escolher uma carta diferente para jogar. Resolva todos os efeitos desta carta como o normal.'
      },
      {
        name: 'Smoke and Mirrors',
        titlePt: 'Fumaça e Espelhos',
        type: 'VERSATIL',
        val: 3,
        boost: 1,
        count: 2,
        who: 'ANY',
        brm6key: 'houdini',
        img: 'BARALHOS/houdini/smoke and mirrors.png',
        desc: 'INSTANTÂNEO: Houdini e Bess podem trocar de espaço. Se o fizerem, seu outro lutador agora está no combate.'
      },
      {
        name: 'The Big Reveal',
        titlePt: 'A Grande Revelação',
        type: 'ATAQUE',
        val: 2,
        boost: 3,
        count: 2,
        who: 'HERO',
        brm6key: 'houdini',
        img: 'BARALHOS/houdini/the big reveal.png',
        desc: 'DURANTE O COMBATE: Você pode REFORÇAR esta carta duas vezes. APÓS O COMBATE: Retorne para sua mão uma das cartas que você usou para REFORÇAR.'
      },
      {
        name: 'Vanishing Act',
        titlePt: 'Ato de Desaparecimento',
        type: 'VERSATIL',
        val: 2,
        boost: 2,
        count: 3,
        who: 'HERO',
        brm6key: 'houdini',
        img: 'BARALHOS/houdini/vanishing act.png',
        desc: 'APÓS O COMBATE: Escolha um dos lutadores no combate e mova-o em até 3 espaços. Ele pode se mover através de lutadores adversários.'
      }
    ]
  },
  {
    id: 'genio',
    name: 'O Gênio',
    iconImg: 'LAYOUT/ICONES DOS HEROIS/genio.png',
    iconFallback: '🧞',
    hp: 16,
    move: 3,
    range: 2,
    colorClass: 'color-genio',
    cardBack: 'LAYOUT/VERSO DO BARALHO/genio_verso.png',
    abilityCard: HABILIDADES_ARTS.genio,
    passive: 'PODER INFINITO: No início do seu turno, você pode descartar 1 carta para ganhar 1 ação.',
    sidekick: null,
    cards: [
      {
        name: 'Back in the Lamp',
        titlePt: 'De Volta à Lâmpada',
        type: 'DEFESA',
        val: 0,
        boost: 1,
        count: 3,
        who: 'HERO',
        brm6key: 'genio',
        img: 'BARALHOS/genio/back in the lamp.png',
        desc: 'INSTANTÂNEO: O Gênio recupera 4 pontos de vida.'
      },
      {
        name: 'Careful What You Wish For',
        titlePt: 'Cuidado Com o Que Deseja',
        type: 'ATAQUE',
        val: 4,
        boost: 2,
        count: 3,
        who: 'HERO',
        brm6key: 'genio',
        img: 'BARALHOS/genio/careful what you wish for.png',
        desc: 'APÓS O COMBATE: Se você perdeu o combate, cause 1 de dano a um lutador oponente adjacente.'
      },
      {
        name: 'Feint',
        titlePt: 'Finta',
        type: 'VERSATIL',
        val: 2,
        boost: 1,
        isFeint: true,
        count: 3,
        who: 'HERO',
        brm6key: 'genio',
        img: 'BARALHOS/genio/feint.png',
        desc: 'INSTANTÂNEO: Cancele todos os efeitos na carta de seu oponente.'
      },
      {
        name: 'I Am Freed',
        titlePt: 'Eu Estou Livre',
        type: 'ATAQUE',
        val: 3,
        boost: 2,
        count: 2,
        who: 'HERO',
        brm6key: 'genio',
        img: 'BARALHOS/genio/i am freed.png',
        desc: 'APÓS O COMBATE: Coloque o Gênio em qualquer espaço vazio. Em seguida, cause 1 de dano a cada lutador adjacente.'
      },
      {
        name: 'I Grant You Death',
        titlePt: 'Eu Te Concedo... A Morte',
        type: 'VERSATIL',
        val: 2,
        boost: 1,
        count: 3,
        who: 'HERO',
        brm6key: 'genio',
        img: 'BARALHOS/genio/i grant you death.png',
        desc: 'APÓS O COMBATE: Você pode causar 1 de dano a um lutador adjacente.'
      },
      {
        name: "I've Made Sultans Out of Less",
        titlePt: 'Faço Sultões de Menos',
        type: 'VERSATIL',
        val: 2,
        boost: 1,
        count: 2,
        who: 'HERO',
        brm6key: 'genio',
        img: "BARALHOS/genio/i've made sultans out of less.png",
        desc: 'APÓS O COMBATE: Olhe a mão de seu oponente e escolha uma carta para que ele descarte.'
      },
      {
        name: 'Imprisoned Wrath',
        titlePt: 'Ira Aprisionada',
        type: 'ATAQUE',
        val: 3,
        boost: 1,
        count: 2,
        who: 'HERO',
        brm6key: 'genio',
        img: 'BARALHOS/genio/imprisoned whath.png',
        desc: 'APÓS O COMBATE: Você pode descartar 2 cartas para causar 2 de dano a um lutador oponente adjacente.'
      },
      {
        name: "Prisoner's Torment",
        titlePt: 'Tormento do Prisioneiro',
        type: 'DEFESA',
        val: 1,
        boost: 2,
        count: 2,
        who: 'HERO',
        brm6key: 'genio',
        img: "BARALHOS/genio/prisoner's torment.png",
        desc: 'APÓS O COMBATE: Compre cartas iguais à quantidade de dano de combate que você sofreu.'
      },
      {
        name: 'This Is No Parlor Trick',
        titlePt: 'Isso Não É Truque de Salão',
        type: 'VERSATIL',
        val: 1,
        boost: 2,
        count: 2,
        who: 'HERO',
        brm6key: 'genio',
        img: 'BARALHOS/genio/this is no parlor trick.png',
        desc: 'DURANTE O COMBATE: O valor da carta do seu oponente é igual ao valor de REFORÇO dela.'
      },
      {
        name: 'Three Wishes',
        titlePt: 'Três Desejos',
        type: 'ESQUEMA',
        val: 0,
        boost: 3,
        count: 3,
        who: 'HERO',
        brm6key: 'genio',
        img: 'BARALHOS/genio/three wishes.png',
        desc: 'Ganhe 1 ação e escolha um efeito: ► Compre 5 cartas. ► Pelo restante do seu turno, os valores das suas cartas são 4 e não podem ser alterados. ► Cada oponente descarta 2 cartas.'
      },
      {
        name: 'Wishing for More Wishes',
        titlePt: 'Desejando Mais Desejos',
        type: 'VERSATIL',
        val: 3,
        boost: 2,
        count: 3,
        who: 'HERO',
        brm6key: 'genio',
        img: 'BARALHOS/genio/wishing for more wishes.png',
        desc: 'APÓS O COMBATE: Seu oponente compra 1 carta. Compre 3 cartas.'
      },
      {
        name: 'Your Wish Is My Command',
        titlePt: 'O Seu Desejo É Uma Ordem',
        type: 'ATAQUE',
        val: 3,
        boost: 1,
        count: 2,
        who: 'HERO',
        brm6key: 'genio',
        img: 'BARALHOS/genio/your wish is my command.png',
        desc: 'APÓS O COMBATE: Se você venceu o combate, você pode descartar 2 cartas para ganhar 1 ação.'
      }
    ]
  }
);

// ============================================================================
// BETA 7.0 — TALES TO AMAZE: POINT PLEASANT & MCMINNVILLE (10ª E 11ª ARENAS)
// ============================================================================
ARENAS_DATA.point_pleasant = {
  id: 'point_pleasant',
  name: 'Point Pleasant',
  subtitle: 'Cidade Noturna das Pontes — 42 Espaços & 7 Zonas',
  image: 'LAYOUT/MAPAS/point pleasant.png',
  bgImage: 'LAYOUT/MAPAS/point pleasant_fundo.png',
  handArenaImage: 'LAYOUT/MAPAS/handarena/point pleasant_handarena.png',
  width: 900,
  height: 520,
  calibrationVersion: 3,
  calibrated: true,
  ready: true,
  nodes: [
    { id: 0,  x: 188, y: 37,  zones: ['dark_blue'],                   colors: ['dark_blue'],                   divisions: 1, diameter: 7.4 },
    { id: 1,  x: 398, y: 40,  zones: ['blue'],                        colors: ['blue'],                        divisions: 1, diameter: 7.4 },
    { id: 2,  x: 497, y: 52,  zones: ['blue', 'light_brown'],         colors: ['blue', 'light_brown'],         divisions: 2, diameter: 7.4 },
    { id: 3,  x: 594, y: 44,  zones: ['light_brown'],                 colors: ['light_brown'],                 divisions: 1, diameter: 7.4 },
    { id: 4,  x: 694, y: 55,  zones: ['light_brown'],                 colors: ['light_brown'],                 divisions: 1, diameter: 7.4 },
    { id: 5,  x: 825, y: 57,  zones: ['light_brown'],                 colors: ['light_brown'],                 divisions: 1, diameter: 7.4 },
    { id: 6,  x: 80,  y: 70,  zones: ['dark_blue'],                   colors: ['dark_blue'],                   divisions: 1, diameter: 7.4 },
    { id: 7,  x: 226, y: 108, zones: ['dark_blue', 'blue'],           colors: ['dark_blue', 'blue'],           divisions: 2, diameter: 7.4 },
    { id: 8,  x: 307, y: 70,  zones: ['blue'],                        colors: ['blue'],                        divisions: 1, diameter: 7.4 },
    { id: 9,  x: 52,  y: 152, zones: ['dark_blue'],                   colors: ['dark_blue'],                   divisions: 1, diameter: 7.4 },
    { id: 10, x: 161, y: 160, zones: ['dark_blue'],                   colors: ['dark_blue'],                   divisions: 1, diameter: 7.4 },
    { id: 11, x: 369, y: 148, zones: ['blue', 'green'],               colors: ['blue', 'green'],               divisions: 2, diameter: 7.4 },
    { id: 12, x: 516, y: 128, zones: ['blue', 'light_brown'],         colors: ['blue', 'light_brown'],         divisions: 2, diameter: 7.4 },
    { id: 13, x: 657, y: 143, zones: ['light_brown'],                 colors: ['light_brown'],                 divisions: 1, diameter: 7.4 },
    { id: 14, x: 793, y: 147, zones: ['light_brown'],                 colors: ['light_brown'],                 divisions: 1, diameter: 7.4 },
    { id: 15, x: 98,  y: 229, zones: ['dark_blue'],                   colors: ['dark_blue'],                   divisions: 1, diameter: 7.4 },
    { id: 16, x: 284, y: 220, zones: ['green'],                       colors: ['green'],                       divisions: 1, diameter: 7.4 },
    { id: 17, x: 416, y: 220, zones: ['green'],                       colors: ['green'],                       divisions: 1, diameter: 7.4 },
    { id: 18, x: 547, y: 207, zones: ['green'],                       colors: ['green'],                       divisions: 1, diameter: 7.4 },
    { id: 19, x: 678, y: 233, zones: ['light_brown', 'green', 'red'], colors: ['light_brown', 'green', 'red'], divisions: 3, diameter: 7.4 },
    { id: 20, x: 846, y: 208, zones: ['light_brown', 'red'],          colors: ['light_brown', 'red'],          divisions: 2, diameter: 7.4 },
    { id: 21, x: 58,  y: 307, zones: ['dark_blue', 'white'],          colors: ['dark_blue', 'white'],          divisions: 2, diameter: 7.4 },
    { id: 22, x: 189, y: 284, zones: ['dark_blue', 'white'],          colors: ['dark_blue', 'white'],          divisions: 2, diameter: 7.4 },
    { id: 23, x: 391, y: 304, zones: ['green'],                       colors: ['green'],                       divisions: 1, diameter: 7.4 },
    { id: 24, x: 494, y: 277, zones: ['green'],                       colors: ['green'],                       divisions: 1, diameter: 7.4 },
    { id: 25, x: 608, y: 300, zones: ['green', 'pink'],               colors: ['green', 'pink'],               divisions: 2, diameter: 7.4 },
    { id: 26, x: 784, y: 275, zones: ['red'],                         colors: ['red'],                         divisions: 1, diameter: 7.4 },
    { id: 27, x: 284, y: 334, zones: ['dark_blue', 'green'],          colors: ['dark_blue', 'green'],          divisions: 2, diameter: 7.4 },
    { id: 28, x: 580, y: 376, zones: ['pink'],                        colors: ['pink'],                        divisions: 1, diameter: 7.4 },
    { id: 29, x: 80,  y: 397, zones: ['white'],                       colors: ['white'],                       divisions: 1, diameter: 7.4 },
    { id: 30, x: 178, y: 407, zones: ['green', 'white'],              colors: ['green', 'white'],              divisions: 2, diameter: 7.4 },
    { id: 31, x: 334, y: 398, zones: ['green'],                       colors: ['green'],                       divisions: 1, diameter: 7.4 },
    { id: 32, x: 470, y: 397, zones: ['pink'],                        colors: ['pink'],                        divisions: 1, diameter: 7.4 },
    { id: 33, x: 811, y: 396, zones: ['red'],                         colors: ['red'],                         divisions: 1, diameter: 7.4 },
    { id: 34, x: 191, y: 474, zones: ['white'],                       colors: ['white'],                       divisions: 1, diameter: 7.4 },
    { id: 35, x: 280, y: 472, zones: ['white', 'pink'],               colors: ['white', 'pink'],               divisions: 2, diameter: 7.4 },
    { id: 36, x: 377, y: 470, zones: ['pink'],                        colors: ['pink'],                        divisions: 1, diameter: 7.4 },
    { id: 37, x: 468, y: 474, zones: ['pink'],                        colors: ['pink'],                        divisions: 1, diameter: 7.4 },
    { id: 38, x: 598, y: 460, zones: ['pink', 'red'],                 colors: ['pink', 'red'],                 divisions: 2, diameter: 7.4 },
    { id: 39, x: 702, y: 462, zones: ['red'],                         colors: ['red'],                         divisions: 1, diameter: 7.4 },
    { id: 40, x: 830, y: 470, zones: ['red'],                         colors: ['red'],                         divisions: 1, diameter: 7.4 },
    { id: 41, x: 699, y: 347, zones: ['pink', 'red'],                 colors: ['pink', 'red'],                 divisions: 2, diameter: 7.4 }
  ],
  edges: [
    [6, 0], [6, 7], [6, 9],
    [0, 7], [7, 8], [7, 10],
    [8, 1], [8, 11], [1, 2], [2, 3], [2, 12], [3, 4], [4, 5], [4, 13], [5, 14],
    [9, 10], [9, 15], [10, 15], [10, 16], [10, 22],
    [11, 16], [11, 17], [12, 13], [13, 18], [13, 19], [14, 19], [14, 20], [14, 26],
    [15, 21], [15, 22], [16, 17], [16, 22], [16, 27],
    [17, 18], [17, 23], [17, 24], [18, 19], [18, 24],
    [19, 25], [19, 26], [20, 26],
    [21, 22], [21, 29], [22, 27],
    [23, 24], [23, 31], [24, 25],
    [25, 28], [25, 32], [25, 41], [26, 41], [27, 31],
    [28, 32], [28, 37], [28, 38], [28, 41],
    [29, 30], [30, 31], [30, 34], [31, 35],
    [32, 36], [32, 37], [33, 40], [33, 41],
    [34, 35], [35, 36], [36, 37], [37, 38], [38, 39], [39, 40], [39, 41]
  ],
  startNodes: [6, 39],
  allStartNodes: [6, 39, 34, 5, 17]
};

ARENAS_DATA.mcminnville = {
  id: 'mcminnville',
  name: 'McMinnville',
  subtitle: 'Plantações de Oregon — 42 Espaços & 10 Zonas',
  image: 'LAYOUT/MAPAS/mcminnville.png',
  bgImage: 'LAYOUT/MAPAS/mcminnville_fundo.png',
  handArenaImage: 'LAYOUT/MAPAS/handarena/mcminnville_handarena.png',
  width: 900,
  height: 520,
  calibrationVersion: 2,
  calibrated: true,
  ready: true,
  nodes: [
    { id: 0,  x: 62,  y: 54,  zones: ['dark_blue'],                    colors: ['dark_blue'],                    divisions: 1, diameter: 7.4 },
    { id: 1,  x: 256, y: 37,  zones: ['white'],                        colors: ['white'],                        divisions: 1, diameter: 7.4 },
    { id: 2,  x: 572, y: 41,  zones: ['pink'],                         colors: ['pink'],                         divisions: 1, diameter: 7.4 },
    { id: 3,  x: 669, y: 48,  zones: ['pink', 'blue'],                 colors: ['pink', 'blue'],                 divisions: 2, diameter: 7.4 },
    { id: 4,  x: 766, y: 48,  zones: ['blue'],                         colors: ['blue'],                         divisions: 1, diameter: 7.4 },
    { id: 5,  x: 380, y: 83,  zones: ['white'],                        colors: ['white'],                        divisions: 1, diameter: 7.4 },
    { id: 6,  x: 847, y: 91,  zones: ['blue', 'orange'],               colors: ['blue', 'orange'],               divisions: 2, diameter: 7.4 },
    { id: 7,  x: 68,  y: 138, zones: ['dark_blue'],                    colors: ['dark_blue'],                    divisions: 1, diameter: 7.4 },
    { id: 8,  x: 171, y: 161, zones: ['light_green'],                  colors: ['light_green'],                  divisions: 1, diameter: 7.4 },
    { id: 9,  x: 285, y: 126, zones: ['light_green'],                  colors: ['light_green'],                  divisions: 1, diameter: 7.4 },
    { id: 10, x: 449, y: 156, zones: ['white'],                        colors: ['white'],                        divisions: 1, diameter: 7.4 },
    { id: 11, x: 613, y: 127, zones: ['pink'],                         colors: ['pink'],                         divisions: 1, diameter: 7.4 },
    { id: 12, x: 722, y: 138, zones: ['blue'],                         colors: ['blue'],                         divisions: 1, diameter: 7.4 },
    { id: 13, x: 838, y: 171, zones: ['orange'],                       colors: ['orange'],                       divisions: 1, diameter: 7.4 },
    { id: 14, x: 52,  y: 223, zones: ['dark_blue'],                    colors: ['dark_blue'],                    divisions: 1, diameter: 7.4 },
    { id: 15, x: 219, y: 250, zones: ['light_green', 'purple'],        colors: ['light_green', 'purple'],        divisions: 2, diameter: 7.4 },
    { id: 16, x: 313, y: 207, zones: ['light_green', 'white'],         colors: ['light_green', 'white'],         divisions: 2, diameter: 7.4 },
    { id: 17, x: 566, y: 189, zones: ['white'],                        colors: ['white'],                        divisions: 1, diameter: 7.4 },
    { id: 18, x: 663, y: 222, zones: ['white', 'brown'],               colors: ['white', 'brown'],               divisions: 2, diameter: 7.4 },
    { id: 19, x: 48,  y: 309, zones: ['dark_blue', 'purple'],          colors: ['dark_blue', 'purple'],          divisions: 2, diameter: 7.4 },
    { id: 20, x: 140, y: 280, zones: ['light_green', 'purple'],        colors: ['light_green', 'purple'],        divisions: 2, diameter: 7.4 },
    { id: 21, x: 373, y: 286, zones: ['light_green', 'dark_green'],    colors: ['light_green', 'dark_green'],    divisions: 2, diameter: 7.4 },
    { id: 22, x: 527, y: 268, zones: ['white', 'dark_green', 'brown'], colors: ['white', 'dark_green', 'brown'], divisions: 3, diameter: 7.4 },
    { id: 23, x: 623, y: 300, zones: ['brown'],                        colors: ['brown'],                        divisions: 1, diameter: 7.4 },
    { id: 24, x: 785, y: 250, zones: ['orange'],                       colors: ['orange'],                       divisions: 1, diameter: 7.4 },
    { id: 25, x: 293, y: 344, zones: ['dark_green'],                   colors: ['dark_green'],                   divisions: 1, diameter: 7.4 },
    { id: 26, x: 443, y: 344, zones: ['dark_green'],                   colors: ['dark_green'],                   divisions: 1, diameter: 7.4 },
    { id: 27, x: 731, y: 328, zones: ['orange'],                       colors: ['orange'],                       divisions: 1, diameter: 7.4 },
    { id: 28, x: 838, y: 325, zones: ['orange'],                       colors: ['orange'],                       divisions: 1, diameter: 7.4 },
    { id: 29, x: 565, y: 389, zones: ['brown', 'gold'],                colors: ['brown', 'gold'],                divisions: 2, diameter: 7.4 },
    { id: 30, x: 679, y: 423, zones: ['gold'],                         colors: ['gold'],                         divisions: 1, diameter: 7.4 },
    { id: 31, x: 774, y: 394, zones: ['orange', 'gold'],               colors: ['orange', 'gold'],               divisions: 2, diameter: 7.4 },
    { id: 32, x: 127, y: 468, zones: ['purple'],                       colors: ['purple'],                       divisions: 1, diameter: 7.4 },
    { id: 33, x: 283, y: 469, zones: ['purple'],                       colors: ['purple'],                       divisions: 1, diameter: 7.4 },
    { id: 34, x: 409, y: 445, zones: ['dark_green'],                   colors: ['dark_green'],                   divisions: 1, diameter: 7.4 },
    { id: 35, x: 519, y: 471, zones: ['brown'],                        colors: ['brown'],                        divisions: 1, diameter: 7.4 },
    { id: 36, x: 614, y: 474, zones: ['brown', 'gold'],                colors: ['brown', 'gold'],                divisions: 2, diameter: 7.4 },
    { id: 37, x: 846, y: 472, zones: ['gold'],                         colors: ['gold'],                         divisions: 1, diameter: 7.4 },
    { id: 38, x: 164, y: 38,  zones: ['dark_blue'],                    colors: ['dark_blue'],                    divisions: 1, diameter: 7.4 },
    { id: 39, x: 482, y: 42,  zones: ['pink'],                         colors: ['pink'],                         divisions: 1, diameter: 7.4 },
    { id: 40, x: 57,  y: 388, zones: ['purple'],                       colors: ['purple'],                       divisions: 1, diameter: 7.4 },
    { id: 41, x: 745, y: 474, zones: ['gold'],                         colors: ['gold'],                         divisions: 1, diameter: 7.4 }
  ],
  edges: [
    [0, 38], [0, 7], [38, 1], [1, 5], [1, 9],
    [5, 9], [5, 10], [5, 39], [39, 2], [39, 10],
    [2, 3], [2, 11], [3, 4], [3, 11], [4, 6], [4, 12], [6, 13],
    [7, 8], [7, 14], [8, 9], [8, 15], [9, 16],
    [10, 16], [10, 17], [11, 12], [11, 17], [12, 13], [12, 18], [13, 24],
    [14, 19], [15, 16], [15, 20], [15, 25], [16, 21],
    [17, 18], [17, 22], [18, 23], [18, 24],
    [19, 20], [19, 40], [21, 22], [21, 25], [21, 26], [22, 23], [23, 27], [23, 29],
    [24, 27], [24, 28], [25, 33], [26, 29], [26, 34],
    [27, 31], [28, 31], [28, 37], [40, 32],
    [29, 30], [29, 35], [30, 31], [30, 36], [30, 41], [31, 37],
    [32, 33], [33, 34], [34, 35], [35, 36], [36, 41], [41, 37]
  ],
  startNodes: [38, 41],
  allStartNodes: [38, 41, 40, 3, 21]
};

// ============================================================================
// BETA 7.0 — TALES TO AMAZE: 4 NOVOS HERÓIS (22 HERÓIS / 11 ARENAS / 660 CARTAS)
// ============================================================================
HEROES_DATA.push(
  {
    id: 'nikola_tesla',
    name: 'Nikola Tesla',
    iconImg: 'LAYOUT/ICONES DOS HEROIS/tesla.png',
    iconFallback: '⚡',
    hp: 14,
    move: 2,
    range: 2,
    colorClass: 'color-nikola_tesla',
    cardBack: 'LAYOUT/VERSO DO BARALHO/nikola tesla_verso.png',
    abilityCard: HABILIDADES_ARTS.nikola_tesla,
    passive: 'SOBRECARGA ELÉTRICA: Comece o jogo com 1 bobina carregada. No final do seu turno, carregue 1 bobina. No início do seu turno, se ambas as bobinas estiverem carregadas, cause 1 de dano a cada lutador oponente adjacente a Tesla e mova-os em até 1 espaço.',
    sidekick: null,
    cards: [
      { name: '7 Hertz', titlePt: '7 Hertz', type: 'ATAQUE', val: 4, boost: 3, count: 3, who: 'HERO', brm7key: 'nikola_tesla', img: 'BARALHOS/nikola tesla/7 heartz.png', desc: 'APÓS O COMBATE: Você pode descarregar bobinas: ⚡ Ganhe 1 ação. ⚡⚡ Além disso, compre 1 carta.' },
      { name: 'Death Ray', titlePt: 'Raio da Morte', type: 'ATAQUE', val: 3, boost: 4, count: 3, who: 'HERO', brm7key: 'nikola_tesla', img: 'BARALHOS/nikola tesla/death ray.png', desc: 'DURANTE O COMBATE: Você pode descarregar bobinas: ⚡ O valor desta carta é 5. ⚡⚡ Em vez disso, o valor desta carta é 7.' },
      { name: 'Fully Charged', titlePt: 'Carga Completa', type: 'ESQUEMA', val: 0, boost: 1, count: 2, who: 'HERO', brm7key: 'nikola_tesla', img: 'BARALHOS/nikola tesla/fully charged.png', desc: 'Carregue ambas as bobinas. Ganhe 1 ação.' },
      { name: 'Intense Experimentation', titlePt: 'Experimentação Intensa', type: 'DEFESA', val: 3, boost: 2, count: 3, who: 'HERO', brm7key: 'nikola_tesla', img: 'BARALHOS/nikola tesla/intense experimentation.png', desc: 'APÓS O COMBATE: Compre 1 carta. Você pode descarregar bobinas: ⚡ Em vez disso, compre 2 cartas. ⚡⚡ Em vez disso, compre 3 cartas e Tesla recupera 1 ponto de vida.' },
      { name: 'Kinetic Induction', titlePt: 'Indução Cinética', type: 'VERSATIL', val: 2, boost: 1, count: 3, who: 'HERO', brm7key: 'nikola_tesla', img: 'BARALHOS/nikola tesla/kinetic induction.png', desc: 'APÓS O COMBATE: Carregue uma bobina. Se você venceu o combate, carregue ambas.' },
      { name: 'Lightning Storm', titlePt: 'Tempestade Elétrica', type: 'VERSATIL', val: 3, boost: 1, count: 3, who: 'HERO', brm7key: 'nikola_tesla', img: 'BARALHOS/nikola tesla/lightning storm.png', desc: 'APÓS O COMBATE: Você pode descarregar bobinas: ⚡ Cause 1 de dano a cada lutador adversário na sua zona. ⚡⚡ Em vez disso, cause 2 de dano.' },
      { name: 'Polyphase Coils', titlePt: 'Bobinas Polifásicas', type: 'VERSATIL', val: 3, boost: 1, count: 3, who: 'HERO', brm7key: 'nikola_tesla', img: 'BARALHOS/nikola tesla/polyphase coils.png', desc: 'INSTANTÂNEO: Você pode descarregar bobinas: ⚡ Cancele todos os efeitos na carta do seu oponente. ⚡⚡ Além disso, ignore o valor dessa carta.' },
      { name: 'Remote Control', titlePt: 'Controle Remoto', type: 'ESQUEMA', val: 0, boost: 3, count: 2, who: 'HERO', brm7key: 'nikola_tesla', img: 'BARALHOS/nikola tesla/remote control.png', desc: 'Mova todos os lutadores adversários em até 2 espaços. Ganhe 1 ação.' },
      { name: 'Repulsion Blast', titlePt: 'Explosão de Repulsão', type: 'VERSATIL', val: 2, boost: 2, count: 3, who: 'HERO', brm7key: 'nikola_tesla', img: 'BARALHOS/nikola tesla/repulsion blast.png', desc: 'APÓS O COMBATE: Mova o lutador adversário em até 2 espaços. Você pode descarregar bobinas: ⚡ Além disso, mova Tesla em até 2 espaços. ⚡⚡ Além disso, seu oponente descarta 1 carta aleatória.' },
      { name: 'The Alternating Current', titlePt: 'A Corrente Alternada', type: 'ATAQUE', val: 5, boost: 3, count: 2, who: 'HERO', brm7key: 'nikola_tesla', img: 'BARALHOS/nikola tesla/the alternating current.png', desc: 'APÓS O COMBATE: Escolha uma opção: ⚡ Carregue ambas as bobinas. ⚡⚡ Descarregue ambas as bobinas para que Tesla recupere 2 de vida.' },
      { name: 'X-Ray Radiation', titlePt: 'Radiação de Raio-X', type: 'VERSATIL', val: 4, boost: 1, count: 3, who: 'HERO', brm7key: 'nikola_tesla', img: 'BARALHOS/nikola tesla/x-ray radiation.png', desc: 'DURANTE O COMBATE: Revele a carta do topo do baralho do seu oponente. Você pode descarregar bobinas: ⚡ Descarte aquela carta. ⚡⚡ Além disso, adicione o valor de BOOST dela ao valor desta carta.' }
    ]
  },
  {
    id: 'jill_trent',
    name: 'Dra. Jill Trent',
    iconImg: 'LAYOUT/ICONES DOS HEROIS/dra jill trent.png',
    iconFallback: '🔬',
    hp: 13,
    move: 2,
    range: 1,
    colorClass: 'color-jill_trent',
    cardBack: 'LAYOUT/VERSO DO BARALHO/dra jill trent_verso.png',
    abilityCard: HABILIDADES_ARTS.jill_trent,
    passive: 'TECNOLOGIA DE COMBATE: No início de cada turno seu, escolha um dispositivo para ativar (Disparador de Raios Hipnóticos ou Tônico Ultrabiótico). Nos ataques de Jill Trent, aplique o efeito do dispositivo ativo.',
    sidekick: {
      name: 'Daisy',
      count: 1,
      hp: 6,
      range: 1,
      iconImg: 'LAYOUT/ICONES DOS HEROIS/daisy.png',
      iconFallback: '🔧'
    },
    cards: [
      { name: 'Ace Fighter', titlePt: 'Lutadora de Elite', type: 'VERSATIL', val: 5, boost: 3, count: 2, who: 'SIDEKICK', brm7key: 'jill_trent', draw: 1, img: 'BARALHOS/dra. jill trent/ace fighter.png', desc: 'APÓS O COMBATE: Compre 1 carta.' },
      { name: 'Battle of Wits', titlePt: 'Batalha de Inteligência', type: 'ATAQUE', val: 2, boost: 4, count: 3, who: 'HERO', brm7key: 'jill_trent', img: 'BARALHOS/dra. jill trent/battle of wits.png', desc: 'APÓS O COMBATE: Revele a carta do topo do seu baralho e do baralho do seu oponente. Se a sua carta tiver um valor de REFORÇO maior, cause 3 de dano ao lutador oponente.' },
      { name: 'Caught Red-Handed', titlePt: 'Pego em Flagrante', type: 'VERSATIL', val: 1, boost: 2, count: 2, who: 'ANY', brm7key: 'jill_trent', img: 'BARALHOS/dra. jill trent/caught red-handed.png', desc: 'APÓS O COMBATE: Seu oponente descarta 1 carta. Se você venceu o combate, ele descarta 2 cartas em vez disso.' },
      { name: 'Energizing Spray', titlePt: 'Spray Energizante', type: 'ATAQUE', val: 5, boost: 1, count: 2, who: 'ANY', brm7key: 'jill_trent', img: 'BARALHOS/dra. jill trent/energizing spray.png', desc: 'APÓS O COMBATE: Ganhe 1 ação.' },
      { name: 'Gyroscopic Jetpack', titlePt: 'Mochila Giroscópica', type: 'VERSATIL', val: 4, boost: 2, count: 3, who: 'ANY', brm7key: 'jill_trent', pushSelf: 2, ignoreEnemiesOnMove: true, img: 'BARALHOS/dra. jill trent/gyroscopic jetpack.png', desc: 'APÓS O COMBATE: Mova o seu lutador em até 2 espaços. Ele pode se mover através de lutadores oponentes.' },
      { name: 'Helpful Assistant', titlePt: 'Ajudante Prestativa', type: 'ESQUEMA', val: 0, boost: 3, count: 2, who: 'SIDEKICK', brm7key: 'jill_trent', img: 'BARALHOS/dra. jill trent/helpful assistant.png', desc: 'Embaralhe até 3 cartas da Dra. Jill Trent da sua pilha de descarte no seu baralho. Compre 1 carta.' },
      { name: 'Hypnotist', titlePt: 'Hipnotista', type: 'DEFESA', val: 3, boost: 1, count: 2, who: 'HERO', brm7key: 'jill_trent', img: 'BARALHOS/dra. jill trent/hypnotist.png', desc: 'INSTANTÂNEO: Se o seu gadget ativo for o Disparador de Raios Hipnóticos, cancele todos os efeitos na carta do seu lutador oponente.' },
      { name: 'Indestructible Cloth', titlePt: 'Tecido Indestrutível', type: 'DEFESA', val: 5, boost: 2, count: 2, who: 'ANY', brm7key: 'jill_trent', img: 'BARALHOS/dra. jill trent/indestructible cloth.png', desc: 'INSTANTÂNEO: Neste combate, o seu lutador não sofre dano de efeitos diferentes de dano de combate.' },
      { name: 'Insightful Deduction', titlePt: 'Dedução Perspicaz', type: 'VERSATIL', val: 3, boost: 2, count: 2, who: 'ANY', brm7key: 'jill_trent', img: 'BARALHOS/dra. jill trent/insightful deduction.png', desc: 'APÓS O COMBATE: Revele as 3 cartas do topo do baralho do seu oponente. Coloque uma delas no fundo do baralho e o restante no topo, em qualquer ordem.' },
      { name: 'Laser Pen', titlePt: 'Caneta a Laser', type: 'VERSATIL', val: 2, boost: 2, count: 3, who: 'ANY', brm7key: 'jill_trent', img: 'BARALHOS/dra. jill trent/laser pen.png', desc: 'APÓS O COMBATE: Cause 1 de dano ao lutador oponente.' },
      { name: 'Sisters in Arms', titlePt: 'Irmãs de Armas', type: 'VERSATIL', val: 3, boost: 1, count: 2, who: 'SIDEKICK', brm7key: 'jill_trent', uncancellable: true, img: 'BARALHOS/dra. jill trent/sisters in arms.png', desc: 'Os efeitos desta carta não podem ser cancelados. Se Daisy e Jill Trent estiverem adjacentes e Daisy estiver atacando, Daisy ganha o efeito do dispositivo ativo da Jill Trent.' },
      { name: 'Stasis Diffuser', titlePt: 'Difusor de Estase', type: 'VERSATIL', val: 3, boost: 1, count: 2, who: 'ANY', brm7key: 'jill_trent', img: 'BARALHOS/dra. jill trent/stasis diffuser.png', desc: 'INSTANTÂNEO: O valor da carta do seu oponente é igual ao seu valor impresso e não pode ser alterado.' },
      { name: 'Utility Belt', titlePt: 'Cinto de Utilidades', type: 'VERSATIL', val: 3, boost: 3, count: 3, who: 'HERO', brm7key: 'jill_trent', img: 'BARALHOS/dra. jill trent/utility belt.png', desc: 'APÓS O COMBATE: Escolha um: ► Jill Trent recupera 1 de vida. ► Mova Jill Trent 1 espaço. ► Compre 1 carta.' }
    ]
  },
  {
    id: 'annie_christmas',
    name: 'Annie Christmas',
    iconImg: 'LAYOUT/ICONES DOS HEROIS/annie christmas.png',
    iconFallback: '⚓',
    hp: 14,
    move: 2,
    range: 1,
    colorClass: 'color-annie_christmas',
    cardBack: 'LAYOUT/VERSO DO BARALHO/annie christmas_verso.png',
    abilityCard: HABILIDADES_ARTS.annie_christmas,
    passive: 'COLAR DE PÉROLAS: Adicione +2 ao valor dos ataques de Annie se ela tiver menos vida que o defensor.',
    sidekick: {
      name: 'Charlie',
      count: 1,
      hp: 8,
      range: 2,
      iconImg: 'LAYOUT/ICONES DOS HEROIS/charlie.png',
      iconFallback: '🎩'
    },
    cards: [
      { name: 'A Few More Pearls', titlePt: 'Mais Algumas Pérolas', type: 'ESQUEMA', val: 0, boost: 2, count: 3, who: 'HERO', brm7key: 'annie_christmas', img: 'BARALHOS/annie christmas/a few more pearls.png', desc: 'Cause 2 de dano a cada lutador adjacente a Annie Christmas.' },
      { name: 'Better Together', titlePt: 'Melhor Juntos', type: 'VERSATIL', val: 4, boost: 1, count: 4, who: 'ANY', brm7key: 'annie_christmas', img: 'BARALHOS/annie christmas/better together.png', desc: 'APÓS O COMBATE: Se o seu lutador estiver adjacente a um lutador aliado, seu lutador e cada lutador aliado adjacente a ele recuperam 1 de Vida.' },
      { name: 'Bottom Dealing', titlePt: 'Jogo de Fundo', type: 'ATAQUE', val: 3, boost: 2, count: 2, who: 'SIDEKICK', brm7key: 'annie_christmas', img: 'BARALHOS/annie christmas/botton dealing.png', desc: 'DURANTE O COMBATE: Revele a carta do fundo do seu baralho. Aumente o valor desta carta pelo valor de reforço (Boost) da carta revelada, então coloque a carta revelada no topo ou no fundo do seu baralho.' },
      { name: "Captain's Orders", titlePt: 'Ordens da Capitã', type: 'ESQUEMA', val: 0, boost: 2, count: 2, who: 'HERO', brm7key: 'annie_christmas', img: "BARALHOS/annie christmas/captains'orders.png", desc: 'Coloque Annie em qualquer espaço vazio em sua zona. Depois, coloque outro lutador aliado em um espaço vazio na zona de Annie. Ganhe 1 ação.' },
      { name: 'Keep Your Hands to Yourself', titlePt: 'Tire as Mãos de Mim', type: 'VERSATIL', val: 3, boost: 2, count: 3, who: 'HERO', brm7key: 'annie_christmas', img: 'BARALHOS/annie christmas/keep your hands to yourself.png', desc: 'APÓS O COMBATE: Mova cada lutador do combate em até 2 espaços.' },
      { name: 'Lagniappe', titlePt: 'Um Extra de Brinde', type: 'ATAQUE', val: 5, boost: 2, count: 3, who: 'HERO', brm7key: 'annie_christmas', img: 'BARALHOS/annie christmas/lagniappe.png', desc: 'INSTANTÂNEO: Cause até 2 de dano a Annie para comprar essa mesma quantidade de cartas. (Isso pode fazer com que sua habilidade especial se aplique.)' },
      { name: 'Long Shot', titlePt: 'Tiro à Distância', type: 'VERSATIL', val: 3, boost: 1, count: 2, who: 'ANY', brm7key: 'annie_christmas', img: 'BARALHOS/annie christmas/long shot.png', desc: 'DURANTE O COMBATE: Se o lutador oponente não estiver adjacente ao seu lutador, o valor desta carta é 5 em vez disso.' },
      { name: 'Mississippi Queen', titlePt: 'Rainha do Mississipi', type: 'DEFESA', val: 2, boost: 3, count: 3, who: 'HERO', brm7key: 'annie_christmas', img: 'BARALHOS/annie christmas/mississippi queen.png', desc: 'INSTANTÂNEO: O dano não pode reduzir a vida de Annie abaixo de 1 neste turno.' },
      { name: 'Quite a Pair', titlePt: 'Um Par de Brinde', type: 'VERSATIL', val: 3, boost: 2, count: 2, who: 'HERO', brm7key: 'annie_christmas', img: 'BARALHOS/annie christmas/quite a pair.png', desc: 'INSTANTÂNEO: Você pode revelar 2 cartas da sua mão que tenham o mesmo nome. Se fizer isso, cancele todos os efeitos da carta do seu oponente.' },
      { name: 'Slick Talker', titlePt: 'Lábia Afiada', type: 'DEFESA', val: 3, boost: 3, count: 2, who: 'ANY', brm7key: 'annie_christmas', img: 'BARALHOS/annie christmas/slick talker.png', desc: 'INSTANTÂNEO: Annie e Charlie podem trocar de espaços. Se fizerem isso, o seu outro lutador agora é o defensor.' },
      { name: 'Striking Beauty', titlePt: 'Beleza Impactante', type: 'VERSATIL', val: 1, boost: 3, count: 2, who: 'HERO', brm7key: 'annie_christmas', img: 'BARALHOS/annie christmas/striking beauty.png', desc: 'APÓS O COMBATE: Cause 1 de dano ao lutador oponente. Se você venceu o combate, cause 2 de dano em vez disso.' },
      { name: 'The Turn and the River', titlePt: 'A Virada e o Rio', type: 'VERSATIL', val: 2, boost: 3, count: 2, who: 'SIDEKICK', brm7key: 'annie_christmas', draw: 2, img: 'BARALHOS/annie christmas/the turn and the river.png', desc: 'APÓS O COMBATE: Compre 2 cartas.' }
    ]
  },
  {
    id: 'fantomas',
    name: 'Fantomas',
    iconImg: 'LAYOUT/ICONES DOS HEROIS/fantomas.png',
    iconFallback: '💀',
    hp: 18,
    move: 3,
    range: 1,
    colorClass: 'color-fantomas',
    cardBack: 'LAYOUT/VERSO DO BARALHO/fantomas_verso.png',
    abilityCard: HABILIDADES_ARTS.fantomas,
    passive: 'O PRIMEIRO SUPER-HERÓI: Se você ainda não realizou uma ação de manobra neste turno, adicione +2 ao valor dos ataques de Fantomas.',
    sidekick: null,
    cards: [
      { name: 'A Punch to Shake the Earth', titlePt: 'Um Golpe Para Abalar a Terra', type: 'ATAQUE', val: 1, boost: 1, count: 3, who: 'HERO', brm7key: 'fantomas', img: 'BARALHOS/Fantomas/a punch to shake the earth.png', desc: 'APÓS O COMBATE: Cause 1 de dano a cada lutador oponente em sua zona. Se você venceu o combate, cause 2 de dano em vez disso.' },
      { name: 'Alpine Fortress', titlePt: 'Fortaleza Alpina', type: 'ESQUEMA', val: 0, boost: 3, count: 3, who: 'HERO', brm7key: 'fantomas', img: 'BARALHOS/Fantomas/alpine fortress.png', desc: 'Escolha uma carta da sua pilha de descarte e embaralhe-a no seu baralho. Compre 2 cartas. Mova Fantomas em até 4 espaços.' },
      { name: 'Arrive Just in Time', titlePt: 'Chegada no Exato Momento', type: 'ESQUEMA', val: 0, boost: 2, count: 2, who: 'HERO', brm7key: 'fantomas', img: 'BARALHOS/Fantomas/arrive just in time.png', desc: 'Coloque Fantomas em qualquer espaço vazio.' },
      { name: 'He Laughs at Your Feebleness', titlePt: 'Ele Ri da Sua Fraqueza', type: 'DEFESA', val: 5, boost: 3, count: 2, who: 'HERO', brm7key: 'fantomas', img: 'BARALHOS/Fantomas/he laughs at your feebleness.png', desc: 'Defesa sólida de valor 5 sem efeito adicional.' },
      { name: 'Imposing Presence', titlePt: 'Presença Imponente', type: 'DEFESA', val: 3, boost: 2, count: 2, who: 'HERO', brm7key: 'fantomas', isFeint: true, img: 'BARALHOS/Fantomas/imposing presence.png', desc: 'INSTANTÂNEO: Cancele todos os efeitos na carta do seu oponente.' },
      { name: 'Insight of the Ancients', titlePt: 'Sabedoria dos Antigos', type: 'VERSATIL', val: 3, boost: 2, count: 2, who: 'HERO', brm7key: 'fantomas', img: 'BARALHOS/Fantomas/insight of the ancients.png', desc: 'APÓS O COMBATE: Se você venceu o combate, devolva uma carta aleatória da sua pilha de descarte para a sua mão.' },
      { name: 'Like a Flash of Golden Light', titlePt: 'Como um Flash de Luz Dourada', type: 'VERSATIL', val: 2, boost: 2, count: 3, who: 'HERO', brm7key: 'fantomas', pushSelf: 5, img: 'BARALHOS/Fantomas/like a flash of golden light.png', desc: 'DURANTE O COMBATE: Se o Fantomas não compartilhar zonas com o espaço onde iniciou este turno, o valor desta carta é 4. APÓS O COMBATE: Mova o Fantomas em até 5 espaços.' },
      { name: 'Sight Beyond Sight', titlePt: 'Visão Além da Visão', type: 'VERSATIL', val: 2, boost: 1, count: 3, who: 'HERO', brm7key: 'fantomas', img: 'BARALHOS/Fantomas/sight beyond sight.png', desc: 'APÓS O COMBATE: Olhe as 3 cartas do topo do baralho do seu oponente. Coloque-as de volta em qualquer ordem.' },
      { name: 'Skirmish', titlePt: 'Escaramuça', type: 'VERSATIL', val: 4, boost: 1, count: 2, who: 'HERO', brm7key: 'fantomas', isSkirmish: true, img: 'BARALHOS/Fantomas/skirmish.png', desc: 'APÓS O COMBATE: Se você venceu o combate, mova um dos lutadores envolvidos no combate em até 2 espaços.' },
      { name: 'Super Strength', titlePt: 'Superforça', type: 'ATAQUE', val: 5, boost: 1, count: 2, who: 'HERO', brm7key: 'fantomas', img: 'BARALHOS/Fantomas/super strength.png', desc: 'Ataque poderoso de valor 5 sem efeito adicional.' },
      { name: 'Terrifying Roar', titlePt: 'Grito Aterrorizante', type: 'VERSATIL', val: 3, boost: 1, count: 3, who: 'HERO', brm7key: 'fantomas', img: 'BARALHOS/Fantomas/terrifying roar.png', desc: 'INSTANTÂNEO: Os lutadores não podem sair de seus espaços pelo restante do turno.' },
      { name: 'Vaporizing Eyebeams', titlePt: 'Raios Vaporizantes', type: 'ATAQUE', val: 2, boost: 2, count: 3, who: 'HERO', brm7key: 'fantomas', randomDiscardOpponent: 1, img: 'BARALHOS/Fantomas/vaporizing eyebeams.png', desc: 'APÓS O COMBATE: Seu oponente descarta 1 carta aleatória.' }
    ]
  }
);

// ============================================================================
// BETA 8.0 — TOKYO ORIGIN: CASTELO DE AZUCHI (12ª ARENA)
// ============================================================================
ARENAS_DATA.castelo_azuchi = {
  id: 'castelo_azuchi',
  name: 'Castelo de Azuchi',
  subtitle: 'Fortaleza Imperial do Clã Oda — 31 Espaços & 8 Zonas',
  image: 'LAYOUT/MAPAS/castelo de azuchi.png',
  bgImage: 'LAYOUT/MAPAS/castelo de azuchi_fundo.png',
  handArenaImage: 'LAYOUT/MAPAS/handarena/castelo de azuchi_hand arena.png',
  width: 900,
  height: 520,
  calibrationVersion: 2,
  calibrated: true,
  ready: true,
  nodes: [
    { id: 0,  x: 137, y: 53,  zones: ['pink', 'orange', 'gold'],    colors: ['pink', 'orange', 'gold'],    divisions: 3, diameter: 9.6 },
    { id: 1,  x: 59,  y: 121, zones: ['pink', 'gold', 'red'],       colors: ['pink', 'gold', 'red'],       divisions: 3, diameter: 9.6 },
    { id: 2,  x: 64,  y: 223, zones: ['pink'],                      colors: ['pink'],                      divisions: 1, diameter: 9.6 },
    { id: 3,  x: 122, y: 312, zones: ['pink', 'red'],               colors: ['pink', 'red'],               divisions: 2, diameter: 9.6 },
    { id: 4,  x: 66,  y: 413, zones: ['pink', 'cream'],             colors: ['pink', 'cream'],             divisions: 2, diameter: 9.6 },
    { id: 5,  x: 335, y: 51,  zones: ['orange'],                    colors: ['orange'],                    divisions: 1, diameter: 9.6 },
    { id: 6,  x: 451, y: 51,  zones: ['orange'],                    colors: ['orange'],                    divisions: 1, diameter: 9.6 },
    { id: 7,  x: 566, y: 52,  zones: ['orange'],                    colors: ['orange'],                    divisions: 1, diameter: 9.6 },
    { id: 8,  x: 224, y: 118, zones: ['gold'],                      colors: ['gold'],                      divisions: 1, diameter: 9.6 },
    { id: 9,  x: 187, y: 214, zones: ['gold', 'purple'],            colors: ['gold', 'purple'],            divisions: 2, diameter: 9.6 },
    { id: 10, x: 220, y: 344, zones: ['gold', 'purple', 'brown'],   colors: ['gold', 'purple', 'brown'],   divisions: 3, diameter: 9.6 },
    { id: 11, x: 388, y: 167, zones: ['purple', 'red'],             colors: ['purple', 'red'],             divisions: 2, diameter: 9.6 },
    { id: 12, x: 312, y: 243, zones: ['purple'],                    colors: ['purple'],                    divisions: 1, diameter: 9.6 },
    { id: 13, x: 325, y: 350, zones: ['brown'],                     colors: ['brown'],                     divisions: 1, diameter: 9.6 },
    { id: 14, x: 450, y: 330, zones: ['brown', 'purple'],           colors: ['brown', 'purple'],           divisions: 2, diameter: 9.6 },
    { id: 15, x: 545, y: 252, zones: ['purple'],                    colors: ['purple'],                    divisions: 1, diameter: 9.6 },
    { id: 16, x: 660, y: 324, zones: ['purple', 'red'],             colors: ['purple', 'red'],             divisions: 2, diameter: 9.6 },
    { id: 17, x: 487, y: 156, zones: ['red'],                       colors: ['red'],                       divisions: 1, diameter: 9.6 },
    { id: 18, x: 588, y: 155, zones: ['red'],                       colors: ['red'],                       divisions: 1, diameter: 9.6 },
    { id: 19, x: 759, y: 60,  zones: ['red'],                       colors: ['red'],                       divisions: 1, diameter: 9.6 },
    { id: 20, x: 711, y: 153, zones: ['red'],                       colors: ['red'],                       divisions: 1, diameter: 9.6 },
    { id: 21, x: 826, y: 148, zones: ['red'],                       colors: ['red'],                       divisions: 1, diameter: 9.6 },
    { id: 22, x: 185, y: 460, zones: ['pink', 'cream'],             colors: ['pink', 'cream'],             divisions: 2, diameter: 9.6 },
    { id: 23, x: 296, y: 460, zones: ['cream'],                     colors: ['cream'],                     divisions: 1, diameter: 9.6 },
    { id: 24, x: 407, y: 460, zones: ['cream'],                     colors: ['cream'],                     divisions: 1, diameter: 9.6 },
    { id: 25, x: 518, y: 460, zones: ['cream'],                     colors: ['cream'],                     divisions: 1, diameter: 9.6 },
    { id: 26, x: 752, y: 265, zones: ['gold', 'green'],             colors: ['gold', 'green'],             divisions: 2, diameter: 9.6 },
    { id: 27, x: 841, y: 315, zones: ['green'],                     colors: ['green'],                     divisions: 1, diameter: 9.6 },
    { id: 28, x: 750, y: 395, zones: ['green'],                     colors: ['green'],                     divisions: 1, diameter: 9.6 },
    { id: 29, x: 645, y: 460, zones: ['green'],                     colors: ['green'],                     divisions: 1, diameter: 9.6 },
    { id: 30, x: 837, y: 460, zones: ['green'],                     colors: ['green'],                     divisions: 1, diameter: 9.6 }
  ],
  edges: [
    [0, 1], [0, 5], [0, 8],
    [1, 2], [1, 8],
    [2, 3], [2, 4],
    [3, 4], [3, 22],
    [4, 22],
    [5, 6], [5, 8],
    [6, 7],
    [7, 19],
    [8, 9],
    [9, 10], [9, 12],
    [10, 13],
    [11, 12], [11, 15], [11, 17],
    [12, 14],
    [13, 14],
    [14, 15],
    [15, 16],
    [16, 20],
    [17, 18],
    [18, 19], [18, 20],
    [19, 20], [19, 21],
    [20, 21],
    [21, 26], [21, 27],
    [22, 23],
    [23, 24],
    [24, 25],
    [25, 29],
    [26, 27], [26, 28],
    [27, 28], [27, 30],
    [28, 29], [28, 30]
  ],
  startNodes: [0, 30],
  allStartNodes: [0, 30, 19, 4, 12]
};

// ============================================================================
// BETA 8.0 — TOKYO ORIGIN: 2 NOVOS HERÓIS (24 HERÓIS / 12 ARENAS / 720 CARTAS)
// ============================================================================
HEROES_DATA.push(
  {
    id: 'oda_nobunaga',
    name: 'Oda Nobunaga',
    iconImg: 'LAYOUT/ICONES DOS HEROIS/oda nobunaga.png',
    iconFallback: '⚔️',
    hp: 13,
    move: 2,
    range: 1,
    colorClass: 'color-oda_nobunaga',
    cardBack: 'LAYOUT/VERSO DO BARALHO/oda nobunaga_verso.png',
    abilityCard: HABILIDADES_ARTS.oda_nobunaga,
    passive: 'MESTRE ESTRATEGISTA: Outros lutadores aliados na zona de Oda Nobunaga recebem +1 no valor das cartas de combate que jogam. Oda Nobunaga não recebe esse bônus.',
    sidekick: {
      name: 'Guarda de Honra',
      count: 2,
      hp: 6,
      range: 1,
      iconImg: 'LAYOUT/ICONES DOS HEROIS/guarda de honra 1.png',
      iconImgs: [
        'LAYOUT/ICONES DOS HEROIS/guarda de honra 1.png',
        'LAYOUT/ICONES DOS HEROIS/guarda de honra 2.png'
      ],
      iconFallback: '🛡️'
    },
    cards: [
      { name: 'Battle Maneuvers', titlePt: 'Manobras de Batalha', type: 'VERSATIL', val: 2, boost: 2, count: 4, who: 'ANY', brm8key: 'oda_nobunaga', img: 'BARALHOS/oda nobunaga/battle maneuvers.png', desc: 'APÓS O COMBATE: Compre 1 carta. Então, mova cada um de seus lutadores em até 2 espaços.' },
      { name: 'Demon King of the Sixth Heaven', titlePt: 'Rei Demônio do Sexto Céu', type: 'ESQUEMA', val: 0, boost: 3, count: 2, who: 'HERO', brm8key: 'oda_nobunaga', img: 'BARALHOS/oda nobunaga/demon king of the sixth heaven.png', desc: 'Cause 2 de dano a cada lutador oponente flanqueado.' },
      { name: 'Fire and Flames', titlePt: 'Fogo e Chamas', type: 'ATAQUE', val: 3, boost: 3, count: 3, who: 'ANY', brm8key: 'oda_nobunaga', img: 'BARALHOS/oda nobunaga/fire and flames.png', desc: 'DURANTE O COMBATE: Se o lutador oponente estiver flanqueado, o valor desta carta é 5.' },
      { name: 'Lightning and Thunder', titlePt: 'Relâmpago e Trovão', type: 'ATAQUE', val: 4, boost: 1, count: 3, who: 'SIDEKICK', brm8key: 'oda_nobunaga', pushSelf: 2, img: 'BARALHOS/oda nobunaga/lightning and thunder.png', desc: 'INSTANTÂNEO: Se o lutador oponente estiver flanqueado, cancele todos os efeitos da carta dele. APÓS O COMBATE: Mova o seu lutador em até 2 espaços.' },
      { name: 'Momentous Shift', titlePt: 'Mudança Decisiva', type: 'VERSATIL', val: 3, boost: 2, count: 2, who: 'ANY', brm8key: 'oda_nobunaga', img: 'BARALHOS/oda nobunaga/momentous shift.png', desc: 'DURANTE O COMBATE: Se o seu lutador iniciou este turno em um espaço diferente, o valor desta carta é 5.' },
      { name: 'Patience and Strategy', titlePt: 'Paciência e Estratégia', type: 'VERSATIL', val: 1, boost: 1, count: 3, who: 'ANY', brm8key: 'oda_nobunaga', img: 'BARALHOS/oda nobunaga/patience and strategy.png', desc: 'APÓS O COMBATE: Se o lutador oponente estiver flanqueado, o seu lutador recupera 2 de vida.' },
      { name: 'Pragmatism', titlePt: 'Pragmatismo', type: 'DEFESA', val: 3, boost: 1, count: 3, who: 'HERO', brm8key: 'oda_nobunaga', isFeint: true, img: 'BARALHOS/oda nobunaga/pragmatism.png', desc: 'INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente.' },
      { name: 'Reinforce', titlePt: 'Reforço', type: 'ESQUEMA', val: 0, boost: 2, count: 3, who: 'ANY', brm8key: 'oda_nobunaga', img: 'BARALHOS/oda nobunaga/reinforce.png', desc: 'Escolha dois efeitos diferentes: ► cada lutador aliado recupera 1 de vida ► compre 2 cartas ► ganhe 1 ação.' },
      { name: 'Spring the Trap', titlePt: 'Armar a Armadilha', type: 'DEFESA', val: 2, boost: 2, count: 3, who: 'ANY', brm8key: 'oda_nobunaga', img: 'BARALHOS/oda nobunaga/spring the trap.png', desc: 'INSTANTÂNEO: Seu lutador pode trocar de espaço com um lutador aliado adjacente. Se ele fizer isso, o outro lutador agora é o defensor. APÓS O COMBATE: Cause 1 de dano ao lutador oponente.' },
      { name: 'Student of War', titlePt: 'Discípulo da Guerra', type: 'ATAQUE', val: 5, boost: 2, count: 2, who: 'HERO', brm8key: 'oda_nobunaga', img: 'BARALHOS/oda nobunaga/student of war.png', desc: 'APÓS O COMBATE: Compre um número de cartas igual à quantidade de dano de combate causado ao lutador oponente.' },
      { name: 'Sun and Moon', titlePt: 'Sol e Lua', type: 'ATAQUE', val: 2, boost: 1, count: 2, who: 'SIDEKICK', brm8key: 'oda_nobunaga', img: 'BARALHOS/oda nobunaga/sun and moon.png', desc: 'DURANTE O COMBATE: Se o lutador oponente estiver flanqueado, ignore o valor da carta do seu oponente.' }
    ]
  },
  {
    id: 'tomoe_gozen',
    name: 'Tomoe Gozen',
    iconImg: 'LAYOUT/ICONES DOS HEROIS/tomoe gozen.png',
    iconFallback: '🏹',
    hp: 14,
    move: 2,
    range: 2,
    colorClass: 'color-tomoe_gozen',
    cardBack: 'LAYOUT/VERSO DO BARALHO/tomoe gozen_verso.png',
    abilityCard: HABILIDADES_ARTS.tomoe_gozen,
    passive: 'ATAQUE DE OPORTUNIDADE: Quando um herói oponente sair da zona de Tomoe Gozen, cause 1 de dano àquele herói.',
    sidekick: null,
    cards: [
      { name: "A Warrior's Way", titlePt: 'O Caminho da Guerreira', type: 'ATAQUE', val: 2, boost: 1, count: 2, who: 'HERO', brm8key: 'tomoe_gozen', img: "BARALHOS/tomoe gozen/a warrior's way.png", desc: 'APÓS O COMBATE: Mova o lutador oponente em até 3 espaços. Depois, se ele for um herói, coloque Tomoe Gozen em um espaço adjacente a ele.' },
      { name: 'A Worthy Opponent', titlePt: 'Uma Oponente à Altura', type: 'VERSATIL', val: 3, boost: 3, count: 3, who: 'HERO', brm8key: 'tomoe_gozen', img: 'BARALHOS/tomoe gozen/a worthy opponent.png', desc: 'DURANTE O COMBATE: Se o lutador oponente for um herói, o valor desta carta é 5 em vez disso.' },
      { name: 'Confront Any Demon or God', titlePt: 'Enfrente Qualquer Demônio ou Deus', type: 'VERSATIL', val: 3, boost: 3, count: 2, who: 'HERO', brm8key: 'tomoe_gozen', img: 'BARALHOS/tomoe gozen/confront and demon or god.png', desc: 'APÓS O COMBATE: Compre 1 carta. Então, se você perdeu o combate, olhe a mão do seu oponente e escolha 1 carta para ele descartar.' },
      { name: 'Deeds of Valor', titlePt: 'Atos de Valor', type: 'DEFESA', val: 2, boost: 2, count: 3, who: 'HERO', brm8key: 'tomoe_gozen', img: 'BARALHOS/tomoe gozen/deeds of valor.png', desc: 'DURANTE O COMBATE: Tomoe Gozen não pode sofrer mais do que 2 de dano de combate neste combate.' },
      { name: 'Flash of Steel', titlePt: 'Clarão de Aço', type: 'VERSATIL', val: 2, boost: 1, count: 3, who: 'HERO', brm8key: 'tomoe_gozen', img: 'BARALHOS/tomoe gozen/falsh of steel.png', desc: 'INSTANTÂNEO: Se o lutador oponente for um herói, cancele todos os efeitos na carta do seu oponente. APÓS O COMBATE: Se o lutador oponente estiver adjacente, cause 1 de dano a ele.' },
      { name: 'Fearsome Strength', titlePt: 'Força Intimidadora', type: 'ATAQUE', val: 3, boost: 1, count: 2, who: 'HERO', brm8key: 'tomoe_gozen', img: 'BARALHOS/tomoe gozen/fearsome strength.png', desc: 'INSTANTÂNEO: Tomoe Gozen pode trocar de espaço com um lutador adjacente. APÓS O COMBATE: Cause 1 de dano a um lutador adjacente.' },
      { name: 'Five Against Thousands', titlePt: 'Cinco Contra Milhares', type: 'ATAQUE', val: 4, boost: 1, count: 2, who: 'HERO', brm8key: 'tomoe_gozen', img: 'BARALHOS/tomoe gozen/five against thousands.png', desc: 'APÓS O COMBATE: Se Tomoe Gozen estiver adjacente ao lutador oponente, você pode descartar 1 carta para colocar esta carta de volta na sua mão.' },
      { name: "Lord Kiso's Final Stand", titlePt: 'Última Resistência do Lorde Kiso', type: 'ESQUEMA', val: 0, boost: 2, count: 3, who: 'HERO', brm8key: 'tomoe_gozen', img: "BARALHOS/tomoe gozen/lord kiso's final stand.png", desc: 'Mova Tomoe Gozen até 3 espaços. Ela pode se mover através de ajudantes. Depois, escolha um: ► Tomoe Gozen recupera 2 de vida ► ganhe 1 ação.' },
      { name: 'Piercing Shot', titlePt: 'Tiro Perfurante', type: 'ATAQUE', val: 2, boost: 1, count: 3, who: 'HERO', brm8key: 'tomoe_gozen', draw: 2, img: 'BARALHOS/tomoe gozen/piercing shot.png', desc: 'APÓS O COMBATE: Compre 2 cartas.' },
      { name: 'Refuse to Retreat', titlePt: 'Recusar a Retirada', type: 'DEFESA', val: 3, boost: 2, count: 2, who: 'HERO', brm8key: 'tomoe_gozen', img: 'BARALHOS/tomoe gozen/refuse to retreat.png', desc: 'INSTANTÂNEO: Tomoe Gozen não pode sair do seu espaço pelo restante do turno. APÓS O COMBATE: Se o lutador oponente estiver adjacente, seu oponente descarta 1 carta.' },
      { name: 'Skirmish', titlePt: 'Escaramuça', type: 'VERSATIL', val: 4, boost: 1, count: 3, who: 'HERO', brm8key: 'tomoe_gozen', isSkirmish: true, img: 'BARALHOS/tomoe gozen/skirmish.png', desc: 'APÓS O COMBATE: Se você venceu o combate, mova um lutador no combate em até 2 espaços.' },
      { name: 'Witness My Last Battle', titlePt: 'Testemunhe Minha Última Batalha', type: 'ATAQUE', val: 7, boost: 4, count: 2, who: 'HERO', brm8key: 'tomoe_gozen', adjacentOnlyAttack: true, faceUpAttack: true, img: 'BARALHOS/tomoe gozen/witness my last battle.png', desc: 'Este ataque só pode ter como alvo um lutador adjacente a Tomoe Gozen. Jogue esta carta com a face para cima. APÓS O COMBATE: Encerre o turno.' }
    ]
  }
);

// ============================================================================
// BETA 9.0 — PRIMAL: 3 NOVAS ARENAS (15 ARENAS / 28 HERÓIS / 840 CARTAS)
// Recinto do T-Rex • Recinto dos Raptores (setas sentido único) • Vale Primitivo
// ============================================================================
ARENAS_DATA.recinto_trex = {
  id: 'recinto_trex',
  name: 'Recinto do T-Rex',
  subtitle: 'Cerca Perimetral Sob Tempestade — 26 Espaços & 6 Zonas',
  image: 'LAYOUT/MAPAS/recinto do t rex.png',
  bgImage: 'LAYOUT/MAPAS/recinto do t rex_fundo.png',
  handArenaImage: 'LAYOUT/MAPAS/handarena/recinto do t rex_handarena.png',
  width: 900,
  height: 520,
  calibrationVersion: 1,
  calibrated: true,
  ready: true,
  nodes: [
    { id: 0,  x: 62,  y: 141, zones: ['blue'],            colors: ['blue'],            divisions: 1, diameter: 9.6 },
    { id: 1,  x: 68,  y: 244, zones: ['blue'],            colors: ['blue'],            divisions: 1, diameter: 9.6 },
    { id: 2,  x: 62,  y: 348, zones: ['blue'],            colors: ['blue'],            divisions: 1, diameter: 9.6 },
    { id: 3,  x: 127, y: 432, zones: ['blue', 'purple'],  colors: ['blue', 'purple'],  divisions: 2, diameter: 9.6 },
    { id: 4,  x: 128, y: 61,  zones: ['green', 'blue'],   colors: ['green', 'blue'],   divisions: 2, diameter: 9.6 },
    { id: 5,  x: 234, y: 56,  zones: ['green'],           colors: ['green'],           divisions: 1, diameter: 9.6 },
    { id: 6,  x: 340, y: 56,  zones: ['green'],           colors: ['green'],           divisions: 1, diameter: 9.6 },
    { id: 7,  x: 447, y: 56,  zones: ['green', 'gold'],   colors: ['green', 'gold'],   divisions: 2, diameter: 9.6 },
    { id: 8,  x: 617, y: 61,  zones: ['white'],           colors: ['white'],           divisions: 1, diameter: 9.6 },
    { id: 9,  x: 757, y: 57,  zones: ['pink'],            colors: ['pink'],            divisions: 1, diameter: 9.6 },
    { id: 10, x: 184, y: 239, zones: ['gold', 'blue'],    colors: ['gold', 'blue'],    divisions: 2, diameter: 9.6 },
    { id: 11, x: 275, y: 162, zones: ['green', 'gold'],   colors: ['green', 'gold'],   divisions: 2, diameter: 9.6 },
    { id: 12, x: 432, y: 173, zones: ['green', 'gold'],   colors: ['green', 'gold'],   divisions: 2, diameter: 9.6 },
    { id: 13, x: 355, y: 254, zones: ['green', 'gold'],   colors: ['green', 'gold'],   divisions: 2, diameter: 9.6 },
    { id: 14, x: 279, y: 336, zones: ['gold'],            colors: ['gold'],            divisions: 1, diameter: 9.6 },
    { id: 15, x: 566, y: 299, zones: ['green', 'white'],  colors: ['green', 'white'],  divisions: 2, diameter: 9.6 },
    { id: 16, x: 238, y: 451, zones: ['purple'],          colors: ['purple'],          divisions: 1, diameter: 9.6 },
    { id: 17, x: 350, y: 450, zones: ['gold', 'purple'],  colors: ['gold', 'purple'],  divisions: 2, diameter: 9.6 },
    { id: 18, x: 495, y: 451, zones: ['white', 'purple'], colors: ['white', 'purple'], divisions: 2, diameter: 9.6 },
    { id: 19, x: 617, y: 444, zones: ['white'],           colors: ['white'],           divisions: 1, diameter: 9.6 },
    { id: 20, x: 722, y: 162, zones: ['pink', 'white'],   colors: ['pink', 'white'],   divisions: 2, diameter: 9.6 },
    { id: 21, x: 745, y: 289, zones: ['pink', 'white'],   colors: ['pink', 'white'],   divisions: 2, diameter: 9.6 },
    { id: 22, x: 736, y: 416, zones: ['pink', 'white'],   colors: ['pink', 'white'],   divisions: 2, diameter: 9.6 },
    { id: 23, x: 842, y: 239, zones: ['pink'],            colors: ['pink'],            divisions: 1, diameter: 9.6 },
    { id: 24, x: 839, y: 129, zones: ['pink'],            colors: ['pink'],            divisions: 1, diameter: 9.6 },
    { id: 25, x: 838, y: 365, zones: ['pink'],            colors: ['pink'],            divisions: 1, diameter: 9.6 }
  ],
  edges: [
    [0, 4], [0, 1],
    [1, 10], [1, 2],
    [2, 3],
    [3, 16],
    [4, 5],
    [5, 6], [5, 11],
    [6, 7], [6, 11],
    [7, 8], [7, 12],
    [8, 9], [8, 20],
    [9, 20], [9, 24],
    [10, 11], [10, 13], [10, 14],
    [11, 13],
    [12, 13], [12, 15],
    [13, 14],
    [14, 17],
    [15, 18], [15, 19],
    [16, 17],
    [17, 18],
    [18, 19],
    [19, 22],
    [20, 21], [20, 24],
    [21, 22], [21, 23],
    [22, 25],
    [23, 24], [23, 25]
  ],
  startNodes: [0, 23],
  allStartNodes: [0, 23, 8, 16]
};

ARENAS_DATA.recinto_raptores = {
  id: 'recinto_raptores',
  name: 'Recinto dos Raptores',
  subtitle: 'Fosso de Contenção — 28 Espaços, 6 Zonas & 6 Setas de Sentido Único',
  image: 'LAYOUT/MAPAS/recinto dos raptores.png',
  bgImage: 'LAYOUT/MAPAS/recinto dos raptores_fundo.png',
  handArenaImage: 'LAYOUT/MAPAS/handarena/recinto dos raptores_handarena.png',
  width: 900,
  height: 520,
  calibrationVersion: 1,
  calibrated: true,
  ready: true,
  nodes: [
    { id: 0,  x: 81,  y: 67,  zones: ['cream'],                      colors: ['cream'],                      divisions: 1, diameter: 9.4 },
    { id: 1,  x: 56,  y: 188, zones: ['cream'],                      colors: ['cream'],                      divisions: 1, diameter: 9.4 },
    { id: 2,  x: 62,  y: 331, zones: ['cream', 'brown'],             colors: ['cream', 'brown'],             divisions: 2, diameter: 9.4 },
    { id: 3,  x: 129, y: 427, zones: ['brown'],                      colors: ['brown'],                      divisions: 1, diameter: 9.4 },
    { id: 4,  x: 233, y: 463, zones: ['brown'],                      colors: ['brown'],                      divisions: 1, diameter: 9.4 },
    { id: 5,  x: 383, y: 453, zones: ['brown'],                      colors: ['brown'],                      divisions: 1, diameter: 9.4 },
    { id: 6,  x: 563, y: 468, zones: ['brown'],                      colors: ['brown'],                      divisions: 1, diameter: 9.4 },
    { id: 7,  x: 192, y: 128, zones: ['orange', 'brown', 'blue'],    colors: ['orange', 'brown', 'blue'],    divisions: 3, diameter: 9.4 },
    { id: 8,  x: 309, y: 67,  zones: ['orange'],                     colors: ['orange'],                     divisions: 1, diameter: 9.4 },
    { id: 9,  x: 413, y: 110, zones: ['orange', 'blue'],             colors: ['orange', 'blue'],             divisions: 2, diameter: 9.4 },
    { id: 10, x: 166, y: 267, zones: ['orange'],                     colors: ['orange'],                     divisions: 1, diameter: 9.4 },
    { id: 11, x: 261, y: 359, zones: ['brown', 'orange'],            colors: ['brown', 'orange'],            divisions: 2, diameter: 9.4 },
    { id: 12, x: 280, y: 232, zones: ['orange'],                     colors: ['orange'],                     divisions: 1, diameter: 9.4 },
    { id: 13, x: 388, y: 228, zones: ['orange'],                     colors: ['orange'],                     divisions: 1, diameter: 9.4 },
    { id: 14, x: 390, y: 336, zones: ['orange'],                     colors: ['orange'],                     divisions: 1, diameter: 9.4 },
    { id: 15, x: 501, y: 336, zones: ['orange'],                     colors: ['orange'],                     divisions: 1, diameter: 9.4 },
    { id: 16, x: 539, y: 69,  zones: ['blue'],                       colors: ['blue'],                       divisions: 1, diameter: 9.4 },
    { id: 17, x: 502, y: 186, zones: ['blue'],                       colors: ['blue'],                       divisions: 1, diameter: 9.4 },
    { id: 18, x: 623, y: 141, zones: ['blue'],                       colors: ['blue'],                       divisions: 1, diameter: 9.4 },
    { id: 19, x: 587, y: 252, zones: ['blue'],                       colors: ['blue'],                       divisions: 1, diameter: 9.4 },
    { id: 20, x: 655, y: 341, zones: ['blue'],                       colors: ['blue'],                       divisions: 1, diameter: 9.4 },
    { id: 21, x: 695, y: 61,  zones: ['green'],                      colors: ['green'],                      divisions: 1, diameter: 9.4 },
    { id: 22, x: 804, y: 83,  zones: ['green'],                      colors: ['green'],                      divisions: 1, diameter: 9.4 },
    { id: 23, x: 849, y: 188, zones: ['green'],                      colors: ['green'],                      divisions: 1, diameter: 9.4 },
    { id: 24, x: 742, y: 253, zones: ['green', 'blue', 'gold'],      colors: ['green', 'blue', 'gold'],      divisions: 3, diameter: 9.4 },
    { id: 25, x: 848, y: 305, zones: ['green', 'gold'],              colors: ['green', 'gold'],              divisions: 2, diameter: 9.4 },
    { id: 26, x: 801, y: 412, zones: ['gold'],                       colors: ['gold'],                       divisions: 1, diameter: 9.4 },
    { id: 27, x: 700, y: 459, zones: ['gold'],                       colors: ['gold'],                       divisions: 1, diameter: 9.4 }
  ],
  edges: [
    [0, 1], [0, 8],
    [1, 2], [1, 10],
    [2, 3], [2, 10],
    [3, 4],
    [4, 5],
    [5, 6], [5, 11],
    [6, 20], [6, 27],
    [7, 8], [7, 10],
    [8, 9],
    [9, 17],
    [10, 11],
    [12, 13],
    [13, 14], [13, 15],
    [14, 15],
    [15, 20],
    [16, 17], [16, 18], [16, 21],
    [17, 18], [17, 19],
    [18, 19], [18, 21],
    [19, 20], [19, 24],
    [20, 24], [20, 27],
    [21, 22],
    [22, 23], [22, 24],
    [23, 24], [23, 25],
    [24, 25], [24, 26],
    [25, 26],
    [26, 27]
  ],
  // 6 Setas Laranjas de Sentido Único entrando no fosso central (T-Rex ignora!)
  oneWayEdges: [
    [9, 13],
    [17, 13],
    [17, 15],
    [11, 12],
    [11, 14],
    [5, 14]
  ],
  startNodes: [22, 11],
  allStartNodes: [22, 11, 0, 27]
};

ARENAS_DATA.vale_primitivo = {
  id: 'vale_primitivo',
  name: 'Vale Primitivo',
  subtitle: 'Caverna Neandertal & Acampamento do Rio — 31 Espaços & 6 Zonas',
  image: 'LAYOUT/MAPAS/vale primitivo.png',
  bgImage: 'LAYOUT/MAPAS/vale primitivo_fundo.png',
  handArenaImage: 'LAYOUT/MAPAS/handarena/vale primitivo_handarena.png',
  width: 900,
  height: 520,
  calibrationVersion: 1,
  calibrated: true,
  ready: true,
  nodes: [
    { id: 0,  x: 101, y: 134, zones: ['red'],              colors: ['red'],              divisions: 1, diameter: 8.6 },
    { id: 1,  x: 90,  y: 245, zones: ['red'],              colors: ['red'],              divisions: 1, diameter: 8.6 },
    { id: 2,  x: 183, y: 174, zones: ['red', 'gold'],      colors: ['red', 'gold'],      divisions: 2, diameter: 8.6 },
    { id: 3,  x: 173, y: 278, zones: ['red', 'gold'],      colors: ['red', 'gold'],      divisions: 2, diameter: 8.6 },
    { id: 4,  x: 263, y: 200, zones: ['gold'],             colors: ['gold'],             divisions: 1, diameter: 8.6 },
    { id: 5,  x: 338, y: 139, zones: ['gold', 'blue'],     colors: ['gold', 'blue'],     divisions: 2, diameter: 8.6 },
    { id: 6,  x: 342, y: 229, zones: ['gold'],             colors: ['gold'],             divisions: 1, diameter: 8.6 },
    { id: 7,  x: 103, y: 353, zones: ['green'],            colors: ['green'],            divisions: 1, diameter: 8.6 },
    { id: 8,  x: 184, y: 381, zones: ['green'],            colors: ['green'],            divisions: 1, diameter: 8.6 },
    { id: 9,  x: 258, y: 287, zones: ['gold', 'green'],    colors: ['gold', 'green'],    divisions: 2, diameter: 8.6 },
    { id: 10, x: 273, y: 374, zones: ['green', 'blue'],    colors: ['green', 'blue'],    divisions: 2, diameter: 8.6 },
    { id: 11, x: 148, y: 463, zones: ['green'],            colors: ['green'],            divisions: 1, diameter: 8.6 },
    { id: 12, x: 310, y: 459, zones: ['green'],            colors: ['green'],            divisions: 1, diameter: 8.6 },
    { id: 13, x: 441, y: 142, zones: ['blue'],             colors: ['blue'],             divisions: 1, diameter: 8.6 },
    { id: 14, x: 417, y: 378, zones: ['blue'],             colors: ['blue'],             divisions: 1, diameter: 8.6 },
    { id: 15, x: 539, y: 59,  zones: ['purple'],           colors: ['purple'],           divisions: 1, diameter: 8.6 },
    { id: 16, x: 633, y: 74,  zones: ['purple'],           colors: ['purple'],           divisions: 1, diameter: 8.6 },
    { id: 17, x: 727, y: 71,  zones: ['purple'],           colors: ['purple'],           divisions: 1, diameter: 8.6 },
    { id: 18, x: 543, y: 143, zones: ['blue', 'purple'],   colors: ['blue', 'purple'],   divisions: 2, diameter: 8.6 },
    { id: 19, x: 636, y: 179, zones: ['purple'],           colors: ['purple'],           divisions: 1, diameter: 8.6 },
    { id: 20, x: 736, y: 206, zones: ['purple', 'brown'],  colors: ['purple', 'brown'],  divisions: 2, diameter: 8.6 },
    { id: 21, x: 819, y: 128, zones: ['purple'],           colors: ['purple'],           divisions: 1, diameter: 8.6 },
    { id: 22, x: 545, y: 256, zones: ['blue', 'purple'],   colors: ['blue', 'purple'],   divisions: 2, diameter: 8.6 },
    { id: 23, x: 617, y: 322, zones: ['blue', 'brown'],    colors: ['blue', 'brown'],    divisions: 2, diameter: 8.6 },
    { id: 24, x: 543, y: 394, zones: ['blue', 'brown'],    colors: ['blue', 'brown'],    divisions: 2, diameter: 8.6 },
    { id: 25, x: 711, y: 327, zones: ['brown'],            colors: ['brown'],            divisions: 1, diameter: 8.6 },
    { id: 26, x: 836, y: 228, zones: ['brown'],            colors: ['brown'],            divisions: 1, diameter: 8.6 },
    { id: 27, x: 823, y: 324, zones: ['brown'],            colors: ['brown'],            divisions: 1, diameter: 8.6 },
    { id: 28, x: 629, y: 444, zones: ['brown'],            colors: ['brown'],            divisions: 1, diameter: 8.6 },
    { id: 29, x: 733, y: 444, zones: ['brown'],            colors: ['brown'],            divisions: 1, diameter: 8.6 },
    { id: 30, x: 835, y: 444, zones: ['brown'],            colors: ['brown'],            divisions: 1, diameter: 8.6 }
  ],
  edges: [
    [0, 1], [0, 2],
    [1, 3], [1, 7],
    [2, 3], [2, 4],
    [3, 4], [3, 7], [3, 8], [3, 9],
    [4, 5], [4, 6],
    [5, 6], [5, 13],
    [6, 9],
    [7, 8],
    [8, 9], [8, 10], [8, 11],
    [9, 10],
    [10, 12], [10, 14],
    [11, 12],
    [13, 18],
    [14, 24],
    [15, 16], [15, 18],
    [16, 17], [16, 18], [16, 19],
    [17, 20], [17, 21],
    [18, 19], [18, 22],
    [19, 20], [19, 22],
    [20, 25], [20, 26],
    [21, 26],
    [22, 23], [22, 24],
    [23, 24], [23, 25],
    [24, 28],
    [25, 27], [25, 28],
    [26, 27],
    [27, 29], [27, 30],
    [28, 29],
    [29, 30]
  ],
  startNodes: [0, 30],
  allStartNodes: [0, 30, 21, 11]
};

// ============================================================================
// BETA 9.0 — PRIMAL: 4 NOVOS HERÓIS (28 HERÓIS / 15 ARENAS / 840 CARTAS)
// T-Rex (Lutadora Grande) • Raptors (3 Heróis) • Chefe Neandertal • Mulher-Lagarto
// ============================================================================
HEROES_DATA.push(
  {
    id: 't_rex',
    name: 'T-Rex',
    iconImg: 'LAYOUT/ICONES DOS HEROIS/t rex.png',
    iconFallback: '🦖',
    hp: 27,
    move: 1,
    range: 1,
    isLargeFighter: true,
    largeReach: 2,
    colorClass: 'color-t_rex',
    cardBack: 'LAYOUT/VERSO DO BARALHO/t rex_verso.png',
    abilityCard: HABILIDADES_ARTS.t_rex,
    passive: 'LUTADORA GRANDE: Ocupa até 2 espaços conectados (cabeça + cauda), ataca a até 2 espaços mesmo sobre lutadores, ignora setas de sentido único, não usa passagens secretas e compra 1 carta no fim do turno.',
    sidekick: null,
    cards: [
      { name: '15000 Pounds of Muscle', titlePt: 'Força Colossal', type: 'ATAQUE', val: 3, boost: 3, count: 2, who: 'HERO', brm9key: 't_rex', img: 'BARALHOS/t rex/15000 pounds of muscle.png', desc: 'DURANTE O COMBATE: Ignore o valor da carta do oponente. APÓS O COMBATE: Sofra 2 de dano.' },
      { name: '65 Million Years of Gut Instinct', titlePt: 'Instinto Milenar', type: 'ESQUEMA', val: 0, boost: 3, count: 2, who: 'HERO', brm9key: 't_rex', img: 'BARALHOS/t rex/65 million years of gut instinct.png', desc: 'Escolha uma carta da sua pilha de descarte, exceto INSTINTO MILENAR, e adicione-a à sua mão.' },
      { name: 'Closer Than She Appears', titlePt: 'Ameaça Iminente', type: 'ESQUEMA', val: 0, boost: 2, count: 3, who: 'HERO', brm9key: 't_rex', img: 'BARALHOS/t rex/closer than seh appears.png', desc: 'Mova o T-Rex até 1 espaço. Compre 1 carta. Ganhe 1 ação.' },
      { name: 'Commanding Impact', titlePt: 'Impacto Avassalador', type: 'ATAQUE', val: 5, boost: 2, count: 3, who: 'HERO', brm9key: 't_rex', draw: 1, img: 'BARALHOS/t rex/commmanding impact.png', desc: 'APÓS O COMBATE: Compre 1 carta.' },
      { name: 'Momentous Shift', titlePt: 'Avanço Decisivo', type: 'VERSATIL', val: 3, boost: 2, count: 3, who: 'HERO', brm9key: 't_rex', img: 'BARALHOS/t rex/momentous shift.png', desc: 'DURANTE O COMBATE: Se seu lutador iniciou este turno em um espaço diferente, o valor desta carta passa a ser 5.' },
      { name: 'Reckless Lunge', titlePt: 'Investida Temerária', type: 'ATAQUE', val: 3, boost: 4, count: 3, who: 'HERO', brm9key: 't_rex', img: 'BARALHOS/t rex/reckless lunge.png', desc: 'APÓS O COMBATE: Cause 3 de dano ao lutador oponente. Sofra 3 de dano.' },
      { name: 'Ripples in the Water', titlePt: 'Tremor Primitivo', type: 'ESQUEMA', val: 0, boost: 2, count: 3, who: 'HERO', brm9key: 't_rex', img: 'BARALHOS/t rex/ripples in the water.png', desc: 'Coloque o T-Rex em qualquer espaço da sua zona. Em seguida, cada oponente com um lutador adjacente ao T-Rex descarta 1 carta aleatória.' },
      { name: 'Terrifying Roar', titlePt: 'Rugido Aterrorizante', type: 'VERSATIL', val: 3, boost: 3, count: 2, who: 'HERO', brm9key: 't_rex', img: 'BARALHOS/t rex/terrifying roar.png', desc: 'INSTANTÂNEO: Até o final do turno, os lutadores não podem sair de seus espaços.' },
      { name: 'Thrash', titlePt: 'Devastação', type: 'VERSATIL', val: 2, boost: 2, count: 3, who: 'HERO', brm9key: 't_rex', canBoostAtk: true, canBoostDef: true, img: 'BARALHOS/t rex/thrash.png', desc: 'DURANTE O COMBATE: Você pode REFORÇAR esta carta. APÓS O COMBATE: Se você venceu o combate, cause 1 de dano a cada lutador adversário na zona do T-Rex.' },
      { name: 'When Dinosaurs Ruled', titlePt: 'Domínio Primordial', type: 'ATAQUE', val: 2, boost: 3, count: 4, who: 'HERO', brm9key: 't_rex', canBoostAtk: true, img: 'BARALHOS/t rex/when dinosaurs ruled.png', desc: 'DURANTE O COMBATE: Você pode REFORÇAR esta carta. APÓS O COMBATE: Se você venceu o combate, compre 1 carta, ganhe 1 ação e receba 2 de dano.' },
      { name: "You're Just Making Her Angry", titlePt: 'Fúria Crescente', type: 'DEFESA', val: 1, boost: 1, count: 2, who: 'HERO', brm9key: 't_rex', canBoostDef: true, img: "BARALHOS/t rex/you're just making her angry.png", desc: 'DURANTE O COMBATE: Você pode REFORÇAR esta carta. APÓS O COMBATE: Se você venceu o combate, devolva esta carta à sua mão.' }
    ]
  },
  {
    id: 'raptors',
    name: 'Raptors',
    iconImg: 'LAYOUT/ICONES DOS HEROIS/raptor1.png',
    iconFallback: '🦎',
    hp: 7,
    move: 3,
    range: 1,
    multiHero: true,
    colorClass: 'color-raptors',
    cardBack: 'LAYOUT/VERSO DO BARALHO/raptors_verso.png',
    abilityCard: HABILIDADES_ARTS.raptors,
    passive: 'CAÇA EM GRUPO (3 HERÓIS): Todos os 3 Raptors (7 PV cada) são Heróis. Quando um Raptor atacar, some +1 ao valor da carta de ataque para cada outro Raptor adjacente ao defensor.',
    sidekick: {
      name: 'Raptor',
      count: 2,
      hp: 7,
      range: 1,
      allAreHeroes: true,
      iconImg: 'LAYOUT/ICONES DOS HEROIS/raptor2.png',
      iconImgs: [
        'LAYOUT/ICONES DOS HEROIS/raptor2.png',
        'LAYOUT/ICONES DOS HEROIS/raptor3.png'
      ],
      iconFallback: '🦎'
    },
    cards: [
      { name: 'Ambush', titlePt: 'Emboscada', type: 'ATAQUE', val: 2, boost: 3, count: 3, who: 'ANY', brm9key: 'raptors', img: 'BARALHOS/raptors/ambuch.png', desc: 'DURANTE O COMBATE: Seu adversário descarta 1 carta aleatória. Some o valor de reforço dela ao valor desta carta.' },
      { name: 'Clever Girl', titlePt: 'Espertinha', type: 'ATAQUE', val: 3, boost: 3, count: 3, who: 'ANY', brm9key: 'raptors', img: 'BARALHOS/raptors/clever girl.png', desc: 'APÓS O COMBATE: Se pelo menos um dos seus Raptors estiver adjacente ao lutador adversário, ganhe 1 ação.' },
      { name: 'Coordinated Attack Pattern', titlePt: 'Ataque Coordenado', type: 'ESQUEMA', val: 0, boost: 2, count: 2, who: 'ANY', brm9key: 'raptors', img: 'BARALHOS/raptors/coordinated attack pattern.png', desc: 'Escolha um dos seus Raptors. Você pode colocar cada um dos seus outros Raptors em qualquer espaço na zona do Raptor escolhido.' },
      { name: 'Decoy', titlePt: 'Isca', type: 'DEFESA', val: 3, boost: 1, count: 4, who: 'ANY', brm9key: 'raptors', img: 'BARALHOS/raptors/decoy.png', desc: 'INSTANTÂNEO: Escolha outro dos seus Raptors que ainda não foi derrotado. Você pode colocá-lo adjacente ao lutador adversário.' },
      { name: 'Disengage', titlePt: 'Recuar', type: 'ATAQUE', val: 4, boost: 2, count: 2, who: 'ANY', brm9key: 'raptors', img: 'BARALHOS/raptors/disengage.png', desc: 'APÓS O COMBATE: Mova seu Raptor para qualquer outro espaço na zona dele.' },
      { name: 'Eaten Alive', titlePt: 'Devorado Vivo', type: 'VERSATIL', val: 4, boost: 2, count: 3, who: 'ANY', brm9key: 'raptors', img: 'BARALHOS/raptors/eaten alive.png', desc: 'APÓS O COMBATE: Se você venceu o combate, cause 1 de dano a um lutador adversário adjacente.' },
      { name: 'Eviscerate', titlePt: 'Eviscerar', type: 'ATAQUE', val: 5, boost: 3, count: 2, who: 'ANY', brm9key: 'raptors', img: 'BARALHOS/raptors/eviscerate.png', desc: 'Ataque brutal de valor 5.' },
      { name: 'Feint', titlePt: 'Finta', type: 'VERSATIL', val: 2, boost: 1, count: 3, who: 'ANY', brm9key: 'raptors', isFeint: true, img: 'BARALHOS/raptors/feint.png', desc: 'INSTANTÂNEO: Cancele todos os efeitos da carta do seu adversário.' },
      { name: 'Pack Hunters', titlePt: 'Caçadores em Grupo', type: 'ATAQUE', val: 4, boost: 2, count: 2, who: 'ANY', brm9key: 'raptors', img: 'BARALHOS/raptors/pack hunters.png', desc: 'APÓS O COMBATE: Se você venceu o combate, cause 1 de dano ao lutador adversário para cada um dos seus Raptors adjacente a ele.' },
      { name: 'They Remember', titlePt: 'Eles se Lembram', type: 'ATAQUE', val: 2, boost: 2, count: 4, who: 'ANY', brm9key: 'raptors', img: 'BARALHOS/raptors/they remember.png', desc: 'APÓS O COMBATE: Ganhe 1 ação.' },
      { name: 'Working Things Out', titlePt: 'Encontrando uma Saída', type: 'ESQUEMA', val: 0, boost: 2, count: 2, who: 'ANY', brm9key: 'raptors', img: 'BARALHOS/raptors/working things out.png', desc: 'Mova cada um dos seus Raptors em até 3 espaços. Você pode movê-los através de espaços ocupados por lutadores adversários. Ganhe 1 ação.' }
    ]
  },
  {
    id: 'chefe_neandertal',
    name: 'Chefe Neandertal',
    iconImg: 'LAYOUT/ICONES DOS HEROIS/neandertal chefe.png',
    iconFallback: '🦴',
    hp: 14,
    move: 3,
    range: 2,
    colorClass: 'color-chefe_neandertal',
    cardBack: 'LAYOUT/VERSO DO BARALHO/neandertal_verso.png',
    abilityCard: HABILIDADES_ARTS.chefe_neandertal,
    passive: 'MESTRE DAS ARMADILHAS: Começa com 8 armadilhas. No início do seu turno, pode colocar 1 armadilha em espaço vazio na zona do Chefe. Quando inimigo pisa numa armadilha, para o movimento, sofre 1 de dano e você compra 1 carta.',
    sidekick: {
      name: 'Guerreiro Neandertal',
      count: 3,
      hp: 1,
      range: 2,
      iconImg: 'LAYOUT/ICONES DOS HEROIS/guerreiro1.png',
      iconImgs: [
        'LAYOUT/ICONES DOS HEROIS/guerreiro1.png',
        'LAYOUT/ICONES DOS HEROIS/guerreiro2.png',
        'LAYOUT/ICONES DOS HEROIS/guerreiro3.png'
      ],
      iconFallback: '🏹'
    },
    cards: [
      { name: 'Call for Backup', titlePt: 'Chamado da Tribo', type: 'ESQUEMA', val: 0, boost: 3, count: 2, who: 'HERO', brm9key: 'chefe_neandertal', img: 'BARALHOS/homem de neandertal/call for backup.png', desc: 'Escolha 2 opções diferentes: ► Coloque até 3 armadilhas ► Traga todos os seus Guerreiros Neandertais derrotados de volta à zona do Chefe Neandertal ► Compre 2 cartas.' },
      { name: 'Feint', titlePt: 'Finta', type: 'VERSATIL', val: 2, boost: 1, count: 3, who: 'ANY', brm9key: 'chefe_neandertal', isFeint: true, img: 'BARALHOS/homem de neandertal/feint.png', desc: 'INSTANTÂNEO: Anule todos os efeitos da carta adversária.' },
      { name: "I've Hunted Most Things That Can Hunt You", titlePt: 'Instinto de Caçador', type: 'DEFESA', val: 4, boost: 1, count: 2, who: 'HERO', brm9key: 'chefe_neandertal', img: "BARALHOS/homem de neandertal/i've hunted most things that can hunt you.png", desc: 'APÓS O COMBATE: Mova cada um dos seus lutadores em até 5 espaços. Eles podem atravessar espaços ocupados por lutadores adversários.' },
      { name: 'Leap Away', titlePt: 'Salto Evasivo', type: 'VERSATIL', val: 4, boost: 2, count: 3, who: 'ANY', brm9key: 'chefe_neandertal', img: 'BARALHOS/homem de neandertal/leap away.png', desc: 'APÓS O COMBATE: Se vencer, escolha um dos lutadores envolvidos e mova-o em até 4 espaços.' },
      { name: 'Regroup', titlePt: 'Reunir a Tribo', type: 'VERSATIL', val: 1, boost: 1, count: 3, who: 'ANY', brm9key: 'chefe_neandertal', isRegroup: true, draw: 1, drawWin: 2, img: 'BARALHOS/homem de neandertal/regroup.png', desc: 'APÓS O COMBATE: Compre 1 carta. Se vencer o combate, compre 2 cartas em vez de 1.' },
      { name: 'Remote Detonation', titlePt: 'Armadilha Ancestral', type: 'ESQUEMA', val: 0, boost: 2, count: 3, who: 'ANY', brm9key: 'chefe_neandertal', img: 'BARALHOS/homem de neandertal/remote detonation.png', desc: 'Escolha uma armadilha na mesma zona que um dos seus Guerreiros Neandertais. Cause 1 de dano a cada lutador adversário adjacente à armadilha. Devolva-a à caixa.' },
      { name: 'Rending Shot', titlePt: 'Golpe Repulsor', type: 'ATAQUE', val: 3, boost: 1, count: 4, who: 'ANY', brm9key: 'chefe_neandertal', pushEnemy: 3, img: 'BARALHOS/homem de neandertal/rending shot.png', desc: 'APÓS O COMBATE: Mova o lutador adversário em até 3 espaços.' },
      { name: 'Second Shot', titlePt: 'Segundo Golpe', type: 'ATAQUE', val: 2, boost: 3, count: 2, who: 'ANY', brm9key: 'chefe_neandertal', canBoostAtk: true, img: 'BARALHOS/homem de neandertal/second shot.png', desc: 'DURANTE O COMBATE: Você pode REFORÇAR este ataque.' },
      { name: 'Shoot Her!', titlePt: 'Flecha de Abertura', type: 'ATAQUE', val: 3, boost: 1, count: 2, who: 'HERO', brm9key: 'chefe_neandertal', img: 'BARALHOS/homem de neandertal/shoot her.png', desc: 'DURANTE O COMBATE: Se esta for sua primeira ação do turno, o valor desta carta passa a ser 5.' },
      { name: 'Tactical Advance', titlePt: 'Avanço da Tribo', type: 'VERSATIL', val: 3, boost: 3, count: 3, who: 'SIDEKICK', brm9key: 'chefe_neandertal', img: 'BARALHOS/homem de neandertal/tactical advance.png', desc: 'APÓS O COMBATE: Mova cada um dos seus Guerreiros Neandertais em até 2 espaços.' },
      { name: 'They Should All Be Destroyed', titlePt: 'Caçada Implacável', type: 'ATAQUE', val: 4, boost: 3, count: 3, who: 'HERO', brm9key: 'chefe_neandertal', img: 'BARALHOS/homem de neandertal/they should all be destroyed.png', desc: 'DURANTE O COMBATE: Some +1 ao valor deste ataque para cada marcador de armadilha adjacente ao lutador adversário.' }
    ]
  },
  {
    id: 'mulher_lagarto',
    name: 'Mulher-Lagarto',
    iconImg: 'LAYOUT/ICONES DOS HEROIS/mulher largato.png',
    iconFallback: '🦎',
    hp: 13,
    move: 2,
    range: 1,
    colorClass: 'color-mulher_lagarto',
    cardBack: 'LAYOUT/VERSO DO BARALHO/mulher largato_verso.png',
    abilityCard: HABILIDADES_ARTS.mulher_lagarto,
    passive: 'INSTINTO REPTILIANO: Começa com 5 fichas de percepção. Sempre que a Mulher-Lagarto ou o Homem-Lagarto se mover para um novo espaço, coloque 1 ficha de percepção nesse espaço (acumuláveis). Suas cartas consomem ou ativam essas fichas!',
    sidekick: {
      name: 'Homem-Lagarto',
      count: 1,
      hp: 7,
      range: 1,
      iconImg: 'LAYOUT/ICONES DOS HEROIS/homem largato.png',
      iconFallback: '🐊'
    },
    cards: [
      { name: 'Chaotician', titlePt: 'Mestre dos Instintos', type: 'VERSATIL', val: 2, boost: 3, count: 1, who: 'SIDEKICK', brm9key: 'mulher_lagarto', img: 'BARALHOS/mulher largato/chaotician.png', desc: 'APÓS O COMBATE: Coloque uma ficha de percepção em qualquer espaço.' },
      { name: 'Feint', titlePt: 'Finta', type: 'VERSATIL', val: 2, boost: 1, count: 3, who: 'ANY', brm9key: 'mulher_lagarto', isFeint: true, img: 'BARALHOS/mulher largato/feint.png', desc: 'INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente.' },
      { name: 'Hey, Hey, Hey!', titlePt: 'Chamado da Tribo', type: 'VERSATIL', val: 3, boost: 3, count: 1, who: 'ANY', brm9key: 'mulher_lagarto', img: 'BARALHOS/mulher largato/hey hey hey.png', desc: 'APÓS O COMBATE: Mova seu outro lutador até 4 espaços.' },
      { name: "I Think We're Back in Business", titlePt: 'Poder da Sabedoria', type: 'VERSATIL', val: 0, boost: 3, count: 3, who: 'HERO', brm9key: 'mulher_lagarto', img: "BARALHOS/mulher largato/i think we're back in business.png", desc: 'DURANTE O COMBATE: O valor desta carta é igual à quantidade de cartas na sua mão.' },
      { name: 'Life Finds a Way', titlePt: 'Renovação Ancestral', type: 'VERSATIL', val: 2, boost: 3, count: 2, who: 'SIDEKICK', brm9key: 'mulher_lagarto', img: 'BARALHOS/mulher largato/life finds a way.png', desc: 'APÓS O COMBATE: Seu oponente descarta a carta do topo do próprio baralho. O Homem-Lagarto e a Mulher-Lagarto recuperam vida igual ao valor de reforço da carta descartada.' },
      { name: 'Lock the Doors', titlePt: 'Barreira Tribal', type: 'DEFESA', val: 2, boost: 2, count: 2, who: 'ANY', brm9key: 'mulher_lagarto', pushSelf: 2, img: 'BARALHOS/mulher largato/lock the doors.png', desc: 'APÓS O COMBATE: Cause 2 de dano ao lutador adversário. Mova seu lutador até 2 espaços.' },
      { name: 'Must Go Faster', titlePt: 'Fuga Selvagem', type: 'VERSATIL', val: 3, boost: 2, count: 1, who: 'ANY', brm9key: 'mulher_lagarto', img: 'BARALHOS/mulher largato/must go faster.png', desc: 'APÓS O COMBATE: Se você venceu o combate, pode posicionar o Homem-Lagarto e a Mulher-Lagarto em quaisquer espaços.' },
      { name: 'Regroup', titlePt: 'Reagrupar', type: 'VERSATIL', val: 1, boost: 1, count: 2, who: 'ANY', brm9key: 'mulher_lagarto', isRegroup: true, draw: 1, drawWin: 2, img: 'BARALHOS/mulher largato/regroup.png', desc: 'APÓS O COMBATE: Compre 1 carta. Se você venceu o combate, compre 2 cartas em vez de 1.' },
      { name: 'Sexism in Survival Situations', titlePt: 'Desafio da Matriarca', type: 'VERSATIL', val: 1, boost: 2, count: 2, who: 'HERO', brm9key: 'mulher_lagarto', img: 'BARALHOS/mulher largato/sexism in survival situations.png', desc: 'DURANTE O COMBATE: Se o lutador adversário for um herói, o valor desta carta passa a ser 4. APÓS O COMBATE: Você pode mover a Mulher-Lagarto 1 espaço.' },
      { name: 'The Concept of Attraction', titlePt: 'Elo Ancestral', type: 'DEFESA', val: 2, boost: 2, count: 3, who: 'ANY', brm9key: 'mulher_lagarto', img: 'BARALHOS/mulher largato/the concept of attraction.png', desc: 'APÓS O COMBATE: Você pode colocar seu lutador em qualquer espaço que contenha uma ficha de percepção.' },
      { name: 'The Future Ex-Mrs. Malcolm', titlePt: 'Astúcia Reptiliana', type: 'ESQUEMA', val: 0, boost: 2, count: 1, who: 'SIDEKICK', brm9key: 'mulher_lagarto', img: "BARALHOS/mulher largato/the future ex'mrs malcolm.png", desc: 'Compre 2 cartas. Coloque uma ficha de percepção no espaço do Homem-Lagarto. Ganhe 1 ação.' },
      { name: 'Violently, If Necessary', titlePt: 'Fúria Territorial', type: 'VERSATIL', val: 3, boost: 3, count: 3, who: 'HERO', brm9key: 'mulher_lagarto', img: 'BARALHOS/mulher largato/violently if necessary.png', desc: 'APÓS O COMBATE: Cause 2 de dano a cada lutador adversário que esteja em um espaço com uma ficha de percepção ou adjacente a esse espaço.' },
      { name: 'Woman Inherits the Earth', titlePt: 'Herdeira da Terra', type: 'VERSATIL', val: 2, boost: 3, count: 3, who: 'HERO', brm9key: 'mulher_lagarto', img: 'BARALHOS/mulher largato/woman inherits the earth.png', desc: 'INSTANTÂNEO: Compre 1 carta. A Mulher-Lagarto recupera 1 ponto de vida por ficha de percepção no tabuleiro. Retire todas as fichas de percepção do tabuleiro.' },
      { name: "You Never Had Control, That's the Illusion", titlePt: 'Instinto Predador', type: 'ATAQUE', val: 2, boost: 2, count: 3, who: 'HERO', brm9key: 'mulher_lagarto', img: "BARALHOS/mulher largato/you never had control tha't the illusion.png", desc: 'DURANTE O COMBATE: Some ao valor desta carta a quantidade de fichas de percepção no tabuleiro. Em seguida, retire todas essas fichas do tabuleiro.' }
    ]
  }
);
