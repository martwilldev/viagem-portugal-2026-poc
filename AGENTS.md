# Guia do Repositorio — Viagem Portugal/Espanha/Italia 2026

## Arquivos Principais (fonte da verdade)

| Arquivo | Conteudo |
|---|---|
| `FINANCEIRO.xlsx` | Ja Pago, Orcamento, Gastos, Balanco, Por Cidade |
| `ROTEIRO.xlsx` | Roteiro diario estruturado por dia/cidade |
| `CHECKLISTS.xlsx` | Documentos, Mala, Compras, Pre-Viagem |
| `RESERVAS.docx` | Guia de campo offline com reservas e emergencias |

Estes sao os arquivos que devem ser consultados, editados e impressos.

## Scripts

A pasta `scripts/` contem os arquivos `.py` que geram os arquivos principais acima.

**Regra:** os scripts podem ser consultados e usados como referencia, mas devem sempre estar alinhados com o output correspondente.
- O arquivo de saida (xlsx/docx) e o ponto de validacao do usuario — e ele que vale.
- Qualquer mudanca feita no script deve ser refletida no output apos execucao.
- Em caso de divergencia entre script e output, o output prevalece.

Scripts disponiveis:
- `scripts/create_financeiro.py` → gera `FINANCEIRO.xlsx`
- `scripts/create_roteiro.py` → gera `ROTEIRO.xlsx`
- `scripts/create_checklists.py` → gera `CHECKLISTS.xlsx`
- `scripts/create_reservas.py` → gera `RESERVAS.docx`

## Comportamento Esperado do Agente

- Consultar os arquivos de output para informacoes de viagem.
- Usar scripts apenas para aplicar mudancas em lote ou regenerar tabelas.
- Manter os outputs sempre sincronizados apos qualquer alteracao via script.
- Registrar decisoes importantes no AGENTS.md.

## Boas Praticas

- Datas em `DD/MM/YYYY` (padrao viagem).
- Valores em EUR com cambio referencia EUR 1 = BRL 6,07.
- Ao atualizar via script: rodar, verificar output, depois considerar commit.
