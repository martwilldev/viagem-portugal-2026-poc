# Atualizar Hospedagem

Skill para editar `hospedagem/data.js` de forma cirúrgica.

## Passos

1. **Ler o arquivo** `hospedagem/data.js` antes de qualquer edição
2. **Identificar** o que precisa ser atualizado:
   - Hotel a confirmar (alterar `status` e adicionar dados de reserva)
   - Novo candidato (adicionar ao array HOTEIS_SEED)
   - Alteração de roteiro (atualizar datas ou cidades)
3. **Editar cirurgicamente** — apenas os campos afetados, sem reescrever o arquivo
4. **Sincronizar com diário**: se um hotel foi confirmado, atualizar também `hotel.nome` no dia correspondente em `diario/data.js`
5. **Validar JS** ao final — verificar aspas, vírgulas, colchetes

## Regras

- `hospedagem/data.js` é a fonte de verdade dos hotéis (candidatos + confirmados)
- `localStorage` prefix: `viagem2026_` (avaliações e notas ficam ali — não editar em data.js)
- Status válidos para hotéis: `confirmado | candidato | descartado`
- Ao confirmar hotel: registrar Booking #, PIN, datas, valor em `diario/data.js` no campo `hotel{}` do dia correto
- Alertas de logística para hospedagem pendente: ver `AGENTS.md` seção "Alertas de Logística"
