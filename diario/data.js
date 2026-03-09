// ============================================================
// data.js — Diário de Bordo: Europa Abril 2026
// FONTE DE VERDADE — editar apenas via prompt estruturado
// Não editar notas/gastos aqui — ficam em localStorage
// ============================================================

const METADADOS = {
  titulo:      'Diário de Bordo — Europa Abril 2026',
  viajantes:   3,
  dataInicio:  '2026-04-08',
  dataFim:     '2026-04-20',
  totalDias:   13,
  cambio:      6.07,
  cidades:     ['Lisboa', 'Madrid', 'Roma', 'Florença', 'Veneza', 'Milão', 'Lisboa'],
};

// ── DIAS ────────────────────────────────────────────────────

const DIAS = [

  // ── DIA 1: Lisboa (chegada do Brasil) ────────────────────
  {
    dia:       1,
    data:      '2026-04-08',
    diaSemana: 'Quarta',
    cidade:    'Lisboa',
    cidadeId:  'lisboa-ida',
    pais:      'Portugal',
    bandeira:  '🇵🇹',

    hotel: { nome: 'Casa da Vitória — Amora (irmã)', checkin: true, checkout: false },

    resumo: 'Chegada a Lisboa vinda do Brasil. Descanso e ambientação. Hospedagem na casa da Vitória em Amora (Seixal, Grande Lisboa).',
    atividades: [
      { hora: '23:55', descricao: 'Partida Belém (BEL) — TAP TP48 direto 7h50 · Ref YAJZAW · (07/abr)', tipo: 'transporte', url: 'https://www.flytap.com' },
      { hora: '11:45', descricao: 'Chegada Lisboa (LIS) — Aeroporto Humberto Delgado', tipo: 'transporte' },
      { hora: '12:30', descricao: 'Traslado aeroporto → Amora (Uber/táxi recomendado com bagagem)', tipo: 'transporte' },
      { hora: '',      descricao: 'Chegada na casa da Vitória — Amora, Seixal', tipo: 'hotel' },
      { hora: 'tarde', descricao: 'Passeio livre pela Baixa-Chiado ou Alfama (opcional)', tipo: 'passeio' },
      { hora: 'noite', descricao: 'Retorno à casa da Vitória — 1ª noite em Amora', tipo: 'hotel' },
    ],
    dresscode: {
      geral:   'Casual confortável — pode fazer frio à noite em abril (10–16°C)',
      alertas: ['Cobrir ombros para igrejas (lenço na mochila)', 'Sapatos confortáveis para calçamento irregular de Lisboa'],
    },
    ingressos: [],
    alertas: [
      'Hospedagem: Casa da Vitória — Praça António José de Almeida, Porta 2, 1º Dto, 2845-343 Amora',
      'Sair às 05:30 (dia 09/abr) para aeroporto LIS — Uber/táxi de Amora (~30 min)',
      'Check-in TAP TP1010 online: abre 07/abr às 19:45 — fazer na noite de chegada a Lisboa',
      'Comprar chip europeu no aeroporto ou ativar roaming',
      'Trocar dinheiro ou sacar na ATM do aeroporto (Multibanco)',
    ],
    dicas: [
      'Amora fica em Seixal (Setúbal), Grande Lisboa — sul do Tejo, ~30 min do aeroporto de Uber',
      'Uber/Bolt do aeroporto até Amora: ~€25–35 com bagagem (sem metrô direto)',
      'Pastel de nata obrigatório! Fábrica de Pastéis de Belém ou Café Nicola',
    ],
    planoB: [
      { situacao: 'Se o voo atrasar muito', alternativa: 'Jantar leve próximo ao hotel, descanso total' },
      { situacao: 'Se o hotel não confirmar', alternativa: 'Ligar imediatamente; ter Booking app instalado' },
    ],
    restaurantes: [
      { nome: 'Time Out Market Lisboa', tipo: 'Mercado gastronômico', preco: '€€', nota: 'Variedade enorme, ideal para primeira refeição', endereco: 'Av. 24 de Julho 49, Cais do Sodré', reserva: false },
      { nome: 'A Cevicheria', tipo: 'Frutos do mar', preco: '€€€', nota: 'Muito bem avaliado, reserva recomendada', endereco: 'R. Dom Pedro V 129, Príncipe Real', reserva: true },
    ],
    transporte: {
      descricao: 'Uber/táxi do aeroporto até Amora (sul do Tejo)',
      opcoes: ['Uber/Bolt: Aeroporto LIS → Amora ~€25–35 (recomendado com bagagem)', 'Fertagus (trem): Oriente → Corroios + bus/táxi até Amora', 'Táxi: ~€35–45 com bagagem'],
    },
    lat: 38.6220, lng: -9.0992, zoom: 13,
    pontos: [
      { nome: 'Aeroporto de Lisboa (LIS)', lat: 38.7757, lng: -9.1359, tipo: 'metro' },
      { nome: 'Casa da Vitória — Amora', lat: 38.6220, lng: -9.0992, tipo: 'hotel' },
      { nome: 'Alfama / Castelo de S. Jorge', lat: 38.7139, lng: -9.1334, tipo: 'atracao' },
      { nome: 'Praça do Comércio', lat: 38.7073, lng: -9.1365, tipo: 'atracao' },
      { nome: 'Baixa-Chiado', lat: 38.7110, lng: -9.1422, tipo: 'metro' },
      { nome: 'Time Out Market', lat: 38.7065, lng: -9.1452, tipo: 'restaurante' },
    ],
  },

  // ── DIA 2: Madrid (voo TAP) ───────────────────────────────
  {
    dia:       2,
    data:      '2026-04-09',
    diaSemana: 'Quinta',
    cidade:    'Madrid',
    cidadeId:  'madrid',
    pais:      'Espanha',
    bandeira:  '🇪🇸',

    hotel: { nome: 'Hostal Fuentesol', checkin: true, checkout: false },

    resumo: 'Cedo: voo TAP TP1010 Lisboa→Madrid (07:45→10:05). Check-in no Hostal Fuentesol. Tarde livre: Sol, Gran Vía, Retiro.',
    atividades: [
      { hora: '05:30', descricao: 'Saída Casa Vitória (Amora) — VTC/Uber para aeroporto LIS (~30 min)', tipo: 'hotel' },
      { hora: '07:45', descricao: 'Voo TAP TP1010 LIS→MAD (direto 1h20) · Ref YDYXDH', tipo: 'transporte', url: 'https://www.flytap.com' },
      { hora: '10:05', descricao: 'Chegada MAD (Adolfo Suárez Barajas)', tipo: 'transporte' },
      { hora: '10:20', descricao: 'Táxi gratuito Genius Booking.com: MAD → Hostal Fuentesol (~16 min, até 3p) — SOLICITAR via Booking.com na confirmação #5411031678 · Alt: Metro L8 →Sol (~35 min, ~€5)', tipo: 'transporte', url: 'https://www.booking.com' },
      { hora: '12:30', descricao: 'Check-in Hostal Fuentesol (Booking #5411031678, PIN 1204)', tipo: 'hotel', url: 'https://www.booking.com' },
      { hora: '15:00', descricao: 'Passeio: Puerta del Sol + Gran Vía', tipo: 'passeio' },
      { hora: '17:30', descricao: 'Parque del Retiro (entrada livre)', tipo: 'passeio' },
      { hora: '20:00', descricao: 'Retorno ao Hostal Fuentesol', tipo: 'hotel' },
    ],
    dresscode: {
      geral:   'Casual — Madrid em abril: 12–20°C, levar casaco leve',
      alertas: ['Museu do Prado e Reina Sofía: sem mochilas grandes (guarda-volumes grátis)'],
    },
    ingressos: [],
    alertas: [
      'Voo confirmado: TAP TP1010 · LIS→MAD · 07:45→10:05 · Ref YDYXDH · €275,88',
      'Check-in online TAP: abre 07/abr às 19:45 — fazer na véspera',
      'Inclui Fast Track + bagagem de porão (mão 55×40×25cm + artigo pessoal 40×30×15cm)',
      'TÁXI GRATUITO Genius: Booking.com oferece táxi grátis MAD→Fuentesol (até 3 pessoas, ~16 min) — SOLICITAR na confirmação #5411031678 antes do embarque',
      'Fuentesol: Booking #5411031678, PIN 1204 · check-in 12:30 · informar horário de chegada com antecedência · Tel +34 915 21 66 74',
      'Fuentesol: pagar €497 no check-in (quarto triplo) — levar dinheiro/cartão',
    ],
    dicas: [
      'Metrô Madrid: Linha 8 (Rosa) do aeroporto até Nuevos Ministerios ~€5 (alternativa ao táxi gratuito)',
      'Cartão de transporte recargável na máquina da estação',
      'Mercado de San Miguel: imperdível para tapas e vinhos',
    ],
    planoB: [
      { situacao: 'Se o voo atrasar', alternativa: 'Entrar em contato com o Fuentesol para avisar o horário de chegada (+34 915 21 66 74)' },
      { situacao: 'Se o check-in autônomo falhar', alternativa: 'Ligar para o número do Booking.com do apartamento' },
    ],
    restaurantes: [
      { nome: 'Mercado de San Miguel', tipo: 'Tapas / Mercado', preco: '€€', nota: 'Ponto turístico gastronômico central', endereco: 'Pl. de San Miguel, s/n', reserva: false },
      { nome: 'Sobrino de Botín', tipo: 'Castelhano clássico', preco: '€€€', nota: 'Restaurante mais antigo do mundo (1725)', endereco: 'C. de los Cuchilleros 17', reserva: true },
    ],
    transporte: {
      descricao: 'Táxi gratuito Genius ou Metro',
      opcoes: ['MAD → Hostal Fuentesol [GRÁTIS - Genius Booking]: táxi gratuito (~16 min, até 3p) — solicitar na confirmação #5411031678', 'Metro L8 Rosa: Aeropuerto → Nuevos Ministerios (~€5, ~35 min)', 'EMT Bus: linha 89 ou 101', 'Uber/Cabify disponíveis'],
    },
    lat: 40.4168, lng: -3.7038, zoom: 14,
    pontos: [
      { nome: 'Hostal Fuentesol (Victoria 2, Sol)', lat: 40.4158, lng: -3.7029, tipo: 'hotel' },
      { nome: 'Puerta del Sol', lat: 40.4169, lng: -3.7035, tipo: 'atracao' },
      { nome: 'Gran Vía', lat: 40.4199, lng: -3.7049, tipo: 'atracao' },
      { nome: 'Parque del Retiro', lat: 40.4152, lng: -3.6844, tipo: 'atracao' },
      { nome: 'Mercado de San Miguel', lat: 40.4154, lng: -3.7087, tipo: 'restaurante' },
      { nome: 'Aeroporto MAD', lat: 40.4720, lng: -3.5626, tipo: 'hotel' },
    ],
  },

  // ── DIA 3: Madrid ─────────────────────────────────────────
  {
    dia:       3,
    data:      '2026-04-10',
    diaSemana: 'Sexta',
    cidade:    'Madrid',
    cidadeId:  'madrid',
    pais:      'Espanha',
    bandeira:  '🇪🇸',

    hotel: { nome: 'Hostal Fuentesol', checkin: false, checkout: false },

    resumo: 'Dia cheio de museus em Madrid. Triângulo da Arte: Prado, Reina Sofía ou Thyssen-Bornemisza. Tarde na Malasaña ou Lavapiés.',
    atividades: [
      { hora: '08:30', descricao: 'Saída do Hostal Fuentesol (Victoria 2, Sol)', tipo: 'hotel' },
      { hora: '09:00', descricao: 'Museu do Prado (reservar ingresso online)', tipo: 'ingresso' },
      { hora: '13:00', descricao: 'Almoço próximo ao Prado', tipo: 'refeicao' },
      { hora: '15:00', descricao: 'Museu Reina Sofía (Guernica de Picasso)', tipo: 'ingresso' },
      { hora: '18:00', descricao: 'Bairro de Malasaña (pinturas, bares)', tipo: 'passeio' },
      { hora: '23:00', descricao: 'Retorno ao Hostal Fuentesol', tipo: 'hotel' },
    ],
    dresscode: {
      geral:   'Confortável para caminhada — sapatos fechados nos museus',
      alertas: ['Reina Sofía: gratuito para todos das 19h–21h (Seg–Sab) e Dom 12:30–14:30'],
    },
    ingressos: [
      { nome: 'Museu do Prado', hora: '09:00', local: 'C. de Ruiz de Alarcón 23', confirmado: false, codigo: '', alerta: 'Comprar online com antecedência — fila grande' },
    ],
    alertas: [
      'Museu do Prado: entrada gratuita Seg–Sab 18h–20h e Dom 17h–19h (fila intensa)',
      'Reina Sofía fecha às terças-feiras',
    ],
    dicas: [
      'Paseo del Arte: bilhete combinado Prado + Reina Sofía + Thyssen (economia ~20%)',
      'Parque do Retiro ótimo para piquenique no intervalo',
      'Malasaña: bairro boêmio, tapas baratas e moderninha',
    ],
    planoB: [
      { situacao: 'Se os museus estiverem muito cheios', alternativa: 'Thyssen-Bornemisza é excelente e menos lotado' },
      { situacao: 'Se chover', alternativa: 'El Rastro coberto (se for domingo) ou shopping El Corte Inglés' },
    ],
    restaurantes: [
      { nome: 'La Casa del Abuelo', tipo: 'Tapas de camarão', preco: '€€', nota: 'Especialidade: gambas al ajillo — clássico desde 1906', endereco: 'C. de la Victoria 12', reserva: false },
      { nome: 'Estado Puro', tipo: 'Tapas modernas', preco: '€€', nota: 'Chef Paco Roncero, cocina de vanguardia', endereco: 'Pl. Cánovas del Castillo 4', reserva: false },
    ],
    transporte: {
      descricao: 'A pé e metrô',
      opcoes: ['Fuentesol fica em Sol — a pé até Prado (~15 min) ou Metro L1 Sol → Atocha', 'A pé entre Prado, Reina Sofía e Thyssen (~10 min)'],
    },
    lat: 40.4168, lng: -3.7038, zoom: 14,
    pontos: [
      { nome: 'Museu do Prado', lat: 40.4138, lng: -3.6921, tipo: 'atracao' },
      { nome: 'Museu Reina Sofía', lat: 40.4082, lng: -3.6943, tipo: 'atracao' },
      { nome: 'Thyssen-Bornemisza', lat: 40.4155, lng: -3.6945, tipo: 'atracao' },
      { nome: 'Parque del Retiro', lat: 40.4152, lng: -3.6844, tipo: 'atracao' },
      { nome: 'Hostal Fuentesol (Victoria 2, Sol)', lat: 40.4158, lng: -3.7029, tipo: 'hotel' },
    ],
  },

  // ── DIA 4: Madrid ─────────────────────────────────────────
  {
    dia:       4,
    data:      '2026-04-11',
    diaSemana: 'Sábado',
    cidade:    'Madrid',
    cidadeId:  'madrid',
    pais:      'Espanha',
    bandeira:  '🇪🇸',

    hotel: { nome: 'Hostal Fuentesol', checkin: false, checkout: false },

    resumo: 'Último dia completo em Madrid. Palácio Real, Plaza Mayor, mercado de El Rastro (sábado) e compras na Gran Vía.',
    atividades: [
      { hora: '09:00', descricao: 'Saída do Hostal Fuentesol (Victoria 2, Sol)', tipo: 'hotel' },
      { hora: '09:30', descricao: 'Palácio Real de Madrid (ingresso ~€12)', tipo: 'ingresso' },
      { hora: '11:30', descricao: 'Plaza Mayor + arredores', tipo: 'passeio' },
      { hora: '13:00', descricao: 'Almoço na Plaza Mayor ou arredores', tipo: 'refeicao' },
      { hora: '15:00', descricao: 'Gran Vía — compras / passeio', tipo: 'compra' },
      { hora: '18:00', descricao: 'Bairro de La Latina (bares, tapas)', tipo: 'passeio' },
      { hora: '21:00', descricao: 'Retorno ao Hostal Fuentesol', tipo: 'hotel' },
    ],
    dresscode: {
      geral:   'Confortável — sábado é movimentado',
      alertas: [],
    },
    ingressos: [
      { nome: 'Palácio Real', hora: '09:30', local: 'Calle de Bailén, s/n', confirmado: false, codigo: '', alerta: 'Comprar online evita fila — €12/pessoa' },
    ],
    alertas: [
      'Checkout Hostal Fuentesol é 12/abr — preparar malas essa noite',
      'Voo MAD→FCO confirmado: Air Europa UX1043 · 07:05→09:30 · Ref 8KO82L · PIN 2648 · sair hotel ~06:00',
    ],
    dicas: [
      'El Rastro: maior mercado de pulgas de Espanha, mas fecha às 14h',
      'Chocolatería San Ginés: churros con chocolate — aberto 24h',
      'Gran Vía: lojas até as 21h aos sábados',
    ],
    planoB: [
      { situacao: 'Se o Palácio Real estiver fechado', alternativa: 'Jardim de Sabatini é gratuito e muito bonito ao lado' },
    ],
    restaurantes: [
      { nome: 'Chocolatería San Ginés', tipo: 'Café / Churros', preco: '€', nota: 'Clássico desde 1894 — aberto 24h', endereco: 'Pasadizo de San Ginés 5', reserva: false },
      { nome: 'Taberna El Sur', tipo: 'Espanhol tradicional', preco: '€€', nota: 'Bom custo-benefício, vinho da casa excelente', endereco: 'C. de la Torrecilla del Leal 12', reserva: false },
    ],
    transporte: {
      descricao: 'A pé (região central)',
      opcoes: ['Centro histórico: tudo a 10–15 min a pé', 'Metro: L2/L5 para deslocamentos mais longos'],
    },
    lat: 40.4168, lng: -3.7038, zoom: 14,
    pontos: [
      { nome: 'Palácio Real', lat: 40.4179, lng: -3.7143, tipo: 'atracao' },
      { nome: 'Plaza Mayor', lat: 40.4154, lng: -3.7074, tipo: 'atracao' },
      { nome: 'Gran Vía', lat: 40.4199, lng: -3.7049, tipo: 'atracao' },
      { nome: 'Chocolatería San Ginés', lat: 40.4159, lng: -3.7082, tipo: 'restaurante' },
      { nome: 'Hostal Fuentesol (Victoria 2, Sol)', lat: 40.4158, lng: -3.7029, tipo: 'hotel' },
    ],
  },

  // ── DIA 5: Roma (MAD → FCO) ───────────────────────────────
  {
    dia:       5,
    data:      '2026-04-12',
    diaSemana: 'Domingo',
    cidade:    'Roma',
    cidadeId:  'roma',
    pais:      'Itália',
    bandeira:  '🇮🇹',

    hotel: { nome: 'Roma Beauty Palace', checkin: true, checkout: false },

    resumo: 'Voo Madrid → Roma: Air Europa UX1043 07:05→09:30. Check-in e descanso. Tarde: Metro até Fontana di Trevi → a pé até Piazza Navona → a pé até Piazza del Popolo. Noite: free tour (termina em Piazza Navona, jantar no local).',
    atividades: [
      { hora: '04:30', descricao: 'Saída do Hostal Fuentesol — checkout formal até 11:00 · avisar saída de madrugada · Uber/táxi até Aeroporto MAD (~35 min)', tipo: 'hotel' },
      { hora: '07:05', descricao: 'Voo MAD→FCO — Air Europa UX1043 (direto, 2h25) · Ref 8KO82L', tipo: 'transporte', url: 'https://www.aireuropa.com' },
      { hora: '09:30', descricao: 'Chegada Roma Fiumicino (FCO)', tipo: 'transporte' },
      { hora: '10:00', descricao: 'Leonardo Express até Roma Termini (~32 min, €14/pessoa)', tipo: 'transporte' },
      { hora: '11:00', descricao: 'Chegada Beauty Palace (Via Principe Amedeo 79) — deixar bagagem · check-in formal a partir das 14:00', tipo: 'hotel', url: 'https://www.booking.com' },
      { hora: '12:30', descricao: 'Almoço perto do hotel Termini (recuperar energia do dia longo)', tipo: 'refeicao' },
      { hora: '13:30', descricao: 'Metro A: Termini → Barberini (2 paradas, €1,50/p, ~5 min) + 7 min a pé', tipo: 'transporte' },
      { hora: '14:00', descricao: 'Fontana di Trevi', tipo: 'passeio' },
      { hora: '14:50', descricao: 'A pé: Fontana di Trevi → Piazza Navona (~600m, ~8 min)', tipo: 'transporte' },
      { hora: '15:00', descricao: 'Piazza Navona — gelato, sentar, explorar os arredores', tipo: 'passeio' },
      { hora: '17:00', descricao: 'A pé pela Via del Corso: Piazza Navona → Piazza del Popolo (~1,5km, ~20 min) — ou bus €1,50/p', tipo: 'transporte' },
      { hora: '17:50', descricao: 'Chegar Piazza del Popolo — aguardar guia do free tour', tipo: 'passeio' },
      { hora: '18:00', descricao: 'Free tour noturno por Roma (Civitatis A37333584) — 2h, termina em Piazza Navona', tipo: 'passeio', url: 'https://www.civitatis.com' },
      { hora: '20:00', descricao: 'Jantar em Piazza Navona ou arredores (já no local de chegada do tour)', tipo: 'refeicao' },
      { hora: '21:30', descricao: 'Uber: Piazza Navona → Hotel Beauty Palace (~€8–10, ~10 min)', tipo: 'transporte' },
    ],
    dresscode: {
      geral:   'Casual elegante — Roma é mais formal que Lisboa',
      alertas: ['Ombros e joelhos cobertos para entrar em qualquer igreja', 'Gelaterias: notar se o sorvete está em baldes cobertos (sinal de qualidade)'],
    },
    ingressos: [
      { nome: 'Free tour noturno por Roma (Civitatis)', hora: '18:00', local: 'Piazza del Popolo, frente à Igreja de Santa Maria del Popolo', confirmado: true, codigo: 'A37333584', alerta: 'Guia com guarda-chuva verde. Chegar 15 min antes. Pagar gorjeta no final. Guia fala espanhol.' },
    ],
    alertas: [
      'Voo confirmado: Air Europa UX1043 · MAD→FCO · 07:05→09:30 · Ref 8KO82L · PIN Booking 2648',
      'Sair do Fuentesol às 04:30 — aeroporto MAD fica ~35 min de Uber (check-in UX libera 24h antes)',
      'Fuentesol: check-out até 11:00 — informar saída madrugada antecipadamente',
      'Beauty Palace: Booking #6549088429, PIN 4156 · Via Principe Amedeo 79, Termini · Tel +39 329 222 4441',
      'Beauty Palace: check-in 14:00–23:30 · check-out 05:00–10:00 · €30 sobretaxa se chegar após o horário de recepção',
      'Beauty Palace: €375,30 JÁ PAGO · Falta pagar €45 taxa municipal no check-out (€15/p × 3p × 3 noites)',
      'Free tour noturno 18:00 — ponto de encontro: Piazza del Popolo, frente à Igreja Santa Maria del Popolo (Civitatis A37333584)',
    ],
    dicas: [
      'Leonardo Express: trem expresso FCO→Termini €14 — o mais rápido e seguro',
      'Táxis em Roma têm tarifa fixa FCO→centro: ~€50',
      'Fontana di Trevi às 19h+ é linda e menos lotada que de manhã',
      'Trastevere: bairro mais autêntico para jantar, reservas recomendadas',
    ],
    planoB: [
      { situacao: 'Se o voo atrasar e chegar tarde', alternativa: 'Jantar na região do hotel (Termini — opções de pizza al taglio)' },
      { situacao: 'Plano B econômico — tudo a pé', alternativa: 'Hotel → Trevi a pé (~25 min, 2km) → Navona a pé (8 min) → Popolo a pé pela Via del Corso (20 min) → Navona a pé (voltando com o tour). Custo de transporte: €0. Recomendado só se descansarem bem após o check-in.' },
      { situacao: 'Plano B conforto — tudo de Uber', alternativa: 'Uber hotel → Trevi (~€8) + Uber Navona → Popolo (~€7) + Uber Navona → hotel (~€9). Total ~€24 para 3 pessoas. Ideal se o cansaço do voo estiver pesado.' },
    ],
    restaurantes: [
      { nome: 'Da Enzo al 29', tipo: 'Romano tradicional', preco: '€€', nota: 'Um dos melhores de Trastevere — reservar', endereco: 'Via dei Vascellari 29, Trastevere', reserva: true },
      { nome: 'Tonnarello', tipo: 'Romano / Pasta', preco: '€€', nota: 'Cacio e pepe e carbonara excelentes', endereco: 'Via della Paglia 1, Trastevere', reserva: false },
    ],
    transporte: {
      descricao: 'Leonardo Express + Metrô/ônibus',
      opcoes: [
        'FCO → Roma Termini [RÁPIDO]: Leonardo Express (€14/p, 32 min)',
        'FCO → Roma Termini [ECONÔMICO]: Ônibus via Booking.com (R$42,52/p = ~€7, 45–60 min) — mesma parada Termini, economia de ~R$127 para o grupo',
        'Hotel → Trevi: Metro A Termini → Barberini (€1,50/p, ~5 min) + 7 min a pé',
        'Trevi → Navona: a pé (~600m, 8 min)',
        'Navona → Piazza del Popolo: a pé pela Via del Corso (~1,5km, 20 min) ou Bus 913 (€1,50/p)',
        'Piazza Navona → Hotel (volta noite): Uber (~€8–10, 10 min)',
        'Tram 8: Largo Argentina → Trastevere',
      ],
    },
    lat: 41.9028, lng: 12.4964, zoom: 14,
    pontos: [
      { nome: 'Roma Beauty Palace', lat: 41.9035, lng: 12.5018, tipo: 'hotel' },
      { nome: 'Fontana di Trevi', lat: 41.9009, lng: 12.4833, tipo: 'atracao' },
      { nome: 'Piazza Navona', lat: 41.8992, lng: 12.4731, tipo: 'atracao' },
      { nome: 'Ponto de encontro free tour noturno — Piazza del Popolo (frente à Igreja Santa Maria del Popolo)', lat: 41.9111, lng: 12.4766, tipo: 'metro' },
      { nome: 'Roma Termini', lat: 41.9004, lng: 12.5011, tipo: 'metro' },
      { nome: 'Trastevere', lat: 41.8876, lng: 12.4696, tipo: 'atracao' },
    ],
  },

  // ── DIA 6: Roma — Vaticano ────────────────────────────────
  {
    dia:       6,
    data:      '2026-04-13',
    diaSemana: 'Segunda',
    cidade:    'Roma',
    cidadeId:  'roma',
    pais:      'Itália',
    bandeira:  '🇮🇹',

    hotel: { nome: 'Roma Beauty Palace', checkin: false, checkout: false },

    resumo: 'Dia do Vaticano. Tour guiado (Civitatis): Museus Vaticanos + Sistina + Basílica de São Pedro. Tarde: Castel Sant\'Angelo.',
    atividades: [
      { hora: '07:45', descricao: 'Saída do Hotel Beauty Palace — Metro A para Ottaviano', tipo: 'hotel' },
      { hora: '08:00', descricao: 'Chegar no ponto de encontro — Via Vespasiano 26/28 (10 min antes)', tipo: 'ingresso' },
      { hora: '08:00', descricao: 'Tour guiado Museus Vaticanos + Sistina (Civitatis A37333585 — ~2h30)', tipo: 'ingresso', url: 'https://www.civitatis.com' },
      { hora: '11:00', descricao: 'Basílica de São Pedro (entrada gratuita)', tipo: 'passeio' },
      { hora: '13:00', descricao: 'Almoço no bairro Prati (próximo ao Vaticano)', tipo: 'refeicao' },
      { hora: '15:30', descricao: 'Castel Sant\'Angelo + Ponte Sant\'Angelo', tipo: 'passeio' },
      { hora: '18:00', descricao: 'Pôr do sol da Ponte Sant\'Angelo', tipo: 'passeio' },
      { hora: '21:00', descricao: 'Retorno ao Hotel Beauty Palace', tipo: 'hotel' },
    ],
    dresscode: {
      geral:   'Obrigatório: ombros e joelhos cobertos — sem exceções no Vaticano',
      alertas: [
        'Ombros COBERTOS — obrigatório para entrar na Basílica e Museus',
        'Joelhos cobertos — shorts curtos não são permitidos',
        'Levar lenço/echarpe na mochila como backup',
        'Sem mochilas grandes ou guarda-chuvas grandes nos Museus Vaticanos',
      ],
    },
    ingressos: [
      { nome: 'Museus Vaticanos + Sistina — Tour Guiado (Civitatis)', hora: '08:00', local: 'Via Vespasiano 26/28, Roma', confirmado: true, codigo: 'A37333585', alerta: 'Chegar 10 min antes. Guia fala português. Cancelamento grátis até 08:00 de 12/abr. R$703,78/pessoa.' },
    ],
    alertas: [
      'Vaticano confirmado: Civitatis A37333585 — 13/abr 08:00 — Via Vespasiano 26/28',
      'Levar passaporte ou documento de identidade (obrigatório para entrada)',
      'Não é permitido entrar com mochilas grandes ou guarda-chuvas grandes',
      'Cúpula de São Pedro: €8 de escada ou €6 de elevador + €2 de escada',
      'Cancelamento até 08:00 de 12/abr para reembolso total',
    ],
    dicas: [
      'Museus Vaticanos: priorize Raphael + Sistina — até fevereiro/2026 há restauração do Juízo Final (tela HD no lugar)',
      'Vistas da cúpula de São Pedro são excepcionais',
      'Castel Sant\'Angelo: melhor vista panorâmica de Roma às 18h',
      'Gelateria dei Gracchi: melhor gelato próximo ao Vaticano',
    ],
    planoB: [
      { situacao: 'Se a Sistina estiver fechada por evento da Santa Sé', alternativa: 'Dedicar mais tempo a outras partes do tour — sem reembolso neste caso' },
      { situacao: 'Se a Cúpula estiver fechada', alternativa: 'Vista do Castel Sant\'Angelo é excelente substituto' },
    ],
    restaurantes: [
      { nome: 'Osteria dell\'Angelo', tipo: 'Romano tradicional', preco: '€€', nota: 'Especialidade cacio e pepe e oxtail — almoço imperdível', endereco: 'Via Giovanni Bettolo 24, Prati', reserva: true },
      { nome: 'Sciascia Caffè', tipo: 'Café histórico', preco: '€', nota: 'Melhor caffè corretto de Roma (desde 1919)', endereco: 'Via Fabio Massimo 80, Prati', reserva: false },
    ],
    transporte: {
      descricao: 'Metro A até Ottaviano + a pé',
      opcoes: ['Metro A: Termini → Ottaviano (5 paradas, €1,50)', 'Bus 40/64: Termini → Vaticano (~30 min)', 'A pé: Ponte Sant\'Angelo → hotel (~25 min)'],
    },
    lat: 41.9022, lng: 12.4539, zoom: 15,
    pontos: [
      { nome: 'Ponto de encontro — Via Vespasiano 26/28', lat: 41.9060, lng: 12.4548, tipo: 'metro' },
      { nome: 'Museus Vaticanos', lat: 41.9065, lng: 12.4536, tipo: 'atracao' },
      { nome: 'Basílica de São Pedro', lat: 41.9022, lng: 12.4539, tipo: 'atracao' },
      { nome: 'Castel Sant\'Angelo', lat: 41.9031, lng: 12.4663, tipo: 'atracao' },
      { nome: 'Ponte Sant\'Angelo', lat: 41.9017, lng: 12.4668, tipo: 'atracao' },
      { nome: 'Hotel Beauty Palace', lat: 41.9035, lng: 12.5018, tipo: 'hotel' },
    ],
  },

  // ── DIA 7: Roma — Coliseu + Free tour igrejas ─────────────
  {
    dia:       7,
    data:      '2026-04-14',
    diaSemana: 'Terça',
    cidade:    'Roma',
    cidadeId:  'roma',
    pais:      'Itália',
    bandeira:  '🇮🇹',

    hotel: { nome: 'Roma Beauty Palace', checkin: false, checkout: false },

    resumo: 'Dia do Coliseu. Tour Coliseu + Porta do Gladiador + Fórum Romano + Palatino (Civitatis). Tarde: free tour pelas igrejas barrocas.',
    atividades: [
      { hora: '08:15', descricao: 'Saída do Hotel Beauty Palace — Metro B para Colosseo', tipo: 'hotel' },
      { hora: '08:30', descricao: 'Chegar no ponto de encontro — Via dei Fori Imperiali 1 (15 min antes)', tipo: 'ingresso' },
      { hora: '08:30', descricao: 'Tour Coliseu + Porta do Gladiador + Fórum Romano + Palatino (Civitatis A37333587 — ~3h)', tipo: 'ingresso', url: 'https://www.civitatis.com' },
      { hora: '12:00', descricao: 'Almoço próximo ao Fórum', tipo: 'refeicao' },
      { hora: '14:00', descricao: 'Circus Maximus + Aventino: Buraco da Fechadura', tipo: 'passeio' },
      { hora: '16:00', descricao: 'Free tour pelas igrejas barrocas (Civitatis A37333589) — Piazza de Sant\'Agostino', tipo: 'passeio', url: 'https://www.civitatis.com' },
      { hora: '18:00', descricao: 'Fim do free tour na Piazza Navona', tipo: 'passeio' },
      { hora: '21:00', descricao: 'Retorno ao Hotel Beauty Palace', tipo: 'hotel' },
    ],
    dresscode: {
      geral:   'Confortável para caminhar (muitas pedras!) — ombros cobertos para igrejas',
      alertas: ['Coliseu: mochilas pequenas OK, grandes não permitidas', 'Igrejas barrocas: ombros cobertos obrigatório'],
    },
    ingressos: [
      { nome: 'Coliseu + Porta do Gladiador + Fórum + Palatino (Civitatis)', hora: '08:30', local: 'Via dei Fori Imperiali 1 (perto da entrada do Fórum Romano)', confirmado: true, codigo: 'A37333587', alerta: 'Ingressos nominativos — levar documento de identidade ou passaporte. NÃO reembolsável. Guia fala português.' },
      { nome: 'Free tour pelas igrejas barrocas (Civitatis)', hora: '16:00', local: 'Piazza de Sant\'Agostino (perto da Piazza Navona)', confirmado: true, codigo: 'A37333589', alerta: 'Pagar €1,50/pessoa de radioguia no dia. Guia com guarda-chuva verde. Guia fala espanhol.' },
    ],
    alertas: [
      'Coliseu confirmado: Civitatis A37333587 — 14/abr 08:30 — Via dei Fori Imperiali 1',
      'Levar passaporte ou documento — ingressos nominativos intransferíveis',
      'Horário do Coliseu pode variar até 3h por questões operacionais — confirmar com fornecedor',
      'Free tour igrejas: Civitatis A37333589 — 16:00 — Piazza de Sant\'Agostino',
      'Radioguia: €1,50/pessoa — pagar no dia do tour',
    ],
    dicas: [
      'Porta do Gladiador: entrada pela arena — experiência exclusiva',
      'Buraco da Fechadura do Aventino: fila de 5 min mas vista do Vaticano é incrível',
      'Free tour igrejas barrocas: passam por Santa Maria della Vittoria, Sant\'Ignazio, entre outras',
      'Não comer próximo ao Coliseu — preços inflacionados',
    ],
    planoB: [
      { situacao: 'Se o Coliseu estiver fechado por mau tempo', alternativa: 'Entrada regular sem arena será feita — sem reembolso da diferença se não houver arena' },
      { situacao: 'Se chover durante o free tour', alternativa: 'Tour acontece em qualquer tempo — levar capa de chuva' },
    ],
    restaurantes: [
      { nome: 'Hostaria Isidoro', tipo: 'Trattoria romana', preco: '€€', nota: 'Perto do Coliseu, comida de verdade', endereco: 'Via di San Giovanni in Laterano 59', reserva: false },
      { nome: 'Pizzarium (Bonci)', tipo: 'Pizza al taglio', preco: '€', nota: 'A melhor pizza al taglio de Roma', endereco: 'Via della Meloria 43, Prati', reserva: false },
    ],
    transporte: {
      descricao: 'Metro B até Colosseo + a pé',
      opcoes: ['Metro B: Termini → Colosseo (2 paradas, €1,50)', 'A pé: Coliseu → Fórum → Palatino → Aventino (tudo junto)', 'Bus até Piazza Navona para o free tour das 16h'],
    },
    lat: 41.8902, lng: 12.4922, zoom: 15,
    pontos: [
      { nome: 'Ponto de encontro Coliseu — Via dei Fori Imperiali 1', lat: 41.8925, lng: 12.4860, tipo: 'metro' },
      { nome: 'Coliseu', lat: 41.8902, lng: 12.4922, tipo: 'atracao' },
      { nome: 'Fórum Romano', lat: 41.8925, lng: 12.4853, tipo: 'atracao' },
      { nome: 'Circus Maximus', lat: 41.8854, lng: 12.4852, tipo: 'atracao' },
      { nome: 'Aventino — Buraco da Fechadura', lat: 41.8830, lng: 12.4805, tipo: 'atracao' },
      { nome: 'Ponto de encontro free tour — Piazza de Sant\'Agostino', lat: 41.8997, lng: 12.4721, tipo: 'metro' },
      { nome: 'Hotel Beauty Palace', lat: 41.9035, lng: 12.5018, tipo: 'hotel' },
    ],
  },

  // ── DIA 8: Florença (trem AV de Roma) ─────────────────────
  {
    dia:       8,
    data:      '2026-04-15',
    diaSemana: 'Quarta',
    cidade:    'Florença',
    cidadeId:  'florenca',
    pais:      'Itália',
    bandeira:  '🇮🇹',

    hotel: { nome: 'B&B Dante Alighieri', checkin: true, checkout: false },

    resumo: 'Checkout Roma. Trem AV para Florença (~1h30). Check-in. Tarde: Duomo, Ponte Vecchio, jantar na Oltrarno.',
    atividades: [
      { hora: '08:00', descricao: 'Checkout Beauty Palace — janela 05:00–10:00 · opção de sair mais cedo se necessário · avisar recepção com antecedência', tipo: 'hotel' },
      { hora: '',      descricao: 'Trem AV Roma Termini → Firenze SMN (~1h30, ~€20–35/pessoa)', tipo: 'transporte', url: 'https://www.trenitalia.com' },
      { hora: '',      descricao: 'Chegada Firenze Santa Maria Novella', tipo: 'transporte' },
      { hora: '14:00', descricao: 'Check-in B&B Dante Alighieri (Piazza della Repubblica 3 — check-in 14:00–21:00)', tipo: 'hotel', url: 'https://www.booking.com' },
      { hora: '15:00', descricao: 'Catedral Duomo (exterior gratuito, interior grátis)', tipo: 'passeio' },
      { hora: '17:00', descricao: 'Ponte Vecchio + margem do Arno', tipo: 'passeio' },
      { hora: '19:30', descricao: 'Jantar em Oltrarno (bairro autêntico)', tipo: 'refeicao' },
      { hora: '22:00', descricao: 'Retorno ao B&B Dante Alighieri', tipo: 'hotel' },
    ],
    dresscode: {
      geral:   'Casual elegante — Florença é fashionista',
      alertas: ['Duomo: ombros e joelhos cobertos para entrada (guarda-roupas na entrada)', 'Sapatos confortáveis — paralelepípedos medievais'],
    },
    ingressos: [
      { nome: 'Complexo do Duomo (Cupola Brunelleschi + Campanile)', hora: '', local: 'Piazza del Duomo', confirmado: false, codigo: '', alerta: 'Reservar online ANTES — brunelleschi.opera.duomo.firenze.it' },
    ],
    alertas: [
      'B&B Dante Alighieri: Booking #5785284108, PIN 4246 · check-in 14:00–21:00 · check-out 08:00–11:00',
      'Beauty Palace — janela de check-out: 05:00–10:00 · opção de sair antes das 08:00 se necessário; avisar a recepção com antecedência (Booking.com ou telefone)',
      'PENDENTE: comprar trem AV Roma→Florença para 15/abr (Italo ou Trenitalia)',
      'Uffizi muito disputado — reservar online com antecedência',
    ],
    dicas: [
      'Cupola de Brunelleschi: 463 degraus — reservar horário online',
      'Mercado Central San Lorenzo: frescos, queijos, embutidos',
      'Oltrarno: o "outro lado" do Arno — mais local e menos turístico',
    ],
    planoB: [
      { situacao: 'Se chegar tarde e não der para o Duomo', alternativa: 'Piazzale Michelangelo ao pôr do sol — vista panorâmica de Florença' },
      { situacao: 'Se o trem estiver cheio', alternativa: 'Italo ou Trenitalia regionais (mais lentos mas disponíveis)' },
    ],
    restaurantes: [
      { nome: 'Buca Mario', tipo: 'Toscano tradicional', preco: '€€€', nota: 'Restaurante mais antigo de Florença (1886)', endereco: 'Piazza degli Ottaviani 16r', reserva: true },
      { nome: 'Trattoria Sostanza', tipo: 'Bistecca fiorentina', preco: '€€€', nota: 'A melhor bistecca da cidade — reservar', endereco: 'Via della Porcellana 25r', reserva: true },
      { nome: 'All\'Antico Vinaio', tipo: 'Schiacciata / sanduíches', preco: '€', nota: 'Fila obrigatória mas vale — melhor sanduíche de Florença', endereco: 'Via dei Neri 74r', reserva: false },
    ],
    transporte: {
      descricao: 'A pé (centro histórico compacto)',
      opcoes: ['Trem AV: Roma Termini → Firenze SMN (€20–35, 1h25)', 'Centro de Florença é pequeno — tudo a pé', 'Bus ATAF + T1 Tramvia'],
    },
    lat: 43.7731, lng: 11.2560, zoom: 15,
    pontos: [
      { nome: 'Duomo (Santa Maria del Fiore)', lat: 43.7731, lng: 11.2560, tipo: 'atracao' },
      { nome: 'Ponte Vecchio', lat: 43.7680, lng: 11.2531, tipo: 'atracao' },
      { nome: 'Firenze SMN (estação)', lat: 43.7757, lng: 11.2480, tipo: 'metro' },
      { nome: 'Piazzale Michelangelo', lat: 43.7629, lng: 11.2654, tipo: 'atracao' },
      { nome: 'All\'Antico Vinaio', lat: 43.7696, lng: 11.2578, tipo: 'restaurante' },
      { nome: 'B&B Dante Alighieri (Piazza della Repubblica 3)', lat: 43.7731, lng: 11.2484, tipo: 'hotel' },
    ],
  },

  // ── DIA 9: Florença → Veneza ──────────────────────────────
  {
    dia:       9,
    data:      '2026-04-16',
    diaSemana: 'Quinta',
    cidade:    'Veneza',
    cidadeId:  'veneza',
    pais:      'Itália',
    bandeira:  '🇮🇹',

    hotel: { nome: 'Il giardino di Anna', checkin: true, checkout: false },

    resumo: 'Manhã e tarde em Florença: Uffizi, Boboli, Piazzale Michelangelo. À tarde/noite: trem Florença→Veneza. Check-in em Veneza (Cannaregio).',
    atividades: [
      { hora: '09:45', descricao: 'Checkout B&B Dante Alighieri (Piazza della Repubblica 3) — check-out 08:00–11:00 · deixar bagagem se necessário', tipo: 'hotel' },
      { hora: '10:00', descricao: 'Galeria dos Uffizi — tour guiado Civitatis (guia português, sem fila, ~1h30–2h)', tipo: 'ingresso', url: 'https://www.civitatis.com' },
      { hora: '12:30', descricao: 'Almoço próximo aos Uffizi', tipo: 'refeicao' },
      { hora: '14:00', descricao: 'Palazzo Vecchio (exterior) + Piazza della Signoria', tipo: 'passeio' },
      { hora: '15:30', descricao: 'Jardim de Boboli (€10)', tipo: 'ingresso' },
      { hora: '17:30', descricao: 'Retorno hotel Florença — pegar bagagem e ir para Firenze SMN', tipo: 'hotel' },
      { hora: '19:00', descricao: 'Trem Florença → Veneza Santa Lucia (~2h)', tipo: 'transporte', url: 'https://www.trenitalia.com' },
      { hora: '21:00', descricao: 'Chegada Venezia Santa Lucia → Il giardino di Anna (Cannaregio) — check-in 15:00–23:00 · chegada ~21h dentro do horário', tipo: 'hotel', url: 'https://www.booking.com' },
    ],
    dresscode: {
      geral:   'Confortável — dia intenso de caminhada em Florença',
      alertas: ['Basílica San Marco (amanhã): ombros e joelhos cobertos'],
    },
    ingressos: [
      { nome: 'Galeria dos Uffizi — tour guiado Civitatis', hora: '10:00', local: 'Estátua de Nicola Pisano — Piazzale degli Uffizi 6 (perto do ponto de informação da Uffizi)', confirmado: true, codigo: 'A37377455', alerta: 'Chegar 10min antes. Guia português (THINGS TO DO IN). Ingresso incluído sem fila. Cancelamento grátis até 10:00 de 14/abr. ATENÇÃO: mínimo 4 participantes — são 3, acompanhar comunicado da Civitatis.' },
      { nome: 'Jardim de Boboli', hora: '15:30', local: 'Piazza de\' Pitti 1', confirmado: false, codigo: '', alerta: 'Comprar na entrada ou em conjunto com Palazzo Pitti' },
    ],
    alertas: [
      'Uffizi confirmado: Civitatis A37377455 — 16/abr 10:00 — Estátua de Nicola Pisano (Piazzale degli Uffizi 6). Chegar 10min antes.',
      'ATENÇÃO Uffizi: mínimo 4 participantes — vocês são 3. Civitatis pode contatar para alternativas — monitorar e-mail.',
      'PENDENTE: comprar trem Florença→Veneza (noite do dia 16)',
      'B&B Dante Alighieri: check-out até 11:00 — guardar bagagem até a hora do trem',
      'Il giardino di Anna (Veneza): check-in 15:00–23:00 — combinar horário de chegada (+39 342 041 8724)',
    ],
    dicas: [
      'Uffizi: priorize sala Botticelli (Nascimento de Vênus + Primavera)',
      'Piazzale Michelangelo: linda vista — mas deixar para manhã seguinte se o tempo apertar',
      'Gelato: Gelateria dei Neri ou Grom perto dos Uffizi',
      'Trem Florença→Veneza: Italo ou Trenitalia, ~2h, reservar com antecedência',
    ],
    planoB: [
      { situacao: 'Se não conseguir ingresso nos Uffizi', alternativa: 'Galleria dell\'Accademia (Davi de Michelangelo) — reservar separado' },
      { situacao: 'Se o trem atrasar muito', alternativa: 'Próximo trem disponível — confirmar horários alternativos' },
    ],
    restaurantes: [
      { nome: 'Trattoria Mario', tipo: 'Cucina popolare', preco: '€', nota: 'Almoço só — sem reserva, divide mesa com outros — autêntico', endereco: 'Via Rosina 2', reserva: false },
    ],
    transporte: {
      descricao: 'A pé em Florença + trem para Veneza à noite',
      opcoes: ['A pé: Uffizi → Boboli → SMN', 'Trem: Firenze SMN → Venezia SL (~2h, ~€15–25)', 'Bus 12/13: SMN → Piazzale Michelangelo se cansados'],
    },
    lat: 45.4413, lng: 12.3211, zoom: 14,
    pontos: [
      { nome: 'Ponto de encontro Civitatis Uffizi — Estátua Nicola Pisano (Piazzale degli Uffizi 6)', lat: 43.7677, lng: 11.2556, tipo: 'metro' },
      { nome: 'Galeria dos Uffizi (Florença)', lat: 43.7678, lng: 11.2553, tipo: 'atracao' },
      { nome: 'Piazzale Michelangelo (Florença)', lat: 43.7629, lng: 11.2654, tipo: 'atracao' },
      { nome: 'Firenze SMN (partida)', lat: 43.7762, lng: 11.2482, tipo: 'metro' },
      { nome: 'Venezia Santa Lucia (chegada)', lat: 45.4413, lng: 12.3211, tipo: 'metro' },
      { nome: 'Il giardino di Anna (Calle de la Misericordia 386, Cannaregio)', lat: 45.4434, lng: 12.3269, tipo: 'hotel' },
    ],
  },

  // ── DIA 10: Veneza (dia completo) ─────────────────────────
  {
    dia:       10,
    data:      '2026-04-17',
    diaSemana: 'Sexta',
    cidade:    'Veneza',
    cidadeId:  'veneza',
    pais:      'Itália',
    bandeira:  '🇮🇹',

    hotel: { nome: 'Il giardino di Anna', checkin: false, checkout: false },

    resumo: 'Dia completo em Veneza. Basilica di San Marco, Palazzo Ducale, Ponte di Rialto, vaporetto pelo Canal Grande. Explorar Dorsoduro e Cannaregio.',
    atividades: [
      { hora: '08:45', descricao: 'Saída do Il giardino di Anna (Calle de la Misericordia 386, Cannaregio)', tipo: 'hotel' },
      { hora: '09:00', descricao: 'Vaporetto linha 1 pelo Canal Grande', tipo: 'transporte' },
      { hora: '10:00', descricao: 'Piazza San Marco + Basílica (entrada coberta)', tipo: 'passeio' },
      { hora: '11:30', descricao: 'Palazzo Ducale (reservar ingresso)', tipo: 'ingresso' },
      { hora: '13:30', descricao: 'Almoço em Dorsoduro (menos turístico)', tipo: 'refeicao' },
      { hora: '15:00', descricao: 'Ponte di Rialto + arredores', tipo: 'passeio' },
      { hora: '17:00', descricao: 'Bairros Cannaregio e Castello (mais locais)', tipo: 'passeio' },
      { hora: '19:30', descricao: 'Jantar em Veneza', tipo: 'refeicao' },
    ],
    dresscode: {
      geral:   'Confortável e leve — calor e umidade em Veneza na primavera',
      alertas: [
        'Basílica San Marco: ombros e joelhos cobertos OBRIGATÓRIO',
        'Sapatos fechados — calçamentos molhados e irregulares',
        'Acqua alta possível — verificar previsão (app venezia unica)',
      ],
    },
    ingressos: [
      { nome: 'Palazzo Ducale (Palácio dos Doges)', hora: '11:30', local: 'San Marco 1, Venezia', confirmado: false, codigo: '', alerta: 'Reservar online — visitmuranove.it' },
      { nome: 'Basílica di San Marco', hora: '10:00', local: 'Piazza San Marco', confirmado: false, codigo: '', alerta: 'Entrada gratuita — fila intensa. Reservar slot horário online' },
    ],
    alertas: [
      'Il giardino di Anna: Booking #6553218442, PIN 6321 — Cannaregio — check-out 18/abr até 10:00',
      'Veneza proíbe malas grandes nas ruas estreitas — sem trolley se possível',
      'Preços em Veneza são muito altos — orçar bem',
      'Mercado de Rialto: funciona apenas pela manhã',
    ],
    dicas: [
      'Vaporetto: passe 24h ~€25 — vale se usar vários trajetos',
      'Gondola: caro (~€80/30min) mas experiência única — opcional',
      'Murano e Burano: ilhas acessíveis de vaporetto (~1h) — se sobrar tempo',
      'Evitar restaurantes NA Piazza San Marco — caros demais',
    ],
    planoB: [
      { situacao: 'Se houver acqua alta', alternativa: 'Passarelas elevadas são colocadas — usar botas ou calçados à prova d\'água' },
      { situacao: 'Se Palazzo Ducale estiver cheio', alternativa: 'Ingresso combinado San Marco — verificar disponibilidade' },
    ],
    restaurantes: [
      { nome: 'Osteria alle Testiere', tipo: 'Frutos do mar veneziano', preco: '€€€', nota: 'Um dos melhores de Veneza — reservar com antecedência', endereco: 'Calle del Mondo Novo 5801, Castello', reserva: true },
      { nome: 'Cicchetti da Luca', tipo: 'Cicchetti veneziano', preco: '€', nota: 'Petiscos venezianos tradicionais, ótimo custo-benefício', endereco: 'Campo Santa Margherita, Dorsoduro', reserva: false },
    ],
    transporte: {
      descricao: 'Vaporetto pelos canais',
      opcoes: ['Vaporetto L1: Canal Grande completo (€9 por viagem)', 'Passe 24h vaporetto: €25'],
    },
    lat: 45.4372, lng: 12.3346, zoom: 14,
    pontos: [
      { nome: 'Venezia Santa Lucia (estação)', lat: 45.4413, lng: 12.3211, tipo: 'metro' },
      { nome: 'Piazza San Marco', lat: 45.4341, lng: 12.3388, tipo: 'atracao' },
      { nome: 'Basílica di San Marco', lat: 45.4345, lng: 12.3390, tipo: 'atracao' },
      { nome: 'Palazzo Ducale', lat: 45.4337, lng: 12.3408, tipo: 'atracao' },
      { nome: 'Ponte di Rialto', lat: 45.4380, lng: 12.3359, tipo: 'atracao' },
      { nome: 'Il giardino di Anna (Calle de la Misericordia 386, Cannaregio)', lat: 45.4434, lng: 12.3269, tipo: 'hotel' },
    ],
  },

  // ── DIA 11: Veneza → Milão (conexão) ─────────────────────
  {
    dia:       11,
    data:      '2026-04-18',
    diaSemana: 'Sábado',
    cidade:    'Milão',
    cidadeId:  'milao',
    pais:      'Itália',
    bandeira:  '🇮🇹',

    hotel: { nome: 'Sem hotel (conexão apenas)', checkin: false, checkout: true },

    resumo: 'Checkout Veneza (08:00-10:00). Trem VCE→Milano Centrale ~13:30. Metro M2 Centrale→Cadorna (~10 min). Malpensa Express 16:30→17:20. Voo TAP TP827 MXP→LIS 20:00→22:00. Fim da parte italiana.',
    atividades: [
      { hora: '08:00', descricao: 'Checkout Il giardino di Anna — check-out até 10:00 · opção de sair mais cedo se necessário · avisar recepção com antecedência', tipo: 'hotel', url: 'https://www.booking.com' },
      { hora: '09:00', descricao: 'A pé até Venezia Santa Lucia (~10 min)', tipo: 'transporte' },
      { hora: '13:30', descricao: 'Trem Venezia SL → Milano Centrale (~2h30) — PENDENTE: comprar bilhete', tipo: 'transporte', url: 'https://www.trenitalia.com' },
      { hora: '16:00', descricao: 'Chegada Milano Centrale', tipo: 'transporte' },
      { hora: '16:05', descricao: 'Metro M2 (verde): Milano Centrale → Cadorna (~10 min, ~€2) — 3 paradas', tipo: 'transporte' },
      { hora: '16:15', descricao: 'Chegada Milano Cadorna — plataforma Malpensa Express', tipo: 'transporte' },
      { hora: '16:30', descricao: 'Malpensa Express: Milano Cadorna → Aeroporto MXP (~50 min, €13)', tipo: 'transporte', url: 'https://www.malpensaexpress.it' },
      { hora: '17:20', descricao: 'Chegada Aeroporto Malpensa (MXP) — check-in TAP + despacho bagagem', tipo: 'transporte' },
      { hora: '20:00', descricao: 'Voo MXP→LIS — TAP TP827 (direto 3h) · Ref YEE3HH', tipo: 'transporte', url: 'https://www.flytap.com' },
      { hora: '22:00', descricao: 'Chegada Lisboa (LIS)', tipo: 'transporte' },
    ],
    dresscode: {
      geral:   'Casual confortável — dia longo de deslocamento',
      alertas: [],
    },
    ingressos: [],
    alertas: [
      'Voo confirmado: TAP TP827 · MXP→LIS · 20:00→22:00 · Ref YEE3HH · €352,17',
      'Il giardino di Anna — check-out oficial até 10:00 · opção de sair antes das 08:00 se precisar de mais folga; avisar o hotel com antecedência',
      'Aeroporto: MALPENSA (MXP) — não Linate',
      'Check-in online TAP: abre 17/abr às 08:00 — fazer no dia anterior',
      'PENDENTE: comprar trem VCE→MIL (~13:30) — Italo ou Trenitalia',
      'Rota MXP: Centrale → Metro M2 (Cadorna, ~10 min, ~€2) → Malpensa Express (~16:30, 50 min, €13) → MXP ~17:20 · folga de ~2h40 até o voo',
      'Alternativa mais simples: Malpensa Shuttle Bus direto de Milano Centrale → MXP (~€9, ~1h) — sem precisar ir a Cadorna',
    ],
    dicas: [
      'Trem VCE→MIL: comprar antecipado em trenitalia.com ou italotreno.it (~€15–30)',
      'Metro M2 Milano: ticket urbano €2 — comprar na máquina ATM (amarela) dentro da Centrale, aceita cartão · validar na catraca antes de entrar',
      'M2 Verde: Caiazzo (Centrale) → Garibaldi FS → Moscova → Lanza → Cadorna FN — são 4 paradas, ~12 min',
      'Malpensa Express: comprar em trenitalia.com ou no guichê/máquina em Cadorna (~€13) · roda a cada 30 min',
      'Alternativa simples: Malpensa Shuttle Bus direto de Centrale (~€9, ~1h) — sem precisar pegar metro',
      'Chegada LIS às 22:00 — Uber/táxi até Amora ~30 min (não tem metro tarde)',
    ],
    planoB: [
      { situacao: 'Se o trem VCE→MIL atrasar', alternativa: 'Pegar trem mais cedo (saída ~12:00) para ter folga até o voo das 20:00' },
      { situacao: 'Se perder o Malpensa Express', alternativa: 'Ônibus Malpensa Shuttle de Centrale ou táxi (~€90) direto para MXP' },
    ],
    restaurantes: [],
    transporte: {
      descricao: 'Trem VCE→MIL + Malpensa Express',
      opcoes: [
        'Trem: Venezia SL → Milano Centrale (~2h30, ~€15–30 — Italo ou Trenitalia)',
        'Malpensa Express: Milano Cadorna → MXP (~€13, 50 min)',
        'Ônibus Malpensa Shuttle: Milano Centrale → MXP (~€9, 1h)',
      ],
    },
    lat: 45.4855, lng: 9.2057, zoom: 13,
    pontos: [
      { nome: 'Venezia Santa Lucia (partida trem VCE→MIL)', lat: 45.4413, lng: 12.3211, tipo: 'metro' },
      { nome: 'Milano Centrale FS — chegada trem + Metro M2 Verde (descida p/ plataforma inferior) · comprar ticket €2 na máquina ATM amarela dentro da estação', lat: 45.4855, lng: 9.2057, tipo: 'metro' },
      { nome: 'Milano Cadorna FN — destino do M2 Verde (3 paradas desde Centrale) · Malpensa Express aqui (€13, comprar no guichê ou online trenitalia.com)', lat: 45.4663, lng: 9.1756, tipo: 'metro' },
      { nome: 'Aeroporto Malpensa (MXP) ✈ 20:00 TAP TP827', lat: 45.6306, lng: 8.7231, tipo: 'metro' },
    ],
  },

  // ── DIA 12: Lisboa (chegada do voo MIL→LIS) ──────────────
  {
    dia:       12,
    data:      '2026-04-19',
    diaSemana: 'Domingo',
    cidade:    'Lisboa',
    cidadeId:  'lisboa-volta',
    pais:      'Portugal',
    bandeira:  '🇵🇹',

    hotel: { nome: 'Casa da Vitória — Amora (irmã)', checkin: true, checkout: false },

    resumo: 'Chegada a Lisboa (possivelmente de madrugada). Descanso na casa da Vitória em Amora. Dia leve: Belém, pastéis, bairros históricos. Última noite europeia.',
    atividades: [
      { hora: '',      descricao: 'Chegada Lisboa LIS (voo MIL→LIS)', tipo: 'transporte' },
      { hora: '',      descricao: 'Traslado aeroporto LIS → Casa da Vitória (Amora) — Uber/táxi ~30 min', tipo: 'transporte' },
      { hora: 'manhã', descricao: 'Descanso (dependendo do horário de chegada)', tipo: 'hotel' },
      { hora: '14:00', descricao: 'Belém: Torre de Belém + Mosteiro dos Jerônimos', tipo: 'passeio' },
      { hora: '16:00', descricao: 'Pastéis de Belém (fábrica original)', tipo: 'refeicao' },
      { hora: '18:00', descricao: 'Tramway 28 pelo centro histórico', tipo: 'passeio' },
      { hora: '20:00', descricao: 'Retorno à casa da Vitória — Amora', tipo: 'hotel' },
    ],
    dresscode: {
      geral:   'Casual — última noite europeia, aproveitar!',
      alertas: ['Mosteiro dos Jerônimos: ombros cobertos para a Igreja'],
    },
    ingressos: [
      { nome: 'Torre de Belém', hora: '14:00', local: 'Av. Brasília, Belém', confirmado: false, codigo: '', alerta: 'Comprar online — torresdebelem.pt (€8/pessoa)' },
      { nome: 'Mosteiro dos Jerônimos', hora: '15:00', local: 'Largo do Império, Belém', confirmado: false, codigo: '', alerta: '€12/pessoa; Igreja gratuita' },
    ],
    alertas: [
      'Hospedagem: Casa da Vitória — Praça António José de Almeida, Porta 2, 1º Dto, 2845-343 Amora',
      'Voo amanhã: LIS→Origem às 11:00 — sair de Amora às 08h00 no máximo (Uber até aeroporto ~30 min)',
      'Confirmar voo de retorno para origem (20/abr 11:00)',
    ],
    dicas: [
      'Pastéis de Belém: a fábrica original abre às 08h — fila mas vale',
      'Tramway 28: pegar na Rua Conceição (menos fila) em vez da Praça da Figueira',
      'LX Factory: só abre aos domingos — ideal para souvenirs e artesanato',
    ],
    planoB: [
      { situacao: 'Se chegar de madrugada e estar exausto', alternativa: 'Manhã de descanso total, visitar apenas o essencial à tarde' },
    ],
    restaurantes: [
      { nome: 'Fábrica de Pastéis de Belém', tipo: 'Pastelaria histórica', preco: '€', nota: 'A original desde 1837 — pastel de nata obrigatório', endereco: 'R. de Belém 84-92', reserva: false },
      { nome: 'Solar dos Presuntos', tipo: 'Português tradicional', preco: '€€€', nota: 'Jantar especial de encerramento da viagem', endereco: 'R. das Portas de Santo Antão 150', reserva: true },
    ],
    transporte: {
      descricao: 'Tramway e ônibus para Belém',
      opcoes: ['Tram 15E: Praça da Figueira → Belém (~25 min, €1,75)', 'Uber: hotel → Belém ~€8–12', 'Tram 28: Rua Conceição → Castelo e Alfama'],
    },
    lat: 38.7223, lng: -9.1393, zoom: 13,
    pontos: [
      { nome: 'Torre de Belém', lat: 38.6916, lng: -9.2160, tipo: 'atracao' },
      { nome: 'Mosteiro dos Jerônimos', lat: 38.6978, lng: -9.2068, tipo: 'atracao' },
      { nome: 'Fábrica Pastéis de Belém', lat: 38.6975, lng: -9.2039, tipo: 'restaurante' },
      { nome: 'Alfama / Castelo S. Jorge', lat: 38.7139, lng: -9.1334, tipo: 'atracao' },
      { nome: 'LX Factory', lat: 38.7031, lng: -9.1764, tipo: 'compra' },
      { nome: 'Casa da Vitória — Amora', lat: 38.6220, lng: -9.0992, tipo: 'hotel' },
    ],
  },

  // ── DIA 13: Voo de retorno ────────────────────────────────
  {
    dia:       13,
    data:      '2026-04-20',
    diaSemana: 'Segunda',
    cidade:    'Lisboa',
    cidadeId:  'lisboa-volta',
    pais:      'Portugal',
    bandeira:  '🇵🇹',

    hotel: { nome: 'Casa da Vitória — Amora (irmã)', checkin: false, checkout: true },

    resumo: 'Último dia. Saída cedo de Amora, aeroporto e voo LIS→BEL às 11:00 (TAP TP51). Chegada Belém às 15:30. Fim da aventura europeia!',
    atividades: [
      { hora: '07:00', descricao: 'Café da manhã na casa da Vitória', tipo: 'refeicao' },
      { hora: '08:00', descricao: 'Traslado Casa Vitória (Amora) → Aeroporto LIS (Uber ~30 min)', tipo: 'transporte' },
      { hora: '09:00', descricao: 'Check-in aeroporto + despacho de bagagens (check-in online abre 20/abr 23:00)', tipo: 'transporte' },
      { hora: '11:00', descricao: 'Voo LIS→BEL — TAP TP51 (direto, 8h30) · Ref YAJZAW', tipo: 'transporte' },
      { hora: '15:30', descricao: 'Chegada Belém (BEL) — fim da aventura europeia!', tipo: 'transporte' },
    ],
    dresscode: {
      geral:   'Confortável para viagem longa de avião',
      alertas: [],
    },
    ingressos: [],
    alertas: [
      'Voo confirmado: TAP TP51 · LIS→BEL · 11:00→15:30 · Ref YAJZAW',
      'Sair de Amora às 08:00 — Uber/táxi até LIS ~30 min (sem metrô direto)',
      'Check-in online TAP: abre 18/abr às 23:00 · fazer antes de dormir',
      'Aeroporto LIS: 2h de antecedência para voos internacionais',
      'Duty-free: última chance para compras em euros',
    ],
    dicas: [
      'Check-in online no dia anterior economiza tempo no aeroporto',
      'Declare produtos acima do limite de €500 por pessoa',
      'Conversor de euros restantes: trocar antes de embarcar ou guardar para próxima viagem',
    ],
    planoB: [
      { situacao: 'Se o voo atrasar ou cancelar', alternativa: 'Acionar seguro viagem imediatamente; TAP/companhia obrigada a realçar ou reembolsar' },
    ],
    restaurantes: [
      { nome: 'Café do aeroporto', tipo: 'Café rápido', preco: '€€', nota: 'Último pastel de nata antes de embarcar!', endereco: 'Aeroporto Humberto Delgado, Lisboa', reserva: false },
    ],
    transporte: {
      descricao: 'Amora → Aeroporto LIS',
      opcoes: ['Uber/Bolt: Amora → Aeroporto LIS ~€25–35 (recomendado)', 'Táxi: ~€35–45 com bagagem', 'Fertagus: Corroios → Oriente + Metro até Aeroporto (mais lento)'],
    },
    lat: 38.7757, lng: -9.1359, zoom: 13,
    pontos: [
      { nome: 'Casa da Vitória — Amora (saída)', lat: 38.6220, lng: -9.0992, tipo: 'hotel' },
      { nome: 'Aeroporto de Lisboa (LIS)', lat: 38.7757, lng: -9.1359, tipo: 'metro' },
    ],
  },
];

// ── CIDADES ──────────────────────────────────────────────────

const CIDADES = {

  'lisboa-ida': {
    nome: 'Lisboa',
    pais: 'Portugal',
    diasNaViagem: [1, 2],
    cor: '#e67e22',
    dresscode: {
      geral:    'Casual confortável — abril: 12–18°C, levar casaco leve para noites',
      igrejas:  'Ombros e joelhos cobertos — lenço no pescoço como opção',
      praias:   'Não há praia no roteiro de Lisboa, mas Cascais fica a 40 min',
    },
    emergencias: {
      policia:      '112',
      ambulancia:   '112',
      hospital:     'Hospital de Santa Maria: +351 217 805 000',
      consuladoBR:  'Consulado Geral do Brasil em Lisboa: +351 213 248 550',
    },
    transporte: {
      metro:  'Metro Lisboa: 4 linhas (Azul, Amarela, Verde, Vermelha) — €1,75/viagem ou Zapping',
      onibus: 'Carris: ônibus e trams — mesmo sistema de bilhete do metrô',
      taxi:   'Táxi: bandeirada €3,25 + €0,47/km | Uber/Bolt disponíveis',
      app:    'Moovit, Uber, Bolt',
    },
    dinheiro: {
      moeda:               'EUR (€)',
      gorjetaRestaurante:  '5–10% (opcional mas apreciada)',
      atm:                 'Multibanco: melhor taxa de câmbio. Evitar Euronet (taxa alta)',
    },
    idioma: {
      principal:    'Português',
      frasesUteis: [
        'Obrigado/a — thank you',
        'Por favor — please',
        'Onde fica...? — Where is...?',
        'Quanto custa? — How much?',
        'Faz favor / Desculpe — Excuse me',
      ],
    },
    wifi:      'WiFi gratuito em cafés, aeroporto e metrô. eSIM/chip europeu recomendado',
    seguranca: 'Lisboa relativamente segura. Cuidado com carteiristas em trams (especialmente 28), Alfama e Baixa turística',
  },

  'madrid': {
    nome: 'Madrid',
    pais: 'Espanha',
    diasNaViagem: [2, 3, 4, 5],
    cor: '#c0392b',
    dresscode: {
      geral:   'Casual — Madrid é cosmopolita; jantares podem pedir "smart casual"',
      igrejas: 'Ombros e joelhos cobertos',
      praias:  'Sem praia em Madrid',
    },
    emergencias: {
      policia:      '091 (Policia Nacional) / 112',
      ambulancia:   '112',
      hospital:     'Hospital Gregorio Marañón: +34 915 868 000',
      consuladoBR:  'Consulado Geral do Brasil em Madrid: +34 917 008 900',
    },
    transporte: {
      metro:  'Metro Madrid: 13 linhas — bilhete único €1,50–€2 zona A | Metrobús 10 viagens ~€12,20',
      onibus: 'EMT: ônibus municipais — mesmo bilhete do metrô',
      taxi:   'Táxi: bandeirada €2,40–€3 + tarifa por km | Cabify, Uber disponíveis',
      app:    'Citymapper, Uber, Cabify, BlaBlaCar',
    },
    dinheiro: {
      moeda:               'EUR (€)',
      gorjetaRestaurante:  '5–10% (opcional)',
      atm:                 'CaixaBank sem taxa para cartões Visa/MC internacionais',
    },
    idioma: {
      principal:    'Espanhol (Castellano)',
      frasesUteis: [
        'Gracias — obrigado',
        'Por favor — por favor',
        '¿Dónde está...? — Onde fica...?',
        '¿Cuánto cuesta? — Quanto custa?',
        'Disculpe — com licença',
        'La cuenta, por favor — a conta, por favor',
      ],
    },
    wifi:      'WiFi em cafés, aeroporto e metrô. Chip Movistar/Vodafone ou eSIM',
    seguranca: 'Madrid muito segura para turistas. Cuidado com carteiristas no metrô e em Sol/Gran Vía',
  },

  'roma': {
    nome: 'Roma',
    pais: 'Itália',
    diasNaViagem: [5, 6, 7, 8],
    cor: '#8e44ad',
    dresscode: {
      geral:    'Casual elegante — Roma é formal; evitar chinelo e short em monumentos',
      igrejas:  'OBRIGATÓRIO: ombros E joelhos cobertos — sem exceções. Levar echarpe',
      praias:   'Sem praia no roteiro de Roma',
    },
    emergencias: {
      policia:      '113 (Polizia) / 112 (Carabinieri)',
      ambulancia:   '118',
      hospital:     'Policlinico Gemelli: +39 06 30151',
      consuladoBR:  'Consulado Geral do Brasil em Roma: +39 06 4437291',
    },
    transporte: {
      metro:  'Metro Roma: Linha A e B — bilhete €1,50 por 100 min | passe 48h €7',
      onibus: 'ATAC: ônibus e trams — mesmo bilhete do metrô',
      taxi:   'Táxi: tarifa fixa FCO→centro €50 | Uber disponível (mais caro que metrô)',
      app:    'Moovit, Uber, itTaxi',
    },
    dinheiro: {
      moeda:               'EUR (€)',
      gorjetaRestaurante:  '10% (coperto ~€2–3/pessoa já cobrado)',
      atm:                 'ATM Intesa Sanpaolo ou UniCredit — taxa menor',
    },
    idioma: {
      principal:    'Italiano',
      frasesUteis: [
        'Grazie — obrigado',
        'Per favore / Prego — por favor',
        'Dov\'è...? — Onde fica...?',
        'Quanto costa? — Quanto custa?',
        'Scusi / Permesso — com licença',
        'Il conto, per favore — a conta, por favor',
        'Un gelato, per favore — um sorvete, por favor',
      ],
    },
    wifi:      'WiFi em cafés e aeroporto. TIM/WindTre: melhores coberturas na Itália',
    seguranca: 'Roma: cuidado com batedor de carteiras em locais turísticos, metrô, Trastevere à noite. Evitar comprar de vendedores ambulantes no Coliseu',
  },

  'florenca': {
    nome: 'Florença',
    pais: 'Itália',
    diasNaViagem: [8, 9, 10],
    cor: '#27ae60',
    dresscode: {
      geral:    'Casual elegante — Florença é berço da moda italiana',
      igrejas:  'Ombros e joelhos cobertos (guarda-roupas gratuito no Duomo)',
      praias:   'Sem praia',
    },
    emergencias: {
      policia:      '113 / 112',
      ambulancia:   '118',
      hospital:     'Ospedale Careggi: +39 055 7947111',
      consuladoBR:  'Consulado Geral do Brasil em Florença: +39 055 2396985',
    },
    transporte: {
      metro:  'Florença não tem metrô — usar tram T1/T2 ou ônibus ATAF',
      onibus: 'ATAF: ônibus urbano — bilhete €1,50/90min',
      taxi:   'Táxi: paradas fixas (não pegar na rua) | Uber disponível',
      app:    'Moovit, Uber',
    },
    dinheiro: {
      moeda:               'EUR (€)',
      gorjetaRestaurante:  '10% (coperto ~€2/pessoa)',
      atm:                 'Intesa Sanpaolo na região central',
    },
    idioma: {
      principal:    'Italiano (toscano)',
      frasesUteis: [
        'Grazie mille — muito obrigado',
        'Vorrei... — eu gostaria de...',
        'Dov\'è il Duomo? — onde fica o Duomo?',
      ],
    },
    wifi:      'WiFi em cafés; centro histórico tem WiFi público (Rete Civica Firenze)',
    seguranca: 'Florença bastante segura. Cuidado com carteiristas perto dos Uffizi e mercado San Lorenzo',
  },

  'veneza': {
    nome: 'Veneza',
    pais: 'Itália',
    diasNaViagem: [10, 11],
    cor: '#2980b9',
    dresscode: {
      geral:    'Confortável — muito calor e umidade. Sapatos fechados antiderrapantes',
      igrejas:  'Ombros e joelhos cobertos — incluindo Basílica San Marco',
      praias:   'Praia do Lido: acessível de vaporetto',
    },
    emergencias: {
      policia:      '113 / 112',
      ambulancia:   '118 (barco-ambulância)',
      hospital:     'Ospedale Civile SS. Giovanni e Paolo: +39 041 5294111',
      consuladoBR:  'Consulado Geral do Brasil em Milão (competência): +39 02 2905 1996',
    },
    transporte: {
      metro:  'Veneza não tem metrô — vaporetto (barco) é o transporte público',
      onibus: 'Vaporetto ACTV: linha 1 (lenta, pelo canal) e linha 2 (rápida)',
      taxi:   'Taxi aquático: ~€80 do aeroporto ao centro',
      app:    'AVM Venezia, Uber (limitado)',
    },
    dinheiro: {
      moeda:               'EUR (€)',
      gorjetaRestaurante:  '10% (coperto incluído)',
      atm:                 'ATM na área de Santa Lucia — taxas similares às outras cidades',
    },
    idioma: {
      principal:    'Italiano (veneziano)',
      frasesUteis: [
        'Calle = rua | Campo = praça | Fondamenta = margem de canal',
        'Acqua alta — cheia ocasional, verificar app Venezia Unica',
      ],
    },
    wifi:      'WiFi em cafés; Venezia Unica WiFi gratuito em pontos públicos',
    seguranca: 'Veneza muito segura. Preços altíssimos para turistas — pesquisar restaurantes antes. Evitar áreas imediatamente ao redor da Piazza San Marco para comer',
  },

  'milao': {
    nome: 'Milão',
    pais: 'Itália',
    diasNaViagem: [11, 12],
    cor: '#16a085',
    dresscode: {
      geral:    'Smart casual a elegante — Milão é capital mundial da moda',
      igrejas:  'Ombros e joelhos cobertos (especialmente Duomo)',
      praias:   'Sem praia',
    },
    emergencias: {
      policia:      '113 / 112',
      ambulancia:   '118',
      hospital:     'Policlinico di Milano: +39 02 55031',
      consuladoBR:  'Consulado Geral do Brasil em Milão: +39 02 2905 1996',
    },
    transporte: {
      metro:  'ATM Metro: 4 linhas (M1 vermelho, M2 verde, M3 amarelo, M4 azul) — €2,20/viagem',
      onibus: 'ATM: ônibus e trams — mesmo bilhete do metrô',
      taxi:   'Radiotaxi Milano: +39 02 8585 | Uber disponível',
      app:    'Citymapper, Uber, ATM Milano',
    },
    dinheiro: {
      moeda:               'EUR (€)',
      gorjetaRestaurante:  '10% (coperto ~€2–3/pessoa)',
      atm:                 'Banca Intesa nos arredores do centro',
    },
    idioma: {
      principal:    'Italiano (milanese)',
      frasesUteis: [
        'Malpensa Express: Cadorna → Aeroporto MXP (€13, 50 min)',
        'Aeroporto Linate (LIN): M4 Azul direto ao aeroporto (€1,50)',
      ],
    },
    wifi:      'WiFi em cafés e shoppings; aeroporto com WiFi gratuito',
    seguranca: 'Milão segura para turistas. Cuidado no metrô e Galleria Vittorio Emanuele II com carteiristas',
  },

  'lisboa-volta': {
    nome: 'Lisboa (volta)',
    pais: 'Portugal',
    diasNaViagem: [12, 13],
    cor: '#d35400',
    dresscode: {
      geral:    'Casual confortável — últimas horas europeias',
      igrejas:  'Ombros e joelhos cobertos',
      praias:   'Sem praia no roteiro',
    },
    emergencias: {
      policia:      '112',
      ambulancia:   '112',
      hospital:     'Hospital de Santa Maria: +351 217 805 000',
      consuladoBR:  'Consulado Geral do Brasil em Lisboa: +351 213 248 550',
    },
    transporte: {
      metro:  'Metro Lisboa: Linha Vermelha direta ao aeroporto',
      onibus: 'Carris: trams e ônibus',
      taxi:   'Táxi fixo: aeroporto → centro ~€20 | Uber/Bolt disponíveis',
      app:    'Moovit, Uber, Bolt',
    },
    dinheiro: {
      moeda:               'EUR (€)',
      gorjetaRestaurante:  '5–10%',
      atm:                 'Multibanco para últimas retiradas',
    },
    idioma: {
      principal:    'Português',
      frasesUteis: [],
    },
    wifi:      'WiFi no aeroporto gratuito',
    seguranca: 'Lisboa: mesmos cuidados do início da viagem',
  },
};

// ── ROTAS ─────────────────────────────────────────────────────
// Dados de rota por dia para o painel de transporte do mapa
// ape.obs sem ape.tempo = impraticável (sem botão Traçar)
// null = modo indisponível ou sem sentido neste trecho

const ROTAS = {
  1: [
    {
      de:    { nome: 'Aeroporto de Lisboa (LIS)', lat: 38.7757, lng: -9.1359 },
      para:  { nome: 'Baixa-Chiado (centro Lisboa)', lat: 38.7110, lng: -9.1422 },
      ape:   { obs: 'Não recomendado com bagagem (7,5 km)' },
      metro: { tempo: '25 min', preco: '€1,75 + cartão Zapping', instrucoes: 'Linha Vermelha: Aeroporto → Alameda (~6 estações)' },
      taxi:  { tempo: '20 min', preco: '€20–25', instrucoes: 'Uber/Bolt disponíveis na saída do aeroporto' },
    },
  ],
  2: [
    {
      de:    { nome: 'Aeroporto Madrid (MAD)', lat: 40.4720, lng: -3.5626 },
      para:  { nome: 'Hostal Fuentesol (Victoria 2, Sol)', lat: 40.4158, lng: -3.7029 },
      ape:   null,
      metro: { tempo: '35 min', preco: '€5,00', instrucoes: 'L8 Rosa: Aeropuerto → Nuevos Ministerios → L1: Nuevos Min. → Sol' },
      taxi:  { tempo: '20 min', preco: '€30–45', instrucoes: 'Uber/Cabify (suplemento aeroporto incluído)' },
    },
    {
      de:    { nome: 'Hostal Fuentesol (Victoria 2, Sol)', lat: 40.4158, lng: -3.7029 },
      para:  { nome: 'Puerta del Sol', lat: 40.4169, lng: -3.7035 },
      ape:   { tempo: '2 min', distancia: '150 m', preco: '€0', obs: 'Hostal fica a 150m da Puerta del Sol' },
      metro: null,
      taxi:  null,
    },
  ],
  3: [
    {
      de:    { nome: 'Hostal Fuentesol (Victoria 2, Sol)', lat: 40.4158, lng: -3.7029 },
      para:  { nome: 'Museu do Prado', lat: 40.4138, lng: -3.6921 },
      ape:   { tempo: '18 min', distancia: '1,5 km', preco: '€0', obs: null },
      metro: { tempo: '8 min', preco: '€1,50', instrucoes: 'L1 Azul: Sol → Atocha (2 paradas)' },
      taxi:  { tempo: '8 min', preco: '€6–9', instrucoes: 'Uber/Cabify: Sol → Prado' },
    },
  ],
  4: [
    {
      de:    { nome: 'Hostal Fuentesol (Victoria 2, Sol)', lat: 40.4158, lng: -3.7029 },
      para:  { nome: 'Palácio Real', lat: 40.4179, lng: -3.7143 },
      ape:   { tempo: '15 min', distancia: '1,2 km', preco: '€0', obs: null },
      metro: { tempo: '5 min', preco: '€1,50', instrucoes: 'L1 Azul: Sol → Ópera (1 parada) + 5 min a pé' },
      taxi:  { tempo: '8 min', preco: '€6–9', instrucoes: 'Uber/Cabify: Sol → Palácio Real' },
    },
  ],
  5: [
    {
      de:    { nome: 'Roma Fiumicino (FCO)', lat: 41.7999, lng: 12.2462 },
      para:  { nome: 'Roma Termini', lat: 41.9004, lng: 12.5011 },
      ape:   null,
      metro: { tempo: '32 min', preco: '€14/pessoa', instrucoes: 'Leonardo Express: FCO → Termini (saída a cada 30 min)' },
      taxi:  { tempo: '45 min', preco: '€50 (tarifa fixa)', instrucoes: 'Táxi branco oficial — tarifa fixa FCO → centro' },
    },
    {
      de:    { nome: 'Roma Beauty Palace', lat: 41.9035, lng: 12.5018 },
      para:  { nome: 'Fontana di Trevi', lat: 41.9009, lng: 12.4833 },
      ape:   { tempo: '22 min', distancia: '1,8 km', preco: '€0', obs: 'Caminhada pelo centro histórico' },
      metro: null,
      taxi:  { tempo: '8 min', preco: '€7–10', instrucoes: 'Uber/itTaxi — curta distância, pé é melhor' },
    },
  ],
  6: [
    {
      de:    { nome: 'Roma Beauty Palace', lat: 41.9035, lng: 12.5018 },
      para:  { nome: 'Coliseu', lat: 41.8902, lng: 12.4922 },
      ape:   { tempo: '18 min', distancia: '1,5 km', preco: '€0', obs: null },
      metro: { tempo: '5 min', preco: '€1,50', instrucoes: 'Metro B: Termini → Colosseo (2 paradas)' },
      taxi:  { tempo: '8 min', preco: '€7–10', instrucoes: 'Uber/itTaxi: Beauty Palace → Coliseu' },
    },
  ],
  7: [
    {
      de:    { nome: 'Roma Beauty Palace', lat: 41.9035, lng: 12.5018 },
      para:  { nome: 'Museus Vaticanos', lat: 41.9065, lng: 12.4536 },
      ape:   { tempo: '42 min', distancia: '3,5 km', preco: '€0', obs: 'Atravessa o centro histórico de Roma' },
      metro: { tempo: '18 min', preco: '€1,50', instrucoes: 'Metro A: Termini → Ottaviano (5 paradas) + 5 min a pé' },
      taxi:  { tempo: '15 min', preco: '€12–16', instrucoes: 'Uber/itTaxi: Beauty Palace → Vaticano' },
    },
  ],
  8: [
    {
      de:    { nome: 'Firenze Santa Maria Novella (SMN)', lat: 43.7757, lng: 11.2480 },
      para:  { nome: 'Duomo (Santa Maria del Fiore)', lat: 43.7731, lng: 11.2560 },
      ape:   { tempo: '12 min', distancia: '0,9 km', preco: '€0', obs: 'Caminhada direta pelo centro histórico' },
      metro: null,
      taxi:  { tempo: '5 min', preco: '€8–10', instrucoes: 'Táxi parada fixa / Uber — curta distância, pé é melhor' },
    },
  ],
  9: [
    {
      de:    { nome: 'Hotel (Florença — centro)', lat: 43.7750, lng: 11.2545 },
      para:  { nome: 'Galeria dos Uffizi', lat: 43.7678, lng: 11.2553 },
      ape:   { tempo: '10 min', distancia: '0,8 km', preco: '€0', obs: null },
      metro: null,
      taxi:  { tempo: '5 min', preco: '€7–9', instrucoes: 'Táxi parada fixa / Uber' },
    },
    {
      de:    { nome: 'Galeria dos Uffizi', lat: 43.7678, lng: 11.2553 },
      para:  { nome: 'Piazzale Michelangelo', lat: 43.7629, lng: 11.2654 },
      ape:   { tempo: '25 min', distancia: '1,8 km', preco: '€0', obs: 'Subida com vista do Arno — recomendado!' },
      metro: { tempo: '20 min', preco: '€1,50', instrucoes: 'Bus ATAF 12 ou 13: Uffizi → Piazzale Michelangelo' },
      taxi:  { tempo: '10 min', preco: '€10–13', instrucoes: 'Táxi parada fixa / Uber' },
    },
  ],
  10: [
    {
      de:    { nome: 'Venezia Santa Lucia (estação)', lat: 45.4413, lng: 12.3211 },
      para:  { nome: 'Piazza San Marco', lat: 45.4341, lng: 12.3388 },
      ape:   { tempo: '30 min', distancia: '1,8 km', preco: '€0', obs: 'Caminhada por calli e pontes — a experiência veneziana!' },
      metro: { tempo: '40 min', preco: '€9 ou €25 (passe 24h)', instrucoes: 'Vaporetto L1: Santa Lucia → San Marco (Canal Grande completo)' },
      taxi:  { tempo: '20 min', preco: '€60–80', instrucoes: 'Taxi aquático — caro mas espetacular como experiência única' },
    },
  ],
  11: [
    {
      de:    { nome: 'Milano Centrale (estação)', lat: 45.4855, lng: 9.2057 },
      para:  { nome: 'Duomo di Milano', lat: 45.4654, lng: 9.1859 },
      ape:   { tempo: '30 min', distancia: '2,4 km', preco: '€0', obs: null },
      metro: { tempo: '8 min', preco: '€2,20', instrucoes: 'M3 Gialla: Centrale FS → Duomo (3 paradas)' },
      taxi:  { tempo: '12 min', preco: '€12–16', instrucoes: 'Uber / Radiotaxi: Centrale → Duomo' },
    },
  ],
  12: [
    {
      de:    { nome: 'Hotel (Lisboa — 2ª estadia)', lat: 38.7200, lng: -9.1390 },
      para:  { nome: 'Torre de Belém', lat: 38.6916, lng: -9.2160 },
      ape:   { obs: 'Não recomendado — 7,5 km ao longo do rio' },
      metro: { tempo: '30 min', preco: '€1,75', instrucoes: 'Tram 15E: Praça da Figueira → Belém (~25 min)' },
      taxi:  { tempo: '20 min', preco: '€10–15', instrucoes: 'Uber/Bolt: hotel → Belém' },
    },
  ],
  13: [
    {
      de:    { nome: 'Hotel (Lisboa — 2ª estadia)', lat: 38.7200, lng: -9.1390 },
      para:  { nome: 'Aeroporto de Lisboa (LIS)', lat: 38.7757, lng: -9.1359 },
      ape:   null,
      metro: { tempo: '25 min', preco: '€1,75', instrucoes: 'Metro Linha Vermelha: Alameda → Aeroporto (~6 estações)' },
      taxi:  { tempo: '20 min', preco: '€15–20', instrucoes: 'Uber/Bolt com bagagem — mais confortável' },
    },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// FINANCEIRO — orçamento, já pago e todas as reservas
// ─────────────────────────────────────────────────────────────────────────────
const FINANCEIRO = {
  cambio: 6.07,

  // Despesas pré-viagem confirmadas
  jaPagei: [
    { descricao: 'Voo LIS→MAD TAP TP1010 (3 adultos)',             data: '—',         valor_eur: 275.88, valor_brl: 1644, cartao: 'Mastercard *0330', ref: 'YDYXDH',      status: 'PAGO'    },
    { descricao: 'Hostal Fuentesol Madrid — Quarto Triplo (3n)',     data: 'no check-in',valor_eur: 497.00, valor_brl: 3009, cartao: 'Booking.com',      ref: '5411031678', status: 'PENDENTE'},
    { descricao: 'Hotel Roma Beauty Palace (3 noites)',             data: '—',         valor_eur: 375.30, valor_brl: 2272, cartao: 'Booking.com',      ref: '6549088429', status: 'PAGO'    },
    { descricao: 'Taxa municipal Roma (pagar na propriedade)',      data: '12–15/abr', valor_eur:  45.00, valor_brl:  273, cartao: 'Dinheiro/cartão',  ref: '—',          status: 'PENDENTE'},
  ],

  // Orçamento diário — 13 dias (3 adultos)
  orcamentoDiario: [
    { data: '08/abr', cidade: 'Lisboa',                       pais: 'Portugal',  pernoite: 'Lisboa',  eur_est: 120, brl_est:  728, ancoras: 'Chegada + Baixa leve',                  plano_b: 'Descanso no hotel',          bg: 'DEEAF1' },
    { data: '09/abr', cidade: 'Lisboa → Madrid',              pais: 'PT / ES',   pernoite: 'Madrid',  eur_est: 160, brl_est:  971, ancoras: 'Voo LIS-MAD + check-in',                plano_b: 'Passeio noturno leve',        bg: 'FCE4D6' },
    { data: '10/abr', cidade: 'Madrid',                       pais: 'Espanha',   pernoite: 'Madrid',  eur_est: 280, brl_est: 1700, ancoras: 'Palacio Real + Prado + Flamenco',       plano_b: 'Prado extra + shopping',      bg: 'FCE4D6' },
    { data: '11/abr', cidade: 'Madrid',                       pais: 'Espanha',   pernoite: 'Madrid',  eur_est: 140, brl_est:  850, ancoras: 'Retiro + Reina Sofia + Debod',          plano_b: 'Reina Sofia + Matadero',      bg: 'FCE4D6' },
    { data: '12/abr', cidade: 'Madrid → Roma',                pais: 'ES / IT',   pernoite: 'Roma',    eur_est: 210, brl_est: 1275, ancoras: 'Voo MAD-FCO + Trastevere',              plano_b: 'Jantar perto do hotel',       bg: 'FCE4D6' },
    { data: '13/abr', cidade: 'Roma',                         pais: 'Itália',    pernoite: 'Roma',    eur_est: 300, brl_est: 1821, ancoras: 'Coliseu/Foro guiado x3',               plano_b: 'Museus Capitolinos',          bg: 'FCE4D6' },
    { data: '14/abr', cidade: 'Roma',                         pais: 'Itália',    pernoite: 'Roma',    eur_est: 310, brl_est: 1882, ancoras: 'Vaticano guiado x3',                   plano_b: 'Doria Pamphilj',              bg: 'FCE4D6' },
    { data: '15/abr', cidade: 'Roma → Florença',              pais: 'Itália',    pernoite: 'Florença',eur_est: 190, brl_est: 1153, ancoras: 'Trem x3 + Duomo',                      plano_b: 'Jantar próximo',              bg: 'E2EFDA' },
    { data: '16/abr', cidade: 'Florença → Veneza',             pais: 'Itália',    pernoite: 'Veneza',  eur_est: 230, brl_est: 1396, ancoras: 'Uffizi Civitatis + trem → Veneza',     plano_b: 'Palazzo Vecchio se sobrar',   bg: 'D6E4F0' },
    { data: '17/abr', cidade: 'Veneza',                       pais: 'Itália',    pernoite: 'Veneza',  eur_est: 300, brl_est: 1821, ancoras: 'San Marco + Palazzo Ducale + vaporetto',plano_b: 'Murano/Burano de vaporetto',  bg: 'D6E4F0' },
    { data: '18/abr', cidade: 'Veneza → Milão → Lisboa',      pais: 'IT / PT',   pernoite: 'Lisboa',  eur_est: 120, brl_est:  728, ancoras: 'Trem VCE→MIL + Malpensa + voo TP827',  plano_b: 'Trem mais cedo se preciso',   bg: 'EDEDED' },
    { data: '19/abr', cidade: 'Lisboa',                       pais: 'Portugal',  pernoite: 'Lisboa',  eur_est: 170, brl_est: 1032, ancoras: 'Belém + Alfama/fado',                  plano_b: 'Museu Azulejo',               bg: 'DEEAF1' },
    { data: '20/abr', cidade: 'Lisboa (saída 11:00)',          pais: 'Portugal',  pernoite: '—',       eur_est:  35, brl_est:  212, ancoras: 'Voo retorno',                          plano_b: 'VTC antecipado',              bg: 'F2F2F2' },
  ],

  // Orçamento por cidade (para SUMIF na aba Gastos do FINANCEIRO.xlsx)
  orcamentoPorCidade: [
    { cidade: 'Lisboa',   eur_est: 490 },
    { cidade: 'Madrid',   eur_est: 620 },
    { cidade: 'Roma',     eur_est: 820 },
    { cidade: 'Florenca', eur_est: 420 },
    { cidade: 'Veneza',   eur_est: 150 },
    { cidade: 'Verona',   eur_est:  60 },
    { cidade: 'Milao',    eur_est: 480 },
  ],

  // Todas as reservas (pagas + pendentes) para tabela de status
  todasReservas: [
    // ── VOOS ──
    { tipo: 'Voo',        item: 'TAP TP48 BEL → LIS (c/ volta TP51)',         data: '07/abr 23:55', valor: 'R$14.864,94 (3p)', status: 'PAGO',    codigo: 'YAJZAW',              obs: 'Direto 7h50. Inclui TP51 retorno 20/abr'                    },
    { tipo: 'Voo',        item: 'TAP TP1010 LIS → MAD',                       data: '09/abr 07:45', valor: '€275,88 (3p)',     status: 'PAGO',    codigo: 'YDYXDH',              obs: 'Direto 1h20. Mala porão + Fast Track. Mastercard *0330'     },
    { tipo: 'Voo',        item: 'Air Europa UX1043 MAD → FCO',                 data: '12/abr 07:05', valor: 'R$2.850,18 (3p)', status: 'PAGO',    codigo: '8KO82L · PIN 2648',   obs: 'Direto 2h25. Bagagem 10kg mão + 23kg despachada'            },
    { tipo: 'Voo',        item: 'TAP TP827 MXP → LIS',                        data: '18/abr 20:00', valor: '€352,17 (3p)',     status: 'PAGO',    codigo: 'YEE3HH',              obs: 'Direto 3h. Aeroporto Malpensa (MXP). check-in abre 17/abr'  },
    { tipo: 'Voo',        item: 'TAP TP51 LIS → BEL',                         data: '20/abr 11:00', valor: '(incl. YAJZAW)',   status: 'PAGO',    codigo: 'YAJZAW',              obs: 'Direto 8h30. Sair Amora 08:00. Mesmo booking TP48'          },
    // ── TRENS (pendentes) ──
    { tipo: 'Trem AV',    item: 'Roma Termini → Firenze SMN',                  data: '15/abr ~08:30',valor: '—',               status: 'PENDENTE',codigo: '—',                   obs: 'Trenitalia/Italo — comprar 30+ dias antes'                  },
    { tipo: 'Trem AV',    item: 'Firenze SMN → Venezia S. Lucia',              data: '16/abr noite', valor: '—',               status: 'PENDENTE',codigo: '—',                   obs: 'Saída após Uffizi (tarde 16/abr). Assento reservado.'        },
    { tipo: 'Trem AV',    item: 'Venezia S. Lucia → Milano Centrale',          data: '18/abr ~13:30',valor: '—',               status: 'PENDENTE',codigo: '—',                   obs: 'Chegar Milano ~16:00 → Malpensa Express 16:15 → MXP'        },
    // ── HOSPEDAGEM ──
    { tipo: 'Hospedagem', item: 'Lisboa 1ª noite — Casa da Vitória (irmã)',    data: '08/abr',       valor: 'Grátis',          status: 'PAGO',    codigo: '—',                   obs: 'Praça António José de Almeida 2, 1 Dto, 2845-343 Amora'     },
    { tipo: 'Hospedagem', item: 'Hostal Fuentesol Madrid — Quarto Triplo',     data: '09–12/abr',    valor: '€497 / R$3.009',  status: 'PENDENTE',codigo: '5411031678 · PIN 1204',obs: 'Pagar no check-in (12:30) | Victoria 2, Sol'                },
    { tipo: 'Hospedagem', item: 'Roma Beauty Palace — 3 noites',               data: '12–15/abr',    valor: '€375,30+€45 taxa',status: 'PAGO',    codigo: '6549088429 · PIN 4156',obs: 'Chegar ANTES 23:30! | Taxa municipal pagar no hotel'        },
    { tipo: 'Hospedagem', item: 'B&B Dante Alighieri Florença — 1 noite',      data: '15–16/abr',    valor: '€198 (€180+€18)', status: 'PAGO',    codigo: '5785284108 · PIN 4246',obs: 'check-in 14:00–21:00 | check-out 08:00–11:00'               },
    { tipo: 'Hospedagem', item: 'Il giardino di Anna Veneza — 2 noites',       data: '16–18/abr',    valor: '€392 (€360+€32)', status: 'PAGO',    codigo: '6553218442 · PIN 6321',obs: 'check-in 15:00–23:00 | check-out 08:00–10:00'               },
    { tipo: 'Hospedagem', item: 'Lisboa 2ª estadia — Casa da Vitória (irmã)',  data: '19–20/abr',    valor: 'Grátis',          status: 'PAGO',    codigo: '—',                   obs: 'Sair Amora 08:00 dia 20 (voo 11:00)'                        },
    // ── INGRESSOS CONFIRMADOS ──
    { tipo: 'Ingresso',   item: 'Free tour noturno Roma (Civitatis)',           data: '12/abr 18:00', valor: 'Grátis+gorjeta',  status: 'PAGO',    codigo: 'A37333584',           obs: 'Piazza del Popolo | guia espanhol | 2h → Piazza Navona'     },
    { tipo: 'Ingresso',   item: 'Vaticano + Sistina — tour guiado (Civitatis)',data: '13/abr 08:00', valor: 'R$2.111,34 (3p)', status: 'PAGO',    codigo: 'A37333585',           obs: 'Via Vespasiano 26/28 | guia português | canc. até 12/abr'   },
    { tipo: 'Ingresso',   item: 'Coliseu + Porta Gladiador (Civitatis)',        data: '14/abr 08:30', valor: 'R$1.917,63 (3p)', status: 'PAGO',    codigo: 'A37333587',           obs: 'Via dei Fori Imperiali 1 | NÃO reembolsável | nominativo'   },
    { tipo: 'Ingresso',   item: 'Free tour igrejas barrocas Roma (Civitatis)', data: '14/abr 16:00', valor: 'Grátis+€1,50 rg', status: 'PAGO',    codigo: 'A37333589',           obs: 'Piazza de Sant\'Agostino | guia espanhol'                   },
    { tipo: 'Ingresso',   item: 'Uffizi tour guiado (Civitatis)',               data: '16/abr 10:00', valor: 'R$1.294,80 (3p)', status: 'PAGO',    codigo: 'A37377455',           obs: 'Estátua Nicola Pisano, Piazzale degli Uffizi 6 | mín. 4p'   },
    // ── INGRESSOS PENDENTES ──
    { tipo: 'Ingresso',   item: 'Palácio Real Madrid',                         data: '10/abr 09:30', valor: '€45 (3p)',        status: 'PENDENTE',codigo: '—',                   obs: 'patrimonionacional.es'                                      },
    { tipo: 'Ingresso',   item: 'Museu do Prado',                              data: '10/abr 16:00', valor: '€45 (3p)',        status: 'PENDENTE',codigo: '—',                   obs: 'museodelprado.es'                                           },
    { tipo: 'Ingresso',   item: 'Flamenco Cardamomo (combo tapas)',             data: '10/abr 21:00', valor: '€195 (3p)',       status: 'PENDENTE',codigo: '—',                   obs: 'civitatis.com — esgota rápido!'                             },
    { tipo: 'Ingresso',   item: 'Museu Reina Sofia (Guernica)',                 data: '11/abr 11:00', valor: '€36 (3p)',        status: 'PENDENTE',codigo: '—',                   obs: 'museoreinasofia.es'                                         },
    { tipo: 'Ingresso',   item: 'Accademia / David (ingresso simples)',         data: '16/abr 14:00', valor: '€51 (3p)',        status: 'PENDENTE',codigo: '—',                   obs: 'galleriaaccademiafirenze.it'                                },
    // ── SEGURO ──
    { tipo: 'Seguro',     item: 'Ciclic 250 VIP — Generali Brasil (3 apólices)',data: '07–20/abr',   valor: 'R$272,62 (3p)',   status: 'PAGO',    codigo: '...544462/463/464',   obs: 'Central 24h: WhatsApp +55 11 5039-9095'                     },
  ],

  // Detalhes estruturados das reservas confirmadas
  reservasConfirmadas: {
    vooLisMad: {
      companhia: 'TAP', voo: 'TP1010',
      data: '09/abr', horario: '07:45 LIS → 10:05 MAD (1h20)',
      ref: 'YDYXDH', valor_eur: 275.88, cartao: 'Mastercard *0330',
      inclui: 'Mala porão + Fast Track',
    },
    madrid: {
      nome:     'Hostal Fuentesol — Quarto Triplo',
      endereco: 'Victoria, 2, 3º izq., Centro, 28012 Madrid, Espanha',
      booking: '5411031678', pin: '1204',
      checkin:  'qui 09/abr — a partir de 12:30 (informar horário de chegada com antecedência)',
      checkout: 'dom 12/abr — até 11:00 (sair ~06:00 para voo MAD–FCO)',
      telefone: '+34 915 21 66 74',
      preco:    'EUR 497 / R$ 3.009 (3 noites — pagar no check-in)',
      cancelamento_ate: '06/abr/2026 23:59',
    },
    roma: {
      nome:     'Hotel Beauty Palace - Vertex Group',
      endereco: 'Via Principe Amedeo 79, Estação Termini, 00185 Roma',
      booking: '6549088429', pin: '4156',
      checkin:  'dom 12/abr — 14:00 a 23:30 (CHEGAR ANTES DAS 23:30!)',
      checkout: 'qua 15/abr — 05:00 a 10:00 (sair ~08:00 para trem AV)',
      telefone: '+39 329 222 4441',
      preco:    'EUR 375,30 pago + EUR 45 taxa municipal = EUR 420,30 total',
      taxa_municipal: 'EUR 45 (€5 p.p./noite × 3 pessoas × 3 noites)',
    },
    florenca: {
      nome:     'B&B Dante Alighieri',
      endereco: 'Piazza della Repubblica 3, 50123 Firenze',
      booking: '5785284108', pin: '4246',
      checkin:  'qua 15/abr — 14:00 a 21:00',
      checkout: 'qui 16/abr — 08:00 a 11:00 (guardar bagagem até trem → Veneza)',
      preco:    'EUR 198 (EUR 180 + EUR 18 taxa municipal)',
      cancelamento_ate: '11/abr/2026',
    },
    veneza: {
      nome:     'Il giardino di Anna',
      endereco: 'Calle de la Misericordia 386, Cannaregio, 30121 Venezia',
      booking: '6553218442', pin: '6321',
      checkin:  'qui 16/abr — 15:00 a 23:00 (chegada estimada ~21:00)',
      checkout: 'sab 18/abr — 08:00 a 10:00 (sair ~09:00 → estação S. Lucia)',
      preco:    'EUR 392 (EUR 360 + EUR 32 taxa municipal)',
      cancelamento_ate: '01/abr/2026',
    },
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// CHECKLISTS — documentos, mala, compras abertas, pré-viagem
// ─────────────────────────────────────────────────────────────────────────────
const CHECKLISTS = {

  // ── ABA 1: Documentos ──────────────────────────────────────────────────────
  documentos: [
    {
      secao: 'PASSAPORTE',
      items: [
        { item: 'Passaporte válido (vencimento >= 20/out/2026)',          prazo: 'Verificar agora — renovação leva semanas',   resp: 'Todos' },
        { item: 'Foto do passaporte salva no celular (offline)',           prazo: 'Antes de viajar',                            resp: 'Todos' },
        { item: 'Cópia impressa do passaporte na mala',                   prazo: 'Na mala (separada do original)',              resp: 'Todos' },
      ],
    },
    {
      secao: 'SEGURO VIAGEM — Ciclic 250 VIP · CONFIRMADO',
      items: [
        { item: 'PDF apólice offline — Maria Dulcilene · apólice 716922801003544462 · R$102,96',  prazo: 'Salvar celular + nuvem antes de embarcar', resp: 'Maria' },
        { item: 'PDF apólice offline — Maiana · apólice 716922801003544463 · R$84,83',            prazo: 'Salvar celular + nuvem antes de embarcar', resp: 'Maiana' },
        { item: 'PDF apólice offline — Matheus · apólice 716922801003544464 · R$84,83',           prazo: 'Salvar celular + nuvem antes de embarcar', resp: 'Matheus' },
        { item: 'Central de emergência 24h salva no celular: WhatsApp +55 11 5039-9095 (Ciclic/Generali)', prazo: 'Salvar contato antes de embarcar', resp: 'Todos' },
      ],
    },
    {
      secao: 'CARTÃO BANCÁRIO',
      items: [
        { item: 'Cartão sem IOF / sem taxa de câmbio para a viagem',      prazo: 'Antes de viajar (Wise, C6, Nomad, etc.)',    resp: 'Todos' },
        { item: 'Habilitar uso internacional + contactless (NFC)',         prazo: 'Antes de viajar — ligar para o banco',       resp: 'Todos' },
        { item: 'Telefone de bloqueio de emergência do banco anotado',    prazo: 'Antes de viajar',                            resp: 'Todos' },
        { item: 'Limite disponível: EUR 497 para pagar Fuentesol no check-in + folga', prazo: 'Verificar dias antes de embarcar', resp: 'Todos' },
      ],
    },
    {
      secao: 'FORMALIDADES MADRID — Fuentesol (Booking #5411031678)',
      bg: 'LARANJA',
      items: [
        { item: 'Informar horário de chegada com antecedência (regra da propriedade)', prazo: 'Antes de 09/abr — via Booking.com ou telefone', resp: 'Todos' },
        { item: 'Confirmação Booking 5411031678 e PIN 1204 salvos offline', prazo: 'Antes de embarcar',                        resp: 'Todos' },
        { item: 'Documento de identidade com foto para check-in',          prazo: 'Ter em mãos na chegada',                    resp: 'Todos' },
        { item: 'Cartão de crédito para pagamento no check-in (€497)',     prazo: 'Verificar limite antes de embarcar',        resp: 'Todos' },
      ],
    },
    {
      secao: 'FORMALIDADES ROMA — Beauty Palace (Booking #6549088429)',
      bg: 'VERDE',
      items: [
        { item: 'Separar EUR 45 em dinheiro/cartão para taxa municipal',  prazo: 'Na chegada (12/abr) — paga na propriedade',  resp: 'Todos' },
        { item: 'Confirmação Booking 6549088429 e PIN 4156 salvos offline',prazo: 'Antes de embarcar',                         resp: 'Todos' },
        { item: 'Planejar chegada antes das 23:30 (sobretaxa EUR 30 após)',prazo: 'Dia 12/abr',                                 resp: 'Todos' },
      ],
    },
    {
      secao: 'COMUNICAR HORÁRIO DE CHEGADA — hospedagens confirmadas',
      bg: 'LARANJA',
      items: [
        { item: 'Fuentesol Madrid — informar chegada ~11:00 (voo TP1010 aterra MAD 10:05 + metro Barajas→Sol ~35 min) · pagar €497 no balcão · check-in a partir 12:30', prazo: 'Enviar até 08/abr via Booking.com mensagem → #5411031678', resp: 'Todos' },
        { item: 'Beauty Palace Roma — informar chegada ~11:00 (voo UX1043 aterra FCO 09:30 + Leonardo Express→Termini ~32 min + taxi/walk)',                            prazo: 'Enviar 2 dias antes (10/abr) via Booking.com → #6549088429', resp: 'Todos' },
        { item: 'B&B Dante Alighieri Florença — check-in 14:00–21:00 · confirmar hora exata após comprar trem Roma→Florença (15/abr)',                                 prazo: 'Enviar 2 dias antes (13/abr) via Booking.com → #5785284108', resp: 'Todos' },
        { item: 'Il giardino di Anna Veneza — check-in 15:00–23:00 · chegada estimada ~19:00–21:00 (Uffizi 10:00 + trem Florença→Veneza noite 16/abr)',                prazo: 'Enviar 2 dias antes (14/abr) via Booking.com → #6553218442', resp: 'Todos' },
        { item: 'MADRID: Táxi gratuito Genius confirmado! Solicitar AGORA em Booking.com → confirmação #5411031678 → "Solicitar agora" no táxi gratuito (MAD→Fuentesol, até 3p, grátis, ~16 min)', prazo: 'Solicitar ANTES do embarque (09/abr)', resp: 'Todos' },
        { item: 'ROMA / FLORENÇA / VENEZA: Perguntar ao comunicar chegada: "Oferecem transfer/táxi gratuito do aeroporto/estação?" — Beauty Palace, B&B Dante Alighieri e Il giardino di Anna não têm táxi gratuito confirmado', prazo: 'Ao enviar mensagem de chegada de cada hospedagem', resp: 'Todos' },
      ],
    },
    {
      secao: 'VOOS CONFIRMADOS — boarding pass offline (D-1 de cada voo)',
      items: [
        { item: 'TAP TP48 · 07/abr 23:55 BEL→LIS 08/abr 11:45 · Ref YAJZAW · 3 passageiros · check-in online tap.pt abre D-1 (06/abr)',         prazo: 'Boarding pass: 06/abr', resp: 'Todos' },
        { item: 'TAP TP1010 · 09/abr 07:45 LIS→MAD 10:05 · Ref YDYXDH · 3 passageiros · check-in online tap.pt abre 07/abr 19:45',             prazo: 'Boarding pass: 07/abr 19:45', resp: 'Todos' },
        { item: 'Air Europa UX1043 · 12/abr 07:05 MAD→FCO 09:30 · Ref 8KO82L · PIN 2648 · check-in online aireuropa.com abre D-1 (11/abr)',    prazo: 'Boarding pass: 11/abr', resp: 'Todos' },
        { item: 'TAP TP827 · 18/abr 20:00 MXP→LIS 22:00 · Ref YEE3HH · 3 passageiros · check-in online tap.pt abre 17/abr 08:00',             prazo: 'Boarding pass: 17/abr 08:00', resp: 'Todos' },
        { item: 'TAP TP51 · 20/abr 11:00 LIS→BEL 15:30 · Ref YAJZAW · (mesmo booking TP48) · check-in online tap.pt abre D-1 (19/abr)',        prazo: 'Boarding pass: 19/abr', resp: 'Todos' },
      ],
    },
    {
      secao: 'HOSPEDAGENS CONFIRMADAS — confirmações offline + PINs',
      items: [
        { item: 'Lisboa 1ª noite (08/abr) — Casa da irmã · Praça António José de Almeida 2, 1 Dto, CP 2845-343 Amora · saída ~05:30 dia 09/abr', prazo: 'Salvar endereço offline', resp: 'Todos' },
        { item: 'Madrid (09–12/abr) — Hostal Fuentesol · Victoria 2, Sol · Booking #5411031678 · PIN 1204 · €497 pagar no check-in · saída ~06:00 dia 12/abr', prazo: 'Salvar offline antes de embarcar', resp: 'Todos' },
        { item: 'Roma (12–15/abr) — Beauty Palace · Booking #6549088429 · PIN 4156 · €375,30 + €45 taxa municipal pagar no hotel',              prazo: 'Salvar offline antes de embarcar', resp: 'Todos' },
        { item: 'Florença (15–16/abr) — B&B Dante Alighieri · Piazza della Repubblica 3 · Booking #5785284108 · PIN 4246 · check-in 14:00–21:00 · check-out 08:00–11:00', prazo: 'Salvar offline antes de embarcar', resp: 'Todos' },
        { item: 'Veneza (16–18/abr) — Il giardino di Anna · Calle de la Misericordia 386, Cannaregio · Booking #6553218442 · PIN 6321 · check-in 15:00–23:00 · check-out 08:00–10:00', prazo: 'Salvar offline antes de embarcar', resp: 'Todos' },
      ],
    },
    {
      secao: 'EMERGÊNCIA — seguro Ciclic/Generali (instruções de uso)',
      bg: 'VERMELHO',
      items: [
        { item: '📞 CENTRAL 24H: WhatsApp +55 11 5039-9095 (Ciclic/Generali) — acionar ANTES de qualquer procedimento médico', prazo: 'Salvar contato agora no celular de todos', resp: 'Todos' },
        { item: 'Apólices: Maria 716922801003544462 · Maiana 716922801003544463 · Matheus 716922801003544464 — informar ao acionar', prazo: 'Salvar offline + impresso', resp: 'Todos' },
        { item: 'EMERGÊNCIA MÉDICA: ligar +55 11 5039-9095 → informar apólice → aguardar autorização → ir ao hospital indicado → guardar TODOS os recibos', prazo: 'Não pagar nada sem autorização prévia da central', resp: 'Todos' },
        { item: 'PERDA/ROUBO DE BAGAGEM: registrar boletim (PIR) na companhia aérea em até 4h → acionar seguro em até 24h → guardar todos os documentos do BO', prazo: 'Acionar em até 24h do ocorrido', resp: 'Todos' },
        { item: 'CANCELAMENTO/ATRASO DE VOO: guardar comprovante da cia aérea + recibos de despesas extras (hotel, refeição) → acionar seguro em até 48h', prazo: 'Acionar em até 48h', resp: 'Todos' },
        { item: 'ROUBO/EXTRAVIO DOCUMENTOS: registrar BO na polícia local → acionar consulado/embaixada → acionar seguro com o BO em mãos', prazo: 'Imediatamente após o ocorrido', resp: 'Todos' },
        { item: 'Coberturas: USD 250.000 médico · USD 2.200 bagagem · USD 300 atraso voo · USD 30.000 regresso sanitário · USD 30.000 traslado médico', prazo: 'Conhecer antes de viajar', resp: 'Todos' },
        { item: 'Consulados de emergência: Portugal +351 21 392 4000 · Espanha +34 91 431 4300 · Itália +39 06 854 1261 (Brasília/Roma)', prazo: 'Salvar offline', resp: 'Todos' },
        { item: 'Número de emergência único Europa: 112 (polícia, bombeiros, ambulância — todos os países da viagem)', prazo: 'Memorizar antes de embarcar', resp: 'Todos' },
      ],
    },
    {
      secao: 'CONTATOS DAS EMPRESAS — salvar offline antes de embarcar',
      items: [
        { item: 'TAP Air Portugal — tap.pt | WhatsApp +351 912 700 700 | Refs: YAJZAW (BEL↔LIS) · YDYXDH (LIS→MAD) · YEE3HH (MXP→LIS)',                            prazo: 'Salvar contato antes de embarcar', resp: 'Todos' },
        { item: 'Air Europa — aireuropa.com | +34 902 401 501 | WhatsApp +34 647 350 035 | Ref 8KO82L · PIN 2648 (MAD→FCO 12/abr)',                                 prazo: 'Salvar contato antes de embarcar', resp: 'Todos' },
        { item: 'Booking.com — booking.com/mypage | #5411031678 PIN 1204 (Madrid) · #6549088429 PIN 4156 (Roma) · #5785284108 PIN 4246 (Florença) · #6553218442 PIN 6321 (Veneza)', prazo: 'Salvar antes de embarcar', resp: 'Todos' },
        { item: 'Civitatis — civitatis.com | WhatsApp +34 666 563 230 | Refs: A37333584 (free noturno) · A37333585 (Vaticano) · A37333587 (Coliseu) · A37333589 (igrejas) · A37377455 (Uffizi)', prazo: 'Salvar contato antes de embarcar', resp: 'Todos' },
        { item: 'Seguro Ciclic/Generali — WhatsApp +55 11 5039-9095 (24h) | Apólices: 716922801003544462 (Maria) · 716922801003544463 (Maiana) · 716922801003544464 (Matheus)', prazo: 'Salvar contato antes de embarcar', resp: 'Todos' },
      ],
    },
    {
      secao: 'DINHEIRO E CÂMBIO',
      items: [
        { item: 'Separar euros em espécie para gorjetas (free tours, flamenco)', prazo: 'EUR 50-80 em notas pequenas',          resp: 'Todos' },
        { item: 'EUR 45 em espécie para taxa municipal Roma',             prazo: 'Separar antes de embarcar',                  resp: 'Todos' },
        { item: 'EUR 10 para cúpula da Basílica de São Pedro (dinheiro)',  prazo: 'Levar no dia 14/abr',                        resp: 'Todos' },
        { item: 'Verificar cotação EUR/BRL e atualizar planilha FINANCEIRO', prazo: 'Na semana da viagem',                     resp: 'Todos' },
      ],
    },
  ],

  // ── ABA 2: Mala ────────────────────────────────────────────────────────────
  mala: [
    {
      secao: 'BAGAGEM',
      items: [
        { item: 'Mochila / mala de mão (max 40x20x25 cm para low-cost)', qtde: '1',         obs: 'Conferir medidas na cia emitida'                   },
        { item: 'Se mala 55 cm: comprar Priority boarding',              qtde: '—',         obs: 'Obrigatório para levar no compartimento'           },
        { item: 'Cadeado para mochila / mala',                           qtde: '1',         obs: 'Para hotéis e lockers'                             },
      ],
    },
    {
      secao: 'ROUPAS (máquina de lavar no apê de Madrid)',
      items: [
        { item: 'Calça jeans / calça social',                            qtde: '2',         obs: '1 para passeio, 1 para noite/jantares'            },
        { item: 'Camiseta manga curta',                                  qtde: '5',         obs: ''                                                  },
        { item: 'Camiseta manga longa / camisa',                         qtde: '2',         obs: 'Para museus (dress code) e noites frias'           },
        { item: 'Moletom leve / casaco corta-vento',                     qtde: '1',         obs: 'Abril fresco — obrigatório'                        },
        { item: 'Casaco para noite (jaqueta leve)',                      qtde: '1',         obs: 'Madrid/Veneza noites frias'                        },
        { item: 'Cueca/calcinha',                                        qtde: '7',         obs: ''                                                  },
        { item: 'Meia',                                                  qtde: '7 pares',   obs: 'Confortáveis para muito caminhar'                  },
        { item: 'Roupa de dormir',                                       qtde: '1',         obs: ''                                                  },
        { item: 'Roupa para museus (ombros/joelhos cobertos)',           qtde: '1 conjunto',obs: 'Obrigatório: Vaticano e basílicas'                 },
        { item: 'Tênis confortável (já amaciado)',                       qtde: '1 par',     obs: 'Principal — muitos km a pé por dia'                },
        { item: 'Sapato social leve (opcional jantar)',                  qtde: '1 par',     obs: 'Opcional — pesa na bagagem'                        },
        { item: 'Chinelo para hotel',                                    qtde: '1 par',     obs: 'Leve e compacto'                                   },
      ],
    },
    {
      secao: 'ELETRÔNICOS',
      items: [
        { item: 'Celular + carregador',                                  qtde: '1',         obs: 'Principal ferramenta da viagem'                   },
        { item: 'Adaptador de tomada (padrão europeu tipo C/F)',         qtde: '1',         obs: 'Obrigatório — tomadas diferentes no BR'            },
        { item: 'Powerbank carregado (max 100Wh no avião)',              qtde: '1',         obs: 'Para dias longos sem parar em café'                },
        { item: 'Fone de ouvido',                                        qtde: '1',         obs: 'Para áudio guias e voos'                           },
        { item: 'Câmera (opcional)',                                      qtde: '—',         obs: 'Celular geralmente suficiente'                     },
        { item: 'Cabo USB / carregador universal',                       qtde: '1',         obs: ''                                                  },
      ],
    },
    {
      secao: 'HIGIENE E SAÚDE',
      items: [
        { item: 'Protetor solar FPS 30+',                                qtde: '1',         obs: 'Abril já tem sol forte em Espanha/Itália'          },
        { item: 'Hidratante corporal (bisnaga 100ml)',                   qtde: '1',         obs: 'Regra líquidos 100ml no avião'                     },
        { item: 'Shampoo + condicionador (100ml)',                       qtde: '1 cada',    obs: 'Ou usar dos hotéis'                                },
        { item: 'Desodorante',                                           qtde: '1',         obs: ''                                                  },
        { item: 'Escova + pasta de dente',                               qtde: '1 cada',    obs: ''                                                  },
        { item: 'Aparelho de barbear / depilatório',                     qtde: '1',         obs: ''                                                  },
        { item: 'Kit primeiros socorros básico',                         qtde: '1',         obs: 'Dorflex, antidiarreico, band-aid, antiácido'       },
        { item: 'Remédio para enjoo (trem/barco)',                       qtde: '—',         obs: 'Opcional — vaporetto pode balançar'                },
        { item: 'Medicação de uso contínuo (dose para 14d + extra)',     qtde: '—',         obs: 'Nunca despachar medicamento controlado'            },
      ],
    },
    {
      secao: 'ACESSÓRIOS DE VIAGEM',
      items: [
        { item: 'Capa de chuva compacta / guarda-chuva dobrável',        qtde: '1',         obs: 'Abril chuvoso em Lisboa e Veneza'                  },
        { item: 'Óculos de sol',                                         qtde: '1',         obs: ''                                                  },
        { item: 'Boné / chapéu',                                         qtde: '1',         obs: 'Sol forte + visitas longas'                        },
        { item: 'Garrafa de água reutilizável',                          qtde: '1',         obs: 'Fontanelas grátis em Roma e Florença'              },
        { item: 'Pochete / cinto de segurança',                          qtde: '1',         obs: 'Para zonas de pickpocket (Sol/MAD, metro, Coliseu)'},
        { item: 'Sacola reutilizável dobrável',                          qtde: '1',         obs: 'Para compras'                                      },
        { item: 'Travesseiro de pescoço (avião)',                        qtde: '—',         obs: 'Opcional'                                          },
      ],
    },
  ],

  // ── ABA 3: Compras Abertas ─────────────────────────────────────────────────
  comprasAbertas: [
    {
      secao: 'SEGURO',
      items: [
        { prio: 'URGENTE', item: 'Seguro viagem — cobertura Schengen médica + atraso/cancelamento', prazo: 'Antes de 08/abr', eur: 0, link: 'minhaviagem.com.br / segurosunimed / assist card' },
      ],
    },
    {
      secao: 'VOOS PENDENTES',
      items: [
        { prio: 'alta', item: 'Voo MAD → FCO (12/abr — manhã)',              prazo: 'Quanto antes — preço sobe',           eur: 0, link: 'Ryanair / Vueling / Iberia — Google Flights'         },
        { prio: 'alta', item: 'Voo MIL → LIS (18/abr — noite >19:00)',       prazo: 'Quanto antes — confirmar LIN vs MXP', eur: 0, link: 'Ryanair / easyJet / TAP — Google Flights'             },
        { prio: 'alta', item: 'Voo LIS → Origem (20/abr — 11:00)',           prazo: 'Quanto antes',                        eur: 0, link: 'Companhia de preferência — confirmar 11:00'           },
      ],
    },
    {
      secao: 'TRENS (comprar 30+ dias antes para tarifa menor)',
      items: [
        { prio: 'alta', item: 'Trem Roma → Florença AV (15/abr, ~08:30)',    prazo: 'Quanto antes (30+ dias)',             eur: 0, link: 'trenitalia.com / italotreno.it'                     },
        { prio: 'alta', item: 'Trem Florença → Veneza AV (17/abr, 06:30)',   prazo: 'Quanto antes (30+ dias)',             eur: 0, link: 'trenitalia.com / italotreno.it'                     },
        { prio: 'alta', item: 'Trem Veneza → Verona (17/abr, ~15:00)',       prazo: 'Junto com outros trens dia 17',       eur: 0, link: 'trenitalia.com'                                     },
        { prio: 'alta', item: 'Trem Verona → Milão AV (17/abr, ~18:00)',     prazo: 'Junto com outros trens dia 17',       eur: 0, link: 'trenitalia.com / italotreno.it'                     },
      ],
    },
    {
      secao: 'HOSPEDAGEM PENDENTE',
      items: [
        { prio: 'alta', item: 'Hotel Lisboa — 08/abr (1 noite) zona Saldanha/Alameda', prazo: 'Quanto antes',              eur: 0, link: 'Booking.com / Airbnb — metro direto ao aeroporto'  },
        { prio: 'alta', item: 'Hotel Florença — 15-17/abr (2 noites) zona SMN',        prazo: 'Quanto antes — check-out 05:45 dia 17', eur: 0, link: 'Booking.com — perto SMN; confirmar check-out cedo' },
        { prio: 'alta', item: 'Hotel Milão — 17-18/abr (1 noite) zona Centrale/Brera', prazo: 'Quanto antes',             eur: 0, link: 'Booking.com — locker disponível dia 18'             },
        { prio: 'alta', item: 'Hotel Lisboa — 18-20/abr (2 noites) zona Campo Pequeno',prazo: 'Quanto antes — check-out 08:00 dia 20', eur: 0, link: 'Booking.com — metro direto ao aeroporto' },
      ],
    },
    {
      secao: 'INGRESSOS PAGOS (comprar com cancelamento grátis)',
      items: [
        { prio: 'alta',    item: 'Palácio Real Madrid — slot 09:00 (10/abr)',          prazo: '30+ dias antes',            eur:  45, link: 'patrimonionacional.es'                             },
        { prio: 'alta',    item: 'Museu do Prado — slot 16:00 (10/abr)',               prazo: '30+ dias antes',            eur:  45, link: 'museodelprado.es'                                  },
        { prio: 'alta',    item: 'Flamenco Cardamomo combo tapas+show — 21:00 (10/abr)',prazo: 'Quanto antes — esgota rápido', eur: 195, link: 'cardamomo.com / civitatis.com/madrid'           },
        { prio: 'alta',    item: 'Museu Reina Sofia — slot 11:00 (11/abr)',            prazo: '30+ dias antes',            eur:  36, link: 'museoreinasofia.es'                                },
        { prio: 'URGENTE', item: 'Coliseu + Foro + Palatino GUIADO Civitatis — 09:00 (13/abr)', prazo: 'Agora — vagas limitadas em abril', eur: 174, link: 'civitatis.com/en/rome/colosseum-roman-forum-palatine-hill' },
        { prio: 'URGENTE', item: 'Museus Vaticanos + Sistina GUIADO Civitatis — 08:30 (14/abr)', prazo: 'Agora — slot cedo esgota em semanas', eur: 174, link: 'civitatis.com/en/rome/vatican-museums-sistine-chapel' },
        { prio: 'alta',    item: 'Uffizi — ingresso simples 09:00 (16/abr)',           prazo: '30+ dias antes',            eur:  75, link: 'uffizi.it/biglietti'                               },
        { prio: 'alta',    item: 'Accademia (David) — ingresso simples 14:00 (16/abr)',prazo: '30+ dias antes',            eur:  51, link: 'galleriaaccademiafirenze.it'                       },
        { prio: 'alta',    item: 'Duomo Milão + rooftop — 12:00 (18/abr)',             prazo: '15+ dias antes',            eur:  45, link: 'duomomilano.it'                                    },
      ],
    },
    {
      secao: 'FREE TOURS (grátis — mas reservar online)',
      items: [
        { prio: 'media', item: 'Free walking tour Milão Civitatis — 09:00 (18/abr)',  prazo: '1-2 semanas antes',          eur: 0, link: 'civitatis.com/en/milan/free-walking-tour-milan'     },
        { prio: 'media', item: 'Free walking tour Veneza — 11:00 (17/abr) OPCIONAL',  prazo: '1 semana antes',             eur: 0, link: 'civitatis.com/en/venice — cancelar se apertar trem' },
        { prio: 'baixa', item: 'Free tour Verona — 17:00 (17/abr) OPCIONAL',          prazo: 'Poucos dias antes',          eur: 0, link: 'freetourverona.org — cancelar se trem atrasar'      },
      ],
    },
    {
      secao: 'TRANSPORTE LOCAL (comprar na chegada ou online)',
      items: [
        { prio: 'media', item: 'Vaporetto 24h Veneza (17/abr)',                        prazo: 'Comprar ao chegar em S. Lucia', eur: 75, link: 'actv.avmspa.it — validar antes de embarcar'    },
        { prio: 'media', item: 'Locker estação Verona P. Nuova (17/abr)',              prazo: 'No dia na chegada',           eur: 10, link: 'Lockers na estação — EUR ~3-5/hora'               },
      ],
    },
    {
      secao: 'RESTAURANTES (reserva recomendada)',
      items: [
        { prio: 'media', item: 'Trattoria Trastevere Roma (12 ou 13/abr)',             prazo: 'D-2 do jantar',              eur: 0, link: 'Telefone / Google Maps — reservar mesa'            },
        { prio: 'media', item: 'Trattoria Mario ou Oltrarno Florença (16/abr)',        prazo: 'D-1 do jantar',              eur: 0, link: 'Telefone direto'                                    },
        { prio: 'media', item: 'Restaurante com fado — Alfama Lisboa (19/abr)',        prazo: 'D-2 do jantar',              eur: 0, link: 'Restaurante com fado — reservar mesa'              },
      ],
    },
  ],

  // ── ABA 4: Pré-Viagem ──────────────────────────────────────────────────────
  preViagem: [
    {
      secao: 'SELEÇÃO DE POLTRONAS — voos confirmados',
      bg: 'AZUL',
      items: [
        { item: 'TAP TP48 · 07/abr 23:55 BEL→LIS · Ref YAJZAW · 3 poltronas juntas', quando: 'tap.pt → Minhas Viagens → Ref YAJZAW · check-in online abre 06/abr (D-1)', obs: 'Voo noturno 7h50 — preferir janela + corredor' },
        { item: 'TAP TP1010 · 09/abr 07:45 LIS→MAD · Ref YDYXDH · 3 poltronas juntas', quando: 'tap.pt → Minhas Viagens → Ref YDYXDH · check-in online abre 07/abr 19:45', obs: 'Fast Track incluído — usar fila prioritária no embarque' },
        { item: 'Air Europa UX1043 · 12/abr 07:05 MAD→FCO · Ref 8KO82L PIN 2648 · 3 poltronas juntas', quando: 'aireuropa.com → Gestão de Reserva → Ref 8KO82L · PIN 2648 · check-in online abre 11/abr (D-1)', obs: 'Seleção pode ter custo adicional — verificar na hora do check-in' },
        { item: 'TAP TP827 · 18/abr 20:00 MXP→LIS · Ref YEE3HH · 3 poltronas juntas', quando: 'tap.pt → Minhas Viagens → Ref YEE3HH · check-in online abre 17/abr 08:00', obs: 'Voo noturno 3h — preferir fileiras do meio para dormir' },
        { item: 'TAP TP51 · 20/abr 11:00 LIS→BEL · Ref YAJZAW (mesmo booking TP48) · 3 poltronas juntas', quando: 'tap.pt → Minhas Viagens → Ref YAJZAW · check-in online abre 19/abr (D-1)', obs: 'Já pode aparecer junto com TP48 no mesmo booking' },
      ],
    },
    {
      secao: 'APPS — baixar e configurar',
      items: [
        { item: 'Trenitalia',                                    quando: 'Esta semana',       obs: 'Criar conta e testar compra de trens AV'               },
        { item: 'Italo (alternativa Trenitalia)',                 quando: 'Esta semana',       obs: 'Verificar preços e disponibilidade'                    },
        { item: 'Google Maps — baixar mapas offline',             quando: '1 semana antes',   obs: 'Lisboa, Madrid, Roma, Florença, Veneza, Milão'         },
        { item: 'Uber / Bolt',                                   quando: 'Antes de embarcar', obs: 'Ativas para todos os países do roteiro'                },
        { item: 'App da cia aérea (voos emitidos)',               quando: 'Após emitir cada voo', obs: 'Ativar notificações de portão e atraso'            },
        { item: 'Hi!Tide Venezia — nível da água em Veneza',      quando: '1 semana antes',   obs: 'Verificar previsão de acqua alta para 17/abr'          },
        { item: 'Moovit / Citymapper',                           quando: 'Antes de embarcar', obs: 'Metro/bus em Roma, Lisboa, Madrid, Milão'              },
        { item: 'Duolingo / Google Tradutor offline (italiano)',  quando: 'Agora',             obs: 'Baixar pacote italiano offline'                        },
      ],
    },
    {
      secao: 'DOCUMENTOS DIGITAIS — salvar offline',
      items: [
        { item: 'QR / PDF de todos os ingressos comprados',       quando: 'Após cada compra',  obs: 'Salvar em pasta offline + nuvem (Google Drive/iCloud)' },
        { item: 'Boarding passes (voos)',                         quando: 'D-1 de cada voo',   obs: 'Check-in online; salvar em Apple Wallet / Google Pay'  },
        { item: 'Bilhetes de trem AV',                           quando: 'Após comprar',      obs: 'Salvar QR offline — fiscalização a bordo'              },
        { item: 'Confirmações de hotel (Booking + PIN)',          quando: 'Antes de embarcar', obs: 'Madrid: 5411031678/PIN1204 | Roma: 6549088429/PIN4156'  },
        { item: 'Apólice de seguro viagem',                      quando: 'Após contratar',    obs: 'PDF com número da apólice e telefone emergência'       },
        { item: 'Foto do passaporte + cópia seguro',             quando: 'Antes de embarcar', obs: 'Enviar para email e salvar offline'                    },
      ],
    },
    {
      secao: 'MAPAS OFFLINE — marcar pinos',
      items: [
        { item: 'Pinos Lisboa: hotel (x2), Belém, Alfama, aeroporto',                          quando: '1 semana antes', obs: "Google Maps — salvar em lista 'Viagem PT 2026'" },
        { item: 'Pinos Madrid: Fuentesol/Sol (40.4158,-3.7029), Prado, Retiro, Debod, aeroporto', quando: '1 semana antes', obs: '' },
        { item: 'Pinos Roma: Beauty Palace (41.8969,12.5035), Coliseu, Vaticano, Termini, Trastevere', quando: '1 semana antes', obs: '' },
        { item: 'Pinos Florença: hotel, Duomo, Uffizi, Accademia, SMN',                        quando: '1 semana antes', obs: '' },
        { item: 'Pinos Veneza: S. Lucia, San Marco, Rialto, ponto vaporetto',                  quando: '1 semana antes', obs: '' },
        { item: 'Pinos Milão: hotel, Duomo, Sforzesco, Milano Centrale, LIN/MXP',              quando: '1 semana antes', obs: '' },
      ],
    },
    {
      secao: '48 HORAS ANTES DE CADA ETAPA',
      bg: 'AMARELO',
      items: [
        { item: 'Verificar previsão do tempo e ajustar plano B se chuva',          quando: '48h antes de cada dia',  obs: ''                                          },
        { item: 'Check-in online (voos) — salvar boarding pass',                   quando: 'D-1 de cada voo',        obs: 'Ativar Fast Track se disponível'           },
        { item: 'Confirmar horários de check-in/out dos hotéis',                   quando: '2 dias antes de chegar', obs: ''                                          },
        { item: 'Verificar acqua alta Veneza (dia 17/abr)',                         quando: '48h antes — 15/abr',     obs: 'App Hi!Tide + site CPSM'                   },
        { item: 'Confirmar plataforma dos trens (publicada poucas horas antes)',    quando: 'No dia / na estação',    obs: 'Painel da estação — chegar 30 min antes'   },
        { item: 'Lisboa — avisar anfitriã sobre saída ~05:30 do dia 09/abr',       quando: 'Antes de 08/abr',        obs: 'Voo 07:45 LIS→MAD — VTC obrigatório; confirmar acesso à saída de madrugada' },
        { item: 'Madrid Fuentesol — informar horário de chegada (09/abr) e avisar check-out ~06:00 do dia 12/abr', quando: '48h antes de 09/abr e 12/abr', obs: 'Voo 07:05 MAD→FCO — sair do hotel às 06:00; recepção pode não estar aberta' },
        { item: 'Florença B&B Dante Alighieri — confirmar check-out 06:00 ou guarda-volumes disponível de madrugada (17/abr)', quando: '48h antes de 15/abr', obs: 'Trem 06:30 SMN — exigir resposta escrita (Booking.com mensagem ou e-mail)' },
        { item: 'Roma Beauty Palace — negociar saída antes das 08:00 no dia 15/abr se necessário', quando: '48h antes de 15/abr', obs: 'Janela permitida: 05:00–10:00 — avisar recepção pelo Booking.com ou na chegada' },
        { item: 'Veneza Il giardino di Anna — negociar saída antes das 08:00 no dia 18/abr se necessário', quando: '48h antes de 18/abr', obs: 'Trem VCE→MIL às 13:30 — check-out oficial até 10:00; mais folga = mais tranquilidade' },
      ],
    },
    {
      secao: 'DIA DA VIAGEM (08/abr) — checklist de saída',
      bg: 'ROXO',
      items: [
        { item: 'Passaporte original',          quando: '08/abr manhã', obs: ''                                            },
        { item: 'Cartão de crédito/débito',     quando: '08/abr manhã', obs: ''                                            },
        { item: 'Euros em espécie',             quando: '08/abr manhã', obs: 'Gorjetas + taxa Roma + cúpula Vaticano'      },
        { item: 'Celular 100% carregado',       quando: '08/abr manhã', obs: ''                                            },
        { item: 'Powerbank carregado',          quando: '08/abr manhã', obs: ''                                            },
        { item: 'Documentos offline no celular',quando: '08/abr manhã', obs: 'Passaporte + seguro + reservas + QRs'        },
        { item: 'Adaptador de tomada na mala',  quando: '08/abr manhã', obs: ''                                            },
        { item: 'Capa de chuva acessível',      quando: '08/abr manhã', obs: ''                                            },
      ],
    },
  ],
};
