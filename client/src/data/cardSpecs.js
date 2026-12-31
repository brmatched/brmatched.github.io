// Metadados padronizados das cartas e habilidades (sincronizados com dados.js do BRMATCHED Beta 8.0 — 24 Heróis)
// Permite exibir a Caixa de Leitura Padronizada (fonte e tamanho fixos) no visualizador do site.

const CARD_SPECS_BY_HERO = {
  "medusa": {
    "ability": {
      "title": "Medusa",
      "type": "HABILIDADE",
      "hp": 16,
      "move": 3,
      "range": "À Distância",
      "sidekick": "Harpias (×3) · 1 PV",
      "desc": "No início do seu turno, você PODE causar 1 de dano a um oponente na zona da Medusa."
    },
    "cards": {
      "medusa-a-momentary-glance": {
        "title": "Um Olhar Fugaz",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 4,
        "who": "Medusa",
        "count": 2,
        "desc": "Cause 2 de dano a qualquer combatente na zona da Medusa."
      },
      "um-olhar-fugaz": {
        "title": "Um Olhar Fugaz",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 4,
        "who": "Medusa",
        "count": 2,
        "desc": "Cause 2 de dano a qualquer combatente na zona da Medusa."
      },
      "medusa-clutghing-claws": {
        "title": "Garras Apertadas",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Harpias",
        "count": 3,
        "desc": "APÓS O COMBATE: Seu oponente descarta 1 carta."
      },
      "garras-agarradoras": {
        "title": "Garras Apertadas",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Harpias",
        "count": 3,
        "desc": "APÓS O COMBATE: Seu oponente descarta 1 carta."
      },
      "medusa-dash": {
        "title": "Avanço",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova seu lutador em até 3 espaços."
      },
      "arrancada": {
        "title": "Avanço",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova seu lutador em até 3 espaços."
      },
      "medusa-feint": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta oponente."
      },
      "finta": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta oponente."
      },
      "medusa-gaze-of-stone": {
        "title": "Olhar de Pedra",
        "type": "ATAQUE",
        "val": 2,
        "boost": 4,
        "who": "Medusa",
        "count": 3,
        "desc": "APÓS O COMBATE: Se vencer o combate, cause 8 de dano ao oponente."
      },
      "olhar-de-pedra": {
        "title": "Segundo Golpe",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "Medusa",
        "count": 3,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR este ataque."
      },
      "medusa-hiss-and-slither": {
        "title": "Sibilar e Escorregar",
        "type": "DEFESA",
        "val": 4,
        "boost": 3,
        "who": "Medusa",
        "count": 3,
        "desc": "APÓS O COMBATE: Oponente descarta 1 carta."
      },
      "sibilar-e-escorregar": {
        "title": "Segundo Golpe",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "Medusa",
        "count": 3,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR este ataque."
      },
      "medusa-regroup": {
        "title": "Reagrupar",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta. Se vencer, compre 2."
      },
      "reagrupar": {
        "title": "Reagrupar",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta. Se vencer, compre 2."
      },
      "medusa-second-shot": {
        "title": "Segundo Golpe",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "Medusa",
        "count": 3,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR este ataque."
      },
      "segundo-golpe": {
        "title": "Segundo Golpe",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "Medusa",
        "count": 3,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR este ataque."
      },
      "medusa-snipe": {
        "title": "Mira Precisa",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta."
      },
      "tiro-certeiro": {
        "title": "Mira Precisa",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta."
      },
      "medusa-the-hounds-of-mighty-zeus": {
        "title": "Os Cães do Poderoso Zeus",
        "type": "VERSATIL",
        "val": 4,
        "boost": 3,
        "who": "Harpias",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova cada Harpia em até 3 espaços."
      },
      "os-caes-do-poderoso-zeus": {
        "title": "Os Cães do Poderoso Zeus",
        "type": "VERSATIL",
        "val": 4,
        "boost": 3,
        "who": "Harpias",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova cada Harpia em até 3 espaços."
      },
      "medusa-winged-frenzy": {
        "title": "Fúria Alada",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "Mova cada lutador até 3 espaços através de oponentes e retorne 1 Harpia à zona."
      },
      "frenesi-alado": {
        "title": "Fúria Alada",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "Mova cada lutador até 3 espaços através de oponentes e retorne 1 Harpia à zona."
      }
    }
  },
  "arthur": {
    "ability": {
      "title": "Rei Arthur",
      "type": "HABILIDADE",
      "hp": 18,
      "move": 2,
      "range": "Corpo a Corpo",
      "sidekick": "Merlin · 7 PV",
      "desc": "Ao atacar com Rei Arthur, você pode REFORÇAR o ataque descartando 1 carta."
    },
    "cards": {
      "arthur-aid-the-chosen-one": {
        "title": "Auxiliar o Escolhido",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Merlin",
        "count": 1,
        "desc": "APÓS O COMBATE: Se você venceu o combate, compre 2 cartas."
      },
      "auxilio-ao-escolhido": {
        "title": "Auxiliar o Escolhido",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Merlin",
        "count": 1,
        "desc": "APÓS O COMBATE: Se você venceu o combate, compre 2 cartas."
      },
      "arthur-bewilderment": {
        "title": "Desconcerto",
        "type": "DEFESA",
        "val": 0,
        "boost": 2,
        "who": "Merlin",
        "count": 2,
        "desc": "DURANTE O COMBATE: Evite todos os danos. APÓS O COMBATE: Você pode posicionar seu lutador em qualquer espaço ou permanecer onde está."
      },
      "perplexidade": {
        "title": "Desconcerto",
        "type": "DEFESA",
        "val": 0,
        "boost": 2,
        "who": "Merlin",
        "count": 2,
        "desc": "DURANTE O COMBATE: Evite todos os danos. APÓS O COMBATE: Você pode posicionar seu lutador em qualquer espaço ou permanecer onde está."
      },
      "arthur-comand-the-storms": {
        "title": "Comandar as Tempestades",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Merlin",
        "count": 2,
        "desc": "Mova cada lutador até 3 espaços."
      },
      "comandar-as-tempestades": {
        "title": "Comandar as Tempestades",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Merlin",
        "count": 2,
        "desc": "Mova cada lutador até 3 espaços."
      },
      "arthur-divine-intervention": {
        "title": "Intervenção Divina",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Rei Arthur",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova o Rei Arthur até 5 espaços."
      },
      "intervencao-divina": {
        "title": "Intervenção Divina",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Rei Arthur",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova o Rei Arthur até 5 espaços."
      },
      "arthur-excalibur": {
        "title": "Excalibur!",
        "type": "ATAQUE",
        "val": 6,
        "boost": 3,
        "who": "Rei Arthur",
        "count": 1,
        "desc": "Espada Lendária (Sem efeitos especiais)."
      },
      "excalibur": {
        "title": "Excalibur!",
        "type": "ATAQUE",
        "val": 6,
        "boost": 3,
        "who": "Rei Arthur",
        "count": 1,
        "desc": "Espada Lendária (Sem efeitos especiais)."
      },
      "arthur-feint": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele os efeitos da carta oponente."
      },
      "finta": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele os efeitos da carta oponente."
      },
      "arthur-momentous-shift": {
        "title": "Mudança Decisiva",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "DURANTE O COMBATE: Se começou o turno em outro espaço, o valor é 5."
      },
      "mudanca-decisiva": {
        "title": "Mudança Decisiva",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "DURANTE O COMBATE: Se começou o turno em outro espaço, o valor é 5."
      },
      "arthur-noble-sacrifice": {
        "title": "Sacrifício Nobre",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Rei Arthur",
        "count": 3,
        "desc": "DURANTE O COMBATE: Pode REFORÇAR."
      },
      "nobre-sacrificio": {
        "title": "Sacrifício Nobre",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Rei Arthur",
        "count": 3,
        "desc": "DURANTE O COMBATE: Pode REFORÇAR."
      },
      "arthur-prophecy": {
        "title": "Profecia",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Merlin",
        "count": 1,
        "desc": "Olhe 4 cartas do topo. Fique com 2 e coloque 2 de volta no topo em qualquer ordem."
      },
      "profecia": {
        "title": "Profecia",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Merlin",
        "count": 1,
        "desc": "Olhe 4 cartas do topo. Fique com 2 e coloque 2 de volta no topo em qualquer ordem."
      },
      "arthur-regroup": {
        "title": "Reagrupar",
        "type": "VERSATIL",
        "val": 1,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta. Se venceu, compre 2 em vez disso."
      },
      "reagrupar": {
        "title": "Reagrupar",
        "type": "VERSATIL",
        "val": 1,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta. Se venceu, compre 2 em vez disso."
      },
      "arthur-restless-spirits": {
        "title": "Espíritos Inquietos",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Merlin",
        "count": 1,
        "desc": "Escolha um espaço na zona de Merlin e um espaço adjacente a ele. Cause 2 de dano a cada combatente adversário nesses dois espaços. Se derrotar alguém, compre 1 carta."
      },
      "espiritos-inquietos": {
        "title": "Espíritos Inquietos",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Merlin",
        "count": 1,
        "desc": "Escolha um espaço na zona de Merlin e um espaço adjacente a ele. Cause 2 de dano a cada combatente adversário nesses dois espaços. Se derrotar alguém, compre 1 carta."
      },
      "arthur-skirmish": {
        "title": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu, mova um dos combatentes envolvidos em até 2."
      },
      "escaramuca": {
        "title": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu, mova um dos combatentes envolvidos em até 2."
      },
      "arthur-swift-strike": {
        "title": "Golpe Veloz",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova seu lutador até 4 espaços."
      },
      "golpe-veloz": {
        "title": "Excalibur!",
        "type": "ATAQUE",
        "val": 6,
        "boost": 3,
        "who": "Rei Arthur",
        "count": 1,
        "desc": "Espada Lendária (Sem efeitos especiais)."
      },
      "arthur-the-aid-of-morgana": {
        "title": "A Ajuda de Morgana",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Rei Arthur",
        "count": 1,
        "desc": "APÓS O COMBATE: Compre 2 cartas."
      },
      "o-auxilio-de-morgana": {
        "title": "A Ajuda de Morgana",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Rei Arthur",
        "count": 1,
        "desc": "APÓS O COMBATE: Compre 2 cartas."
      },
      "arthur-the-holy-grail": {
        "title": "O Santo Graal",
        "type": "DEFESA",
        "val": 1,
        "boost": 2,
        "who": "Rei Arthur",
        "count": 1,
        "desc": "APÓS O COMBATE: Se PV estiver <= 4, defina PV para 8."
      },
      "o-santo-graal": {
        "title": "O Santo Graal",
        "type": "DEFESA",
        "val": 1,
        "boost": 2,
        "who": "Rei Arthur",
        "count": 1,
        "desc": "APÓS O COMBATE: Se PV estiver <= 4, defina PV para 8."
      },
      "arthur-the-lady-of-the-lake": {
        "title": "A Dama do Lago",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Rei Arthur",
        "count": 1,
        "desc": "Busque a Excalibur no baralho ou descarte e adicione-a à sua mão."
      },
      "a-dama-do-lago": {
        "title": "Excalibur!",
        "type": "ATAQUE",
        "val": 6,
        "boost": 3,
        "who": "Rei Arthur",
        "count": 1,
        "desc": "Espada Lendária (Sem efeitos especiais)."
      }
    }
  },
  "alice": {
    "ability": {
      "title": "Alice",
      "type": "HABILIDADE",
      "hp": 13,
      "move": 2,
      "range": "Corpo a Corpo",
      "sidekick": "Coelho Raivoso · 8 PV",
      "desc": "Alterna Tamanho: GIGANTE (+2 Ataque) ou PEQUENA (+1 Defesa)."
    },
    "cards": {
      "alice-claws-that-catch": {
        "title": "Garras que Agarram",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Coelho Raivoso",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se alvo for Herói, valor é 5."
      },
      "garras-que-agarram": {
        "title": "Garras que Agarram",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Coelho Raivoso",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se alvo for Herói, valor é 5."
      },
      "alice-drink-me": {
        "title": "Beba-me",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Alice",
        "count": 2,
        "desc": "Compre 2 cartas. Altere o tamanho."
      },
      "beba-me": {
        "title": "Beba-me",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Alice",
        "count": 2,
        "desc": "Compre 2 cartas. Altere o tamanho."
      },
      "alice-eat-me": {
        "title": "Coma-me",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Alice",
        "count": 2,
        "desc": "Mova Alice até 3 espaços. Altere o tamanho."
      },
      "coma-me": {
        "title": "Tique-Taque Cortante",
        "type": "ATAQUE",
        "val": 3,
        "boost": 4,
        "who": "Alice",
        "count": 1,
        "desc": "APÓS O COMBATE: Se venceu, olhe a mão do oponente e escolha 1 carta para descartar."
      },
      "alice-feint": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele os efeitos."
      },
      "finta": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele os efeitos."
      },
      "alice-im-late-im-late": {
        "title": "Estou Atrasada, Estou Atrasada!",
        "type": "VERSATIL",
        "val": 2,
        "boost": 3,
        "who": "Alice",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova Alice até 5 espaços. Altere o tamanho."
      },
      "estou-atrasada-atrasada": {
        "title": "Estou Atrasada, Estou Atrasada!",
        "type": "VERSATIL",
        "val": 2,
        "boost": 3,
        "who": "Alice",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova Alice até 5 espaços. Altere o tamanho."
      },
      "alice-jaws-that-bite": {
        "title": "Mandíbulas que Mordem",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Coelho Raivoso",
        "count": 2,
        "desc": "APÓS O COMBATE: Cause 2 de dano a alguém adjacente."
      },
      "mandibulas-que-mordem": {
        "title": "Mandíbulas que Mordem",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Coelho Raivoso",
        "count": 2,
        "desc": "APÓS O COMBATE: Cause 2 de dano a alguém adjacente."
      },
      "alice-looking-glass": {
        "title": "Através do Espelho",
        "type": "DEFESA",
        "val": 2,
        "boost": 4,
        "who": "Alice",
        "count": 2,
        "desc": "APÓS O COMBATE: Escolha 2 efeitos diferentes: compre 2 cartas; cure 3 PV de Alice; ou posicione Alice em qualquer outra casa."
      },
      "atraves-do-espelho": {
        "title": "Tique-Taque Cortante",
        "type": "ATAQUE",
        "val": 3,
        "boost": 4,
        "who": "Alice",
        "count": 1,
        "desc": "APÓS O COMBATE: Se venceu, olhe a mão do oponente e escolha 1 carta para descartar."
      },
      "alice-mad-as-a-hatter": {
        "title": "Louco como um Chapeleiro",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Alice",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova cada um de seus lutadores até 2 espaços. Altere o tamanho."
      },
      "louco-como-um-chapeleiro": {
        "title": "Louco como um Chapeleiro",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Alice",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova cada um de seus lutadores até 2 espaços. Altere o tamanho."
      },
      "alice-manxome-foe": {
        "title": "Inimigo Temível",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Descarte o topo do baralho e some o BOOST dela a esta carta."
      },
      "inimigo-temivel": {
        "title": "Inimigo Temível",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Descarte o topo do baralho e some o BOOST dela a esta carta."
      },
      "alice-momentous-shift": {
        "title": "Mudança Decisiva",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se começou o turno em outro espaço, o valor é 5."
      },
      "mudanca-decisiva": {
        "title": "Mudança Decisiva",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se começou o turno em outro espaço, o valor é 5."
      },
      "alice-o-frabjous-day": {
        "title": "Oh, Dia Fabuloso!",
        "type": "ATAQUE",
        "val": 4,
        "boost": 4,
        "who": "Alice",
        "count": 1,
        "desc": "APÓS O COMBATE: Mude de tamanho."
      },
      "oh-dia-fabuloso": {
        "title": "Oh, Dia Fabuloso!",
        "type": "ATAQUE",
        "val": 4,
        "boost": 4,
        "who": "Alice",
        "count": 1,
        "desc": "APÓS O COMBATE: Mude de tamanho."
      },
      "alice-regroup": {
        "title": "Reagrupar",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 (ou 2 se vencer)."
      },
      "reagrupar": {
        "title": "Reagrupar",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 (ou 2 se vencer)."
      },
      "alice-skirmish": {
        "title": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu, mova um dos combatentes envolvidos em até 2."
      },
      "escaramuca": {
        "title": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu, mova um dos combatentes envolvidos em até 2."
      },
      "alice-snicker-snack": {
        "title": "Tique-Taque Cortante",
        "type": "ATAQUE",
        "val": 3,
        "boost": 4,
        "who": "Alice",
        "count": 1,
        "desc": "APÓS O COMBATE: Se venceu, olhe a mão do oponente e escolha 1 carta para descartar."
      },
      "truque-astuto": {
        "title": "Tique-Taque Cortante",
        "type": "ATAQUE",
        "val": 3,
        "boost": 4,
        "who": "Alice",
        "count": 1,
        "desc": "APÓS O COMBATE: Se venceu, olhe a mão do oponente e escolha 1 carta para descartar."
      },
      "alice-the-other-side-of-the-mushroom": {
        "title": "O Outro Lado do Cogumelo",
        "type": "ATAQUE",
        "val": 3,
        "boost": 4,
        "who": "Alice",
        "count": 1,
        "desc": "APÓS O COMBATE: Mova até 3 e mude tamanho."
      },
      "o-outro-lado-do-cogumelo": {
        "title": "O Outro Lado do Cogumelo",
        "type": "ATAQUE",
        "val": 3,
        "boost": 4,
        "who": "Alice",
        "count": 1,
        "desc": "APÓS O COMBATE: Mova até 3 e mude tamanho."
      }
    }
  },
  "sinbad": {
    "ability": {
      "title": "Sinbad",
      "type": "HABILIDADE",
      "hp": 15,
      "move": 2,
      "range": "Corpo a Corpo",
      "sidekick": "Marujo · 6 PV",
      "desc": "Manobras: +1 Mov. para cada VIAGEM no descarte."
    },
    "cards": {
      "sinbad-by-fortune-and-fate": {
        "title": "Por Fortuna e Destino",
        "type": "ATAQUE",
        "val": 3,
        "boost": 1,
        "who": "Marujo",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 2."
      },
      "pela-fortuna-e-destino": {
        "title": "Por Fortuna e Destino",
        "type": "ATAQUE",
        "val": 3,
        "boost": 1,
        "who": "Marujo",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 2."
      },
      "sinbad-commanding-impact": {
        "title": "Impacto Comandante",
        "type": "ATAQUE",
        "val": 5,
        "boost": 2,
        "who": "Qualquer",
        "count": 1,
        "desc": "APÓS O COMBATE: Compre 1 carta."
      },
      "impacto-avassalador": {
        "title": "Impacto Comandante",
        "type": "ATAQUE",
        "val": 5,
        "boost": 2,
        "who": "Qualquer",
        "count": 1,
        "desc": "APÓS O COMBATE: Compre 1 carta."
      },
      "sinbad-exploit": {
        "title": "Explorar Brecha",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 1 carta."
      },
      "aproveitar-a-brecha": {
        "title": "Explorar Brecha",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 1 carta."
      },
      "sinbad-feint": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele os efeitos."
      },
      "finta": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele os efeitos."
      },
      "sinbad-leap-away": {
        "title": "Salto de Fuga",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Se venceu, escolha um dos lutadores envolvidos e mova-o até 4."
      },
      "salto-distante": {
        "title": "Viagem à Cidade dos Macacos Canibais",
        "type": "ATAQUE",
        "val": 2,
        "boost": 1,
        "who": "Sinbad",
        "count": 1,
        "desc": "DURANTE O COMBATE: +1 por outra Viagem. APÓS O COMBATE: Cause 2 de dano ao combatente adversário deste combate."
      },
      "sinbad-momentous-shift": {
        "title": "Mudança Decisiva",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "DURANTE O COMBATE: Se começou o turno em outro espaço, o valor é 5."
      },
      "mudanca-decisiva": {
        "title": "Mudança Decisiva",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "DURANTE O COMBATE: Se começou o turno em outro espaço, o valor é 5."
      },
      "sinbad-regroup": {
        "title": "Reagrupar",
        "type": "VERSATIL",
        "val": 1,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 (ou 2 se vencer)."
      },
      "reagrupar": {
        "title": "Reagrupar",
        "type": "VERSATIL",
        "val": 1,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 (ou 2 se vencer)."
      },
      "sinbad-riches-beyond-compare": {
        "title": "Riquezas Incomparáveis",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Sinbad",
        "count": 2,
        "desc": "Compre 3."
      },
      "riquezas-incomparaveis": {
        "title": "Riquezas Incomparáveis",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Sinbad",
        "count": 2,
        "desc": "Compre 3."
      },
      "sinbad-toil-and-danger": {
        "title": "Labuta e Perigo",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Sinbad",
        "count": 4,
        "desc": "APÓS O COMBATE: Mova Sinbad em até 3 espaços."
      },
      "esforco-e-perigo": {
        "title": "Labuta e Perigo",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Sinbad",
        "count": 4,
        "desc": "APÓS O COMBATE: Mova Sinbad em até 3 espaços."
      },
      "sinbad-voyage-home": {
        "title": "Viagem de Volta para Casa",
        "type": "ATAQUE",
        "val": 2,
        "boost": 1,
        "who": "Sinbad",
        "count": 1,
        "desc": "DURANTE O COMBATE: +1 por Viagem. APÓS O COMBATE: Pegue as Viagens."
      },
      "viagem-para-casa": {
        "title": "Viagem à Cidade dos Macacos Canibais",
        "type": "ATAQUE",
        "val": 2,
        "boost": 1,
        "who": "Sinbad",
        "count": 1,
        "desc": "DURANTE O COMBATE: +1 por outra Viagem. APÓS O COMBATE: Cause 2 de dano ao combatente adversário deste combate."
      },
      "sinbad-voyage-to-the-cannibals-with-the-root-of-madness": {
        "title": "Viagem aos Canibais da Raiz da Loucura",
        "type": "ATAQUE",
        "val": 2,
        "boost": 1,
        "who": "Sinbad",
        "count": 1,
        "desc": "DURANTE O COMBATE: +1 por Viagem. APÓS O COMBATE: Mova 2."
      },
      "viagem-aos-canibais-da-raiz-da-loucura": {
        "title": "Viagem aos Canibais da Raiz da Loucura",
        "type": "ATAQUE",
        "val": 2,
        "boost": 1,
        "who": "Sinbad",
        "count": 1,
        "desc": "DURANTE O COMBATE: +1 por Viagem. APÓS O COMBATE: Mova 2."
      },
      "sinbad-voyage-to-the-city-of-the-king-of-serendib": {
        "title": "Viagem à Cidade do Rei de Serendib",
        "type": "ATAQUE",
        "val": 2,
        "boost": 1,
        "who": "Sinbad",
        "count": 1,
        "desc": "DURANTE O COMBATE: +1 por Viagem. APÓS O COMBATE: Compre 1."
      },
      "viagem-a-cidade-do-rei-de-serendib": {
        "title": "Viagem à Cidade do Rei de Serendib",
        "type": "ATAQUE",
        "val": 2,
        "boost": 1,
        "who": "Sinbad",
        "count": 1,
        "desc": "DURANTE O COMBATE: +1 por Viagem. APÓS O COMBATE: Compre 1."
      },
      "sinbad-voyage-to-the-city-of-the-man-eating-apes": {
        "title": "Viagem à Cidade dos Macacos Canibais",
        "type": "ATAQUE",
        "val": 2,
        "boost": 1,
        "who": "Sinbad",
        "count": 1,
        "desc": "DURANTE O COMBATE: +1 por outra Viagem. APÓS O COMBATE: Cause 2 de dano ao combatente adversário deste combate."
      },
      "viagem-a-cidade-dos-simios-devoradores": {
        "title": "Viagem à Cidade dos Macacos Canibais",
        "type": "ATAQUE",
        "val": 2,
        "boost": 1,
        "who": "Sinbad",
        "count": 1,
        "desc": "DURANTE O COMBATE: +1 por outra Viagem. APÓS O COMBATE: Cause 2 de dano ao combatente adversário deste combate."
      },
      "sinbad-voyage-to-the-creature-with-eyes-like-coals-of-fire": {
        "title": "Viagem à Criatura de Olhos de Brasa",
        "type": "ATAQUE",
        "val": 2,
        "boost": 1,
        "who": "Sinbad",
        "count": 1,
        "desc": "DURANTE O COMBATE: +1 por outra Viagem. APÓS O COMBATE: O adversário descarta 1 carta aleatória."
      },
      "viagem-a-criatura-de-olhos-em-brasa": {
        "title": "Viagem à Criatura de Olhos de Brasa",
        "type": "ATAQUE",
        "val": 2,
        "boost": 1,
        "who": "Sinbad",
        "count": 1,
        "desc": "DURANTE O COMBATE: +1 por outra Viagem. APÓS O COMBATE: O adversário descarta 1 carta aleatória."
      },
      "sinbad-voyage-to-the-island-that-was-a-whale": {
        "title": "Viagem à Ilha que Era uma Baleia",
        "type": "ATAQUE",
        "val": 2,
        "boost": 1,
        "who": "Sinbad",
        "count": 1,
        "desc": "DURANTE O COMBATE: +1 por Viagem. APÓS O COMBATE: Cura 2."
      },
      "viagem-a-ilha-que-era-uma-baleia": {
        "title": "Viagem à Cidade dos Macacos Canibais",
        "type": "ATAQUE",
        "val": 2,
        "boost": 1,
        "who": "Sinbad",
        "count": 1,
        "desc": "DURANTE O COMBATE: +1 por outra Viagem. APÓS O COMBATE: Cause 2 de dano ao combatente adversário deste combate."
      },
      "sinbad-voyage-to-the-valley-of-the-fiant-snakes": {
        "title": "Viagem ao Vale das Serpentes Gigantes",
        "type": "ATAQUE",
        "val": 2,
        "boost": 1,
        "who": "Sinbad",
        "count": 1,
        "desc": "DURANTE O COMBATE: +1 por Viagem. APÓS O COMBATE: Observe a mão do oponente."
      },
      "viagem-ao-vale-das-serpentes-gigantes": {
        "title": "Viagem ao Vale das Serpentes Gigantes",
        "type": "ATAQUE",
        "val": 2,
        "boost": 1,
        "who": "Sinbad",
        "count": 1,
        "desc": "DURANTE O COMBATE: +1 por Viagem. APÓS O COMBATE: Observe a mão do oponente."
      }
    }
  },
  "pegrande": {
    "ability": {
      "title": "Pé Grande",
      "type": "HABILIDADE",
      "hp": 16,
      "move": 3,
      "range": "Corpo a Corpo",
      "sidekick": "Jackalope · 6 PV",
      "desc": "No final do seu turno, se não houver combatentes adversários na zona do Pé Grande, você pode comprar 1 carta."
    },
    "cards": {
      "pegrande-crash-through-the-trees": {
        "title": "Atravessar as Árvores",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Pé Grande",
        "count": 2,
        "desc": "Mova o Pé Grande até 5 espaços. Você pode mover o Pé Grande através de espaços que contenham lutadores oponentes."
      },
      "atravessar-as-arvores": {
        "title": "Atravessar as Árvores",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Pé Grande",
        "count": 2,
        "desc": "Mova o Pé Grande até 5 espaços. Você pode mover o Pé Grande através de espaços que contenham lutadores oponentes."
      },
      "pegrande-disengage": {
        "title": "Desengajar",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Escolha um espaço vazio na zona deste lutador. Coloque este lutador nesse espaço."
      },
      "desengajar": {
        "title": "Desengajar",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Escolha um espaço vazio na zona deste lutador. Coloque este lutador nesse espaço."
      },
      "pegrande-feint": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente."
      },
      "finta": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente."
      },
      "pegrande-hoax": {
        "title": "Boato",
        "type": "VERSATIL",
        "val": 4,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova seu lutador até 5 espaços. Você pode mover esse lutador através de espaços que contenham lutadores oponentes."
      },
      "farsa": {
        "title": "Boato",
        "type": "VERSATIL",
        "val": 4,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova seu lutador até 5 espaços. Você pode mover esse lutador através de espaços que contenham lutadores oponentes."
      },
      "pegrande-its-just-your-imagination": {
        "title": "É Apenas Imaginação Sua",
        "type": "DEFESA",
        "val": 3,
        "boost": 3,
        "who": "Qualquer",
        "count": 2,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente."
      },
      "e-apenas-sua-imaginacao": {
        "title": "É Apenas Imaginação Sua",
        "type": "DEFESA",
        "val": 3,
        "boost": 3,
        "who": "Qualquer",
        "count": 2,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente."
      },
      "pegrande-jackalope-horns": {
        "title": "Chifres de Jackalope",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Jackalope",
        "count": 3,
        "desc": "Mova o Jackalope até 5 espaços. Você pode mover o Jackalope através de espaços que contenham lutadores oponentes. Em seguida, cause 2 pontos de dano a um único lutador adjacente ao Jackalope, à sua escolha."
      },
      "chifres-de-jackalope": {
        "title": "Chifres de Jackalope",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Jackalope",
        "count": 3,
        "desc": "Mova o Jackalope até 5 espaços. Você pode mover o Jackalope através de espaços que contenham lutadores oponentes. Em seguida, cause 2 pontos de dano a um único lutador adjacente ao Jackalope, à sua escolha."
      },
      "pegrande-larger-than-life": {
        "title": "Maior que a Vida",
        "type": "ATAQUE",
        "val": 6,
        "boost": 3,
        "who": "Pé Grande",
        "count": 3,
        "desc": "Ataque poderoso de valor 6 sem efeito adicional."
      },
      "maior-que-a-vida": {
        "title": "Maior que a Vida",
        "type": "ATAQUE",
        "val": 6,
        "boost": 3,
        "who": "Pé Grande",
        "count": 3,
        "desc": "Ataque poderoso de valor 6 sem efeito adicional."
      },
      "pegrande-momentous-shift": {
        "title": "Mudança Monumental",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "DURANTE O COMBATE: Se o seu lutador começou este turno em um espaço diferente, o valor desta carta é 5."
      },
      "mudanca-decisiva": {
        "title": "Mudança Monumental",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "DURANTE O COMBATE: Se o seu lutador começou este turno em um espaço diferente, o valor desta carta é 5."
      },
      "pegrande-regroup": {
        "title": "Reagrupar",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta. Se você venceu o combate, compre 2 cartas em vez disso."
      },
      "reagrupar": {
        "title": "Reagrupar",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta. Se você venceu o combate, compre 2 cartas em vez disso."
      },
      "pegrande-savagery": {
        "title": "Selvageria",
        "type": "ATAQUE",
        "val": 4,
        "boost": 3,
        "who": "Pé Grande",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu o combate, cause 1 ponto de dano a cada lutador adjacente ao Pé Grande."
      },
      "selvageria": {
        "title": "Selvageria",
        "type": "ATAQUE",
        "val": 4,
        "boost": 3,
        "who": "Pé Grande",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu o combate, cause 1 ponto de dano a cada lutador adjacente ao Pé Grande."
      },
      "pegrande-skirmish": {
        "title": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu o combate, escolha um dos lutadores envolvidos e mova-o até 2 espaços."
      },
      "escaramuca": {
        "title": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu o combate, escolha um dos lutadores envolvidos e mova-o até 2 espaços."
      }
    }
  },
  "robinhood": {
    "ability": {
      "title": "Robin Hood",
      "type": "HABILIDADE",
      "hp": 13,
      "move": 2,
      "range": "À Distância",
      "sidekick": "Fora da Lei (×4) · 1 PV",
      "desc": "Após atacar, você pode mover o lutador que atacou até 2 espaços (Robin Hood ou Fora da Lei)."
    },
    "cards": {
      "robinhood-a-hunters-eye": {
        "title": "Olho de Caçador",
        "type": "ATAQUE",
        "val": 5,
        "boost": 4,
        "who": "Robin Hood",
        "count": 3,
        "desc": "Ataque preciso à distância de valor 5 sem efeito adicional."
      },
      "olho-de-cacador": {
        "title": "Olho de Caçador",
        "type": "ATAQUE",
        "val": 5,
        "boost": 4,
        "who": "Robin Hood",
        "count": 3,
        "desc": "Ataque preciso à distância de valor 5 sem efeito adicional."
      },
      "robinhood-ambush": {
        "title": "Emboscada",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: O oponente descarta 1 carta aleatória. Adicione o valor de BOOST dela ao valor de ataque desta carta."
      },
      "emboscada": {
        "title": "Emboscada",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: O oponente descarta 1 carta aleatória. Adicione o valor de BOOST dela ao valor de ataque desta carta."
      },
      "robinhood-defenders-of-sherwood": {
        "title": "Defensores de Sherwood",
        "type": "DEFESA",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 1 carta. Retorne um Fora da Lei derrotado (se houver) a qualquer espaço na zona de Robin Hood."
      },
      "defensores-de-sherwood": {
        "title": "Defensores de Sherwood",
        "type": "DEFESA",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 1 carta. Retorne um Fora da Lei derrotado (se houver) a qualquer espaço na zona de Robin Hood."
      },
      "robinhood-disarming-shot": {
        "title": "Tiro Desarmante",
        "type": "ATAQUE",
        "val": 4,
        "boost": 3,
        "who": "Robin Hood",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre uma quantidade de cartas igual ao dano causado ao combatente adversário."
      },
      "tiro-desarmante": {
        "title": "Tiro Desarmante",
        "type": "ATAQUE",
        "val": 4,
        "boost": 3,
        "who": "Robin Hood",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre uma quantidade de cartas igual ao dano causado ao combatente adversário."
      },
      "robinhood-feint": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do oponente."
      },
      "finta": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do oponente."
      },
      "robinhood-highway-robbery": {
        "title": "Assalto na Estrada",
        "type": "ATAQUE",
        "val": 2,
        "boost": 2,
        "who": "Fora da Lei",
        "count": 4,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta adversária e ignore seu valor de defesa."
      },
      "assalto-na-estrada": {
        "title": "Assalto na Estrada",
        "type": "ATAQUE",
        "val": 2,
        "boost": 2,
        "who": "Fora da Lei",
        "count": 4,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta adversária e ignore seu valor de defesa."
      },
      "robinhood-piercing-shot": {
        "title": "Tiro Perfurante",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Robin Hood",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 2 cartas."
      },
      "tiro-perfurante": {
        "title": "Tiro Perfurante",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Robin Hood",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 2 cartas."
      },
      "robinhood-regroup": {
        "title": "Reagrupar",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta; se venceu, compre 2 em vez disso."
      },
      "reagrupar": {
        "title": "Reagrupar",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta; se venceu, compre 2 em vez disso."
      },
      "robinhood-snark": {
        "title": "Escárnio",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se seu lutador estiver adjacente ao adversário, compre 1 carta."
      },
      "zombaria": {
        "title": "Escárnio",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se seu lutador estiver adjacente ao adversário, compre 1 carta."
      },
      "robinhood-steal-from-the-rich": {
        "title": "Roubo dos Ricos",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Robin Hood",
        "count": 3,
        "desc": "Compre 1 carta e escolha um oponente. Ele pode descartar 1 carta; se não descartar, compre mais 1 carta."
      },
      "roubar-dos-ricos": {
        "title": "Roubo dos Ricos",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Robin Hood",
        "count": 3,
        "desc": "Compre 1 carta e escolha um oponente. Ele pode descartar 1 carta; se não descartar, compre mais 1 carta."
      },
      "robinhood-wily-fighting": {
        "title": "Luta Astuta",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Cause 1 de dano a cada lutador adversário adjacente ao seu lutador."
      },
      "luta-astuta": {
        "title": "Luta Astuta",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Cause 1 de dano a cada lutador adversário adjacente ao seu lutador."
      }
    }
  },
  "sherlock": {
    "ability": {
      "title": "Sherlock Holmes",
      "type": "HABILIDADE",
      "hp": 16,
      "move": 2,
      "range": "Corpo a Corpo",
      "sidekick": "Dr. Watson · 8 PV",
      "desc": "Os efeitos das cartas de HOLMES e DR. WATSON não podem ser cancelados por um oponente. (Os efeitos das cartas QUALQUER podem ser cancelados.)"
    },
    "cards": {
      "sherlock-service-revolver": {
        "title": "Revólver de Serviço",
        "type": "ATAQUE",
        "val": 5,
        "boost": 3,
        "who": "Dr. Watson",
        "count": 2,
        "desc": "Revólver de serviço."
      },
      "revolver-de-servico": {
        "title": "Revólver de Serviço",
        "type": "ATAQUE",
        "val": 5,
        "boost": 3,
        "who": "Dr. Watson",
        "count": 2,
        "desc": "Revólver de serviço."
      },
      "sherlock-the-game-is-afoot": {
        "title": "O Jogo Está em Andamento",
        "type": "ATAQUE",
        "val": 5,
        "boost": 2,
        "who": "Sherlock Holmes",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova Holmes até 3 espaços."
      },
      "o-jogo-esta-em-andamento": {
        "title": "O Jogo Está em Andamento",
        "type": "ATAQUE",
        "val": 5,
        "boost": 2,
        "who": "Sherlock Holmes",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova Holmes até 3 espaços."
      },
      "sherlock-elementary": {
        "title": "Elementar",
        "type": "DEFESA",
        "val": 3,
        "boost": 3,
        "who": "Sherlock Holmes",
        "count": 2,
        "desc": "Jogue esta carta virada para cima. Preveja o valor de ataque impresso na carta do oponente. DURANTE O COMBATE: Se você previu o valor correto, cancele todos os efeitos da carta do seu oponente e ignore o valor de ataque dela."
      },
      "elementar": {
        "title": "Elementar",
        "type": "DEFESA",
        "val": 3,
        "boost": 3,
        "who": "Sherlock Holmes",
        "count": 2,
        "desc": "Jogue esta carta virada para cima. Preveja o valor de ataque impresso na carta do oponente. DURANTE O COMBATE: Se você previu o valor correto, cancele todos os efeitos da carta do seu oponente e ignore o valor de ataque dela."
      },
      "sherlock-counterpunch": {
        "title": "Contragolpe",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Sherlock Holmes",
        "count": 3,
        "desc": "APÓS O COMBATE: Se Holmes estiver adjacente ao lutador oponente, cause 2 pontos de dano a esse lutador."
      },
      "contragolpe": {
        "title": "Contragolpe",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Sherlock Holmes",
        "count": 3,
        "desc": "APÓS O COMBATE: Se Holmes estiver adjacente ao lutador oponente, cause 2 pontos de dano a esse lutador."
      },
      "sherlock-deduce-strategy": {
        "title": "Estratégia Dedutiva",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Sherlock Holmes",
        "count": 3,
        "desc": "DURANTE O COMBATE: Você pode alterar o valor impresso da carta do oponente para o valor de REFORÇO dela. (Se uma carta não tiver um valor de REFORÇO, ela é considerada como 0.)"
      },
      "estrategia-dedutiva": {
        "title": "Estratégia Dedutiva",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Sherlock Holmes",
        "count": 3,
        "desc": "DURANTE O COMBATE: Você pode alterar o valor impresso da carta do oponente para o valor de REFORÇO dela. (Se uma carta não tiver um valor de REFORÇO, ela é considerada como 0.)"
      },
      "sherlock-education-never-ends": {
        "title": "O Aprendizado Nunca Termina",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, seu oponente compra 1 carta. Se você perdeu o combate, você compra 2 cartas."
      },
      "o-aprendizado-nunca-termina": {
        "title": "O Aprendizado Nunca Termina",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, seu oponente compra 1 carta. Se você perdeu o combate, você compra 2 cartas."
      },
      "sherlock-fixed-point-in-a-changing-age": {
        "title": "Ponto Fixo em uma Época de Mudanças",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Dr. Watson",
        "count": 2,
        "desc": "APÓS O COMBATE: Se o Dr. Watson estiver adjacente a Holmes, ambos recuperam 1 ponto de vida."
      },
      "ponto-fixo-em-uma-epoca-de-mudancas": {
        "title": "Ponto Fixo em uma Época de Mudanças",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Dr. Watson",
        "count": 2,
        "desc": "APÓS O COMBATE: Se o Dr. Watson estiver adjacente a Holmes, ambos recuperam 1 ponto de vida."
      },
      "sherlock-study-methods": {
        "title": "Métodos de Estudo",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, olhe a mão do seu oponente."
      },
      "metodos-de-estudo": {
        "title": "Métodos de Estudo",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, olhe a mão do seu oponente."
      },
      "sherlock-feint": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente."
      },
      "finta": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente."
      },
      "sherlock-administer-aid": {
        "title": "Auxílio Essencial",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Dr. Watson",
        "count": 2,
        "desc": "Coloque o Dr. Watson em um espaço adjacente a Holmes. Holmes recupera 1 ponto de vida. Compre 1 carta."
      },
      "auxilio-essencial": {
        "title": "Auxílio Essencial",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Dr. Watson",
        "count": 2,
        "desc": "Coloque o Dr. Watson em um espaço adjacente a Holmes. Holmes recupera 1 ponto de vida. Compre 1 carta."
      },
      "sherlock-confirm-suspicion": {
        "title": "Confirmar Suspeita",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Sherlock Holmes",
        "count": 3,
        "desc": "Escolha um oponente e nomeie um valor. Seu oponente deve escolher e descartar uma carta que corresponda ao valor de ataque ou defesa nomeado. O herói dele sofre dano igual ao valor de REFORÇO da carta descartada. Se ele não tiver uma carta com o valor nomeado, ele deve revelar a própria mão."
      },
      "confirmar-suspeita": {
        "title": "Confirmar Suspeita",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Sherlock Holmes",
        "count": 3,
        "desc": "Escolha um oponente e nomeie um valor. Seu oponente deve escolher e descartar uma carta que corresponda ao valor de ataque ou defesa nomeado. O herói dele sofre dano igual ao valor de REFORÇO da carta descartada. Se ele não tiver uma carta com o valor nomeado, ele deve revelar a própria mão."
      },
      "sherlock-eliminate-the-impossible": {
        "title": "Eliminar o Impossível",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Sherlock Holmes",
        "count": 2,
        "desc": "Escolha um oponente. Olhe a mão dele e escolha 1 carta para ele descartar."
      },
      "eliminar-o-impossivel": {
        "title": "Eliminar o Impossível",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Sherlock Holmes",
        "count": 2,
        "desc": "Escolha um oponente. Olhe a mão dele e escolha 1 carta para ele descartar."
      },
      "sherlock-master-of-disguise": {
        "title": "Mestre do Disfarce",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Sherlock Holmes",
        "count": 2,
        "desc": "Escolha um oponente. Holmes troca de lugar com o herói dele. Cause 1 ponto de dano a esse herói."
      },
      "mestre-do-disfarce": {
        "title": "Mestre do Disfarce",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Sherlock Holmes",
        "count": 2,
        "desc": "Escolha um oponente. Holmes troca de lugar com o herói dele. Cause 1 ponto de dano a esse herói."
      }
    }
  },
  "dracula": {
    "ability": {
      "title": "Drácula",
      "type": "HABILIDADE",
      "hp": 13,
      "move": 2,
      "range": "Corpo a Corpo",
      "sidekick": "Irmãs (×3) · 1 PV",
      "desc": "No início do seu turno, você pode causar 1 ponto de dano a um lutador adjacente ao Drácula. Se causar esse dano, compre 1 carta."
    },
    "cards": {
      "dracula-beastform": {
        "title": "Forma Bestial",
        "type": "ATAQUE",
        "val": 6,
        "boost": 4,
        "who": "Drácula",
        "count": 2,
        "desc": "DURANTE O COMBATE: Você pode descartar qualquer número de cartas da sua mão. O valor desta carta aumenta em +1 para cada carta descartada."
      },
      "forma-bestial": {
        "title": "Forma Bestial",
        "type": "ATAQUE",
        "val": 6,
        "boost": 4,
        "who": "Drácula",
        "count": 2,
        "desc": "DURANTE O COMBATE: Você pode descartar qualquer número de cartas da sua mão. O valor desta carta aumenta em +1 para cada carta descartada."
      },
      "dracula-thirst-for-sustenance": {
        "title": "Sede por Sustento",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "Irmãs",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu o combate, coloque Drácula em qualquer espaço adjacente ao lutador oponente."
      },
      "sede-por-sustento": {
        "title": "Sede por Sustento",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "Irmãs",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu o combate, coloque Drácula em qualquer espaço adjacente ao lutador oponente."
      },
      "dracula-ambush": {
        "title": "Emboscada",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Seu oponente descarta 1 carta aleatória. Adicione o valor de BOOST dela ao valor de ataque desta carta."
      },
      "emboscada": {
        "title": "Emboscada",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Seu oponente descarta 1 carta aleatória. Adicione o valor de BOOST dela ao valor de ataque desta carta."
      },
      "dracula-feeding-frenzy": {
        "title": "Fúria da Alimentação",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Drácula",
        "count": 2,
        "desc": "DURANTE O COMBATE: O valor desta carta aumenta em +1 para cada Irmã na mesma zona que o lutador oponente."
      },
      "furia-da-alimentacao": {
        "title": "Fúria da Alimentação",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Drácula",
        "count": 2,
        "desc": "DURANTE O COMBATE: O valor desta carta aumenta em +1 para cada Irmã na mesma zona que o lutador oponente."
      },
      "dracula-do-my-bidding": {
        "title": "A Meu Comando",
        "type": "DEFESA",
        "val": 3,
        "boost": 3,
        "who": "Drácula",
        "count": 2,
        "desc": "INSTANTÂNEO: Devolva a carta de ataque do seu oponente para a mão dele. Olhe a mão dele e escolha uma carta de ataque ou versátil para ele jogar. (Pode ser a mesma carta.)"
      },
      "a-meu-comando": {
        "title": "A Meu Comando",
        "type": "DEFESA",
        "val": 3,
        "boost": 3,
        "who": "Drácula",
        "count": 2,
        "desc": "INSTANTÂNEO: Devolva a carta de ataque do seu oponente para a mão dele. Olhe a mão dele e escolha uma carta de ataque ou versátil para ele jogar. (Pode ser a mesma carta.)"
      },
      "dracula-look-into-my-eyes": {
        "title": "Olhe nos Meus Olhos",
        "type": "DEFESA",
        "val": 1,
        "boost": 2,
        "who": "Drácula",
        "count": 2,
        "desc": "DURANTE O COMBATE: Adicione o valor de REFORÇO da carta de ataque do seu oponente ao valor de defesa desta carta."
      },
      "olhe-nos-meus-olhos": {
        "title": "Olhe nos Meus Olhos",
        "type": "DEFESA",
        "val": 1,
        "boost": 2,
        "who": "Drácula",
        "count": 2,
        "desc": "DURANTE O COMBATE: Adicione o valor de REFORÇO da carta de ataque do seu oponente ao valor de defesa desta carta."
      },
      "dracula-exploit": {
        "title": "Explorar",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 1 carta."
      },
      "explorar": {
        "title": "Explorar",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 1 carta."
      },
      "dracula-dash": {
        "title": "Investida",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova seu lutador até 3 espaços."
      },
      "investida": {
        "title": "Investida",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova seu lutador até 3 espaços."
      },
      "dracula-feint": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente."
      },
      "finta": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente."
      },
      "dracula-baptism-of-blood": {
        "title": "Batismo de Sangue",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Drácula",
        "count": 2,
        "desc": "Recupere 2 pontos de vida. Retorne uma Irmã derrotada (se houver) para qualquer espaço na zona de Drácula."
      },
      "batismo-de-sangue": {
        "title": "Batismo de Sangue",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Drácula",
        "count": 2,
        "desc": "Recupere 2 pontos de vida. Retorne uma Irmã derrotada (se houver) para qualquer espaço na zona de Drácula."
      },
      "dracula-mistform": {
        "title": "Névoa Fantasmagórica",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Drácula",
        "count": 2,
        "desc": "Coloque Drácula em qualquer espaço. Ganhe 1 ação."
      },
      "nevoa-fantasmagorica": {
        "title": "Névoa Fantasmagórica",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Drácula",
        "count": 2,
        "desc": "Coloque Drácula em qualquer espaço. Ganhe 1 ação."
      },
      "dracula-prey-upon": {
        "title": "Presa Fácil",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 4,
        "who": "Drácula",
        "count": 2,
        "desc": "Causa 1 ponto de dano a todos os lutadores oponentes adjacentes a Drácula. Drácula recupera 1 ponto de vida para cada ponto de dano causado."
      },
      "presa-facil": {
        "title": "Presa Fácil",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 4,
        "who": "Drácula",
        "count": 2,
        "desc": "Causa 1 ponto de dano a todos os lutadores oponentes adjacentes a Drácula. Drácula recupera 1 ponto de vida para cada ponto de dano causado."
      },
      "dracula-ravening-seduction": {
        "title": "Sedução Impiedosa",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Irmãs",
        "count": 3,
        "desc": "Mova qualquer lutador até 2 espaços. Após o movimento, cause 1 ponto de dano ao lutador movido para cada Irmã adjacente a ele."
      },
      "seducao-impiedosa": {
        "title": "Sedução Impiedosa",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Irmãs",
        "count": 3,
        "desc": "Mova qualquer lutador até 2 espaços. Após o movimento, cause 1 ponto de dano ao lutador movido para cada Irmã adjacente a ele."
      }
    }
  },
  "invisible": {
    "ability": {
      "title": "Homem Invisível",
      "type": "HABILIDADE",
      "hp": 15,
      "move": 2,
      "range": "Corpo a Corpo",
      "sidekick": "Sem ajudante",
      "desc": "No início da partida, após posicionar o Homem Invisível, coloque 3 fichas de névoa em espaços diferentes de sua zona. Quando o Homem Invisível estiver em um espaço com uma ficha de névoa, adicione +1 ao valor de suas cartas de defesa. O Homem Invisível pode se mover entre dois espaços com fichas de névoa como se fossem adjacentes."
    },
    "cards": {
      "invisible-surprise-attack": {
        "title": "Ataque Surpresa",
        "type": "ATAQUE",
        "val": 5,
        "boost": 1,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente. APÓS O COMBATE: Se o Homem Invisível estiver em um espaço com uma ficha de névoa, mova essa ficha de névoa para outro espaço."
      },
      "ataque-surpresa": {
        "title": "Ataque Surpresa",
        "type": "ATAQUE",
        "val": 5,
        "boost": 1,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente. APÓS O COMBATE: Se o Homem Invisível estiver em um espaço com uma ficha de névoa, mova essa ficha de névoa para outro espaço."
      },
      "invisible-emerge-from-mist": {
        "title": "Surgir da Névoa",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se o Homem Invisível começou este turno em um espaço com uma ficha de névoa, o valor desta carta passa a ser 5."
      },
      "surgir-da-nevoa": {
        "title": "Surgir da Névoa",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se o Homem Invisível começou este turno em um espaço com uma ficha de névoa, o valor desta carta passa a ser 5."
      },
      "invisible-slip-away": {
        "title": "Fuga na Névoa",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Homem Invisível",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova 1 ficha de névoa para um espaço sem um combatente e, em seguida, coloque o Homem Invisível nesse espaço."
      },
      "fuga-na-nevoa": {
        "title": "Fuga na Névoa",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Homem Invisível",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova 1 ficha de névoa para um espaço sem um combatente e, em seguida, coloque o Homem Invisível nesse espaço."
      },
      "invisible-into-thin-air": {
        "title": "No Ar Rarefeito",
        "type": "DEFESA",
        "val": 4,
        "boost": 1,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova o Homem Invisível até 1 espaço. Seu oponente então move uma ficha de névoa até 3 espaços."
      },
      "no-ar-rarefeito": {
        "title": "No Ar Rarefeito",
        "type": "DEFESA",
        "val": 4,
        "boost": 1,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova o Homem Invisível até 1 espaço. Seu oponente então move uma ficha de névoa até 3 espaços."
      },
      "invisible-coded-notes": {
        "title": "Anotações Codificadas",
        "type": "DEFESA",
        "val": 3,
        "boost": 2,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 3 cartas, depois escolha 2 cartas da sua mão e coloque-as no topo do seu baralho em qualquer ordem."
      },
      "anotacoes-codificadas": {
        "title": "Anotações Codificadas",
        "type": "DEFESA",
        "val": 3,
        "boost": 2,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 3 cartas, depois escolha 2 cartas da sua mão e coloque-as no topo do seu baralho em qualquer ordem."
      },
      "invisible-lurking": {
        "title": "Espreitando",
        "type": "DEFESA",
        "val": 2,
        "boost": 2,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 1 carta e escolha 1 efeito: mova o Homem Invisível para um espaço com uma ficha de névoa OU mova 1 ficha de névoa até 3 espaços."
      },
      "espreitando": {
        "title": "Espreitando",
        "type": "DEFESA",
        "val": 2,
        "boost": 2,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 1 carta e escolha 1 efeito: mova o Homem Invisível para um espaço com uma ficha de névoa OU mova 1 ficha de névoa até 3 espaços."
      },
      "invisible-confound": {
        "title": "Confundir",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "APÓS O COMBATE: Seu oponente pode optar por descartar 1 carta. Caso contrário, você pode mover cada ficha de névoa para qualquer outro espaço."
      },
      "confundir": {
        "title": "Confundir",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "APÓS O COMBATE: Seu oponente pode optar por descartar 1 carta. Caso contrário, você pode mover cada ficha de névoa para qualquer outro espaço."
      },
      "invisible-dreaming-of-revenge": {
        "title": "Sonho de Vingança",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "APÓS O COMBATE: Se o Homem Invisível estiver em um espaço com uma ficha de névoa, todos os combatentes oponentes em espaços com fichas de névoa sofrem 1 ponto de dano."
      },
      "sonho-de-vinganca": {
        "title": "Sonho de Vingança",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "APÓS O COMBATE: Se o Homem Invisível estiver em um espaço com uma ficha de névoa, todos os combatentes oponentes em espaços com fichas de névoa sofrem 1 ponto de dano."
      },
      "invisible-covert-preparation": {
        "title": "Preparação Secreta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Homem Invisível",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta. Mova 1 ficha de névoa até 2 espaços e, em seguida, seu oponente move uma ficha de névoa diferente até 2 espaços."
      },
      "preparacao-secreta": {
        "title": "Preparação Secreta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Homem Invisível",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta. Mova 1 ficha de névoa até 2 espaços e, em seguida, seu oponente move uma ficha de névoa diferente até 2 espaços."
      },
      "invisible-impossible-to-see": {
        "title": "Impossível de Ver",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "INSTANTÂNEO: O valor do ataque ou da defesa do seu oponente é 0 e não pode ser alterado por efeitos de cartas. (Outros efeitos de cartas ainda ocorrem.)"
      },
      "impossivel-de-ver": {
        "title": "Impossível de Ver",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "INSTANTÂNEO: O valor do ataque ou da defesa do seu oponente é 0 e não pode ser alterado por efeitos de cartas. (Outros efeitos de cartas ainda ocorrem.)"
      },
      "invisible-reign-of-terror": {
        "title": "Reinado do Terror",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "Se o Homem Invisível estiver em um espaço com uma ficha de névoa, cause 2 pontos de dano a qualquer lutador oponente."
      },
      "reinado-do-terror": {
        "title": "Reinado do Terror",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "Se o Homem Invisível estiver em um espaço com uma ficha de névoa, cause 2 pontos de dano a qualquer lutador oponente."
      },
      "invisible-rolling-fog": {
        "title": "Névoa Móvel",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "Mova 1 ficha de névoa para outro espaço. Ganhe 1 ação."
      },
      "nevoa-movel": {
        "title": "Névoa Móvel",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "Mova 1 ficha de névoa para outro espaço. Ganhe 1 ação."
      },
      "invisible-step-lightly": {
        "title": "Passo Silencioso",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "Cause 1 ponto de dano a um lutador adjacente. Se o Homem Invisível estiver em um espaço com uma ficha de névoa, cause 3 pontos de dano em vez disso. Seu oponente então move uma ficha de névoa até 2 espaços."
      },
      "passo-silencioso": {
        "title": "Passo Silencioso",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "Cause 1 ponto de dano a um lutador adjacente. Se o Homem Invisível estiver em um espaço com uma ficha de névoa, cause 3 pontos de dano em vez disso. Seu oponente então move uma ficha de névoa até 2 espaços."
      },
      "invisible-vanish": {
        "title": "Desaparecer",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "Recupere 1 ponto de vida. Remova o Homem Invisível do tabuleiro. No início do seu próximo turno, coloque o Homem Invisível em qualquer espaço. (Se você jogou esta carta como sua primeira ação, encerre seu turno.)"
      },
      "desaparecer": {
        "title": "Desaparecer",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Homem Invisível",
        "count": 2,
        "desc": "Recupere 1 ponto de vida. Remova o Homem Invisível do tabuleiro. No início do seu próximo turno, coloque o Homem Invisível em qualquer espaço. (Se você jogou esta carta como sua primeira ação, encerre seu turno.)"
      }
    }
  },
  "jekyll": {
    "ability": {
      "title": "Dr. Jekyll / Sr. Hyde",
      "type": "HABILIDADE",
      "hp": 16,
      "move": 2,
      "range": "Corpo a Corpo",
      "sidekick": "Sem ajudante",
      "desc": "Comece a partida como Dr. Jekyll. No início do seu turno, você pode se transformar em Dr. Jekyll ou Sr. Hyde. Enquanto estiver como Sr. Hyde, após realizar uma ação de MANOBRA, sofra 1 ponto de dano."
    },
    "cards": {
      "jekyll-forever-hyde": {
        "title": "Hyde Para Sempre",
        "type": "ATAQUE",
        "val": 5,
        "boost": 2,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 2,
        "desc": "DURANTE O COMBATE: Você pode descartar qualquer quantidade de cartas do Dr. Jekyll. Adicione +2 ao valor desta carta para cada carta descartada."
      },
      "hyde-para-sempre": {
        "title": "Hyde Para Sempre",
        "type": "ATAQUE",
        "val": 5,
        "boost": 2,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 2,
        "desc": "DURANTE O COMBATE: Você pode descartar qualquer quantidade de cartas do Dr. Jekyll. Adicione +2 ao valor desta carta para cada carta descartada."
      },
      "jekyll-recoiling-blow": {
        "title": "Golpe de Retorno",
        "type": "ATAQUE",
        "val": 5,
        "boost": 2,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 2,
        "desc": "APÓS O COMBATE: Coloque o Sr. Hyde em qualquer espaço de sua zona. Transforme-se em Dr. Jekyll."
      },
      "golpe-de-retorno": {
        "title": "Golpe de Retorno",
        "type": "ATAQUE",
        "val": 5,
        "boost": 2,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 2,
        "desc": "APÓS O COMBATE: Coloque o Sr. Hyde em qualquer espaço de sua zona. Transforme-se em Dr. Jekyll."
      },
      "jekyll-with-haste": {
        "title": "Com Pressa!",
        "type": "DEFESA",
        "val": 4,
        "boost": 3,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova Dr. Jekyll até 4 espaços."
      },
      "com-pressa": {
        "title": "Com Pressa!",
        "type": "DEFESA",
        "val": 4,
        "boost": 3,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova Dr. Jekyll até 4 espaços."
      },
      "jekyll-scientific-method": {
        "title": "Método Científico",
        "type": "DEFESA",
        "val": 2,
        "boost": 2,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre um número de cartas igual ao dano que você recebeu neste combate."
      },
      "metodo-cientifico": {
        "title": "Método Científico",
        "type": "DEFESA",
        "val": 2,
        "boost": 2,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre um número de cartas igual ao dano que você recebeu neste combate."
      },
      "jekyll-madness-relents": {
        "title": "A Loucura Reprime",
        "type": "VERSATIL",
        "val": 4,
        "boost": 2,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 2,
        "desc": "APÓS O COMBATE: Transforme-se em Dr. Jekyll."
      },
      "a-loucura-reprime": {
        "title": "A Loucura Reprime",
        "type": "VERSATIL",
        "val": 4,
        "boost": 2,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 2,
        "desc": "APÓS O COMBATE: Transforme-se em Dr. Jekyll."
      },
      "jekyll-skirmish": {
        "title": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu o combate, escolha um dos lutadores envolvidos no combate e mova-o até 2 espaços."
      },
      "escaramuca": {
        "title": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu o combate, escolha um dos lutadores envolvidos no combate e mova-o até 2 espaços."
      },
      "jekyll-distracted-triage": {
        "title": "Triagem Distraída",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, recupere 2 pontos de vida."
      },
      "triagem-distraida": {
        "title": "Triagem Distraída",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, recupere 2 pontos de vida."
      },
      "jekyll-duality-of-man": {
        "title": "A Dualidade do Homem",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se você for Dr. Jekyll e estiver usando esta carta para se defender, o valor desta carta é 6. Se você for Sr. Hyde e estiver usando esta carta para atacar, o valor desta carta é 6."
      },
      "a-dualidade-do-homem": {
        "title": "A Dualidade do Homem",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se você for Dr. Jekyll e estiver usando esta carta para se defender, o valor desta carta é 6. Se você for Sr. Hyde e estiver usando esta carta para atacar, o valor desta carta é 6."
      },
      "jekyll-feint": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente."
      },
      "finta": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente."
      },
      "jekyll-succumb-to-compulsion": {
        "title": "Ceda à Compulsão",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova até 2 espaços. Transforme-se em Sr. Hyde."
      },
      "ceda-a-compulsao": {
        "title": "Ceda à Compulsão",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova até 2 espaços. Transforme-se em Sr. Hyde."
      },
      "jekyll-calming-research": {
        "title": "Pesquisa Calmante",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 2,
        "desc": "Recupere 2 pontos de vida. Compre até 3 cartas. Mantenha 1 delas e coloque quaisquer outras no fundo do seu baralho, em qualquer ordem."
      },
      "pesquisa-calmante": {
        "title": "Pesquisa Calmante",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 2,
        "desc": "Recupere 2 pontos de vida. Compre até 3 cartas. Mantenha 1 delas e coloque quaisquer outras no fundo do seu baralho, em qualquer ordem."
      },
      "jekyll-pure-evil": {
        "title": "Maldade Pura",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 3,
        "desc": "Coloque o Sr. Hyde em qualquer espaço de sua zona. O Sr. Hyde causa 2 pontos de dano a todos os lutadores adjacentes."
      },
      "maldade-pura": {
        "title": "Maldade Pura",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 3,
        "desc": "Coloque o Sr. Hyde em qualquer espaço de sua zona. O Sr. Hyde causa 2 pontos de dano a todos os lutadores adjacentes."
      },
      "jekyll-strange-case": {
        "title": "Caso Estranho",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 2,
        "desc": "Revele a carta do topo do seu baralho. Cause dano igual ao valor de REFORÇO dessa carta a um lutador adjacente. Coloque a carta na sua mão."
      },
      "caso-estranho": {
        "title": "Caso Estranho",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Dr. Jekyll / Sr. Hyde",
        "count": 2,
        "desc": "Revele a carta do topo do seu baralho. Cause dano igual ao valor de REFORÇO dessa carta a um lutador adjacente. Coloque a carta na sua mão."
      }
    }
  },
  "beowulf": {
    "ability": {
      "title": "Beowulf",
      "type": "HABILIDADE",
      "hp": 17,
      "move": 2,
      "range": "Corpo a Corpo",
      "sidekick": "Wiglaf · 9 PV",
      "desc": "Beowulf inicia a partida com 1 ponto de FÚRIA. Sempre que sofrer dano, recebe mais 1 ponto de FÚRIA, até o limite de 3."
    },
    "cards": {
      "beowulf-ancient-heirloom": {
        "title": "A Antiga Herança",
        "type": "ATAQUE",
        "val": 3,
        "boost": 1,
        "who": "Beowulf",
        "count": 2,
        "desc": "Os efeitos desta carta não podem ser cancelados. DURANTE O COMBATE: Você pode gastar 2 de Fúria para que o valor desta carta seja 5 em vez disso. Você pode gastar 1 de Fúria para REFORÇAR esta carta. (Você pode fazer ambas as ações.)"
      },
      "a-antiga-heranca": {
        "title": "A Antiga Herança",
        "type": "ATAQUE",
        "val": 3,
        "boost": 1,
        "who": "Beowulf",
        "count": 2,
        "desc": "Os efeitos desta carta não podem ser cancelados. DURANTE O COMBATE: Você pode gastar 2 de Fúria para que o valor desta carta seja 5 em vez disso. Você pode gastar 1 de Fúria para REFORÇAR esta carta. (Você pode fazer ambas as ações.)"
      },
      "beowulf-equal-of-grendel": {
        "title": "O Igual de Grendel",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Beowulf",
        "count": 3,
        "desc": "INSTANTÂNEO: Você pode gastar 2 de Fúria para causar dano ao lutador oponente igual ao valor impresso na carta dele."
      },
      "o-igual-de-grendel": {
        "title": "O Igual de Grendel",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Beowulf",
        "count": 3,
        "desc": "INSTANTÂNEO: Você pode gastar 2 de Fúria para causar dano ao lutador oponente igual ao valor impresso na carta dele."
      },
      "beowulf-war-king": {
        "title": "O Rei da Guerra",
        "type": "VERSATIL",
        "val": 1,
        "boost": 3,
        "who": "Beowulf",
        "count": 3,
        "desc": "DURANTE O COMBATE: Gaste qualquer quantidade de Fúria. O valor desta carta é +2 para cada Fúria gasta."
      },
      "o-rei-da-guerra": {
        "title": "O Rei da Guerra",
        "type": "VERSATIL",
        "val": 1,
        "boost": 3,
        "who": "Beowulf",
        "count": 3,
        "desc": "DURANTE O COMBATE: Gaste qualquer quantidade de Fúria. O valor desta carta é +2 para cada Fúria gasta."
      },
      "beowulf-epic-poem": {
        "title": "Poema Épico",
        "type": "ATAQUE",
        "val": 2,
        "boost": 2,
        "who": "Beowulf",
        "count": 2,
        "desc": "INSTANTÂNEO: Ganhe 1 Fúria. DURANTE O COMBATE: O valor desta carta é +1 para cada Fúria que você tiver. (Você não gasta Fúria por este efeito.)"
      },
      "poema-epico": {
        "title": "Poema Épico",
        "type": "ATAQUE",
        "val": 2,
        "boost": 2,
        "who": "Beowulf",
        "count": 2,
        "desc": "INSTANTÂNEO: Ganhe 1 Fúria. DURANTE O COMBATE: O valor desta carta é +1 para cada Fúria que você tiver. (Você não gasta Fúria por este efeito.)"
      },
      "beowulf-fatal-struggle": {
        "title": "Luta Final",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Beowulf",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu o combate, compre 2 cartas. Se você perdeu o combate, seu oponente compra 2 cartas."
      },
      "luta-final": {
        "title": "Luta Final",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Beowulf",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu o combate, compre 2 cartas. Se você perdeu o combate, seu oponente compra 2 cartas."
      },
      "beowulf-golden-drinking-horn": {
        "title": "Chifre Dourado",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Beowulf",
        "count": 2,
        "desc": "Gaste qualquer quantidade de Fúria. Escolha um efeito diferente para cada Fúria gasta: compre 2 cartas; mova Beowulf em até 4 espaços; ou Beowulf recupera 2 pontos de vida."
      },
      "chifre-dourado": {
        "title": "Chifre Dourado",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Beowulf",
        "count": 2,
        "desc": "Gaste qualquer quantidade de Fúria. Escolha um efeito diferente para cada Fúria gasta: compre 2 cartas; mova Beowulf em até 4 espaços; ou Beowulf recupera 2 pontos de vida."
      },
      "beowulf-hot-for-battle": {
        "title": "Pronto para a Batalha",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "Wiglaf",
        "count": 2,
        "desc": "APÓS O COMBATE: Wiglaf pode trocar de espaço com Beowulf."
      },
      "pronto-para-a-batalha": {
        "title": "Pronto para a Batalha",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "Wiglaf",
        "count": 2,
        "desc": "APÓS O COMBATE: Wiglaf pode trocar de espaço com Beowulf."
      },
      "beowulf-no-contest-expecteth": {
        "title": "Sem Contestação",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "Beowulf",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você atacou um ajudante e venceu o combate, você pode gastar 3 de Fúria para derrotar esse ajudante."
      },
      "sem-contestacao": {
        "title": "Sem Contestação",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "Beowulf",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você atacou um ajudante e venceu o combate, você pode gastar 3 de Fúria para derrotar esse ajudante."
      },
      "beowulf-remnant-of-valor": {
        "title": "Vestígio de Valor",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Wiglaf",
        "count": 2,
        "desc": "Wiglaf causa 1 de dano a cada lutador adjacente. Se Beowulf tiver sofrido dano desta forma, ganhe 1 ação."
      },
      "vestigio-de-valor": {
        "title": "Vestígio de Valor",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Wiglaf",
        "count": 2,
        "desc": "Wiglaf causa 1 de dano a cada lutador adjacente. Se Beowulf tiver sofrido dano desta forma, ganhe 1 ação."
      },
      "beowulf-vigor-and-courage": {
        "title": "Vigor e Coragem",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Beowulf",
        "count": 3,
        "desc": "Escolha um oponente. Ele descarta 1 carta aleatória. Ganhe Fúria igual ao valor de REFORÇO dessa carta."
      },
      "vigor-e-coragem": {
        "title": "Vigor e Coragem",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Beowulf",
        "count": 3,
        "desc": "Escolha um oponente. Ele descarta 1 carta aleatória. Ganhe Fúria igual ao valor de REFORÇO dessa carta."
      },
      "beowulf-skirmish": {
        "title": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu o combate, escolha um dos lutadores envolvidos no combate e mova-o em até 2 espaços."
      },
      "escaramuca": {
        "title": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu o combate, escolha um dos lutadores envolvidos no combate e mova-o em até 2 espaços."
      },
      "beowulf-feint": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente."
      },
      "finta": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente."
      }
    }
  },
  "littlered": {
    "ability": {
      "title": "Chapeuzinho Vermelho",
      "type": "HABILIDADE",
      "hp": 14,
      "move": 2,
      "range": "Corpo a Corpo",
      "sidekick": "Caçador · 9 PV",
      "desc": "O símbolo no topo do descarte define o item da sua cesta. Efeitos com símbolo só são ativados se o item correspondente estiver na cesta. Inicie com a Cesta Inicial (Coringa) no descarte."
    },
    "cards": {
      "littlered-once-upon-a-time": {
        "title": "Era Uma Vez",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "[LÂMINAS] APÓS O COMBATE: Cause 3 de dano ao lutador oponente."
      },
      "era-uma-vez": {
        "title": "Era Uma Vez",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "[LÂMINAS] APÓS O COMBATE: Cause 3 de dano ao lutador oponente."
      },
      "littlered-big-mouth": {
        "title": "Que Boca Grande Você Tem",
        "type": "DEFESA",
        "val": 2,
        "boost": 2,
        "who": "Chapeuzinho Vermelho",
        "count": 2,
        "desc": "[LOBO] APÓS O COMBATE: Cause ao lutador oponente um dano igual ao valor impresso da carta dele."
      },
      "que-boca-grande-voce-tem": {
        "title": "Que Boca Grande Você Tem",
        "type": "DEFESA",
        "val": 2,
        "boost": 2,
        "who": "Chapeuzinho Vermelho",
        "count": 2,
        "desc": "[LOBO] APÓS O COMBATE: Cause ao lutador oponente um dano igual ao valor impresso da carta dele."
      },
      "littlered-wolfs-skin": {
        "title": "A Pele do Lobo",
        "type": "DEFESA",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "[LOBO] APÓS O COMBATE: Compre 2 cartas."
      },
      "a-pele-do-lobo": {
        "title": "A Pele do Lobo",
        "type": "DEFESA",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "[LOBO] APÓS O COMBATE: Compre 2 cartas."
      },
      "littlered-big-ears": {
        "title": "Que Orelhas Grandes Você Tem",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Chapeuzinho Vermelho",
        "count": 2,
        "desc": "[LÂMINAS]: Você pode jogar esta carta como uma carta de defesa."
      },
      "que-orelhas-grandes-voce-tem": {
        "title": "Que Orelhas Grandes Você Tem",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Chapeuzinho Vermelho",
        "count": 2,
        "desc": "[LÂMINAS]: Você pode jogar esta carta como uma carta de defesa."
      },
      "littlered-big-eyes": {
        "title": "Que Olhos Grandes Você Tem",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Chapeuzinho Vermelho",
        "count": 2,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos na carta do seu oponente. [FLOR]: Também ignore o valor da carta do seu oponente."
      },
      "que-olhos-grandes-voce-tem": {
        "title": "Que Olhos Grandes Você Tem",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Chapeuzinho Vermelho",
        "count": 2,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos na carta do seu oponente. [FLOR]: Também ignore o valor da carta do seu oponente."
      },
      "littlered-large-hands": {
        "title": "Que Mãos Grandes Você Tem",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Chapeuzinho Vermelho",
        "count": 2,
        "desc": "APÓS O COMBATE: Você pode retornar esta carta para a sua mão. [FLOR]: Em vez disso, você pode retornar a carta do topo da sua pilha de descarte para a sua mão."
      },
      "que-maos-grandes-voce-tem": {
        "title": "Que Mãos Grandes Você Tem",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Chapeuzinho Vermelho",
        "count": 2,
        "desc": "APÓS O COMBATE: Você pode retornar esta carta para a sua mão. [FLOR]: Em vez disso, você pode retornar a carta do topo da sua pilha de descarte para a sua mão."
      },
      "littlered-basket": {
        "title": "O Que Tem Na Minha Cesta?",
        "type": "VERSATIL",
        "val": 4,
        "boost": 3,
        "who": "Chapeuzinho Vermelho",
        "count": 4,
        "desc": "CORINGA: Conta como qualquer um símbolo na cesta (Lobo, Flor ou Lâminas)."
      },
      "o-que-tem-na-minha-cesta": {
        "title": "O Que Tem Na Minha Cesta?",
        "type": "VERSATIL",
        "val": 4,
        "boost": 3,
        "who": "Chapeuzinho Vermelho",
        "count": 4,
        "desc": "CORINGA: Conta como qualquer um símbolo na cesta (Lobo, Flor ou Lâminas)."
      },
      "littlered-stones-in-belly": {
        "title": "Pedras no Estômago",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "[LÂMINAS] DURANTE O COMBATE: Seu oponente descarta 1 carta aleatória. Adicione o valor de REFORÇO dessa carta ao valor desta carta."
      },
      "pedras-no-estomago": {
        "title": "Pedras no Estômago",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "[LÂMINAS] DURANTE O COMBATE: Seu oponente descarta 1 carta aleatória. Adicione o valor de REFORÇO dessa carta ao valor desta carta."
      },
      "littlered-long-sought": {
        "title": "Há Muito Procurei Você",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Caçador",
        "count": 3,
        "desc": "DURANTE O COMBATE: Se o Caçador estiver adjacente ao lutador oponente, o valor desta carta é 6, em vez disso."
      },
      "ha-muito-procurei-voce": {
        "title": "Há Muito Procurei Você",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Caçador",
        "count": 3,
        "desc": "DURANTE O COMBATE: Se o Caçador estiver adjacente ao lutador oponente, o valor desta carta é 6, em vez disso."
      },
      "littlered-grimm-tale": {
        "title": "Um Conto Sombrio",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Caçador",
        "count": 2,
        "desc": "Chapeuzinho Vermelho recupera 2 pontos de vida. [LOBO]: Chapeuzinho Vermelho recupera 4 pontos de vida, em vez disso."
      },
      "um-conto-sombrio": {
        "title": "Um Conto Sombrio",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Caçador",
        "count": 2,
        "desc": "Chapeuzinho Vermelho recupera 2 pontos de vida. [LOBO]: Chapeuzinho Vermelho recupera 4 pontos de vida, em vez disso."
      },
      "littlered-into-woods": {
        "title": "Para a Floresta",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Chapeuzinho Vermelho",
        "count": 3,
        "desc": "Mova Chapeuzinho Vermelho até 3 espaços. Ganhe 1 ação."
      },
      "para-a-floresta": {
        "title": "Para a Floresta",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Chapeuzinho Vermelho",
        "count": 3,
        "desc": "Mova Chapeuzinho Vermelho até 3 espaços. Ganhe 1 ação."
      },
      "littlered-never-leave-path": {
        "title": "Nunca Saia do Caminho",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Chapeuzinho Vermelho",
        "count": 2,
        "desc": "[LOBO]: Coloque Chapeuzinho Vermelho em qualquer espaço e ganhe 1 ação. [LÂMINAS]: Cause 2 de dano a cada lutador oponente na zona de Chapeuzinho Vermelho. [FLOR]: Compre 3 cartas."
      },
      "nunca-saia-do-caminho": {
        "title": "Nunca Saia do Caminho",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Chapeuzinho Vermelho",
        "count": 2,
        "desc": "[LOBO]: Coloque Chapeuzinho Vermelho em qualquer espaço e ganhe 1 ação. [LÂMINAS]: Cause 2 de dano a cada lutador oponente na zona de Chapeuzinho Vermelho. [FLOR]: Compre 3 cartas."
      }
    }
  },
  "aquiles": {
    "ability": {
      "title": "Aquiles",
      "type": "HABILIDADE",
      "hp": 18,
      "move": 2,
      "range": "Corpo a Corpo",
      "sidekick": "Pátroclo · 6 PV",
      "desc": "Quando Pátroclo for derrotado, descarte 2 cartas aleatórias. Pelo resto da partida, adicione +2 ao valor de todos os ataques de Aquiles e, sempre que Aquiles vencer um combate, compre 1 carta."
    },
    "cards": {
      "aquiles-under-achilles-helm": {
        "title": "Sob o Elmo de Aquiles",
        "type": "DEFESA",
        "val": 2,
        "boost": 4,
        "who": "Aquiles",
        "count": 3,
        "desc": "INSTANTÂNEO: Se Pátroclo não tiver sido derrotado, Aquiles pode trocar de espaço com ele. Se o fizer, Pátroclo agora é o defensor."
      },
      "sob-o-elmo-de-aquiles": {
        "title": "Sob o Elmo de Aquiles",
        "type": "DEFESA",
        "val": 2,
        "boost": 4,
        "who": "Aquiles",
        "count": 3,
        "desc": "INSTANTÂNEO: Se Pátroclo não tiver sido derrotado, Aquiles pode trocar de espaço com ele. Se o fizer, Pátroclo agora é o defensor."
      },
      "aquiles-test-for-weakness": {
        "title": "Teste de Fraqueza",
        "type": "ATAQUE",
        "val": 1,
        "boost": 3,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: INVESTIDA IMPLACÁVEL (Ataque Bônus de valor 3)."
      },
      "teste-de-fraqueza": {
        "title": "Teste de Fraqueza",
        "type": "ATAQUE",
        "val": 1,
        "boost": 3,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: INVESTIDA IMPLACÁVEL (Ataque Bônus de valor 3)."
      },
      "aquiles-the-day-of-your-doom": {
        "title": "O Dia da Sua Ruína",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Pátroclo",
        "count": 2,
        "desc": "DURANTE O COMBATE: Você pode causar 2 de dano a Pátroclo. Se fizer isso, o valor deste ataque passa a ser 5."
      },
      "o-dia-da-sua-perdicao": {
        "title": "Irmãos de Armas",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se Pátroclo não foi derrotado, ganhe 1 ação."
      },
      "aquiles-battle-frenzy": {
        "title": "Frenesi de Batalha",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Pátroclo",
        "count": 2,
        "desc": "APÓS O COMBATE: Cause 2 de dano a ambos os lutadores envolvidos no combate."
      },
      "frenesi-de-batalha": {
        "title": "Frenesi de Batalha",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Pátroclo",
        "count": 2,
        "desc": "APÓS O COMBATE: Cause 2 de dano a ambos os lutadores envolvidos no combate."
      },
      "aquiles-achilles-heel": {
        "title": "Calcanhar de Aquiles",
        "type": "DEFESA",
        "val": 4,
        "boost": 2,
        "who": "Aquiles",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você perdeu o combate, seu oponente ganha 1 ação."
      },
      "calcanhar-de-aquiles": {
        "title": "Calcanhar de Aquiles",
        "type": "DEFESA",
        "val": 4,
        "boost": 2,
        "who": "Aquiles",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você perdeu o combate, seu oponente ganha 1 ação."
      },
      "aquiles-brothers-in-arms": {
        "title": "Irmãos de Armas",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se Pátroclo não foi derrotado, ganhe 1 ação."
      },
      "irmaos-de-armas": {
        "title": "Irmãos de Armas",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se Pátroclo não foi derrotado, ganhe 1 ação."
      },
      "aquiles-blessed-by-hermes": {
        "title": "Bênção de Hermes",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova cada um dos seus combatentes em até 3 espaços. Eles podem se mover através de combatentes oponentes."
      },
      "abencoado-por-hermes": {
        "title": "Bênção de Hermes",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova cada um dos seus combatentes em até 3 espaços. Eles podem se mover através de combatentes oponentes."
      },
      "aquiles-battle-hardened": {
        "title": "Batalha Endurecida",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Escolha uma carta na sua pilha de descarte e devolva-a para a sua mão."
      },
      "calejado-pela-batalha": {
        "title": "Batalha Endurecida",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Escolha uma carta na sua pilha de descarte e devolva-a para a sua mão."
      },
      "aquiles-spear-throw": {
        "title": "Arremesso de Lança",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Aquiles",
        "count": 2,
        "desc": "Cause 2 de dano a um combatente oponente na zona de Aquiles."
      },
      "arremesso-de-lanca": {
        "title": "Arremesso de Lança",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Aquiles",
        "count": 2,
        "desc": "Cause 2 de dano a um combatente oponente na zona de Aquiles."
      },
      "aquiles-wily-fighting": {
        "title": "Combate Astuto",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Cause 1 de dano a cada lutador oponente adjacente ao seu lutador."
      },
      "luta-astuta": {
        "title": "Combate Astuto",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Cause 1 de dano a cada lutador oponente adjacente ao seu lutador."
      },
      "aquiles-skirmish": {
        "title": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu o combate, escolha um dos combatentes do combate e mova-o em até 2 espaços."
      },
      "escaramuca": {
        "title": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu o combate, escolha um dos combatentes do combate e mova-o em até 2 espaços."
      },
      "aquiles-feint": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos na carta do seu oponente."
      },
      "finta": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos na carta do seu oponente."
      }
    }
  },
  "bloodymary": {
    "ability": {
      "title": "Bloody Mary",
      "type": "HABILIDADE",
      "hp": 16,
      "move": 3,
      "range": "Corpo a Corpo",
      "sidekick": "Sem ajudante",
      "desc": "No início do seu turno, se você tiver exatamente 3 cartas na mão, ganhe 1 ação."
    },
    "cards": {
      "bloodymary-bloody-requiem": {
        "title": "Réquiem Sangrento",
        "type": "ATAQUE",
        "val": 3,
        "boost": 4,
        "who": "Bloody Mary",
        "count": 3,
        "desc": "APÓS O COMBATE: REPRISE SANGRENTA (Ataque Bônus valor 0. DURANTE O COMBATE: Se o oponente jogou uma carta contra Réquiem Sangrento, o valor deste ataque é igual ao valor impresso daquela carta)."
      },
      "requiem-sangrento": {
        "title": "Réquiem Sangrento",
        "type": "ATAQUE",
        "val": 3,
        "boost": 4,
        "who": "Bloody Mary",
        "count": 3,
        "desc": "APÓS O COMBATE: REPRISE SANGRENTA (Ataque Bônus valor 0. DURANTE O COMBATE: Se o oponente jogou uma carta contra Réquiem Sangrento, o valor deste ataque é igual ao valor impresso daquela carta)."
      },
      "bloodymary-speak-three-times": {
        "title": "Diga Três Vezes",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se esta for sua terceira ação neste turno, o valor desta carta é 7."
      },
      "diga-tres-vezes": {
        "title": "Diga Três Vezes",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se esta for sua terceira ação neste turno, o valor desta carta é 7."
      },
      "bloodymary-out-of-the-mirror": {
        "title": "Fora do Espelho",
        "type": "ATAQUE",
        "val": 1,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "DURANTE O COMBATE: Seu oponente descarta 1 carta aleatória. Adicione o valor de REFORÇO dela ao valor desta carta. APÓS O COMBATE: Se esta for sua terceira ação, compre 1 carta."
      },
      "saindo-do-espelho": {
        "title": "Fora do Espelho",
        "type": "ATAQUE",
        "val": 1,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "DURANTE O COMBATE: Seu oponente descarta 1 carta aleatória. Adicione o valor de REFORÇO dela ao valor desta carta. APÓS O COMBATE: Se esta for sua terceira ação, compre 1 carta."
      },
      "bloodymary-ghostly-touch": {
        "title": "Toque Espectral",
        "type": "ATAQUE",
        "val": 1,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR este ataque. APÓS O COMBATE: Se esta for sua terceira ação neste turno, recupere 3 de vida."
      },
      "toque-espectral": {
        "title": "Toque Espectral",
        "type": "ATAQUE",
        "val": 1,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR este ataque. APÓS O COMBATE: Se esta for sua terceira ação neste turno, recupere 3 de vida."
      },
      "bloodymary-infinity-mirror": {
        "title": "Espelho Infinito",
        "type": "VERSATIL",
        "val": 4,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "APÓS O COMBATE: Escolha um dos combatentes envolvidos no combate e mova-o em até 4 espaços."
      },
      "espelho-infinito": {
        "title": "Espelho Infinito",
        "type": "VERSATIL",
        "val": 4,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "APÓS O COMBATE: Escolha um dos combatentes envolvidos no combate e mova-o em até 4 espaços."
      },
      "bloodymary-mirror-image": {
        "title": "Imagem no Espelho",
        "type": "DEFESA",
        "val": 0,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "DURANTE O COMBATE: O valor desta carta é igual ao valor impresso da carta do seu oponente."
      },
      "imagem-espelhada": {
        "title": "Imagem no Espelho",
        "type": "DEFESA",
        "val": 0,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "DURANTE O COMBATE: O valor desta carta é igual ao valor impresso da carta do seu oponente."
      },
      "bloodymary-broken-glass": {
        "title": "Vidro Estilhaçado",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 3,
        "desc": "DURANTE O COMBATE: Você pode aumentar ou diminuir o valor desta carta em 1. APÓS O COMBATE: Se o valor desta carta for igual ao da carta do seu oponente, compre 1 carta e o lutador oponente sofre 2 de dano."
      },
      "vidro-quebrado": {
        "title": "Vidro Estilhaçado",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 3,
        "desc": "DURANTE O COMBATE: Você pode aumentar ou diminuir o valor desta carta em 1. APÓS O COMBATE: Se o valor desta carta for igual ao da carta do seu oponente, compre 1 carta e o lutador oponente sofre 2 de dano."
      },
      "bloodymary-jump-scare": {
        "title": "Susto Repentino",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se Bloody Mary não compartilhar zonas com o espaço onde começou este turno, o valor desta carta passa a ser 6."
      },
      "susto-repentino": {
        "title": "Susto Repentino",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se Bloody Mary não compartilhar zonas com o espaço onde começou este turno, o valor desta carta passa a ser 6."
      },
      "bloodymary-trick-of-the-light": {
        "title": "Truque da Luz",
        "type": "VERSATIL",
        "val": 2,
        "boost": 3,
        "who": "Bloody Mary",
        "count": 3,
        "desc": "APÓS O COMBATE: Você pode colocar Bloody Mary em um espaço vazio adjacente ao lutador oposto."
      },
      "truque-da-luz": {
        "title": "Truque da Luz",
        "type": "VERSATIL",
        "val": 2,
        "boost": 3,
        "who": "Bloody Mary",
        "count": 3,
        "desc": "APÓS O COMBATE: Você pode colocar Bloody Mary em um espaço vazio adjacente ao lutador oposto."
      },
      "bloodymary-closer-than-she-appears": {
        "title": "Mais Perto do Que Parece",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "Mova Bloody Mary em até 1 espaço. Compre 1 carta. Ganhe 1 ação."
      },
      "mais-perto-do-que-parece": {
        "title": "Mais Perto do Que Parece",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "Mova Bloody Mary em até 1 espaço. Compre 1 carta. Ganhe 1 ação."
      },
      "bloodymary-stolen-memories": {
        "title": "Memórias Roubadas",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "Veja a mão de um oponente e escolha 1 carta. Seu oponente pode descartá-la. Caso não descarte, o herói dele sofre dano igual ao valor de REFORÇO dessa carta."
      },
      "memorias-roubadas": {
        "title": "Memórias Roubadas",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "Veja a mão de um oponente e escolha 1 carta. Seu oponente pode descartá-la. Caso não descarte, o herói dele sofre dano igual ao valor de REFORÇO dessa carta."
      },
      "bloodymary-evade": {
        "title": "Esquiva",
        "type": "DEFESA",
        "val": 3,
        "boost": 1,
        "who": "Bloody Mary",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta."
      },
      "esquiva": {
        "title": "Esquiva",
        "type": "DEFESA",
        "val": 3,
        "boost": 1,
        "who": "Bloody Mary",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta."
      },
      "bloodymary-feint": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "IMEDIATAMENTE: Cancele todos os efeitos na carta do seu oponente."
      },
      "finta": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Bloody Mary",
        "count": 2,
        "desc": "IMEDIATAMENTE: Cancele todos os efeitos na carta do seu oponente."
      }
    }
  },
  "sunwukong": {
    "ability": {
      "title": "Sun Wukong",
      "type": "HABILIDADE",
      "hp": 17,
      "move": 2,
      "range": "Corpo a Corpo",
      "sidekick": "Clones (×3) · 1 PV",
      "desc": "Você começa a partida sem nenhum Clone no tabuleiro. No início do seu turno, você pode sofrer 1 de dano para invocar um Clone em um espaço vazio adjacente a Sun Wukong. (Qualquer carta do seu baralho pode ser jogada por Sun Wukong ou por um Clone.)"
    },
    "cards": {
      "sunwukong-forma-de-boi": {
        "title": "Forma de Boi",
        "type": "ATAQUE",
        "val": 7,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "Os efeitos desta carta não podem ser cancelados. DURANTE O COMBATE: Se o seu oponente jogou uma carta, ele pode REFORÇÁ-LA."
      },
      "forma-de-boi": {
        "title": "Forma de Boi",
        "type": "ATAQUE",
        "val": 7,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "Os efeitos desta carta não podem ser cancelados. DURANTE O COMBATE: Se o seu oponente jogou uma carta, ele pode REFORÇÁ-LA."
      },
      "sunwukong-cota-de-malha-dourada": {
        "title": "Cota de Malha Dourada",
        "type": "DEFESA",
        "val": 4,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Qualquer dano de combate que você sofreria é causado ao lutador oponente em vez disso."
      },
      "cota-de-malha-dourada": {
        "title": "Cota de Malha Dourada",
        "type": "DEFESA",
        "val": 4,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Qualquer dano de combate que você sofreria é causado ao lutador oponente em vez disso."
      },
      "sunwukong-72-transformacoes": {
        "title": "72 Transformações",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Pegue uma Forma de Boi, Forma de Tartaruga ou Forma de Fênix da sua pilha de descarte e retorne-a para a sua mão."
      },
      "72-transformacoes": {
        "title": "72 Transformações",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Pegue uma Forma de Boi, Forma de Tartaruga ou Forma de Fênix da sua pilha de descarte e retorne-a para a sua mão."
      },
      "sunwukong-ruyi-jingu-bang": {
        "title": "Ruyi Jingu Bang",
        "type": "ATAQUE",
        "val": 0,
        "boost": 3,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se seu oponente jogou uma carta de defesa, VOCÊ FOI ENGANADO (Ataque Bônus de valor 4)."
      },
      "ruyi-jingu-bang": {
        "title": "Ruyi Jingu Bang",
        "type": "ATAQUE",
        "val": 0,
        "boost": 3,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se seu oponente jogou uma carta de defesa, VOCÊ FOI ENGANADO (Ataque Bônus de valor 4)."
      },
      "sunwukong-forma-de-fenix": {
        "title": "Forma de Fênix",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Qualquer",
        "count": 1,
        "desc": "Sun Wukong recupera 1 ponto de vida para cada Clone no tabuleiro."
      },
      "forma-de-fenix": {
        "title": "Forma de Fênix",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Qualquer",
        "count": 1,
        "desc": "Sun Wukong recupera 1 ponto de vida para cada Clone no tabuleiro."
      },
      "sunwukong-forma-de-tartaruga": {
        "title": "Forma de Tartaruga",
        "type": "DEFESA",
        "val": 5,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Seu oponente pode REFORÇAR o ataque dele."
      },
      "forma-de-tartaruga": {
        "title": "Forma de Tartaruga",
        "type": "DEFESA",
        "val": 5,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Seu oponente pode REFORÇAR o ataque dele."
      },
      "sunwukong-golpes-infinitos": {
        "title": "Golpes Infinitos",
        "type": "ATAQUE",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "DURANTE O COMBATE: Para cada outro combatente aliado adjacente ao combatente oponente, aumente o valor desta carta em +1. APÓS O COMBATE: Ganhe 1 ação."
      },
      "golpes-infinitos": {
        "title": "Golpes Infinitos",
        "type": "ATAQUE",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "DURANTE O COMBATE: Para cada outro combatente aliado adjacente ao combatente oponente, aumente o valor desta carta em +1. APÓS O COMBATE: Ganhe 1 ação."
      },
      "sunwukong-risos-zombeteiros": {
        "title": "Risos Zombeteiros",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Seu oponente pode descartar 1 carta da mão. Se não o fizer, ignore o valor da carta dele."
      },
      "risos-zombeteiros": {
        "title": "Risos Zombeteiros",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Seu oponente pode descartar 1 carta da mão. Se não o fizer, ignore o valor da carta dele."
      },
      "sunwukong-olhos-ardentes": {
        "title": "Olhos Ardentes Que Veem",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "Olhe a mão de um oponente e escolha uma carta. Coloque essa carta no fundo do baralho dele. Cada um de vocês compra 1 carta."
      },
      "olhos-ardentes-que-veem": {
        "title": "Olhos Ardentes Que Veem",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "Olhe a mão de um oponente e escolha uma carta. Coloque essa carta no fundo do baralho dele. Cada um de vocês compra 1 carta."
      },
      "sunwukong-macaco-astuto": {
        "title": "Macaco Astuto",
        "type": "VERSATIL",
        "val": 2,
        "boost": 3,
        "who": "Qualquer",
        "count": 4,
        "desc": "APÓS O COMBATE: Se Sun Wukong jogou esta carta, invoque um Clone no espaço de Sun Wukong e, em seguida, coloque Sun Wukong em um espaço na zona dele."
      },
      "macaco-astuto": {
        "title": "Macaco Astuto",
        "type": "VERSATIL",
        "val": 2,
        "boost": 3,
        "who": "Qualquer",
        "count": 4,
        "desc": "APÓS O COMBATE: Se Sun Wukong jogou esta carta, invoque um Clone no espaço de Sun Wukong e, em seguida, coloque Sun Wukong em um espaço na zona dele."
      },
      "sunwukong-duplicidade": {
        "title": "Duplicidade",
        "type": "DEFESA",
        "val": 0,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Previna todo o dano deste combate. APÓS O COMBATE: Você pode posicionar seu lutador em qualquer espaço."
      },
      "duplicidade": {
        "title": "Duplicidade",
        "type": "DEFESA",
        "val": 0,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Previna todo o dano deste combate. APÓS O COMBATE: Você pode posicionar seu lutador em qualquer espaço."
      },
      "sunwukong-luta-astuta": {
        "title": "Luta Astuta",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Cause 1 ponto de dano a cada lutador oponente adjacente ao seu lutador."
      },
      "luta-astuta": {
        "title": "Luta Astuta",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Cause 1 ponto de dano a cada lutador oponente adjacente ao seu lutador."
      }
    }
  },
  "yennenga": {
    "ability": {
      "title": "Yennenga",
      "type": "HABILIDADE",
      "hp": 15,
      "move": 2,
      "range": "À Distância",
      "sidekick": "Arqueiras (×2) · 2 PV",
      "desc": "Sempre que Yennenga sofrer dano, você pode atribuir qualquer parte desse dano a uma ou mais Arqueiras na zona dela (não podendo atribuir mais dano do que os pontos de vida restantes de cada Arqueira)."
    },
    "cards": {
      "yennenga-rain-of-arrows": {
        "title": "Chuva de Flechas",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "Yennenga",
        "count": 3,
        "desc": "APÓS O COMBATE: PROJÉTIL (Ataque Bônus de valor 3)."
      },
      "chuva-de-flechas": {
        "title": "Chuva de Flechas",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "Yennenga",
        "count": 3,
        "desc": "APÓS O COMBATE: PROJÉTIL (Ataque Bônus de valor 3)."
      },
      "yennenga-carga-do-garanhao": {
        "title": "Carga do Garanhão",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "who": "Yennenga",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova Yennenga até 5 espaços. Ela pode atravessar lutadores oponentes. Em seguida, cause 1 ponto de dano a cada lutador oponente que ela atravessou."
      },
      "carga-do-garanhao": {
        "title": "Carga do Garanhão",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "who": "Yennenga",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova Yennenga até 5 espaços. Ela pode atravessar lutadores oponentes. Em seguida, cause 1 ponto de dano a cada lutador oponente que ela atravessou."
      },
      "yennenga-master-of-the-hunt": {
        "title": "Mestra da Caça",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Yennenga",
        "count": 2,
        "desc": "Ganhe 2 ações."
      },
      "mestra-da-caca": {
        "title": "Mestra da Caça",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Yennenga",
        "count": 2,
        "desc": "Ganhe 2 ações."
      },
      "yennenga-voleio-surpresa": {
        "title": "Voleio Surpresa",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Você pode retornar um Arqueiro derrotado para um espaço na zona do lutador oponente. Se fizer isso, esse Arqueiro passa a ser o atacante. Caso contrário, ganhe 1 ação."
      },
      "voleio-surpresa": {
        "title": "Voleio Surpresa",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Você pode retornar um Arqueiro derrotado para um espaço na zona do lutador oponente. Se fizer isso, esse Arqueiro passa a ser o atacante. Caso contrário, ganhe 1 ação."
      },
      "yennenga-escudo-protetor": {
        "title": "Escudo Protetor",
        "type": "DEFESA",
        "val": 3,
        "boost": 3,
        "who": "Yennenga",
        "count": 2,
        "desc": "INSTANTÂNEO: Seu oponente pode descartar uma carta. Se não o fizer, retorne um Arqueiro derrotado para um espaço na zona de Yennenga."
      },
      "escudo-protetor": {
        "title": "Escudo Protetor",
        "type": "DEFESA",
        "val": 3,
        "boost": 3,
        "who": "Yennenga",
        "count": 2,
        "desc": "INSTANTÂNEO: Seu oponente pode descartar uma carta. Se não o fizer, retorne um Arqueiro derrotado para um espaço na zona de Yennenga."
      },
      "yennenga-prende-a-presa": {
        "title": "Prende a Presa",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "who": "Arqueiras",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova o lutador adversário até 4 espaços. Seu oponente descarta 1 carta."
      },
      "prende-a-presa": {
        "title": "Prende a Presa",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "who": "Arqueiras",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova o lutador adversário até 4 espaços. Seu oponente descarta 1 carta."
      },
      "yennenga-passos-da-besta": {
        "title": "Passos da Besta",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "who": "Yennenga",
        "count": 3,
        "desc": "DURANTE O COMBATE: Para cada zona em que o lutador oponente estiver, aumente o valor desta carta em +1."
      },
      "passos-da-besta": {
        "title": "Passos da Besta",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "who": "Yennenga",
        "count": 3,
        "desc": "DURANTE O COMBATE: Para cada zona em que o lutador oponente estiver, aumente o valor desta carta em +1."
      },
      "yennenga-ponto-certo": {
        "title": "Ponto Certo",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Yennenga",
        "count": 3,
        "desc": "APÓS O COMBATE: Se o lutador oponente estiver adjacente a Yennenga, cause-lhe 2 pontos de dano."
      },
      "ponto-certo": {
        "title": "Ponto Certo",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Yennenga",
        "count": 3,
        "desc": "APÓS O COMBATE: Se o lutador oponente estiver adjacente a Yennenga, cause-lhe 2 pontos de dano."
      },
      "yennenga-divida-e-conquiste": {
        "title": "Dividir e Conquistar",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Arqueiras",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se o seu lutador não estiver na zona de Yennenga, o valor desta carta será 4."
      },
      "divida-e-conquiste": {
        "title": "Dividir e Conquistar",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Arqueiras",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se o seu lutador não estiver na zona de Yennenga, o valor desta carta será 4."
      },
      "yennenga-um-com-a-terra": {
        "title": "Um Com a Terra",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Yennenga",
        "count": 2,
        "desc": "Mova cada um de seus lutadores até 2 espaços. Cada um de seus lutadores recupera 1 ponto de vida. Compre 1 carta."
      },
      "um-com-a-terra": {
        "title": "Um Com a Terra",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Yennenga",
        "count": 2,
        "desc": "Mova cada um de seus lutadores até 2 espaços. Cada um de seus lutadores recupera 1 ponto de vida. Compre 1 carta."
      },
      "yennenga-impulso-de-movimento": {
        "title": "Impulso de Movimento",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "DURANTE O COMBATE: Se o seu lutador começou este turno em um espaço diferente, o valor desta carta é 5."
      },
      "impulso-de-movimento": {
        "title": "Impulso de Movimento",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "DURANTE O COMBATE: Se o seu lutador começou este turno em um espaço diferente, o valor desta carta é 5."
      },
      "yennenga-escaramuca": {
        "title": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, escolha um dos lutadores envolvidos e mova-o até 2 espaços."
      },
      "escaramuca": {
        "title": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, escolha um dos lutadores envolvidos e mova-o até 2 espaços."
      }
    }
  },
  "houdini": {
    "ability": {
      "title": "Carta de Habilidade — Houdini",
      "type": "HABILIDADE",
      "hp": 14,
      "move": 2,
      "range": "Corpo a Corpo",
      "sidekick": "Bess (5 PV)",
      "desc": "ARTISTA DA FUGA: Quando você realizar a ação de manobra e usar REFORÇO, você pode colocar Houdini em qualquer espaço em vez de movê-lo. (Isso não conta como movimento.)"
    },
    "cards": {
      "um-magico-nunca-revela-seus-segredos": {
        "title": "Um Mágico Nunca Revela Seus Segredos",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 4,
        "who": "Houdini",
        "count": 1,
        "desc": "Compre 2 cartas. Ganhe 1 ação. Se um efeito permitir que um oponente olhe a sua mão, você pode revelar esta carta e cancelar aquele efeito."
      },
      "houdini-um-magico-nunca-revela-seus-segredos": {
        "title": "Um Mágico Nunca Revela Seus Segredos",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 4,
        "who": "Houdini",
        "count": 1,
        "desc": "Compre 2 cartas. Ganhe 1 ação. Se um efeito permitir que um oponente olhe a sua mão, você pode revelar esta carta e cancelar aquele efeito."
      },
      "parte-do-espetaculo": {
        "title": "Parte do Espetáculo",
        "type": "DEFESA",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "REFORÇO: Houdini recupera 2 de vida. Os efeitos desta carta não podem ser cancelados. APÓS O COMBATE: Se o seu lutador foi derrotado, defina a vida dele como 4 em vez disso e coloque-o em qualquer espaço."
      },
      "houdini-parte-do-espetaculo": {
        "title": "Parte do Espetáculo",
        "type": "DEFESA",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "REFORÇO: Houdini recupera 2 de vida. Os efeitos desta carta não podem ser cancelados. APÓS O COMBATE: Se o seu lutador foi derrotado, defina a vida dele como 4 em vez disso e coloque-o em qualquer espaço."
      },
      "uma-ilusao-do-meu-proprio-desenho": {
        "title": "Uma Ilusão do Meu Próprio Desenho",
        "type": "ATAQUE",
        "val": 4,
        "boost": 1,
        "who": "Houdini",
        "count": 2,
        "desc": "INSTANTÂNEO: Seu oponente pode REFORÇAR a carta dele. DURANTE O COMBATE: Você pode REFORÇAR esta carta."
      },
      "houdini-uma-ilusao-do-meu-proprio-desenho": {
        "title": "Uma Ilusão do Meu Próprio Desenho",
        "type": "ATAQUE",
        "val": 4,
        "boost": 1,
        "who": "Houdini",
        "count": 2,
        "desc": "INSTANTÂNEO: Seu oponente pode REFORÇAR a carta dele. DURANTE O COMBATE: Você pode REFORÇAR esta carta."
      },
      "e-a-bela-bess": {
        "title": "E a Bela Bess!",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Bess",
        "count": 2,
        "desc": "REFORÇO: Se for o seu turno, ganhe 1 ação. Se você descartar esta carta como resultado de um efeito de um oponente, compre 1 carta."
      },
      "houdini-e-a-bela-bess": {
        "title": "E a Bela Bess!",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Bess",
        "count": 2,
        "desc": "REFORÇO: Se for o seu turno, ganhe 1 ação. Se você descartar esta carta como resultado de um efeito de um oponente, compre 1 carta."
      },
      "floreio": {
        "title": "Floreio",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 4,
        "desc": "REFORÇO: Compre 1 carta. DURANTE O COMBATE: Você pode REFORÇAR esta carta."
      },
      "houdini-floreio": {
        "title": "Floreio",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 4,
        "desc": "REFORÇO: Compre 1 carta. DURANTE O COMBATE: Você pode REFORÇAR esta carta."
      },
      "para-o-meu-proximo-truque": {
        "title": "Para o Meu Próximo Truque",
        "type": "ATAQUE",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova um dos seus lutadores em até 1 espaço. Compre 1 carta. Ganhe 1 ação."
      },
      "houdini-para-o-meu-proximo-truque": {
        "title": "Para o Meu Próximo Truque",
        "type": "ATAQUE",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova um dos seus lutadores em até 1 espaço. Compre 1 carta. Ganhe 1 ação."
      },
      "a-grande-fuga": {
        "title": "A Grande Fuga",
        "type": "DEFESA",
        "val": 2,
        "boost": 3,
        "who": "Houdini",
        "count": 3,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR esta carta. APÓS O COMBATE: Se você venceu o combate, coloque o seu lutador em qualquer espaço."
      },
      "houdini-a-grande-fuga": {
        "title": "A Grande Fuga",
        "type": "DEFESA",
        "val": 2,
        "boost": 3,
        "who": "Houdini",
        "count": 3,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR esta carta. APÓS O COMBATE: Se você venceu o combate, coloque o seu lutador em qualquer espaço."
      },
      "desvio-de-atencao": {
        "title": "Desvio de Atenção",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "REFORÇO: Cause 2 de dano a qualquer lutador. INSTANTÂNEO: Cancele todos os efeitos na carta do seu oponente."
      },
      "houdini-desvio-de-atencao": {
        "title": "Desvio de Atenção",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "REFORÇO: Cause 2 de dano a qualquer lutador. INSTANTÂNEO: Cancele todos os efeitos na carta do seu oponente."
      },
      "preparar-o-palco": {
        "title": "Preparar o Palco",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Bess",
        "count": 2,
        "desc": "REFORÇO: Olhe a mão de um oponente e escolha uma carta para ele descartar. Compre 3 cartas. Em seguida, coloque uma carta da sua mão no topo do seu baralho."
      },
      "houdini-preparar-o-palco": {
        "title": "Preparar o Palco",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Bess",
        "count": 2,
        "desc": "REFORÇO: Olhe a mão de um oponente e escolha uma carta para ele descartar. Compre 3 cartas. Em seguida, coloque uma carta da sua mão no topo do seu baralho."
      },
      "prestidigitacao": {
        "title": "Prestidigitação",
        "type": "ATAQUE",
        "val": 1,
        "boost": 3,
        "who": "Qualquer",
        "count": 2,
        "desc": "REFORÇO: Compre 1 carta. INSTANTÂNEO: Você pode retornar esta carta para a sua mão e escolher uma carta diferente para jogar. Resolva todos os efeitos desta carta como o normal."
      },
      "houdini-prestidigitacao": {
        "title": "Prestidigitação",
        "type": "ATAQUE",
        "val": 1,
        "boost": 3,
        "who": "Qualquer",
        "count": 2,
        "desc": "REFORÇO: Compre 1 carta. INSTANTÂNEO: Você pode retornar esta carta para a sua mão e escolher uma carta diferente para jogar. Resolva todos os efeitos desta carta como o normal."
      },
      "fumaca-e-espelhos": {
        "title": "Fumaça e Espelhos",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "INSTANTÂNEO: Houdini e Bess podem trocar de espaço. Se o fizerem, seu outro lutador agora está no combate."
      },
      "houdini-fumaca-e-espelhos": {
        "title": "Fumaça e Espelhos",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "INSTANTÂNEO: Houdini e Bess podem trocar de espaço. Se o fizerem, seu outro lutador agora está no combate."
      },
      "a-grande-revelacao": {
        "title": "A Grande Revelação",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Houdini",
        "count": 2,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR esta carta duas vezes. APÓS O COMBATE: Retorne para sua mão uma das cartas que você usou para REFORÇAR."
      },
      "houdini-a-grande-revelacao": {
        "title": "A Grande Revelação",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Houdini",
        "count": 2,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR esta carta duas vezes. APÓS O COMBATE: Retorne para sua mão uma das cartas que você usou para REFORÇAR."
      },
      "ato-de-desaparecimento": {
        "title": "Ato de Desaparecimento",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Houdini",
        "count": 3,
        "desc": "APÓS O COMBATE: Escolha um dos lutadores no combate e mova-o em até 3 espaços. Ele pode se mover através de lutadores adversários."
      },
      "houdini-ato-de-desaparecimento": {
        "title": "Ato de Desaparecimento",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Houdini",
        "count": 3,
        "desc": "APÓS O COMBATE: Escolha um dos lutadores no combate e mova-o em até 3 espaços. Ele pode se mover através de lutadores adversários."
      }
    }
  },
  "genio": {
    "ability": {
      "title": "Carta de Habilidade — O Gênio",
      "type": "HABILIDADE",
      "hp": 16,
      "move": 3,
      "range": "À Distância",
      "sidekick": "Lutador Solo",
      "desc": "PODER INFINITO: No início do seu turno, você pode descartar 1 carta para ganhar 1 ação."
    },
    "cards": {
      "de-volta-a-lampada": {
        "title": "De Volta à Lâmpada",
        "type": "DEFESA",
        "val": 0,
        "boost": 1,
        "who": "O Gênio",
        "count": 3,
        "desc": "INSTANTÂNEO: O Gênio recupera 4 pontos de vida."
      },
      "genio-de-volta-a-lampada": {
        "title": "De Volta à Lâmpada",
        "type": "DEFESA",
        "val": 0,
        "boost": 1,
        "who": "O Gênio",
        "count": 3,
        "desc": "INSTANTÂNEO: O Gênio recupera 4 pontos de vida."
      },
      "cuidado-com-o-que-deseja": {
        "title": "Cuidado Com o Que Deseja",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "O Gênio",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você perdeu o combate, cause 1 de dano a um lutador oponente adjacente."
      },
      "genio-cuidado-com-o-que-deseja": {
        "title": "Cuidado Com o Que Deseja",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "O Gênio",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você perdeu o combate, cause 1 de dano a um lutador oponente adjacente."
      },
      "finta": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "O Gênio",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos na carta de seu oponente."
      },
      "genio-finta": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "O Gênio",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos na carta de seu oponente."
      },
      "eu-estou-livre": {
        "title": "Eu Estou Livre",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "O Gênio",
        "count": 2,
        "desc": "APÓS O COMBATE: Coloque o Gênio em qualquer espaço vazio. Em seguida, cause 1 de dano a cada lutador adjacente."
      },
      "genio-eu-estou-livre": {
        "title": "Eu Estou Livre",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "O Gênio",
        "count": 2,
        "desc": "APÓS O COMBATE: Coloque o Gênio em qualquer espaço vazio. Em seguida, cause 1 de dano a cada lutador adjacente."
      },
      "eu-te-concedo-a-morte": {
        "title": "Eu Te Concedo... A Morte",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "O Gênio",
        "count": 3,
        "desc": "APÓS O COMBATE: Você pode causar 1 de dano a um lutador adjacente."
      },
      "genio-eu-te-concedo-a-morte": {
        "title": "Eu Te Concedo... A Morte",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "O Gênio",
        "count": 3,
        "desc": "APÓS O COMBATE: Você pode causar 1 de dano a um lutador adjacente."
      },
      "faco-sultoes-de-menos": {
        "title": "Faço Sultões de Menos",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "O Gênio",
        "count": 2,
        "desc": "APÓS O COMBATE: Olhe a mão de seu oponente e escolha uma carta para que ele descarte."
      },
      "genio-faco-sultoes-de-menos": {
        "title": "Faço Sultões de Menos",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "O Gênio",
        "count": 2,
        "desc": "APÓS O COMBATE: Olhe a mão de seu oponente e escolha uma carta para que ele descarte."
      },
      "ira-aprisionada": {
        "title": "Ira Aprisionada",
        "type": "ATAQUE",
        "val": 3,
        "boost": 1,
        "who": "O Gênio",
        "count": 2,
        "desc": "APÓS O COMBATE: Você pode descartar 2 cartas para causar 2 de dano a um lutador oponente adjacente."
      },
      "genio-ira-aprisionada": {
        "title": "Ira Aprisionada",
        "type": "ATAQUE",
        "val": 3,
        "boost": 1,
        "who": "O Gênio",
        "count": 2,
        "desc": "APÓS O COMBATE: Você pode descartar 2 cartas para causar 2 de dano a um lutador oponente adjacente."
      },
      "tormento-do-prisioneiro": {
        "title": "Tormento do Prisioneiro",
        "type": "DEFESA",
        "val": 1,
        "boost": 2,
        "who": "O Gênio",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre cartas iguais à quantidade de dano de combate que você sofreu."
      },
      "genio-tormento-do-prisioneiro": {
        "title": "Tormento do Prisioneiro",
        "type": "DEFESA",
        "val": 1,
        "boost": 2,
        "who": "O Gênio",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre cartas iguais à quantidade de dano de combate que você sofreu."
      },
      "isso-nao-e-truque-de-salao": {
        "title": "Isso Não É Truque de Salão",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "who": "O Gênio",
        "count": 2,
        "desc": "DURANTE O COMBATE: O valor da carta do seu oponente é igual ao valor de REFORÇO dela."
      },
      "genio-isso-nao-e-truque-de-salao": {
        "title": "Isso Não É Truque de Salão",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "who": "O Gênio",
        "count": 2,
        "desc": "DURANTE O COMBATE: O valor da carta do seu oponente é igual ao valor de REFORÇO dela."
      },
      "tres-desejos": {
        "title": "Três Desejos",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "O Gênio",
        "count": 3,
        "desc": "Ganhe 1 ação e escolha um efeito: ► Compre 5 cartas. ► Pelo restante do seu turno, os valores das suas cartas são 4 e não podem ser alterados. ► Cada oponente descarta 2 cartas."
      },
      "genio-tres-desejos": {
        "title": "Três Desejos",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "O Gênio",
        "count": 3,
        "desc": "Ganhe 1 ação e escolha um efeito: ► Compre 5 cartas. ► Pelo restante do seu turno, os valores das suas cartas são 4 e não podem ser alterados. ► Cada oponente descarta 2 cartas."
      },
      "desejando-mais-desejos": {
        "title": "Desejando Mais Desejos",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "O Gênio",
        "count": 3,
        "desc": "APÓS O COMBATE: Seu oponente compra 1 carta. Compre 3 cartas."
      },
      "genio-desejando-mais-desejos": {
        "title": "Desejando Mais Desejos",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "O Gênio",
        "count": 3,
        "desc": "APÓS O COMBATE: Seu oponente compra 1 carta. Compre 3 cartas."
      },
      "o-seu-desejo-e-uma-ordem": {
        "title": "O Seu Desejo É Uma Ordem",
        "type": "ATAQUE",
        "val": 3,
        "boost": 1,
        "who": "O Gênio",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, você pode descartar 2 cartas para ganhar 1 ação."
      },
      "genio-o-seu-desejo-e-uma-ordem": {
        "title": "O Seu Desejo É Uma Ordem",
        "type": "ATAQUE",
        "val": 3,
        "boost": 1,
        "who": "O Gênio",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, você pode descartar 2 cartas para ganhar 1 ação."
      }
    }
  },
  "nikolatesla": {
    "ability": {
      "title": "Nikola Tesla",
      "type": "HABILIDADE",
      "hp": 14,
      "move": 2,
      "range": "À Distância",
      "sidekick": "Lutador Solo (2 Bobinas)",
      "desc": "SOBRECARGA ELÉTRICA: Comece o jogo com 1 bobina carregada. No final do seu turno, carregue 1 bobina. No início do seu turno, se ambas as bobinas estiverem carregadas, cause 1 de dano a cada lutador oponente adjacente a Tesla e mova-os em até 1 espaço."
    },
    "cards": {
      "nikolatesla-7-heartz": {
        "title": "7 Hertz",
        "type": "ATAQUE",
        "val": 4,
        "boost": 3,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "APÓS O COMBATE: Você pode descarregar bobinas: ⚡ Ganhe 1 ação. ⚡⚡ Além disso, compre 1 carta."
      },
      "7-hertz": {
        "title": "7 Hertz",
        "type": "ATAQUE",
        "val": 4,
        "boost": 3,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "APÓS O COMBATE: Você pode descarregar bobinas: ⚡ Ganhe 1 ação. ⚡⚡ Além disso, compre 1 carta."
      },
      "nikolatesla-death-ray": {
        "title": "Raio da Morte",
        "type": "ATAQUE",
        "val": 3,
        "boost": 4,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "DURANTE O COMBATE: Você pode descarregar bobinas: ⚡ O valor desta carta é 5. ⚡⚡ Em vez disso, o valor desta carta é 7."
      },
      "raio-da-morte": {
        "title": "Raio da Morte",
        "type": "ATAQUE",
        "val": 3,
        "boost": 4,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "DURANTE O COMBATE: Você pode descarregar bobinas: ⚡ O valor desta carta é 5. ⚡⚡ Em vez disso, o valor desta carta é 7."
      },
      "death-ray": {
        "title": "Raio da Morte",
        "type": "ATAQUE",
        "val": 3,
        "boost": 4,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "DURANTE O COMBATE: Você pode descarregar bobinas: ⚡ O valor desta carta é 5. ⚡⚡ Em vez disso, o valor desta carta é 7."
      },
      "nikolatesla-fully-charged": {
        "title": "Carga Completa",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Nikola Tesla",
        "count": 2,
        "desc": "Carregue ambas as bobinas. Ganhe 1 ação."
      },
      "carga-completa": {
        "title": "Carga Completa",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Nikola Tesla",
        "count": 2,
        "desc": "Carregue ambas as bobinas. Ganhe 1 ação."
      },
      "fully-charged": {
        "title": "Carga Completa",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 1,
        "who": "Nikola Tesla",
        "count": 2,
        "desc": "Carregue ambas as bobinas. Ganhe 1 ação."
      },
      "nikolatesla-intense-experimentation": {
        "title": "Experimentação Intensa",
        "type": "DEFESA",
        "val": 3,
        "boost": 2,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta. Você pode descarregar bobinas: ⚡ Em vez disso, compre 2 cartas. ⚡⚡ Em vez disso, compre 3 cartas e Tesla recupera 1 ponto de vida."
      },
      "experimentacao-intensa": {
        "title": "Experimentação Intensa",
        "type": "DEFESA",
        "val": 3,
        "boost": 2,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta. Você pode descarregar bobinas: ⚡ Em vez disso, compre 2 cartas. ⚡⚡ Em vez disso, compre 3 cartas e Tesla recupera 1 ponto de vida."
      },
      "intense-experimentation": {
        "title": "Experimentação Intensa",
        "type": "DEFESA",
        "val": 3,
        "boost": 2,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta. Você pode descarregar bobinas: ⚡ Em vez disso, compre 2 cartas. ⚡⚡ Em vez disso, compre 3 cartas e Tesla recupera 1 ponto de vida."
      },
      "nikolatesla-kinetic-induction": {
        "title": "Indução Cinética",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "APÓS O COMBATE: Carregue uma bobina. Se você venceu o combate, carregue ambas."
      },
      "inducao-cinetica": {
        "title": "Indução Cinética",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "APÓS O COMBATE: Carregue uma bobina. Se você venceu o combate, carregue ambas."
      },
      "kinetic-induction": {
        "title": "Indução Cinética",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "APÓS O COMBATE: Carregue uma bobina. Se você venceu o combate, carregue ambas."
      },
      "nikolatesla-lightning-storm": {
        "title": "Tempestade Elétrica",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "APÓS O COMBATE: Você pode descarregar bobinas: ⚡ Cause 1 de dano a cada lutador adversário na sua zona. ⚡⚡ Em vez disso, cause 2 de dano."
      },
      "tempestade-eletrica": {
        "title": "Tempestade Elétrica",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "APÓS O COMBATE: Você pode descarregar bobinas: ⚡ Cause 1 de dano a cada lutador adversário na sua zona. ⚡⚡ Em vez disso, cause 2 de dano."
      },
      "lightning-storm": {
        "title": "Tempestade Elétrica",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "APÓS O COMBATE: Você pode descarregar bobinas: ⚡ Cause 1 de dano a cada lutador adversário na sua zona. ⚡⚡ Em vez disso, cause 2 de dano."
      },
      "nikolatesla-polyphase-coils": {
        "title": "Bobinas Polifásicas",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "INSTANTÂNEO: Você pode descarregar bobinas: ⚡ Cancele todos os efeitos na carta do seu oponente. ⚡⚡ Além disso, ignore o valor dessa carta."
      },
      "bobinas-polifasicas": {
        "title": "Bobinas Polifásicas",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "INSTANTÂNEO: Você pode descarregar bobinas: ⚡ Cancele todos os efeitos na carta do seu oponente. ⚡⚡ Além disso, ignore o valor dessa carta."
      },
      "polyphase-coils": {
        "title": "Bobinas Polifásicas",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "INSTANTÂNEO: Você pode descarregar bobinas: ⚡ Cancele todos os efeitos na carta do seu oponente. ⚡⚡ Além disso, ignore o valor dessa carta."
      },
      "nikolatesla-remote-control": {
        "title": "Controle Remoto",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Nikola Tesla",
        "count": 2,
        "desc": "Mova todos os lutadores adversários em até 2 espaços. Ganhe 1 ação."
      },
      "controle-remoto": {
        "title": "Controle Remoto",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Nikola Tesla",
        "count": 2,
        "desc": "Mova todos os lutadores adversários em até 2 espaços. Ganhe 1 ação."
      },
      "remote-control": {
        "title": "Controle Remoto",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Nikola Tesla",
        "count": 2,
        "desc": "Mova todos os lutadores adversários em até 2 espaços. Ganhe 1 ação."
      },
      "nikolatesla-repulsion-blast": {
        "title": "Explosão de Repulsão",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova o lutador adversário em até 2 espaços. Você pode descarregar bobinas: ⚡ Além disso, mova Tesla em até 2 espaços. ⚡⚡ Além disso, seu oponente descarta 1 carta aleatória."
      },
      "explosao-de-repulsao": {
        "title": "Explosão de Repulsão",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova o lutador adversário em até 2 espaços. Você pode descarregar bobinas: ⚡ Além disso, mova Tesla em até 2 espaços. ⚡⚡ Além disso, seu oponente descarta 1 carta aleatória."
      },
      "repulsion-blast": {
        "title": "Explosão de Repulsão",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova o lutador adversário em até 2 espaços. Você pode descarregar bobinas: ⚡ Além disso, mova Tesla em até 2 espaços. ⚡⚡ Além disso, seu oponente descarta 1 carta aleatória."
      },
      "nikolatesla-the-alternating-current": {
        "title": "A Corrente Alternada",
        "type": "ATAQUE",
        "val": 5,
        "boost": 3,
        "who": "Nikola Tesla",
        "count": 2,
        "desc": "APÓS O COMBATE: Escolha uma opção: ⚡ Carregue ambas as bobinas. ⚡⚡ Descarregue ambas as bobinas para que Tesla recupere 2 de vida."
      },
      "a-corrente-alternada": {
        "title": "A Corrente Alternada",
        "type": "ATAQUE",
        "val": 5,
        "boost": 3,
        "who": "Nikola Tesla",
        "count": 2,
        "desc": "APÓS O COMBATE: Escolha uma opção: ⚡ Carregue ambas as bobinas. ⚡⚡ Descarregue ambas as bobinas para que Tesla recupere 2 de vida."
      },
      "the-alternating-current": {
        "title": "A Corrente Alternada",
        "type": "ATAQUE",
        "val": 5,
        "boost": 3,
        "who": "Nikola Tesla",
        "count": 2,
        "desc": "APÓS O COMBATE: Escolha uma opção: ⚡ Carregue ambas as bobinas. ⚡⚡ Descarregue ambas as bobinas para que Tesla recupere 2 de vida."
      },
      "nikolatesla-x-ray-radiation": {
        "title": "Radiação de Raio-X",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "DURANTE O COMBATE: Revele a carta do topo do baralho do seu oponente. Você pode descarregar bobinas: ⚡ Descarte aquela carta. ⚡⚡ Além disso, adicione o valor de BOOST dela ao valor desta carta."
      },
      "radiacao-de-raio-x": {
        "title": "Radiação de Raio-X",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "DURANTE O COMBATE: Revele a carta do topo do baralho do seu oponente. Você pode descarregar bobinas: ⚡ Descarte aquela carta. ⚡⚡ Além disso, adicione o valor de BOOST dela ao valor desta carta."
      },
      "x-ray-radiation": {
        "title": "Radiação de Raio-X",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Nikola Tesla",
        "count": 3,
        "desc": "DURANTE O COMBATE: Revele a carta do topo do baralho do seu oponente. Você pode descarregar bobinas: ⚡ Descarte aquela carta. ⚡⚡ Além disso, adicione o valor de BOOST dela ao valor desta carta."
      }
    }
  },
  "jilltrent": {
    "ability": {
      "title": "Dra. Jill Trent",
      "type": "HABILIDADE",
      "hp": 13,
      "move": 2,
      "range": "Corpo a Corpo",
      "sidekick": "Daisy · 6 PV (Corpo a Corpo)",
      "desc": "TECNOLOGIA DE COMBATE: No início de cada turno seu, escolha um dispositivo para ativar (Disparador de Raios Hipnóticos ou Tônico Ultrabiótico). Nos ataques de Jill Trent, aplique o efeito do dispositivo ativo."
    },
    "cards": {
      "jilltrent-ace-fighter": {
        "title": "Lutadora de Elite",
        "type": "VERSATIL",
        "val": 5,
        "boost": 3,
        "who": "Daisy",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 1 carta."
      },
      "lutadora-de-elite": {
        "title": "Lutadora de Elite",
        "type": "VERSATIL",
        "val": 5,
        "boost": 3,
        "who": "Daisy",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 1 carta."
      },
      "ace-fighter": {
        "title": "Lutadora de Elite",
        "type": "VERSATIL",
        "val": 5,
        "boost": 3,
        "who": "Daisy",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 1 carta."
      },
      "jilltrent-battle-of-wits": {
        "title": "Batalha de Inteligência",
        "type": "ATAQUE",
        "val": 2,
        "boost": 4,
        "who": "Dra. Jill Trent",
        "count": 3,
        "desc": "APÓS O COMBATE: Revele a carta do topo do seu baralho e do baralho do seu oponente. Se a sua carta tiver um valor de REFORÇO maior, cause 3 de dano ao lutador oponente."
      },
      "batalha-de-inteligencia": {
        "title": "Batalha de Inteligência",
        "type": "ATAQUE",
        "val": 2,
        "boost": 4,
        "who": "Dra. Jill Trent",
        "count": 3,
        "desc": "APÓS O COMBATE: Revele a carta do topo do seu baralho e do baralho do seu oponente. Se a sua carta tiver um valor de REFORÇO maior, cause 3 de dano ao lutador oponente."
      },
      "battle-of-wits": {
        "title": "Batalha de Inteligência",
        "type": "ATAQUE",
        "val": 2,
        "boost": 4,
        "who": "Dra. Jill Trent",
        "count": 3,
        "desc": "APÓS O COMBATE: Revele a carta do topo do seu baralho e do baralho do seu oponente. Se a sua carta tiver um valor de REFORÇO maior, cause 3 de dano ao lutador oponente."
      },
      "jilltrent-caught-red-handed": {
        "title": "Pego em Flagrante",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Seu oponente descarta 1 carta. Se você venceu o combate, ele descarta 2 cartas em vez disso."
      },
      "pego-em-flagrante": {
        "title": "Pego em Flagrante",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Seu oponente descarta 1 carta. Se você venceu o combate, ele descarta 2 cartas em vez disso."
      },
      "caught-red-handed": {
        "title": "Pego em Flagrante",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Seu oponente descarta 1 carta. Se você venceu o combate, ele descarta 2 cartas em vez disso."
      },
      "jilltrent-energizing-spray": {
        "title": "Spray Energizante",
        "type": "ATAQUE",
        "val": 5,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Ganhe 1 ação."
      },
      "spray-energizante": {
        "title": "Spray Energizante",
        "type": "ATAQUE",
        "val": 5,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Ganhe 1 ação."
      },
      "energizing-spray": {
        "title": "Spray Energizante",
        "type": "ATAQUE",
        "val": 5,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Ganhe 1 ação."
      },
      "jilltrent-gyroscopic-jetpack": {
        "title": "Mochila Giroscópica",
        "type": "VERSATIL",
        "val": 4,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova o seu lutador em até 2 espaços. Ele pode se mover através de lutadores oponentes."
      },
      "mochila-giroscopica": {
        "title": "Mochila Giroscópica",
        "type": "VERSATIL",
        "val": 4,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova o seu lutador em até 2 espaços. Ele pode se mover através de lutadores oponentes."
      },
      "gyroscopic-jetpack": {
        "title": "Mochila Giroscópica",
        "type": "VERSATIL",
        "val": 4,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova o seu lutador em até 2 espaços. Ele pode se mover através de lutadores oponentes."
      },
      "jilltrent-helpful-assistant": {
        "title": "Ajudante Prestativa",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Daisy",
        "count": 2,
        "desc": "Embaralhe até 3 cartas da Dra. Jill Trent da sua pilha de descarte no seu baralho. Compre 1 carta."
      },
      "ajudante-prestativa": {
        "title": "Ajudante Prestativa",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Daisy",
        "count": 2,
        "desc": "Embaralhe até 3 cartas da Dra. Jill Trent da sua pilha de descarte no seu baralho. Compre 1 carta."
      },
      "helpful-assistant": {
        "title": "Ajudante Prestativa",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Daisy",
        "count": 2,
        "desc": "Embaralhe até 3 cartas da Dra. Jill Trent da sua pilha de descarte no seu baralho. Compre 1 carta."
      },
      "jilltrent-hypnotist": {
        "title": "Hipnotista",
        "type": "DEFESA",
        "val": 3,
        "boost": 1,
        "who": "Dra. Jill Trent",
        "count": 2,
        "desc": "INSTANTÂNEO: Se o seu gadget ativo for o Disparador de Raios Hipnóticos, cancele todos os efeitos na carta do seu lutador oponente."
      },
      "hipnotista": {
        "title": "Hipnotista",
        "type": "DEFESA",
        "val": 3,
        "boost": 1,
        "who": "Dra. Jill Trent",
        "count": 2,
        "desc": "INSTANTÂNEO: Se o seu gadget ativo for o Disparador de Raios Hipnóticos, cancele todos os efeitos na carta do seu lutador oponente."
      },
      "hypnotist": {
        "title": "Hipnotista",
        "type": "DEFESA",
        "val": 3,
        "boost": 1,
        "who": "Dra. Jill Trent",
        "count": 2,
        "desc": "INSTANTÂNEO: Se o seu gadget ativo for o Disparador de Raios Hipnóticos, cancele todos os efeitos na carta do seu lutador oponente."
      },
      "jilltrent-indestructible-cloth": {
        "title": "Tecido Indestrutível",
        "type": "DEFESA",
        "val": 5,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "INSTANTÂNEO: Neste combate, o seu lutador não sofre dano de efeitos diferentes de dano de combate."
      },
      "tecido-indestrutivel": {
        "title": "Tecido Indestrutível",
        "type": "DEFESA",
        "val": 5,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "INSTANTÂNEO: Neste combate, o seu lutador não sofre dano de efeitos diferentes de dano de combate."
      },
      "indestructible-cloth": {
        "title": "Tecido Indestrutível",
        "type": "DEFESA",
        "val": 5,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "INSTANTÂNEO: Neste combate, o seu lutador não sofre dano de efeitos diferentes de dano de combate."
      },
      "jilltrent-insightful-deduction": {
        "title": "Dedução Perspicaz",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Revele as 3 cartas do topo do baralho do seu oponente. Coloque uma delas no fundo do baralho e o restante no topo, em qualquer ordem."
      },
      "deducao-perspicaz": {
        "title": "Dedução Perspicaz",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Revele as 3 cartas do topo do baralho do seu oponente. Coloque uma delas no fundo do baralho e o restante no topo, em qualquer ordem."
      },
      "insightful-deduction": {
        "title": "Dedução Perspicaz",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Revele as 3 cartas do topo do baralho do seu oponente. Coloque uma delas no fundo do baralho e o restante no topo, em qualquer ordem."
      },
      "jilltrent-laser-pen": {
        "title": "Caneta a Laser",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Cause 1 de dano ao lutador oponente."
      },
      "caneta-a-laser": {
        "title": "Caneta a Laser",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Cause 1 de dano ao lutador oponente."
      },
      "laser-pen": {
        "title": "Caneta a Laser",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Cause 1 de dano ao lutador oponente."
      },
      "jilltrent-sisters-in-arms": {
        "title": "Irmãs de Armas",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Daisy",
        "count": 2,
        "desc": "Os efeitos desta carta não podem ser cancelados. Se Daisy e Jill Trent estiverem adjacentes e Daisy estiver atacando, Daisy ganha o efeito do dispositivo ativo da Jill Trent."
      },
      "irmas-de-armas": {
        "title": "Irmãs de Armas",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Daisy",
        "count": 2,
        "desc": "Os efeitos desta carta não podem ser cancelados. Se Daisy e Jill Trent estiverem adjacentes e Daisy estiver atacando, Daisy ganha o efeito do dispositivo ativo da Jill Trent."
      },
      "sisters-in-arms": {
        "title": "Irmãs de Armas",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Daisy",
        "count": 2,
        "desc": "Os efeitos desta carta não podem ser cancelados. Se Daisy e Jill Trent estiverem adjacentes e Daisy estiver atacando, Daisy ganha o efeito do dispositivo ativo da Jill Trent."
      },
      "jilltrent-stasis-diffuser": {
        "title": "Difusor de Estase",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "INSTANTÂNEO: O valor da carta do seu oponente é igual ao seu valor impresso e não pode ser alterado."
      },
      "difusor-de-estase": {
        "title": "Difusor de Estase",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "INSTANTÂNEO: O valor da carta do seu oponente é igual ao seu valor impresso e não pode ser alterado."
      },
      "stasis-diffuser": {
        "title": "Difusor de Estase",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "INSTANTÂNEO: O valor da carta do seu oponente é igual ao seu valor impresso e não pode ser alterado."
      },
      "jilltrent-utility-belt": {
        "title": "Cinto de Utilidades",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "who": "Dra. Jill Trent",
        "count": 3,
        "desc": "APÓS O COMBATE: Escolha um: ► Jill Trent recupera 1 de vida. ► Mova Jill Trent 1 espaço. ► Compre 1 carta."
      },
      "cinto-de-utilidades": {
        "title": "Cinto de Utilidades",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "who": "Dra. Jill Trent",
        "count": 3,
        "desc": "APÓS O COMBATE: Escolha um: ► Jill Trent recupera 1 de vida. ► Mova Jill Trent 1 espaço. ► Compre 1 carta."
      },
      "utility-belt": {
        "title": "Cinto de Utilidades",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "who": "Dra. Jill Trent",
        "count": 3,
        "desc": "APÓS O COMBATE: Escolha um: ► Jill Trent recupera 1 de vida. ► Mova Jill Trent 1 espaço. ► Compre 1 carta."
      }
    }
  },
  "anniechristmas": {
    "ability": {
      "title": "Annie Christmas",
      "type": "HABILIDADE",
      "hp": 14,
      "move": 2,
      "range": "Corpo a Corpo",
      "sidekick": "Charlie · 8 PV (À Distância)",
      "desc": "COLAR DE PÉROLAS: Adicione +2 ao valor dos ataques de Annie se ela tiver menos vida que o defensor."
    },
    "cards": {
      "anniechristmas-a-few-more-pearls": {
        "title": "Mais Algumas Pérolas",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Annie Christmas",
        "count": 3,
        "desc": "Cause 2 de dano a cada lutador adjacente a Annie Christmas."
      },
      "mais-algumas-perolas": {
        "title": "Mais Algumas Pérolas",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Annie Christmas",
        "count": 3,
        "desc": "Cause 2 de dano a cada lutador adjacente a Annie Christmas."
      },
      "a-few-more-pearls": {
        "title": "Mais Algumas Pérolas",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Annie Christmas",
        "count": 3,
        "desc": "Cause 2 de dano a cada lutador adjacente a Annie Christmas."
      },
      "anniechristmas-better-together": {
        "title": "Melhor Juntos",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 4,
        "desc": "APÓS O COMBATE: Se o seu lutador estiver adjacente a um lutador aliado, seu lutador e cada lutador aliado adjacente a ele recuperam 1 de Vida."
      },
      "melhor-juntos": {
        "title": "Melhor Juntos",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 4,
        "desc": "APÓS O COMBATE: Se o seu lutador estiver adjacente a um lutador aliado, seu lutador e cada lutador aliado adjacente a ele recuperam 1 de Vida."
      },
      "better-together": {
        "title": "Melhor Juntos",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Qualquer",
        "count": 4,
        "desc": "APÓS O COMBATE: Se o seu lutador estiver adjacente a um lutador aliado, seu lutador e cada lutador aliado adjacente a ele recuperam 1 de Vida."
      },
      "anniechristmas-botton-dealing": {
        "title": "Jogo de Fundo",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Charlie",
        "count": 2,
        "desc": "DURANTE O COMBATE: Revele a carta do fundo do seu baralho. Aumente o valor desta carta pelo valor de reforço (Boost) da carta revelada, então coloque a carta revelada no topo ou no fundo do seu baralho."
      },
      "jogo-de-fundo": {
        "title": "Jogo de Fundo",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Charlie",
        "count": 2,
        "desc": "DURANTE O COMBATE: Revele a carta do fundo do seu baralho. Aumente o valor desta carta pelo valor de reforço (Boost) da carta revelada, então coloque a carta revelada no topo ou no fundo do seu baralho."
      },
      "bottom-dealing": {
        "title": "Jogo de Fundo",
        "type": "ATAQUE",
        "val": 3,
        "boost": 2,
        "who": "Charlie",
        "count": 2,
        "desc": "DURANTE O COMBATE: Revele a carta do fundo do seu baralho. Aumente o valor desta carta pelo valor de reforço (Boost) da carta revelada, então coloque a carta revelada no topo ou no fundo do seu baralho."
      },
      "anniechristmas-captains-orders": {
        "title": "Ordens da Capitã",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Annie Christmas",
        "count": 2,
        "desc": "Coloque Annie em qualquer espaço vazio em sua zona. Depois, coloque outro lutador aliado em um espaço vazio na zona de Annie. Ganhe 1 ação."
      },
      "ordens-da-capita": {
        "title": "Ordens da Capitã",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Annie Christmas",
        "count": 2,
        "desc": "Coloque Annie em qualquer espaço vazio em sua zona. Depois, coloque outro lutador aliado em um espaço vazio na zona de Annie. Ganhe 1 ação."
      },
      "captain-s-orders": {
        "title": "Ordens da Capitã",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Annie Christmas",
        "count": 2,
        "desc": "Coloque Annie em qualquer espaço vazio em sua zona. Depois, coloque outro lutador aliado em um espaço vazio na zona de Annie. Ganhe 1 ação."
      },
      "anniechristmas-keep-your-hands-to-yourself": {
        "title": "Tire as Mãos de Mim",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Annie Christmas",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova cada lutador do combate em até 2 espaços."
      },
      "tire-as-maos-de-mim": {
        "title": "Tire as Mãos de Mim",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Annie Christmas",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova cada lutador do combate em até 2 espaços."
      },
      "keep-your-hands-to-yourself": {
        "title": "Tire as Mãos de Mim",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Annie Christmas",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova cada lutador do combate em até 2 espaços."
      },
      "anniechristmas-lagniappe": {
        "title": "Um Extra de Brinde",
        "type": "ATAQUE",
        "val": 5,
        "boost": 2,
        "who": "Annie Christmas",
        "count": 3,
        "desc": "INSTANTÂNEO: Cause até 2 de dano a Annie para comprar essa mesma quantidade de cartas. (Isso pode fazer com que sua habilidade especial se aplique.)"
      },
      "um-extra-de-brinde": {
        "title": "Um Extra de Brinde",
        "type": "ATAQUE",
        "val": 5,
        "boost": 2,
        "who": "Annie Christmas",
        "count": 3,
        "desc": "INSTANTÂNEO: Cause até 2 de dano a Annie para comprar essa mesma quantidade de cartas. (Isso pode fazer com que sua habilidade especial se aplique.)"
      },
      "lagniappe": {
        "title": "Um Extra de Brinde",
        "type": "ATAQUE",
        "val": 5,
        "boost": 2,
        "who": "Annie Christmas",
        "count": 3,
        "desc": "INSTANTÂNEO: Cause até 2 de dano a Annie para comprar essa mesma quantidade de cartas. (Isso pode fazer com que sua habilidade especial se aplique.)"
      },
      "anniechristmas-long-shot": {
        "title": "Tiro à Distância",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se o lutador oponente não estiver adjacente ao seu lutador, o valor desta carta é 5 em vez disso."
      },
      "tiro-a-distancia": {
        "title": "Tiro à Distância",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se o lutador oponente não estiver adjacente ao seu lutador, o valor desta carta é 5 em vez disso."
      },
      "long-shot": {
        "title": "Tiro à Distância",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se o lutador oponente não estiver adjacente ao seu lutador, o valor desta carta é 5 em vez disso."
      },
      "anniechristmas-mississippi-queen": {
        "title": "Rainha do Mississipi",
        "type": "DEFESA",
        "val": 2,
        "boost": 3,
        "who": "Annie Christmas",
        "count": 3,
        "desc": "INSTANTÂNEO: O dano não pode reduzir a vida de Annie abaixo de 1 neste turno."
      },
      "rainha-do-mississipi": {
        "title": "Rainha do Mississipi",
        "type": "DEFESA",
        "val": 2,
        "boost": 3,
        "who": "Annie Christmas",
        "count": 3,
        "desc": "INSTANTÂNEO: O dano não pode reduzir a vida de Annie abaixo de 1 neste turno."
      },
      "mississippi-queen": {
        "title": "Rainha do Mississipi",
        "type": "DEFESA",
        "val": 2,
        "boost": 3,
        "who": "Annie Christmas",
        "count": 3,
        "desc": "INSTANTÂNEO: O dano não pode reduzir a vida de Annie abaixo de 1 neste turno."
      },
      "anniechristmas-quite-a-pair": {
        "title": "Um Par de Brinde",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Annie Christmas",
        "count": 2,
        "desc": "INSTANTÂNEO: Você pode revelar 2 cartas da sua mão que tenham o mesmo nome. Se fizer isso, cancele todos os efeitos da carta do seu oponente."
      },
      "um-par-de-brinde": {
        "title": "Um Par de Brinde",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Annie Christmas",
        "count": 2,
        "desc": "INSTANTÂNEO: Você pode revelar 2 cartas da sua mão que tenham o mesmo nome. Se fizer isso, cancele todos os efeitos da carta do seu oponente."
      },
      "quite-a-pair": {
        "title": "Um Par de Brinde",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Annie Christmas",
        "count": 2,
        "desc": "INSTANTÂNEO: Você pode revelar 2 cartas da sua mão que tenham o mesmo nome. Se fizer isso, cancele todos os efeitos da carta do seu oponente."
      },
      "anniechristmas-slick-talker": {
        "title": "Lábia Afiada",
        "type": "DEFESA",
        "val": 3,
        "boost": 3,
        "who": "Qualquer",
        "count": 2,
        "desc": "INSTANTÂNEO: Annie e Charlie podem trocar de espaços. Se fizerem isso, o seu outro lutador agora é o defensor."
      },
      "labia-afiada": {
        "title": "Lábia Afiada",
        "type": "DEFESA",
        "val": 3,
        "boost": 3,
        "who": "Qualquer",
        "count": 2,
        "desc": "INSTANTÂNEO: Annie e Charlie podem trocar de espaços. Se fizerem isso, o seu outro lutador agora é o defensor."
      },
      "slick-talker": {
        "title": "Lábia Afiada",
        "type": "DEFESA",
        "val": 3,
        "boost": 3,
        "who": "Qualquer",
        "count": 2,
        "desc": "INSTANTÂNEO: Annie e Charlie podem trocar de espaços. Se fizerem isso, o seu outro lutador agora é o defensor."
      },
      "anniechristmas-striking-beauty": {
        "title": "Beleza Impactante",
        "type": "VERSATIL",
        "val": 1,
        "boost": 3,
        "who": "Annie Christmas",
        "count": 2,
        "desc": "APÓS O COMBATE: Cause 1 de dano ao lutador oponente. Se você venceu o combate, cause 2 de dano em vez disso."
      },
      "beleza-impactante": {
        "title": "Beleza Impactante",
        "type": "VERSATIL",
        "val": 1,
        "boost": 3,
        "who": "Annie Christmas",
        "count": 2,
        "desc": "APÓS O COMBATE: Cause 1 de dano ao lutador oponente. Se você venceu o combate, cause 2 de dano em vez disso."
      },
      "striking-beauty": {
        "title": "Beleza Impactante",
        "type": "VERSATIL",
        "val": 1,
        "boost": 3,
        "who": "Annie Christmas",
        "count": 2,
        "desc": "APÓS O COMBATE: Cause 1 de dano ao lutador oponente. Se você venceu o combate, cause 2 de dano em vez disso."
      },
      "anniechristmas-the-turn-and-the-river": {
        "title": "A Virada e o Rio",
        "type": "VERSATIL",
        "val": 2,
        "boost": 3,
        "who": "Charlie",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 2 cartas."
      },
      "a-virada-e-o-rio": {
        "title": "A Virada e o Rio",
        "type": "VERSATIL",
        "val": 2,
        "boost": 3,
        "who": "Charlie",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 2 cartas."
      },
      "the-turn-and-the-river": {
        "title": "A Virada e o Rio",
        "type": "VERSATIL",
        "val": 2,
        "boost": 3,
        "who": "Charlie",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 2 cartas."
      }
    }
  },
  "fantomas": {
    "ability": {
      "title": "Fantomas",
      "type": "HABILIDADE",
      "hp": 18,
      "move": 3,
      "range": "Corpo a Corpo",
      "sidekick": "Lutador Solo (Mov. 3)",
      "desc": "O PRIMEIRO SUPER-HERÓI: Se você ainda não realizou uma ação de manobra neste turno, adicione +2 ao valor dos ataques de Fantomas."
    },
    "cards": {
      "fantomas-a-punch-to-shake-the-earth": {
        "title": "Um Golpe Para Abalar a Terra",
        "type": "ATAQUE",
        "val": 1,
        "boost": 1,
        "who": "Fantomas",
        "count": 3,
        "desc": "APÓS O COMBATE: Cause 1 de dano a cada lutador oponente em sua zona. Se você venceu o combate, cause 2 de dano em vez disso."
      },
      "um-golpe-para-abalar-a-terra": {
        "title": "Um Golpe Para Abalar a Terra",
        "type": "ATAQUE",
        "val": 1,
        "boost": 1,
        "who": "Fantomas",
        "count": 3,
        "desc": "APÓS O COMBATE: Cause 1 de dano a cada lutador oponente em sua zona. Se você venceu o combate, cause 2 de dano em vez disso."
      },
      "a-punch-to-shake-the-earth": {
        "title": "Um Golpe Para Abalar a Terra",
        "type": "ATAQUE",
        "val": 1,
        "boost": 1,
        "who": "Fantomas",
        "count": 3,
        "desc": "APÓS O COMBATE: Cause 1 de dano a cada lutador oponente em sua zona. Se você venceu o combate, cause 2 de dano em vez disso."
      },
      "fantomas-alpine-fortress": {
        "title": "Fortaleza Alpina",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Fantomas",
        "count": 3,
        "desc": "Escolha uma carta da sua pilha de descarte e embaralhe-a no seu baralho. Compre 2 cartas. Mova Fantomas em até 4 espaços."
      },
      "fortaleza-alpina": {
        "title": "Fortaleza Alpina",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Fantomas",
        "count": 3,
        "desc": "Escolha uma carta da sua pilha de descarte e embaralhe-a no seu baralho. Compre 2 cartas. Mova Fantomas em até 4 espaços."
      },
      "alpine-fortress": {
        "title": "Fortaleza Alpina",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Fantomas",
        "count": 3,
        "desc": "Escolha uma carta da sua pilha de descarte e embaralhe-a no seu baralho. Compre 2 cartas. Mova Fantomas em até 4 espaços."
      },
      "fantomas-arrive-just-in-time": {
        "title": "Chegada no Exato Momento",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Fantomas",
        "count": 2,
        "desc": "Coloque Fantomas em qualquer espaço vazio."
      },
      "chegada-no-exato-momento": {
        "title": "Chegada no Exato Momento",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Fantomas",
        "count": 2,
        "desc": "Coloque Fantomas em qualquer espaço vazio."
      },
      "arrive-just-in-time": {
        "title": "Chegada no Exato Momento",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Fantomas",
        "count": 2,
        "desc": "Coloque Fantomas em qualquer espaço vazio."
      },
      "fantomas-he-laughs-at-your-feebleness": {
        "title": "Ele Ri da Sua Fraqueza",
        "type": "DEFESA",
        "val": 5,
        "boost": 3,
        "who": "Fantomas",
        "count": 2,
        "desc": "Defesa sólida de valor 5 sem efeito adicional."
      },
      "ele-ri-da-sua-fraqueza": {
        "title": "Ele Ri da Sua Fraqueza",
        "type": "DEFESA",
        "val": 5,
        "boost": 3,
        "who": "Fantomas",
        "count": 2,
        "desc": "Defesa sólida de valor 5 sem efeito adicional."
      },
      "he-laughs-at-your-feebleness": {
        "title": "Ele Ri da Sua Fraqueza",
        "type": "DEFESA",
        "val": 5,
        "boost": 3,
        "who": "Fantomas",
        "count": 2,
        "desc": "Defesa sólida de valor 5 sem efeito adicional."
      },
      "fantomas-imposing-presence": {
        "title": "Presença Imponente",
        "type": "DEFESA",
        "val": 3,
        "boost": 2,
        "who": "Fantomas",
        "count": 2,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos na carta do seu oponente."
      },
      "presenca-imponente": {
        "title": "Presença Imponente",
        "type": "DEFESA",
        "val": 3,
        "boost": 2,
        "who": "Fantomas",
        "count": 2,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos na carta do seu oponente."
      },
      "imposing-presence": {
        "title": "Presença Imponente",
        "type": "DEFESA",
        "val": 3,
        "boost": 2,
        "who": "Fantomas",
        "count": 2,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos na carta do seu oponente."
      },
      "fantomas-insight-of-the-ancients": {
        "title": "Sabedoria dos Antigos",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Fantomas",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, devolva uma carta aleatória da sua pilha de descarte para a sua mão."
      },
      "sabedoria-dos-antigos": {
        "title": "Sabedoria dos Antigos",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Fantomas",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, devolva uma carta aleatória da sua pilha de descarte para a sua mão."
      },
      "insight-of-the-ancients": {
        "title": "Sabedoria dos Antigos",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Fantomas",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, devolva uma carta aleatória da sua pilha de descarte para a sua mão."
      },
      "fantomas-like-a-flash-of-golden-light": {
        "title": "Como um Flash de Luz Dourada",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Fantomas",
        "count": 3,
        "desc": "DURANTE O COMBATE: Se o Fantomas não compartilhar zonas com o espaço onde iniciou este turno, o valor desta carta é 4. APÓS O COMBATE: Mova o Fantomas em até 5 espaços."
      },
      "como-um-flash-de-luz-dourada": {
        "title": "Como um Flash de Luz Dourada",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Fantomas",
        "count": 3,
        "desc": "DURANTE O COMBATE: Se o Fantomas não compartilhar zonas com o espaço onde iniciou este turno, o valor desta carta é 4. APÓS O COMBATE: Mova o Fantomas em até 5 espaços."
      },
      "like-a-flash-of-golden-light": {
        "title": "Como um Flash de Luz Dourada",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "Fantomas",
        "count": 3,
        "desc": "DURANTE O COMBATE: Se o Fantomas não compartilhar zonas com o espaço onde iniciou este turno, o valor desta carta é 4. APÓS O COMBATE: Mova o Fantomas em até 5 espaços."
      },
      "fantomas-sight-beyond-sight": {
        "title": "Visão Além da Visão",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Fantomas",
        "count": 3,
        "desc": "APÓS O COMBATE: Olhe as 3 cartas do topo do baralho do seu oponente. Coloque-as de volta em qualquer ordem."
      },
      "visao-alem-da-visao": {
        "title": "Visão Além da Visão",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Fantomas",
        "count": 3,
        "desc": "APÓS O COMBATE: Olhe as 3 cartas do topo do baralho do seu oponente. Coloque-as de volta em qualquer ordem."
      },
      "sight-beyond-sight": {
        "title": "Visão Além da Visão",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Fantomas",
        "count": 3,
        "desc": "APÓS O COMBATE: Olhe as 3 cartas do topo do baralho do seu oponente. Coloque-as de volta em qualquer ordem."
      },
      "fantomas-skirmish": {
        "title": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Fantomas",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, mova um dos lutadores envolvidos no combate em até 2 espaços."
      },
      "escaramuca": {
        "title": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Fantomas",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, mova um dos lutadores envolvidos no combate em até 2 espaços."
      },
      "skirmish": {
        "title": "Escaramuça",
        "type": "VERSATIL",
        "val": 4,
        "boost": 1,
        "who": "Fantomas",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, mova um dos lutadores envolvidos no combate em até 2 espaços."
      },
      "fantomas-super-strength": {
        "title": "Superforça",
        "type": "ATAQUE",
        "val": 5,
        "boost": 1,
        "who": "Fantomas",
        "count": 2,
        "desc": "Ataque poderoso de valor 5 sem efeito adicional."
      },
      "superforca": {
        "title": "Superforça",
        "type": "ATAQUE",
        "val": 5,
        "boost": 1,
        "who": "Fantomas",
        "count": 2,
        "desc": "Ataque poderoso de valor 5 sem efeito adicional."
      },
      "super-strength": {
        "title": "Superforça",
        "type": "ATAQUE",
        "val": 5,
        "boost": 1,
        "who": "Fantomas",
        "count": 2,
        "desc": "Ataque poderoso de valor 5 sem efeito adicional."
      },
      "fantomas-terrifying-roar": {
        "title": "Grito Aterrorizante",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Fantomas",
        "count": 3,
        "desc": "INSTANTÂNEO: Os lutadores não podem sair de seus espaços pelo restante do turno."
      },
      "grito-aterrorizante": {
        "title": "Grito Aterrorizante",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Fantomas",
        "count": 3,
        "desc": "INSTANTÂNEO: Os lutadores não podem sair de seus espaços pelo restante do turno."
      },
      "terrifying-roar": {
        "title": "Grito Aterrorizante",
        "type": "VERSATIL",
        "val": 3,
        "boost": 1,
        "who": "Fantomas",
        "count": 3,
        "desc": "INSTANTÂNEO: Os lutadores não podem sair de seus espaços pelo restante do turno."
      },
      "fantomas-vaporizing-eyebeams": {
        "title": "Raios Vaporizantes",
        "type": "ATAQUE",
        "val": 2,
        "boost": 2,
        "who": "Fantomas",
        "count": 3,
        "desc": "APÓS O COMBATE: Seu oponente descarta 1 carta aleatória."
      },
      "raios-vaporizantes": {
        "title": "Raios Vaporizantes",
        "type": "ATAQUE",
        "val": 2,
        "boost": 2,
        "who": "Fantomas",
        "count": 3,
        "desc": "APÓS O COMBATE: Seu oponente descarta 1 carta aleatória."
      },
      "vaporizing-eyebeams": {
        "title": "Raios Vaporizantes",
        "type": "ATAQUE",
        "val": 2,
        "boost": 2,
        "who": "Fantomas",
        "count": 3,
        "desc": "APÓS O COMBATE: Seu oponente descarta 1 carta aleatória."
      }
    }
  },
  "odanobunaga": {
    "ability": {
      "title": "Oda Nobunaga",
      "type": "HABILIDADE",
      "hp": 13,
      "move": 2,
      "range": "Corpo a Corpo",
      "sidekick": "2× Guarda de Honra · 6 PV cada",
      "desc": "MESTRE ESTRATEGISTA: Outros lutadores aliados na zona de Oda Nobunaga recebem +1 no valor das cartas de combate que jogam (Oda não recebe esse bônus)."
    },
    "cards": {
      "odanobunaga-battle-maneuvers": { "title": "Manobras de Batalha", "type": "VERSATIL", "val": 2, "boost": 2, "who": "Qualquer", "count": 4, "desc": "APÓS O COMBATE: Compre 1 carta. Então, mova cada um de seus lutadores em até 2 espaços." },
      "manobras-de-batalha": { "title": "Manobras de Batalha", "type": "VERSATIL", "val": 2, "boost": 2, "who": "Qualquer", "count": 4, "desc": "APÓS O COMBATE: Compre 1 carta. Então, mova cada um de seus lutadores em até 2 espaços." },
      "odanobunaga-demon-king-of-the-sixth-heaven": { "title": "Rei Demônio do Sexto Céu", "type": "ESQUEMA", "val": 0, "boost": 3, "who": "Oda Nobunaga", "count": 2, "desc": "Cause 2 de dano a cada lutador oponente flanqueado." },
      "rei-demonio-do-sexto-ceu": { "title": "Rei Demônio do Sexto Céu", "type": "ESQUEMA", "val": 0, "boost": 3, "who": "Oda Nobunaga", "count": 2, "desc": "Cause 2 de dano a cada lutador oponente flanqueado." },
      "odanobunaga-fire-and-flames": { "title": "Fogo e Chamas", "type": "ATAQUE", "val": 3, "boost": 3, "who": "Qualquer", "count": 3, "desc": "DURANTE O COMBATE: Se o lutador oponente estiver flanqueado, o valor desta carta é 5." },
      "fogo-e-chamas": { "title": "Fogo e Chamas", "type": "ATAQUE", "val": 3, "boost": 3, "who": "Qualquer", "count": 3, "desc": "DURANTE O COMBATE: Se o lutador oponente estiver flanqueado, o valor desta carta é 5." },
      "odanobunaga-lightning-and-thunder": { "title": "Relâmpago e Trovão", "type": "ATAQUE", "val": 4, "boost": 1, "who": "Guarda de Honra", "count": 3, "desc": "INSTANTÂNEO: Se o lutador oponente estiver flanqueado, cancele todos os efeitos da carta dele. APÓS O COMBATE: Mova o seu lutador em até 2 espaços." },
      "relampago-e-trovao": { "title": "Relâmpago e Trovão", "type": "ATAQUE", "val": 4, "boost": 1, "who": "Guarda de Honra", "count": 3, "desc": "INSTANTÂNEO: Se o lutador oponente estiver flanqueado, cancele todos os efeitos da carta dele. APÓS O COMBATE: Mova o seu lutador em até 2 espaços." },
      "odanobunaga-momentous-shift": { "title": "Mudança Decisiva", "type": "VERSATIL", "val": 3, "boost": 2, "who": "Qualquer", "count": 2, "desc": "DURANTE O COMBATE: Se o seu lutador iniciou este turno em um espaço diferente, o valor desta carta é 5." },
      "mudanca-decisiva": { "title": "Mudança Decisiva", "type": "VERSATIL", "val": 3, "boost": 2, "who": "Qualquer", "count": 2, "desc": "DURANTE O COMBATE: Se o seu lutador iniciou este turno em um espaço diferente, o valor desta carta é 5." },
      "odanobunaga-patience-and-strategy": { "title": "Paciência e Estratégia", "type": "VERSATIL", "val": 1, "boost": 1, "who": "Qualquer", "count": 3, "desc": "APÓS O COMBATE: Se o lutador oponente estiver flanqueado, o seu lutador recupera 2 de vida." },
      "paciencia-e-estrategia": { "title": "Paciência e Estratégia", "type": "VERSATIL", "val": 1, "boost": 1, "who": "Qualquer", "count": 3, "desc": "APÓS O COMBATE: Se o lutador oponente estiver flanqueado, o seu lutador recupera 2 de vida." },
      "odanobunaga-pragmatism": { "title": "Pragmatismo", "type": "DEFESA", "val": 3, "boost": 1, "who": "Oda Nobunaga", "count": 3, "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente." },
      "pragmatismo": { "title": "Pragmatismo", "type": "DEFESA", "val": 3, "boost": 1, "who": "Oda Nobunaga", "count": 3, "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente." },
      "odanobunaga-reinforce": { "title": "Reforço", "type": "ESQUEMA", "val": 0, "boost": 2, "who": "Qualquer", "count": 3, "desc": "Escolha dois efeitos diferentes: cada lutador aliado recupera 1 de vida · compre 2 cartas · ganhe 1 ação." },
      "reforco": { "title": "Reforço", "type": "ESQUEMA", "val": 0, "boost": 2, "who": "Qualquer", "count": 3, "desc": "Escolha dois efeitos diferentes: cada lutador aliado recupera 1 de vida · compre 2 cartas · ganhe 1 ação." },
      "odanobunaga-spring-the-trap": { "title": "Armar a Armadilha", "type": "DEFESA", "val": 2, "boost": 2, "who": "Qualquer", "count": 3, "desc": "INSTANTÂNEO: Seu lutador pode trocar de espaço com um lutador aliado adjacente (que passa a ser o defensor). APÓS O COMBATE: Cause 1 de dano ao lutador oponente." },
      "armar-a-armadilha": { "title": "Armar a Armadilha", "type": "DEFESA", "val": 2, "boost": 2, "who": "Qualquer", "count": 3, "desc": "INSTANTÂNEO: Seu lutador pode trocar de espaço com um lutador aliado adjacente (que passa a ser o defensor). APÓS O COMBATE: Cause 1 de dano ao lutador oponente." },
      "odanobunaga-student-of-war": { "title": "Discípulo da Guerra", "type": "ATAQUE", "val": 5, "boost": 2, "who": "Oda Nobunaga", "count": 2, "desc": "APÓS O COMBATE: Compre um número de cartas igual à quantidade de dano de combate causado ao lutador oponente." },
      "discipulo-da-guerra": { "title": "Discípulo da Guerra", "type": "ATAQUE", "val": 5, "boost": 2, "who": "Oda Nobunaga", "count": 2, "desc": "APÓS O COMBATE: Compre um número de cartas igual à quantidade de dano de combate causado ao lutador oponente." },
      "odanobunaga-sun-and-moon": { "title": "Sol e Lua", "type": "ATAQUE", "val": 2, "boost": 1, "who": "Guarda de Honra", "count": 2, "desc": "DURANTE O COMBATE: Se o lutador oponente estiver flanqueado, ignore o valor da carta do seu oponente." },
      "sol-e-lua": { "title": "Sol e Lua", "type": "ATAQUE", "val": 2, "boost": 1, "who": "Guarda de Honra", "count": 2, "desc": "DURANTE O COMBATE: Se o lutador oponente estiver flanqueado, ignore o valor da carta do seu oponente." }
    }
  },
  "tomoegozen": {
    "ability": {
      "title": "Tomoe Gozen",
      "type": "HABILIDADE",
      "hp": 14,
      "move": 2,
      "range": "À Distância",
      "sidekick": "Solo",
      "desc": "ATAQUE DE OPORTUNIDADE: Quando um herói oponente sair da zona de Tomoe Gozen, cause 1 de dano àquele herói."
    },
    "cards": {
      "tomoegozen-a-warrior-s-way": { "title": "O Caminho da Guerreira", "type": "ATAQUE", "val": 2, "boost": 1, "who": "Tomoe Gozen", "count": 2, "desc": "APÓS O COMBATE: Mova o lutador oponente em até 3 espaços. Depois, se ele for um herói, coloque Tomoe Gozen em um espaço adjacente a ele." },
      "o-caminho-da-guerreira": { "title": "O Caminho da Guerreira", "type": "ATAQUE", "val": 2, "boost": 1, "who": "Tomoe Gozen", "count": 2, "desc": "APÓS O COMBATE: Mova o lutador oponente em até 3 espaços. Depois, se ele for um herói, coloque Tomoe Gozen em um espaço adjacente a ele." },
      "tomoegozen-a-worthy-opponent": { "title": "Uma Oponente à Altura", "type": "VERSATIL", "val": 3, "boost": 3, "who": "Tomoe Gozen", "count": 3, "desc": "DURANTE O COMBATE: Se o lutador oponente for um herói, o valor desta carta é 5 em vez disso." },
      "uma-oponente-a-altura": { "title": "Uma Oponente à Altura", "type": "VERSATIL", "val": 3, "boost": 3, "who": "Tomoe Gozen", "count": 3, "desc": "DURANTE O COMBATE: Se o lutador oponente for um herói, o valor desta carta é 5 em vez disso." },
      "tomoegozen-confront-and-demon-or-god": { "title": "Enfrente Qualquer Demônio ou Deus", "type": "VERSATIL", "val": 3, "boost": 3, "who": "Tomoe Gozen", "count": 2, "desc": "APÓS O COMBATE: Compre 1 carta. Então, se você perdeu o combate, olhe a mão do seu oponente e escolha 1 carta para ele descartar." },
      "enfrente-qualquer-demonio-ou-deus": { "title": "Enfrente Qualquer Demônio ou Deus", "type": "VERSATIL", "val": 3, "boost": 3, "who": "Tomoe Gozen", "count": 2, "desc": "APÓS O COMBATE: Compre 1 carta. Então, se você perdeu o combate, olhe a mão do seu oponente e escolha 1 carta para ele descartar." },
      "tomoegozen-deeds-of-valor": { "title": "Atos de Valor", "type": "DEFESA", "val": 2, "boost": 2, "who": "Tomoe Gozen", "count": 3, "desc": "DURANTE O COMBATE: Tomoe Gozen não pode sofrer mais do que 2 de dano de combate neste combate." },
      "atos-de-valor": { "title": "Atos de Valor", "type": "DEFESA", "val": 2, "boost": 2, "who": "Tomoe Gozen", "count": 3, "desc": "DURANTE O COMBATE: Tomoe Gozen não pode sofrer mais do que 2 de dano de combate neste combate." },
      "tomoegozen-falsh-of-steel": { "title": "Clarão de Aço", "type": "VERSATIL", "val": 2, "boost": 1, "who": "Tomoe Gozen", "count": 3, "desc": "INSTANTÂNEO: Se o lutador oponente for um herói, cancele todos os efeitos na carta do seu oponente. APÓS O COMBATE: Se o lutador oponente estiver adjacente, cause 1 de dano a ele." },
      "clarao-de-aco": { "title": "Clarão de Aço", "type": "VERSATIL", "val": 2, "boost": 1, "who": "Tomoe Gozen", "count": 3, "desc": "INSTANTÂNEO: Se o lutador oponente for um herói, cancele todos os efeitos na carta do seu oponente. APÓS O COMBATE: Se o lutador oponente estiver adjacente, cause 1 de dano a ele." },
      "tomoegozen-fearsome-strength": { "title": "Força Intimidadora", "type": "ATAQUE", "val": 3, "boost": 1, "who": "Tomoe Gozen", "count": 2, "desc": "INSTANTÂNEO: Tomoe Gozen pode trocar de espaço com um lutador adjacente. APÓS O COMBATE: Cause 1 de dano a um lutador adjacente." },
      "forca-intimidadora": { "title": "Força Intimidadora", "type": "ATAQUE", "val": 3, "boost": 1, "who": "Tomoe Gozen", "count": 2, "desc": "INSTANTÂNEO: Tomoe Gozen pode trocar de espaço com um lutador adjacente. APÓS O COMBATE: Cause 1 de dano a um lutador adjacente." },
      "tomoegozen-five-against-thousands": { "title": "Cinco Contra Milhares", "type": "ATAQUE", "val": 4, "boost": 1, "who": "Tomoe Gozen", "count": 2, "desc": "APÓS O COMBATE: Se Tomoe Gozen estiver adjacente ao lutador oponente, você pode descartar 1 carta para colocar esta carta de volta na sua mão." },
      "cinco-contra-milhares": { "title": "Cinco Contra Milhares", "type": "ATAQUE", "val": 4, "boost": 1, "who": "Tomoe Gozen", "count": 2, "desc": "APÓS O COMBATE: Se Tomoe Gozen estiver adjacente ao lutador oponente, você pode descartar 1 carta para colocar esta carta de volta na sua mão." },
      "tomoegozen-lord-kiso-s-final-stand": { "title": "Última Resistência do Lorde Kiso", "type": "ESQUEMA", "val": 0, "boost": 2, "who": "Tomoe Gozen", "count": 3, "desc": "Mova Tomoe Gozen até 3 espaços (pode atravessar ajudantes). Depois, escolha um: recupera 2 de vida · ou ganhe 1 ação." },
      "ultima-resistencia-do-lorde-kiso": { "title": "Última Resistência do Lorde Kiso", "type": "ESQUEMA", "val": 0, "boost": 2, "who": "Tomoe Gozen", "count": 3, "desc": "Mova Tomoe Gozen até 3 espaços (pode atravessar ajudantes). Depois, escolha um: recupera 2 de vida · ou ganhe 1 ação." },
      "tomoegozen-piercing-shot": { "title": "Tiro Perfurante", "type": "ATAQUE", "val": 2, "boost": 1, "who": "Tomoe Gozen", "count": 3, "desc": "APÓS O COMBATE: Compre 2 cartas." },
      "tiro-perfurante": { "title": "Tiro Perfurante", "type": "ATAQUE", "val": 2, "boost": 1, "who": "Tomoe Gozen", "count": 3, "desc": "APÓS O COMBATE: Compre 2 cartas." },
      "tomoegozen-refuse-to-retreat": { "title": "Recusar a Retirada", "type": "DEFESA", "val": 3, "boost": 2, "who": "Tomoe Gozen", "count": 2, "desc": "INSTANTÂNEO: Tomoe Gozen não pode sair do seu espaço pelo restante do turno. APÓS O COMBATE: Se o lutador oponente estiver adjacente, seu oponente descarta 1 carta." },
      "recusar-a-retirada": { "title": "Recusar a Retirada", "type": "DEFESA", "val": 3, "boost": 2, "who": "Tomoe Gozen", "count": 2, "desc": "INSTANTÂNEO: Tomoe Gozen não pode sair do seu espaço pelo restante do turno. APÓS O COMBATE: Se o lutador oponente estiver adjacente, seu oponente descarta 1 carta." },
      "tomoegozen-skirmish": { "title": "Escaramuça", "type": "VERSATIL", "val": 4, "boost": 1, "who": "Tomoe Gozen", "count": 3, "desc": "APÓS O COMBATE: Se você venceu o combate, mova um lutador no combate em até 2 espaços." },
      "escaramuca": { "title": "Escaramuça", "type": "VERSATIL", "val": 4, "boost": 1, "who": "Tomoe Gozen", "count": 3, "desc": "APÓS O COMBATE: Se você venceu o combate, mova um lutador no combate em até 2 espaços." },
      "tomoegozen-witness-my-last-battle": { "title": "Testemunhe Minha Última Batalha", "type": "ATAQUE", "val": 7, "boost": 4, "who": "Tomoe Gozen", "count": 2, "desc": "Só pode ter como alvo um lutador adjacente. Jogue com a face para cima. APÓS O COMBATE: Encerre o turno." },
      "testemunhe-minha-ultima-batalha": { "title": "Testemunhe Minha Última Batalha", "type": "ATAQUE", "val": 7, "boost": 4, "who": "Tomoe Gozen", "count": 2, "desc": "Só pode ter como alvo um lutador adjacente. Jogue com a face para cima. APÓS O COMBATE: Encerre o turno." }
    }
  },
  "t_rex": {
    "ability": {
      "title": "T-Rex",
      "type": "HABILIDADE",
      "hp": 27,
      "move": 1,
      "range": "Corpo a Corpo (Alcance 2)",
      "sidekick": "Solo · Lutadora Grande (2 Espaços)",
      "desc": "LUTADORA GRANDE: Ocupa até 2 espaços conectados (cabeça + cauda), ataca a até 2 espaços mesmo sobre lutadores, ignora setas de sentido único, não usa passagens secretas e compra 1 carta no fim do turno."
    },
    "cards": {
      "t_rex-15000-pounds-of-muscle": {
        "title": "Força Colossal",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "T-Rex",
        "count": 2,
        "desc": "DURANTE O COMBATE: Ignore o valor da carta do oponente. APÓS O COMBATE: Sofra 2 de dano."
      },
      "forca-colossal": {
        "title": "Força Colossal",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "T-Rex",
        "count": 2,
        "desc": "DURANTE O COMBATE: Ignore o valor da carta do oponente. APÓS O COMBATE: Sofra 2 de dano."
      },
      "t_rex-65-million-years-of-gut-instinct": {
        "title": "Instinto Milenar",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "T-Rex",
        "count": 2,
        "desc": "Escolha uma carta da sua pilha de descarte, exceto INSTINTO MILENAR, e adicione-a à sua mão."
      },
      "instinto-milenar": {
        "title": "Instinto Milenar",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "T-Rex",
        "count": 2,
        "desc": "Escolha uma carta da sua pilha de descarte, exceto INSTINTO MILENAR, e adicione-a à sua mão."
      },
      "t_rex-closer-than-seh-appears": {
        "title": "Ameaça Iminente",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "T-Rex",
        "count": 3,
        "desc": "Mova o T-Rex até 1 espaço. Compre 1 carta. Ganhe 1 ação."
      },
      "ameaca-iminente": {
        "title": "Ameaça Iminente",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "T-Rex",
        "count": 3,
        "desc": "Mova o T-Rex até 1 espaço. Compre 1 carta. Ganhe 1 ação."
      },
      "t_rex-commmanding-impact": {
        "title": "Impacto Avassalador",
        "type": "ATAQUE",
        "val": 5,
        "boost": 2,
        "who": "T-Rex",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta."
      },
      "impacto-avassalador": {
        "title": "Impacto Avassalador",
        "type": "ATAQUE",
        "val": 5,
        "boost": 2,
        "who": "T-Rex",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta."
      },
      "t_rex-momentous-shift": {
        "title": "Avanço Decisivo",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "T-Rex",
        "count": 3,
        "desc": "DURANTE O COMBATE: Se seu lutador iniciou este turno em um espaço diferente, o valor desta carta passa a ser 5."
      },
      "avanco-decisivo": {
        "title": "Avanço Decisivo",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "T-Rex",
        "count": 3,
        "desc": "DURANTE O COMBATE: Se seu lutador iniciou este turno em um espaço diferente, o valor desta carta passa a ser 5."
      },
      "t_rex-reckless-lunge": {
        "title": "Investida Temerária",
        "type": "ATAQUE",
        "val": 3,
        "boost": 4,
        "who": "T-Rex",
        "count": 3,
        "desc": "APÓS O COMBATE: Cause 3 de dano ao lutador oponente. Sofra 3 de dano."
      },
      "investida-temeraria": {
        "title": "Investida Temerária",
        "type": "ATAQUE",
        "val": 3,
        "boost": 4,
        "who": "T-Rex",
        "count": 3,
        "desc": "APÓS O COMBATE: Cause 3 de dano ao lutador oponente. Sofra 3 de dano."
      },
      "t_rex-ripples-in-the-water": {
        "title": "Tremor Primitivo",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "T-Rex",
        "count": 3,
        "desc": "Coloque o T-Rex em qualquer espaço da sua zona. Em seguida, cada oponente com um lutador adjacente ao T-Rex descarta 1 carta aleatória."
      },
      "tremor-primitivo": {
        "title": "Tremor Primitivo",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "T-Rex",
        "count": 3,
        "desc": "Coloque o T-Rex em qualquer espaço da sua zona. Em seguida, cada oponente com um lutador adjacente ao T-Rex descarta 1 carta aleatória."
      },
      "t_rex-terrifying-roar": {
        "title": "Rugido Aterrorizante",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "who": "T-Rex",
        "count": 2,
        "desc": "INSTANTÂNEO: Até o final do turno, os lutadores não podem sair de seus espaços."
      },
      "rugido-aterrorizante": {
        "title": "Rugido Aterrorizante",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "who": "T-Rex",
        "count": 2,
        "desc": "INSTANTÂNEO: Até o final do turno, os lutadores não podem sair de seus espaços."
      },
      "t_rex-thrash": {
        "title": "Devastação",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "T-Rex",
        "count": 3,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR esta carta. APÓS O COMBATE: Se você venceu o combate, cause 1 de dano a cada lutador adversário na zona do T-Rex."
      },
      "devastacao": {
        "title": "Devastação",
        "type": "VERSATIL",
        "val": 2,
        "boost": 2,
        "who": "T-Rex",
        "count": 3,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR esta carta. APÓS O COMBATE: Se você venceu o combate, cause 1 de dano a cada lutador adversário na zona do T-Rex."
      },
      "t_rex-when-dinosaurs-ruled": {
        "title": "Domínio Primordial",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "T-Rex",
        "count": 4,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR esta carta. APÓS O COMBATE: Se você venceu o combate, compre 1 carta, ganhe 1 ação e receba 2 de dano."
      },
      "dominio-primordial": {
        "title": "Domínio Primordial",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "T-Rex",
        "count": 4,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR esta carta. APÓS O COMBATE: Se você venceu o combate, compre 1 carta, ganhe 1 ação e receba 2 de dano."
      },
      "t_rex-you-re-just-making-her-angry": {
        "title": "Fúria Crescente",
        "type": "DEFESA",
        "val": 1,
        "boost": 1,
        "who": "T-Rex",
        "count": 2,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR esta carta. APÓS O COMBATE: Se você venceu o combate, devolva esta carta à sua mão."
      },
      "furia-crescente": {
        "title": "Fúria Crescente",
        "type": "DEFESA",
        "val": 1,
        "boost": 1,
        "who": "T-Rex",
        "count": 2,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR esta carta. APÓS O COMBATE: Se você venceu o combate, devolva esta carta à sua mão."
      }
    }
  },
  "raptors": {
    "ability": {
      "title": "Raptors",
      "type": "HABILIDADE",
      "hp": "3× 7",
      "move": 3,
      "range": "Corpo a Corpo",
      "sidekick": "3× Heróis Raptors (7 PV cada)",
      "desc": "CAÇA EM GRUPO (3 HERÓIS): Todos os 3 Raptors (7 PV cada) são Heróis. Quando um Raptor atacar, some +1 ao valor da carta de ataque para cada outro Raptor adjacente ao defensor."
    },
    "cards": {
      "raptors-ambuch": {
        "title": "Emboscada",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Qualquer Raptor",
        "count": 3,
        "desc": "DURANTE O COMBATE: Seu adversário descarta 1 carta aleatória. Some o valor de reforço dela ao valor desta carta."
      },
      "emboscada": {
        "title": "Emboscada",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Qualquer Raptor",
        "count": 3,
        "desc": "DURANTE O COMBATE: Seu adversário descarta 1 carta aleatória. Some o valor de reforço dela ao valor desta carta."
      },
      "raptors-clever-girl": {
        "title": "Espertinha",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "Qualquer Raptor",
        "count": 3,
        "desc": "APÓS O COMBATE: Se pelo menos um dos seus Raptors estiver adjacente ao lutador adversário, ganhe 1 ação."
      },
      "espertinha": {
        "title": "Espertinha",
        "type": "ATAQUE",
        "val": 3,
        "boost": 3,
        "who": "Qualquer Raptor",
        "count": 3,
        "desc": "APÓS O COMBATE: Se pelo menos um dos seus Raptors estiver adjacente ao lutador adversário, ganhe 1 ação."
      },
      "raptors-coordinated-attack-pattern": {
        "title": "Ataque Coordenado",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Qualquer Raptor",
        "count": 2,
        "desc": "Escolha um dos seus Raptors. Você pode colocar cada um dos seus outros Raptors em qualquer espaço na zona do Raptor escolhido."
      },
      "ataque-coordenado": {
        "title": "Ataque Coordenado",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Qualquer Raptor",
        "count": 2,
        "desc": "Escolha um dos seus Raptors. Você pode colocar cada um dos seus outros Raptors em qualquer espaço na zona do Raptor escolhido."
      },
      "raptors-decoy": {
        "title": "Isca",
        "type": "DEFESA",
        "val": 3,
        "boost": 1,
        "who": "Qualquer Raptor",
        "count": 4,
        "desc": "INSTANTÂNEO: Escolha outro dos seus Raptors que ainda não foi derrotado. Você pode colocá-lo adjacente ao lutador adversário."
      },
      "isca": {
        "title": "Isca",
        "type": "DEFESA",
        "val": 3,
        "boost": 1,
        "who": "Qualquer Raptor",
        "count": 4,
        "desc": "INSTANTÂNEO: Escolha outro dos seus Raptors que ainda não foi derrotado. Você pode colocá-lo adjacente ao lutador adversário."
      },
      "raptors-disengage": {
        "title": "Recuar",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Qualquer Raptor",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova seu Raptor para qualquer outro espaço na zona dele."
      },
      "recuar": {
        "title": "Recuar",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Qualquer Raptor",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova seu Raptor para qualquer outro espaço na zona dele."
      },
      "raptors-eaten-alive": {
        "title": "Devorado Vivo",
        "type": "VERSATIL",
        "val": 4,
        "boost": 2,
        "who": "Qualquer Raptor",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu o combate, cause 1 de dano a um lutador adversário adjacente."
      },
      "devorado-vivo": {
        "title": "Devorado Vivo",
        "type": "VERSATIL",
        "val": 4,
        "boost": 2,
        "who": "Qualquer Raptor",
        "count": 3,
        "desc": "APÓS O COMBATE: Se você venceu o combate, cause 1 de dano a um lutador adversário adjacente."
      },
      "raptors-eviscerate": {
        "title": "Eviscerar",
        "type": "ATAQUE",
        "val": 5,
        "boost": 3,
        "who": "Qualquer Raptor",
        "count": 2,
        "desc": "Ataque brutal de valor 5."
      },
      "eviscerar": {
        "title": "Eviscerar",
        "type": "ATAQUE",
        "val": 5,
        "boost": 3,
        "who": "Qualquer Raptor",
        "count": 2,
        "desc": "Ataque brutal de valor 5."
      },
      "raptors-feint": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer Raptor",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu adversário."
      },
      "finta": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer Raptor",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu adversário."
      },
      "raptors-pack-hunters": {
        "title": "Caçadores em Grupo",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Qualquer Raptor",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, cause 1 de dano ao lutador adversário para cada um dos seus Raptors adjacente a ele."
      },
      "cacadores-em-grupo": {
        "title": "Caçadores em Grupo",
        "type": "ATAQUE",
        "val": 4,
        "boost": 2,
        "who": "Qualquer Raptor",
        "count": 2,
        "desc": "APÓS O COMBATE: Se você venceu o combate, cause 1 de dano ao lutador adversário para cada um dos seus Raptors adjacente a ele."
      },
      "raptors-they-remember": {
        "title": "Eles se Lembram",
        "type": "ATAQUE",
        "val": 2,
        "boost": 2,
        "who": "Qualquer Raptor",
        "count": 4,
        "desc": "APÓS O COMBATE: Ganhe 1 ação."
      },
      "eles-se-lembram": {
        "title": "Eles se Lembram",
        "type": "ATAQUE",
        "val": 2,
        "boost": 2,
        "who": "Qualquer Raptor",
        "count": 4,
        "desc": "APÓS O COMBATE: Ganhe 1 ação."
      },
      "raptors-working-things-out": {
        "title": "Encontrando uma Saída",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Qualquer Raptor",
        "count": 2,
        "desc": "Mova cada um dos seus Raptors em até 3 espaços. Você pode movê-los através de espaços ocupados por lutadores adversários. Ganhe 1 ação."
      },
      "encontrando-uma-saida": {
        "title": "Encontrando uma Saída",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Qualquer Raptor",
        "count": 2,
        "desc": "Mova cada um dos seus Raptors em até 3 espaços. Você pode movê-los através de espaços ocupados por lutadores adversários. Ganhe 1 ação."
      }
    }
  },
  "chefe_neandertal": {
    "ability": {
      "title": "Chefe Neandertal",
      "type": "HABILIDADE",
      "hp": 14,
      "move": 3,
      "range": "À Distância",
      "sidekick": "3× Guerreiro Neandertal (1 PV cada) + 8 Armadilhas",
      "desc": "MESTRE DAS ARMADILHAS: Começa com 8 armadilhas. No início do seu turno, pode colocar 1 armadilha em espaço vazio na zona do Chefe. Quando inimigo pisa numa armadilha, para o movimento, sofre 1 de dano e você compra 1 carta."
    },
    "cards": {
      "chefe_neandertal-call-for-backup": {
        "title": "Chamado da Tribo",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Chefe Neandertal",
        "count": 2,
        "desc": "Escolha 2 opções diferentes: ► Coloque até 3 armadilhas ► Traga todos os seus Guerreiros Neandertais derrotados de volta à zona do Chefe Neandertal ► Compre 2 cartas."
      },
      "chamado-da-tribo": {
        "title": "Chamado da Tribo",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 3,
        "who": "Chefe Neandertal",
        "count": 2,
        "desc": "Escolha 2 opções diferentes: ► Coloque até 3 armadilhas ► Traga todos os seus Guerreiros Neandertais derrotados de volta à zona do Chefe Neandertal ► Compre 2 cartas."
      },
      "chefe_neandertal-feint": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Anule todos os efeitos da carta adversária."
      },
      "finta": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Anule todos os efeitos da carta adversária."
      },
      "chefe_neandertal-i-ve-hunted-most-things-that-can-hunt-you": {
        "title": "Instinto de Caçador",
        "type": "DEFESA",
        "val": 4,
        "boost": 1,
        "who": "Chefe Neandertal",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova cada um dos seus lutadores em até 5 espaços. Eles podem atravessar espaços ocupados por lutadores adversários."
      },
      "instinto-de-cacador": {
        "title": "Instinto de Caçador",
        "type": "DEFESA",
        "val": 4,
        "boost": 1,
        "who": "Chefe Neandertal",
        "count": 2,
        "desc": "APÓS O COMBATE: Mova cada um dos seus lutadores em até 5 espaços. Eles podem atravessar espaços ocupados por lutadores adversários."
      },
      "chefe_neandertal-leap-away": {
        "title": "Salto Evasivo",
        "type": "VERSATIL",
        "val": 4,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se vencer, escolha um dos lutadores envolvidos e mova-o em até 4 espaços."
      },
      "salto-evasivo": {
        "title": "Salto Evasivo",
        "type": "VERSATIL",
        "val": 4,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Se vencer, escolha um dos lutadores envolvidos e mova-o em até 4 espaços."
      },
      "chefe_neandertal-regroup": {
        "title": "Reunir a Tribo",
        "type": "VERSATIL",
        "val": 1,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta. Se vencer o combate, compre 2 cartas em vez de 1."
      },
      "reunir-a-tribo": {
        "title": "Reunir a Tribo",
        "type": "VERSATIL",
        "val": 1,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Compre 1 carta. Se vencer o combate, compre 2 cartas em vez de 1."
      },
      "chefe_neandertal-remote-detonation": {
        "title": "Armadilha Ancestral",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "Escolha uma armadilha na mesma zona que um dos seus Guerreiros Neandertais. Cause 1 de dano a cada lutador adversário adjacente à armadilha. Devolva-a à caixa."
      },
      "armadilha-ancestral": {
        "title": "Armadilha Ancestral",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "Escolha uma armadilha na mesma zona que um dos seus Guerreiros Neandertais. Cause 1 de dano a cada lutador adversário adjacente à armadilha. Devolva-a à caixa."
      },
      "chefe_neandertal-rending-shot": {
        "title": "Golpe Repulsor",
        "type": "ATAQUE",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 4,
        "desc": "APÓS O COMBATE: Mova o lutador adversário em até 3 espaços."
      },
      "golpe-repulsor": {
        "title": "Golpe Repulsor",
        "type": "ATAQUE",
        "val": 3,
        "boost": 1,
        "who": "Qualquer",
        "count": 4,
        "desc": "APÓS O COMBATE: Mova o lutador adversário em até 3 espaços."
      },
      "chefe_neandertal-second-shot": {
        "title": "Segundo Golpe",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR este ataque."
      },
      "segundo-golpe": {
        "title": "Segundo Golpe",
        "type": "ATAQUE",
        "val": 2,
        "boost": 3,
        "who": "Qualquer",
        "count": 2,
        "desc": "DURANTE O COMBATE: Você pode REFORÇAR este ataque."
      },
      "chefe_neandertal-shoot-her": {
        "title": "Flecha de Abertura",
        "type": "ATAQUE",
        "val": 3,
        "boost": 1,
        "who": "Chefe Neandertal",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se esta for sua primeira ação do turno, o valor desta carta passa a ser 5."
      },
      "flecha-de-abertura": {
        "title": "Flecha de Abertura",
        "type": "ATAQUE",
        "val": 3,
        "boost": 1,
        "who": "Chefe Neandertal",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se esta for sua primeira ação do turno, o valor desta carta passa a ser 5."
      },
      "chefe_neandertal-tactical-advance": {
        "title": "Avanço da Tribo",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "who": "Guerreiro Neandertal",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova cada um dos seus Guerreiros Neandertais em até 2 espaços."
      },
      "avanco-da-tribo": {
        "title": "Avanço da Tribo",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "who": "Guerreiro Neandertal",
        "count": 3,
        "desc": "APÓS O COMBATE: Mova cada um dos seus Guerreiros Neandertais em até 2 espaços."
      },
      "chefe_neandertal-they-should-all-be-destroyed": {
        "title": "Caçada Implacável",
        "type": "ATAQUE",
        "val": 4,
        "boost": 3,
        "who": "Chefe Neandertal",
        "count": 3,
        "desc": "DURANTE O COMBATE: Some +1 ao valor deste ataque para cada marcador de armadilha adjacente ao lutador adversário."
      },
      "cacada-implacavel": {
        "title": "Caçada Implacável",
        "type": "ATAQUE",
        "val": 4,
        "boost": 3,
        "who": "Chefe Neandertal",
        "count": 3,
        "desc": "DURANTE O COMBATE: Some +1 ao valor deste ataque para cada marcador de armadilha adjacente ao lutador adversário."
      }
    }
  },
  "mulher_lagarto": {
    "ability": {
      "title": "Mulher-Lagarto",
      "type": "HABILIDADE",
      "hp": 13,
      "move": 2,
      "range": "Corpo a Corpo",
      "sidekick": "Homem-Lagarto (7 PV) + 5 Fichas de Percepção",
      "desc": "INSTINTO REPTILIANO: Começa com 5 fichas de percepção. Sempre que a Mulher-Lagarto ou o Homem-Lagarto se mover para um novo espaço, coloque 1 ficha de percepção nesse espaço (acumuláveis). Suas cartas consomem ou ativam essas fichas!"
    },
    "cards": {
      "mulher_lagarto-chaotician": {
        "title": "Mestre dos Instintos",
        "type": "VERSATIL",
        "val": 2,
        "boost": 3,
        "who": "Homem-Lagarto",
        "count": 1,
        "desc": "APÓS O COMBATE: Coloque uma ficha de percepção em qualquer espaço."
      },
      "mestre-dos-instintos": {
        "title": "Mestre dos Instintos",
        "type": "VERSATIL",
        "val": 2,
        "boost": 3,
        "who": "Homem-Lagarto",
        "count": 1,
        "desc": "APÓS O COMBATE: Coloque uma ficha de percepção em qualquer espaço."
      },
      "mulher_lagarto-feint": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente."
      },
      "finta": {
        "title": "Finta",
        "type": "VERSATIL",
        "val": 2,
        "boost": 1,
        "who": "Qualquer",
        "count": 3,
        "desc": "INSTANTÂNEO: Cancele todos os efeitos da carta do seu oponente."
      },
      "mulher_lagarto-hey-hey-hey": {
        "title": "Chamado da Tribo",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "who": "Qualquer",
        "count": 1,
        "desc": "APÓS O COMBATE: Mova seu outro lutador até 4 espaços."
      },
      "chamado-da-tribo": {
        "title": "Chamado da Tribo",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "who": "Qualquer",
        "count": 1,
        "desc": "APÓS O COMBATE: Mova seu outro lutador até 4 espaços."
      },
      "mulher_lagarto-i-think-we-re-back-in-business": {
        "title": "Poder da Sabedoria",
        "type": "VERSATIL",
        "val": 0,
        "boost": 3,
        "who": "Mulher-Lagarto",
        "count": 3,
        "desc": "DURANTE O COMBATE: O valor desta carta é igual à quantidade de cartas na sua mão."
      },
      "poder-da-sabedoria": {
        "title": "Poder da Sabedoria",
        "type": "VERSATIL",
        "val": 0,
        "boost": 3,
        "who": "Mulher-Lagarto",
        "count": 3,
        "desc": "DURANTE O COMBATE: O valor desta carta é igual à quantidade de cartas na sua mão."
      },
      "mulher_lagarto-life-finds-a-way": {
        "title": "Renovação Ancestral",
        "type": "VERSATIL",
        "val": 2,
        "boost": 3,
        "who": "Homem-Lagarto",
        "count": 2,
        "desc": "APÓS O COMBATE: Seu oponente descarta a carta do topo do próprio baralho. O Homem-Lagarto e a Mulher-Lagarto recuperam vida igual ao valor de reforço da carta descartada."
      },
      "renovacao-ancestral": {
        "title": "Renovação Ancestral",
        "type": "VERSATIL",
        "val": 2,
        "boost": 3,
        "who": "Homem-Lagarto",
        "count": 2,
        "desc": "APÓS O COMBATE: Seu oponente descarta a carta do topo do próprio baralho. O Homem-Lagarto e a Mulher-Lagarto recuperam vida igual ao valor de reforço da carta descartada."
      },
      "mulher_lagarto-lock-the-doors": {
        "title": "Barreira Tribal",
        "type": "DEFESA",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Cause 2 de dano ao lutador adversário. Mova seu lutador até 2 espaços."
      },
      "barreira-tribal": {
        "title": "Barreira Tribal",
        "type": "DEFESA",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Cause 2 de dano ao lutador adversário. Mova seu lutador até 2 espaços."
      },
      "mulher_lagarto-must-go-faster": {
        "title": "Fuga Selvagem",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 1,
        "desc": "APÓS O COMBATE: Se você venceu o combate, pode posicionar o Homem-Lagarto e a Mulher-Lagarto em quaisquer espaços."
      },
      "fuga-selvagem": {
        "title": "Fuga Selvagem",
        "type": "VERSATIL",
        "val": 3,
        "boost": 2,
        "who": "Qualquer",
        "count": 1,
        "desc": "APÓS O COMBATE: Se você venceu o combate, pode posicionar o Homem-Lagarto e a Mulher-Lagarto em quaisquer espaços."
      },
      "mulher_lagarto-regroup": {
        "title": "Reagrupar",
        "type": "VERSATIL",
        "val": 1,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 1 carta. Se você venceu o combate, compre 2 cartas em vez de 1."
      },
      "reagrupar": {
        "title": "Reagrupar",
        "type": "VERSATIL",
        "val": 1,
        "boost": 1,
        "who": "Qualquer",
        "count": 2,
        "desc": "APÓS O COMBATE: Compre 1 carta. Se você venceu o combate, compre 2 cartas em vez de 1."
      },
      "mulher_lagarto-sexism-in-survival-situations": {
        "title": "Desafio da Matriarca",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "who": "Mulher-Lagarto",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se o lutador adversário for um herói, o valor desta carta passa a ser 4. APÓS O COMBATE: Você pode mover a Mulher-Lagarto 1 espaço."
      },
      "desafio-da-matriarca": {
        "title": "Desafio da Matriarca",
        "type": "VERSATIL",
        "val": 1,
        "boost": 2,
        "who": "Mulher-Lagarto",
        "count": 2,
        "desc": "DURANTE O COMBATE: Se o lutador adversário for um herói, o valor desta carta passa a ser 4. APÓS O COMBATE: Você pode mover a Mulher-Lagarto 1 espaço."
      },
      "mulher_lagarto-the-concept-of-attraction": {
        "title": "Elo Ancestral",
        "type": "DEFESA",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Você pode colocar seu lutador em qualquer espaço que contenha uma ficha de percepção."
      },
      "elo-ancestral": {
        "title": "Elo Ancestral",
        "type": "DEFESA",
        "val": 2,
        "boost": 2,
        "who": "Qualquer",
        "count": 3,
        "desc": "APÓS O COMBATE: Você pode colocar seu lutador em qualquer espaço que contenha uma ficha de percepção."
      },
      "mulher_lagarto-the-future-ex-mrs-malcolm": {
        "title": "Astúcia Reptiliana",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Homem-Lagarto",
        "count": 1,
        "desc": "Compre 2 cartas. Coloque uma ficha de percepção no espaço do Homem-Lagarto. Ganhe 1 ação."
      },
      "astucia-reptiliana": {
        "title": "Astúcia Reptiliana",
        "type": "ESQUEMA",
        "val": 0,
        "boost": 2,
        "who": "Homem-Lagarto",
        "count": 1,
        "desc": "Compre 2 cartas. Coloque uma ficha de percepção no espaço do Homem-Lagarto. Ganhe 1 ação."
      },
      "mulher_lagarto-violently-if-necessary": {
        "title": "Fúria Territorial",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "who": "Mulher-Lagarto",
        "count": 3,
        "desc": "APÓS O COMBATE: Cause 2 de dano a cada lutador adversário que esteja em um espaço com uma ficha de percepção ou adjacente a esse espaço."
      },
      "furia-territorial": {
        "title": "Fúria Territorial",
        "type": "VERSATIL",
        "val": 3,
        "boost": 3,
        "who": "Mulher-Lagarto",
        "count": 3,
        "desc": "APÓS O COMBATE: Cause 2 de dano a cada lutador adversário que esteja em um espaço com uma ficha de percepção ou adjacente a esse espaço."
      },
      "mulher_lagarto-woman-inherits-the-earth": {
        "title": "Herdeira da Terra",
        "type": "VERSATIL",
        "val": 2,
        "boost": 3,
        "who": "Mulher-Lagarto",
        "count": 3,
        "desc": "INSTANTÂNEO: Compre 1 carta. A Mulher-Lagarto recupera 1 ponto de vida por ficha de percepção no tabuleiro. Retire todas as fichas de percepção do tabuleiro."
      },
      "herdeira-da-terra": {
        "title": "Herdeira da Terra",
        "type": "VERSATIL",
        "val": 2,
        "boost": 3,
        "who": "Mulher-Lagarto",
        "count": 3,
        "desc": "INSTANTÂNEO: Compre 1 carta. A Mulher-Lagarto recupera 1 ponto de vida por ficha de percepção no tabuleiro. Retire todas as fichas de percepção do tabuleiro."
      },
      "mulher_lagarto-you-never-had-control-tha-t-the-illusion": {
        "title": "Instinto Predador",
        "type": "ATAQUE",
        "val": 2,
        "boost": 2,
        "who": "Mulher-Lagarto",
        "count": 3,
        "desc": "DURANTE O COMBATE: Some ao valor desta carta a quantidade de fichas de percepção no tabuleiro. Em seguida, retire todas essas fichas do tabuleiro."
      },
      "instinto-predador": {
        "title": "Instinto Predador",
        "type": "ATAQUE",
        "val": 2,
        "boost": 2,
        "who": "Mulher-Lagarto",
        "count": 3,
        "desc": "DURANTE O COMBATE: Some ao valor desta carta a quantidade de fichas de percepção no tabuleiro. Em seguida, retire todas essas fichas do tabuleiro."
      }
    }
  }
};

function slugifyCardKey(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\(\d+\)/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getCardSpec(heroId, card) {
  const heroSpecs = CARD_SPECS_BY_HERO[heroId];
  if (!heroSpecs || !card) return null;
  if (card.isAbility || String(card.id || '').endsWith('-habilidade') || /^Carta de Habilidade/i.test(card.name || card.label || '')) {
    return heroSpecs.ability;
  }
  if (card.id && heroSpecs.cards[card.id]) return heroSpecs.cards[card.id];
  const byName = slugifyCardKey(card.name || card.label);
  if (byName && heroSpecs.cards[byName]) return heroSpecs.cards[byName];
  return null;
}
