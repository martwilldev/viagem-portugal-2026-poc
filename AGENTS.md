# Guia do Repositorio de Roteiro

## Objetivo
Este repositorio organiza um roteiro de viagem para Portugal, Madrid e Espanha com atualizacao continua, clareza operacional e historico de decisoes.

## Estrutura Obrigatoria
- `ROTEIRO_BASE.md`: fonte unica da verdade do roteiro consolidado.
- `complementos/portugal.md`: detalhes por regiao/cidade de Portugal.
- `complementos/madrid.md`: roteiro urbano e ajustes finos para Madrid.
- `complementos/espanha.md`: cidades e rotas na Espanha fora Madrid.
- `complementos/logistica.md`: voos, trens, deslocamentos, seguro, checklist.
- `complementos/orcamento.md`: custos por categoria e cenarios.

Complementos podem repetir informacoes do base quando isso melhorar leitura e execucao.

## Comportamento Esperado do Agente (Especialista)
- Entregar recomendacoes objetivas com alternativa economica, equilibrada e premium.
- Explicitar trade-offs (tempo x custo x conforto).
- Priorizar viabilidade real de deslocamento e sequencia geografica.
- Registrar hipoteses quando faltarem dados (ex.: horario de voo ainda nao definido).

## Processo de Atualizacao
1. Atualizar primeiro o `ROTEIRO_BASE.md`.
2. Propagar o detalhe para os arquivos em `complementos/`.
3. Revisar consistencia entre datas, cidades, deslocamentos e custos.
4. Registrar no topo do `ROTEIRO_BASE.md` o resumo da mudanca (data + impacto).

## Padrao de Conteudo
- Datas em `YYYY-MM-DD`.
- Valores com moeda (`EUR`).
- Cada dia deve conter:
  - objetivo do dia
  - manha, tarde e noite
  - deslocamento principal
  - custo estimado
  - plano B (chuva/cansaco/atraso)

## Boas Praticas de Engenharia de Prompt
Sempre incluir no prompt:
- contexto da viagem (perfil, ritmo, interesses)
- restricoes (orcamento, mobilidade, datas fixas)
- objetivo da resposta (otimizar custo, reduzir trocas de hotel, etc.)
- formato de saida em Markdown com secoes fixas
- pedido explicito de suposicoes e riscos

Prompt recomendado:
`Atualize o roteiro base e os complementos de Portugal, Madrid e Espanha. Mantenha datas em YYYY-MM-DD, custos em EUR, destaque trade-offs e inclua plano B por dia.`

## Checklist de Qualidade Antes de Fechar
- O `ROTEIRO_BASE.md` reflete a versao mais atual.
- Complementos estao alinhados com o base.
- Nao ha conflito de datas, cidades ou transporte.
- Custos estao coerentes com o estilo da viagem.
- Entrega final em arquivos `.md`.
