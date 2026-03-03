# Sync Docs

Skill para regenerar todos os arquivos xlsx/docx a partir de `diario/data.js`.

## O que faz

Executa em sequência os 4 scripts Python que geram os documentos derivados:

```bash
python3 scripts/create_roteiro.py
python3 scripts/create_reservas.py
python3 scripts/create_checklists.py
python3 scripts/create_financeiro.py
```

## Passos

1. Executar cada script na ordem acima
2. Verificar a saída de cada um (sem erro = OK; erro = reportar e parar)
3. Confirmar que os arquivos foram atualizados:
   - `ROTEIRO.docx`
   - `RESERVAS.docx`
   - `CHECKLISTS.xlsx`
   - `FINANCEIRO.xlsx`

## Quando usar

- Após atualizar dados em `diario/data.js` (hotel confirmado, ingresso, voo, etc.)
- Após atualizar `FINANCEIRO{}` ou `CHECKLISTS{}` em `diario/data.js`
- Para garantir que os documentos de campo estão sincronizados com a fonte primária

## Importante

- **Nunca editar** os arquivos xlsx/docx manualmente — eles são derivados
- Se um script falhar, investigar o erro antes de re-executar
- A fonte de verdade é sempre `diario/data.js`
