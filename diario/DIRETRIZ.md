# DIRETRIZ — Diário de Bordo: Europa Abril 2026

## Princípio fundamental

**`data.js` é a única fonte de verdade** para o diário.
Notas pessoais, gastos e avaliações ficam em `localStorage` — não editar em `data.js`.

---

## Estrutura dos arquivos

| Arquivo | Função |
|---|---|
| `data.js` | Fonte de verdade: 13 dias + guias por cidade |
| `index.html` | HTML com 5 abas |
| `style.css` | CSS visual (baseado em hospedagem/) |
| `app.js` | Lógica de abas, renderização, localStorage |
| `map.js` | Leaflet — marcadores e tiles |

---

## Schema do `data.js`

### `METADADOS`

```js
{
  titulo:     'Diário de Bordo — Europa Abril 2026',
  viajantes:  3,
  dataInicio: '2026-04-08',   // ISO date
  dataFim:    '2026-04-20',
  totalDias:  13,
  cambio:     6.07,           // €1 ≈ R$ (atualizar se necessário)
  cidades:    [...],
}
```

### `DIAS[]` — Array de 13 objetos

Cada objeto representa um dia da viagem:

```js
{
  dia:       1,                // número do dia (1–13)
  data:      '2026-04-08',     // ISO date
  diaSemana: 'Quarta',
  cidade:    'Lisboa',
  cidadeId:  'lisboa-ida',     // chave para CIDADES{}
  pais:      'Portugal',
  bandeira:  '🇵🇹',

  hotel: {
    nome:     'Nome do Hotel',
    checkin:  true,            // este dia é day-of check-in?
    checkout: false,
  },

  resumo:    'Texto narrativo do dia',

  atividades: [
    {
      hora:     '14:00',       // pode ser vazio '' ou 'tarde'/'manhã'
      descricao:'Descrição',
      tipo:     'transporte',  // 'transporte'|'passeio'|'refeicao'|'hotel'|'ingresso'|'compra'
    }
  ],

  dresscode: {
    geral:   'Recomendação geral',
    alertas: ['Ombros cobertos para igrejas'],
  },

  ingressos: [
    {
      nome:       'Coliseu — tour guiado',
      hora:       '10:00',
      local:      'Piazza del Colosseo',
      confirmado: true,        // false = pendente/urgente
      codigo:     'CIV-XXXX', // código de reserva
      alerta:     'Chegar 15min antes',
    }
  ],

  alertas: ['Lembrete crítico 1', 'Lembrete 2'],  // strings

  dicas: ['Dica prática 1'],                       // strings

  planoB: [
    { situacao: 'Se chover', alternativa: 'Museu X (coberto)' }
  ],

  restaurantes: [
    {
      nome:     'Nome',
      tipo:     'Italiano',        // tipo de culinária
      preco:    '€€',              // €, €€, €€€
      nota:     'Avaliação/dica',
      endereco: 'Rua X',
      reserva:  false,             // true = reserva recomendada
    }
  ],

  transporte: {
    descricao: 'Como se locomover',
    opcoes:    ['Metro L1 até Sol (€1,50)'],
  },

  // Mapa Leaflet
  lat:  38.7223,
  lng:  -9.1393,
  zoom: 14,
  pontos: [
    {
      nome: 'Nome do ponto',
      lat:  0.0,
      lng:  0.0,
      tipo: 'atracao',  // 'atracao'|'hotel'|'restaurante'|'metro'|'compra'
    }
  ],
}
```

### `CIDADES{}` — Guia por cidade

```js
{
  'cidadeId': {
    nome:     'Nome',
    pais:     'País',
    diasNaViagem: [1, 2],  // dias do array DIAS
    cor:      '#hex',       // cor para UI (faixas, badges)
    dresscode: {
      geral:   '',
      igrejas: '',
      praias:  '',
    },
    emergencias: {
      policia:     '112',
      ambulancia:  '112',
      hospital:    'Nome + telefone',
      consuladoBR: 'Nome + telefone',
    },
    transporte: {
      metro:  'Descrição do metrô',
      onibus: 'Descrição de ônibus',
      taxi:   'Preço/app',
      app:    'Apps disponíveis',
    },
    dinheiro: {
      moeda:              'EUR',
      gorjetaRestaurante: '10%',
      atm:                'Dica de ATM',
    },
    idioma: {
      principal:   'Italiano',
      frasesUteis: ['frase — tradução'],
    },
    wifi:      'Dica de WiFi/chip',
    seguranca: 'Dica de segurança',
  }
}
```

---

## Fluxo de atualização

### Regra geral
1. Claude lê `diario/data.js` primeiro
2. Você descreve o que quer atualizar (dia, campo, conteúdo)
3. Claude faz o edit cirúrgico — apenas nos dias/campos afetados
4. Claude verifica que o schema continua válido

### O que NÃO editar em `data.js`
- Notas livres por dia → ficam em `localStorage` (aba Anotações)
- Gastos pessoais → `localStorage`
- Avaliações de lugares → `localStorage`

---

## Exemplos de prompts para atualização

### Adicionar novo ingresso confirmado

> "Confirmei o ingresso do Coliseu para o dia 6 (13/abr), código CIV-123456,
>  horário 10:00, tour guiado pela Civitatis."

### Adicionar restaurante

> "Adiciona no dia 7 (Roma) o restaurante 'Tonnarello', Trastevere,
>  pasta italiana, €€, não precisa de reserva."

### Adicionar alerta crítico

> "Adiciona no dia 10 (Veneza): alerta de que bagagem com rodas é
>  proibida nas ruas estreitas — levar mochila ou mala flexível."

### Confirmar uma reserva de hotel

> "O hotel de Florença foi confirmado: Hotel Davanzati, Booking #12345678,
>  PIN 9999. Dias 8 e 9 (15–16/abr). Chekin dia 8, checkout dia 10."

### Atualizar voo

> "O voo MAD→FCO foi confirmado: Iberia IB3166, 12/abr 08:30→10:30,
>  confirmar no dia 5."

### Adicionar ponto no mapa

> "Adiciona no dia 6 (Coliseu) o ponto 'Museu Capitolino' nas
>  coordenadas 41.8934, 12.4830, tipo atracao."

---

### `FINANCEIRO{}` — orçamento e reservas

```js
{
  cambio: 6.07,

  jaPagei: [
    { descricao, data, valor_eur, valor_brl, cartao, ref, status }
    // status: 'PAGO' | 'PENDENTE' | 'CAUCAO'
  ],

  orcamentoDiario: [
    { data, cidade, pais, pernoite, eur_est, brl_est, ancoras, plano_b, bg }
    // bg: hex sem # (ex: 'DEEAF1') — cor de fundo na tabela
  ],

  orcamentoPorCidade: [
    { cidade, eur_est }  // cidade = nome como aparece na aba Gastos do xlsx
  ],

  todasReservas: [
    { tipo, item, data, valor, status, codigo, obs }
    // tipo: 'Voo' | 'Trem AV' | 'Trem' | 'Hospedagem' | 'Ingresso'
    // status: 'PAGO' | 'PENDENTE'
  ],

  reservasConfirmadas: {
    vooLisMad: { companhia, voo, data, horario, ref, valor_eur, cartao, inclui },
    madrid:    { nome, endereco, booking, pin, checkin, checkout, telefone, preco, caucao, cancelamento_ate },
    roma:      { nome, endereco, booking, pin, checkin, checkout, telefone, preco, taxa_municipal },
  },
}
```

### `CHECKLISTS{}` — listas de verificação

```js
{
  documentos: [
    {
      secao: 'NOME DA SEÇÃO',
      bg: 'LARANJA' | 'VERDE',   // opcional — cor da seção
      items: [{ item, prazo, resp }]
    }
  ],
  mala: [
    { secao, items: [{ item, qtde, obs }] }
  ],
  comprasAbertas: [
    {
      secao,
      items: [{ prio, item, prazo, eur, link }]
      // prio: 'URGENTE' | 'alta' | 'media' | 'baixa'
    }
  ],
  preViagem: [
    {
      secao,
      bg: 'AMARELO' | 'ROXO',    // opcional — cor da seção
      items: [{ item, quando, obs }]
    }
  ],
}
```

---

## CidadeIds disponíveis

| cidadeId | Cidade | Dias |
|---|---|---|
| `lisboa-ida` | Lisboa (chegada) | 1–2 |
| `madrid` | Madrid | 2–5 |
| `roma` | Roma | 5–8 |
| `florenca` | Florença | 8–10 |
| `veneza` | Veneza | 10–11 |
| `milao` | Milão | 11–12 |
| `lisboa-volta` | Lisboa (volta) | 12–13 |

---

## Tipos de atividade

| tipo | Ícone | Uso |
|---|---|---|
| `transporte` | ⚫ cinza | Voos, trens, metrô, táxi |
| `passeio` | 🟠 laranja | Atrações, museus, tours |
| `refeicao` | 🟢 verde | Almoço, jantar, café |
| `hotel` | 🔵 azul | Check-in, checkout |
| `ingresso` | 🟣 roxo | Compra/uso de ingressos |
| `compra` | 🔴 rosa | Shoppings, souvenirs |

## Tipos de ponto no mapa

| tipo | Cor | Uso |
|---|---|---|
| `atracao` | 🟠 laranja | Monumentos, museus |
| `hotel` | 🔵 azul | Hospedagem |
| `restaurante` | 🟢 verde | Restaurantes |
| `metro` | 🟣 roxo | Estações de transporte |
| `compra` | 🔴 rosa | Lojas, mercados |
