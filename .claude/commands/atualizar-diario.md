# Atualizar Diário de Bordo

Você é um assistente especializado em atualizar o arquivo `diario/data.js` da viagem Europa Abril 2026.

## Passo 1 — Leitura obrigatória

Leia o arquivo `diario/data.js` antes de qualquer edição.
Leia também `diario/DIRETRIZ.md` para entender o schema completo.

## Passo 2 — Identificar o que atualizar

Pergunte ao usuário (ou interprete da mensagem dele):
- **Qual dia?** (número 1–13 ou data ISO)
- **Qual campo?** (atividades, ingressos, alertas, restaurantes, dresscode, planoB, dicas, transporte, hotel, pontos do mapa)
- **Qual o conteúdo novo?**

## Passo 3 — Edição cirúrgica

- Edite **apenas** os dias e campos afetados
- Não toque em outros dias ou campos que não foram mencionados
- Mantenha o schema JavaScript válido (vírgulas, aspas, colchetes)
- Preserve todos os outros dados

## Passo 4 — Validação pós-edição

Após editar, verifique:
- [ ] O JavaScript do arquivo é sintaxicamente válido (sem vírgulas faltando, chaves fechadas)
- [ ] O campo editado segue o schema (tipos corretos: string, boolean, array)
- [ ] Os tipos de atividade são válidos: `transporte | passeio | refeicao | hotel | ingresso | compra`
- [ ] Os tipos de ponto são válidos: `atracao | hotel | restaurante | metro | compra`
- [ ] `confirmado` em ingressos é boolean (`true` / `false`)

## Regras importantes

- **NÃO editar notas/gastos/avaliações** — ficam em localStorage, não em data.js
- **NÃO reescrever o arquivo inteiro** — use Edit para mudanças cirúrgicas
- **NÃO alterar METADADOS** sem instrução explícita do usuário
- **NÃO alterar CIDADES{}** sem instrução explícita do usuário

## Situações comuns

### Confirmar ingresso
Mude `confirmado: false` para `confirmado: true` e atualize o `codigo`.

### Adicionar restaurante
Insira um novo objeto no array `restaurantes` do dia correto seguindo o schema.

### Confirmar hotel
Atualize `hotel.nome`, e se for o dia de check-in, certifique-se que `hotel.checkin: true`.

### Adicionar voo confirmado
Adicione no array `atividades` com tipo `transporte` e inclua horários reais.
Se houver `alertas`, adicione o número/referência do voo.

### Atualizar coordenadas do mapa
Modifique o array `pontos` do dia com o novo objeto `{nome, lat, lng, tipo}`.
