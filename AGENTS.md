# Viagem Portugal/Espanha/Itália 2026 — Regras

## Contexto
- 3 adultos | 08/abr–20/abr/2026 | 13 dias
- Rota: Lisboa → Madrid → Roma → Florença → Veneza → Verona → Milão → Lisboa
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

### hospedagem/data.js — complementar
- Ler o arquivo antes de qualquer edição
- Se hotel confirmado: sincronizar nome/datas no `diario/data.js` também
- Validar JavaScript ao final

### xlsx / docx — derivados
- **NUNCA editar manualmente** os arquivos xlsx/docx
- Para atualizar: modificar `diario/data.js` → rodar `/sync-docs`
- Scripts: `scripts/create_roteiro.py` → `ROTEIRO.docx`, `scripts/create_financeiro.py` → `FINANCEIRO.xlsx`, `scripts/create_checklists.py` → `CHECKLISTS.xlsx`, `scripts/create_reservas.py` → `RESERVAS.docx`

## Sites Estáticos

| Site | Como abrir | localStorage prefix |
|---|---|---|
| `hospedagem/index.html` | `file://` no browser | `viagem2026_` |
| `diario/index.html` | `file://` no browser | `diario2026_` |

## Reservas Confirmadas

| Item | Detalhe |
|---|---|
| Voo LIS→MAD | TAP TP1010 · 09/abr · 07:45→10:05 · Ref **YDYXDH** · €270,88 · Mastercard *0330 |
| Hotel Madrid | Hostal Fuentesol · Booking **#5411031678** · PIN **1204** · 09–12/abr · €497 · Pagar no check-in · Quarto Triplo |
| Hotel Roma | Beauty Palace · Booking **#6549088429** · PIN **4156** · 12–15/abr · €375,30 + €45 taxa municipal |

## Pendentes Urgentes

- [ ] Seguro viagem Schengen (antes de 08/abr)
- [ ] Voo MAD→FCO (12/abr)
- [ ] Voo MIL→LIS (18/abr noite) — confirmar LIN vs MXP antes de reservar hotel Milão
- [ ] Voo LIS→Origem (20/abr 11:00)
- [ ] Trens AV: Roma→Florença (15/abr), Florença→Veneza (17/abr 06:30), VCE→VRN, VRN→MIL
- [ ] Ingressos URGENTES: Coliseu guiado (13/abr) + Vaticanos guiado (14/abr) — Civitatis
- [ ] Hospedagem: Lisboa 1ª noite, Florença, Milão, Lisboa 2ª estadia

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
