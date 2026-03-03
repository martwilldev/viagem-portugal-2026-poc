# Viagem Portugal/Espanha/Itália 2026 — Regras

## Contexto
- 3 adultos | 08/abr–20/abr/2026 | 13 dias
- Rota: Lisboa → Madrid → Roma → Florença → Veneza → Milão → Lisboa
- Câmbio referência: €1 = R$ 6,07
- Datas sempre no formato `DD/MM/YYYY`

## Arquitetura de Dados

| Camada | Arquivo | Descrição |
|---|---|---|
| **Fonte primária** | `diario/data.js` | METADADOS, DIAS[], CIDADES{}, FINANCEIRO{}, CHECKLISTS{} |
| **Complementar** | `hospedagem/data.js` | Hotéis, comparação, status de reserva |
| **Derivados** | `xlsx / docx` | Gerados por scripts Python via `/sync-docs` — nunca editar manualmente |

## Comandos Disponíveis

| Skill | Domínio | O que faz |
|---|---|---|
| `/atualizar-diario` | `diario/` | Edição cirúrgica em `diario/data.js` |
| `/atualizar-hospedagem` | `hospedagem/` | Atualiza hotéis e confirmações em `hospedagem/data.js` |
| `/sync-docs` | `docs` | Regenera todos os xlsx/docx a partir de `diario/data.js` |

## Regras por Domínio

### diario/data.js — fonte primária
- Ler o arquivo antes de qualquer edição
- Edits cirúrgicos — apenas nos dias/campos afetados; não reescrever o arquivo
- Manter JavaScript sintaticamente válido (aspas, vírgulas, colchetes)
- Tipos válidos para `atividades.tipo`: `transporte | passeio | refeicao | hotel | ingresso | compra`
- Tipos válidos para `pontos.tipo`: `atracao | hotel | restaurante | metro | compra`
- `ingressos.confirmado` é boolean (`true` / `false`)
- `localStorage` prefix: `diario2026_` (notas, gastos, avaliações — não editar em data.js)
- Schema completo e exemplos: `diario/DIRETRIZ.md`

#### ⚠️ Ao confirmar hotel — atualizar TODOS os 5 lugares em data.js

Quando um hotel muda (confirmado, substituído ou cancelado), há **5 lugares** no arquivo que precisam ser atualizados. Não basta atualizar só 1 ou 2:

| # | Campo | Onde fica | Afeta |
|---|---|---|---|
| 1 | `DIAS[n].hotel.nome` | Array `DIAS[]` | App diário |
| 2 | `DIAS[n].atividades` | Array `DIAS[]` (tipo `hotel`) | Roteiro do dia |
| 3 | `DIAS[n].alertas[]` | Array `DIAS[]` | Alertas do dia |
| 4 | `DIAS[n].pontos[]` (tipo `hotel`) | Array `DIAS[]` | **Mapa — era o que estava errado** |
| 5 | `CIDADES.{cidade}.rotas` (nós `de`/`para`) | Objeto `CIDADES{}` | Rotas/distâncias |

**Por que o mapa ficou desatualizado:** ao confirmar Hostal Fuentesol, os campos 1–3 foram atualizados mas os campos 4 (pontos do mapa) e 5 (rotas nas CIDADES) foram esquecidos — continuavam apontando para "Apartamento Numancia" com coordenadas erradas.

**Checklist ao confirmar hotel:**
```
[ ] DIAS[n].hotel.nome
[ ] DIAS[n].atividades (check-in, saída, retorno)
[ ] DIAS[n].alertas (remover pendente, adicionar booking/PIN)
[ ] DIAS[n].pontos — tipo 'hotel' (nome + lat/lng corretos)
[ ] CIDADES.{cidade}.rotas — nós de/para que referenciam o hotel
[ ] Alertas de voos/trens vinculados ao hotel (ex: "voo confirmado: ...")
```

### hospedagem/data.js — complementar
- Ler o arquivo antes de qualquer edição
- Se hotel confirmado: sincronizar nome/datas no `diario/data.js` também
- Validar JavaScript ao final

### xlsx / docx — derivados
- **NUNCA editar manualmente** os arquivos xlsx/docx
- Para atualizar: modificar `diario/data.js` → rodar `/sync-docs`
- Scripts: `scripts/create_roteiro.py` → `ROTEIRO.docx`, `scripts/create_financeiro.py` → `FINANCEIRO.xlsx`, `scripts/create_checklists.py` → `CHECKLISTS.xlsx`, `scripts/create_reservas.py` → `RESERVAS.docx`

### ⚠️ Seções hardcoded em create_roteiro.py — atualizar junto com data.js

`create_roteiro.py` tem seções que **não leem `diario/data.js`** — os dados estão fixos no próprio script. Quando uma reserva for confirmada, é obrigatório atualizar **os dois lugares**:

| Seção no ROTEIRO.docx | O que está hardcoded | Onde editar no script |
|---|---|---|
| **3. HOSPEDAGEM CONFIRMADA** | Dados de cada hotel (nome, booking, PIN, endereço, check-in/out, preço, alertas) | Bloco `# MADRID`, `# ROMA`, `# FLORENÇA`, `# VENEZA` em `create_roteiro.py` |
| **4. HOSPEDAGEM SEM RESERVA FORMAL** | Lisboa (irmã) e Milão (sem hotel) | Bloco `# LISBOA E MILÃO` em `create_roteiro.py` |
| **5. TRANSPORTE INTERCIDADES** | Lista `TRANSPORTE_IC` — todos os voos e trens com status/código | Variável `TRANSPORTE_IC` em `create_roteiro.py` |

**Por que o primeiro `/sync-docs` não funcionou:** `data.js` foi atualizado mas o script ignorou esses dados — as seções hardcoded continuaram mostrando o hotel Numancia (errado), hospedagens pendentes (já confirmadas) e voos sem código (já pagos). Apenas editar `data.js` não basta para essas seções.

**Regra:** ao confirmar hotel ou voo → atualizar `data.js` **E** `create_roteiro.py` (seção correspondente) → rodar `/sync-docs`.

## Sites Estáticos

| Site | Como abrir | localStorage prefix |
|---|---|---|
| `hospedagem/index.html` | `file://` no browser | `viagem2026_` |
| `diario/index.html` | `file://` no browser | `diario2026_` |

## Reservas Confirmadas

| Item | Detalhe |
|---|---|
| Voo BEL→LIS | TAP TP48 · 07/abr 23:55→08/abr 11:45 · Ref **YAJZAW** · R$14.864,94 (c/ volta) · direto 7h50 |
| Voo LIS→BEL | TAP TP51 · 20/abr 11:00→15:30 · Ref **YAJZAW** · (mesmo booking) · direto 8h30 |
| Voo LIS→MAD | TAP TP1010 · 09/abr · 07:45→10:05 · Ref **YDYXDH** · €275,88 · check-in online abre 07/abr 19:45 |
| Voo MAD→FCO | Air Europa UX1043 · 12/abr · 07:05→09:30 · Ref **8KO82L** · PIN **2648** · R$2.850,18 · direto 2h25 |
| Voo MXP→LIS | TAP TP827 · 18/abr · 20:00→22:00 · Ref **YEE3HH** · €352,17 · direto 3h · check-in online abre 17/abr 08:00 |
| Hotel Madrid | Hostal Fuentesol · Booking **#5411031678** · PIN **1204** · 09–12/abr · €497 · Pagar no check-in · Quarto Triplo |
| Hotel Roma | Beauty Palace · Booking **#6549088429** · PIN **4156** · 12–15/abr · €375,30 + €45 taxa municipal |
| Hotel Florença | B&B Dante Alighieri · Booking **#5785284108** · PIN **4246** · 15–16/abr · €198 (€180 + €18 taxa) · Piazza della Repubblica 3 · check-in 14:00–21:00 · check-out 08:00–11:00 |
| Hotel Veneza | Il giardino di Anna · Booking **#6553218442** · PIN **6321** · 16–18/abr · €392 (€360 + €32 taxa) · Calle de la Misericordia 386, Cannaregio · check-in 15:00–23:00 · check-out 08:00–10:00 |
| Civitatis Roma | Free tour noturno: **A37333584** · 12/abr 18:00 · Piazza del Popolo |
| Civitatis Roma | Vaticano + Sistina: **A37333585** · 13/abr 08:00 · Via Vespasiano 26/28 · R$2.111,34 |
| Civitatis Roma | Coliseu + Porta Gladiador: **A37333587** · 14/abr 08:30 · Via dei Fori Imperiali 1 · R$1.917,63 · NÃO reembolsável |
| Civitatis Roma | Free tour igrejas barrocas: **A37333589** · 14/abr 16:00 · Piazza de Sant'Agostino |
| Civitatis Florença | Uffizi tour guiado: **A37377455** · 16/abr 10:00 · Estátua Nicola Pisano (Piazzale degli Uffizi 6) · R$1.294,80 · cancelamento até 10:00 de 14/abr · ⚠️ mínimo 4 participantes |
| Seguro Viagem | Ciclic 250 VIP · Generali Brasil · Europa · 07–20/abr/2026 · Central 24h: WhatsApp +55 11 5039-9095 |
| Seguro — Maria Dulcilene | Apólice **716922801003544462** · R$102,96 |
| Seguro — Maiana | Apólice **716922801003544463** · R$84,83 |
| Seguro — Matheus | Apólice **716922801003544464** · R$84,83 |

## Pendentes Urgentes

- [x] Seguro viagem Schengen — Ciclic 250 VIP · 3 apólices confirmadas (R$272,62 total)
- [x] Voo MXP→LIS (18/abr) — TAP TP827 confirmado
- [ ] Trens AV: Roma→Florença (15/abr), Florença→Veneza (noite 16/abr), VCE→MIL (18/abr)

## Alertas de Logística

- **Lisboa 1ª noite**: confirmar saída antecipada ~05:30 (voo 09/abr 07:45; VTC obrigatório)
- **Madrid Fuentesol**: check-in 12:30 · informar horário de chegada com antecedência · pagar €497 no check-in · check-out até 11:00 (sair ~06:00)
- **Florença**: exigir check-out 06:00 ou guarda-volumes disponível de madrugada (trem 06:30 dia 17) · zona SMN
- **Milão**: confirmar aeroporto MIL→LIS antes de reservar hotel (LIN = sair 17:30 / MXP = sair 17:00) · zona Centrale/Brera
- **Lisboa 2ª estadia**: zona Campo Pequeno/Arroios (Linha Amarela) · saída 08:00 dia 20

## Comportamento Esperado

- Consultar `diario/data.js` antes de responder sobre a viagem (é a fonte primária)
- Valores sempre em EUR (converter para BRL quando útil ao usuário)
- Registrar reservas confirmadas neste arquivo e em `MEMORY.md`
- Ao atualizar dados via script: executar, verificar output, depois considerar commit
