"""
Cria FINANCEIRO.xlsx com 5 abas:
  1. Ja Pago      — despesas pre-viagem confirmadas
  2. Orcamento    — estimativas por dia (3 adultos)
  3. Gastos       — input do usuario durante a viagem (dropdown + formula R$)
  4. Balanco      — orcado vs gasto por categoria (SUMIF automatico)
  5. Por Cidade   — orcado vs gasto por cidade (SUMIF automatico)
"""

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation

wb = Workbook()

# ── Paleta de cores ───────────────────────────────────────────────────────────
AZUL_ESCURO  = "1F4E79"
AZUL_CLARO   = "D6E4F0"
VERDE_ESCURO = "1A5E1A"
VERDE_CLARO  = "E2EFDA"
VERMELHO     = "CC0000"
LARANJA      = "FFF2CC"
CINZA        = "F5F5F5"
BRANCO       = "FFFFFF"

# ── Fontes ───────────────────────────────────────────────────────────────────
f_titulo   = Font(name="Arial", size=13, bold=True, color=AZUL_ESCURO)
f_header   = Font(name="Arial", size=10, bold=True, color=BRANCO)
f_secao    = Font(name="Arial", size=10, bold=True, color=AZUL_ESCURO)
f_normal   = Font(name="Arial", size=10)
f_bold     = Font(name="Arial", size=10, bold=True)
f_money    = Font(name="Arial", size=10, bold=True, color=AZUL_ESCURO)
f_alerta   = Font(name="Arial", size=10, bold=True, color=VERMELHO)
f_verde    = Font(name="Arial", size=10, bold=True, color=VERDE_ESCURO)
f_cinza    = Font(name="Arial", size=10, italic=True, color="888888")
f_nota     = Font(name="Arial", size=9,  italic=True, color="555555")

# ── Fills ─────────────────────────────────────────────────────────────────────
p_header   = PatternFill("solid", fgColor=AZUL_ESCURO)
p_secao    = PatternFill("solid", fgColor=AZUL_CLARO)
p_verde    = PatternFill("solid", fgColor=VERDE_CLARO)
p_laranja  = PatternFill("solid", fgColor=LARANJA)
p_cinza    = PatternFill("solid", fgColor=CINZA)

# ── Bordas ────────────────────────────────────────────────────────────────────
_thin  = Side(style="thin",   color="CCCCCC")
_thick = Side(style="medium", color=AZUL_ESCURO)
borda  = Border(left=_thin, right=_thin, top=_thin, bottom=_thin)

# ── Alinhamentos ─────────────────────────────────────────────────────────────
AL_C  = Alignment(horizontal="center", vertical="center")
AL_L  = Alignment(horizontal="left",   vertical="center", wrap_text=True)
AL_R  = Alignment(horizontal="right",  vertical="center")

# ── Helper ────────────────────────────────────────────────────────────────────
def cel(ws, row, col, value=None, font=None, fill=None, align=None,
        fmt=None, com_borda=True, merge_ate=None):
    c = ws.cell(row=row, column=col, value=value)
    if font:  c.font      = font
    if fill:  c.fill      = fill
    if align: c.alignment = align
    else:     c.alignment = AL_L
    if fmt:   c.number_format = fmt
    if com_borda: c.border = borda
    if merge_ate:
        ws.merge_cells(start_row=row, start_column=col,
                       end_row=row, end_column=merge_ate)
    return c

FMT_EUR = '€#,##0.00'
FMT_BRL = 'R$#,##0.00'
FMT_INT = '#,##0'
FMT_PCT = '0%'
CAMBIO  = 6.07


# ═════════════════════════════════════════════════════════════════════════════
# ABA 1 — JA PAGO
# ═════════════════════════════════════════════════════════════════════════════
ws1 = wb.active
ws1.title = "Ja Pago"
ws1.column_dimensions['A'].width = 38
ws1.column_dimensions['B'].width = 14
ws1.column_dimensions['C'].width = 13
ws1.column_dimensions['D'].width = 13
ws1.column_dimensions['E'].width = 24
ws1.column_dimensions['F'].width = 18
ws1.column_dimensions['G'].width = 14

# Título
ws1.merge_cells('A1:G1')
cel(ws1, 1, 1, "Ja Pago — Despesas Confirmadas Pre-Viagem",
    font=f_titulo, align=AL_C, com_borda=False)
ws1.row_dimensions[1].height = 26

# Cabeçalhos
HDRS1 = ["Item", "Data Pgto", "Valor EUR", "Valor R$",
          "Cartao / Booking", "Codigo/Ref", "Status"]
for i, h in enumerate(HDRS1, 1):
    cel(ws1, 3, i, h, font=f_header, fill=p_header, align=AL_C)
ws1.row_dimensions[3].height = 18

# Dados pre-preenchidos
JA_PAGO = [
    # item, data, eur, brl, cartao, ref, status
    ("Voo LIS->MAD TAP TP1010 (3 adultos)",
     "—", 270.88, 1644, "Mastercard *0330", "YDYXDH", "PAGO"),
    ("Apartamento Madrid Numancia (3 noites)",
     "—", 394.00, 2390, "Booking.com", "5982852411", "PAGO"),
    ("Hotel Roma Beauty Palace — Booking (3 noites)",
     "—", 375.30, 2272, "Booking.com", "6549088429", "PAGO"),
    ("Taxa municipal Roma (pagar na propriedade)",
     "12-15/abr", 45.00, 273, "Dinheiro/cartao", "—", "PENDENTE"),
    ("Deposito caucao Madrid (estornado em 14 dias)",
     "09/abr", 250.00, 1518, "Mastercard *0330", "—", "CAUCAO"),
]

r = 4
for item in JA_PAGO:
    nome, data, eur, brl, cartao, ref, status = item
    if status == "PAGO":
        f, p = f_verde, p_verde
    elif status == "PENDENTE":
        f, p = f_alerta, p_laranja
    else:
        f, p = f_cinza, p_cinza

    cel(ws1, r, 1, nome,   font=f, fill=p)
    cel(ws1, r, 2, data,   font=f, fill=p, align=AL_C)
    cel(ws1, r, 3, eur,    font=f, fill=p, align=AL_R, fmt=FMT_EUR)
    cel(ws1, r, 4, brl,    font=f, fill=p, align=AL_R, fmt=FMT_BRL)
    cel(ws1, r, 5, cartao, font=f, fill=p)
    cel(ws1, r, 6, ref,    font=f, fill=p, align=AL_C)
    cel(ws1, r, 7, status, font=f, fill=p, align=AL_C)
    r += 1

# Linha total (so itens PAGO: voo + madrid + roma = linhas 4,5,6)
cel(ws1, r, 1, "TOTAL DESEMBOLSADO (pre-viagem)",
    font=f_money, align=AL_R, merge_ate=2)
cel(ws1, r, 2, None, font=f_money)  # merged
cel(ws1, r, 3, "=C4+C5+C6", font=f_money, align=AL_R, fmt=FMT_EUR)
cel(ws1, r, 4, "=D4+D5+D6", font=f_money, align=AL_R, fmt=FMT_BRL)
for col in [5, 6, 7]:
    cel(ws1, r, col, None)
r += 2

# Nota
ws1.merge_cells(f'A{r}:G{r}')
cel(ws1, r, 1,
    "Caucao Madrid (EUR 250) e retida no check-in e devolvida em ate 14 dias — nao e custo definitivo.",
    font=f_nota, com_borda=False)


# ═════════════════════════════════════════════════════════════════════════════
# ABA 2 — ORCAMENTO POR DIA
# ═════════════════════════════════════════════════════════════════════════════
ws2 = wb.create_sheet("Orcamento")
ws2.column_dimensions['A'].width = 12
ws2.column_dimensions['B'].width = 22
ws2.column_dimensions['C'].width = 14
ws2.column_dimensions['D'].width = 14
ws2.column_dimensions['E'].width = 42
ws2.column_dimensions['F'].width = 28

ws2.merge_cells('A1:F1')
cel(ws2, 1, 1, "Orcamento por Dia — 3 Adultos (estimativas)",
    font=f_titulo, align=AL_C, com_borda=False)
ws2.row_dimensions[1].height = 26

HDRS2 = ["Data", "Cidade", "EUR Est (3p)", "R$ Est (3p)",
          "Ancoras de custo", "Plano B"]
for i, h in enumerate(HDRS2, 1):
    cel(ws2, 3, i, h, font=f_header, fill=p_header, align=AL_C)
ws2.row_dimensions[3].height = 18

DIAS = [
    ("08/abr", "Lisboa",            120,  728,
     "Chegada + Baixa leve",              "Descanso no hotel"),
    ("09/abr", "Lisboa -> Madrid",  160,  971,
     "Voo LIS-MAD + check-in",            "Passeio noturno leve"),
    ("10/abr", "Madrid",            280, 1700,
     "Palacio Real + Prado + Flamenco",   "Prado extra + shopping"),
    ("11/abr", "Madrid",            140,  850,
     "Retiro + Reina Sofia + Debod",      "Reina Sofia + Matadero"),
    ("12/abr", "Madrid -> Roma",    210, 1275,
     "Voo MAD-FCO + Trastevere",          "Jantar perto do hotel"),
    ("13/abr", "Roma",              300, 1821,
     "Coliseu/Foro guiado x3",            "Museus Capitolinos"),
    ("14/abr", "Roma",              310, 1882,
     "Vaticano guiado x3",                "Doria Pamphilj"),
    ("15/abr", "Roma -> Florenca",  190, 1153,
     "Trem x3 + Duomo",                   "Jantar proximo"),
    ("16/abr", "Florenca",          230, 1396,
     "Uffizi + Accademia x3",             "Museo del Duomo"),
    ("17/abr", "VCE/VRN/Milao",    400, 2428,
     "San Marco + 3 trens x3 + Verona",  "Accademia + Castelvecchio"),
    ("18/abr", "Milao -> Lisboa",   315, 1912,
     "Free walking + Duomo rooftop + voo", "Pinacoteca di Brera"),
    ("19/abr", "Lisboa",            170, 1032,
     "Belem + Alfama/fado",               "Museu Azulejo"),
    ("20/abr", "Lisboa",             35,  212,
     "Voo retorno",                       "VTC antecipado"),
]

r = 4
for d in DIAS:
    data, cidade, eur, brl, ancoras, planob = d
    cel(ws2, r, 1, data,    font=f_normal, align=AL_C)
    cel(ws2, r, 2, cidade,  font=f_normal)
    cel(ws2, r, 3, eur,     font=f_normal, align=AL_R, fmt=FMT_INT)
    cel(ws2, r, 4, brl,     font=f_normal, align=AL_R, fmt=FMT_INT)
    cel(ws2, r, 5, ancoras, font=f_normal)
    cel(ws2, r, 6, planob,  font=f_normal)
    r += 1

# Total
cel(ws2, r, 1, "TOTAL", font=f_money, align=AL_C)
cel(ws2, r, 2, None,    font=f_money)
cel(ws2, r, 3, f"=SUM(C4:C{r-1})", font=f_money, align=AL_R, fmt=FMT_INT)
cel(ws2, r, 4, f"=SUM(D4:D{r-1})", font=f_money, align=AL_R, fmt=FMT_INT)
cel(ws2, r, 5, None)
cel(ws2, r, 6, None)
r += 2

ws2.merge_cells(f'A{r}:F{r}')
cel(ws2, r, 1,
    "Cambio referencia: EUR 1 = R$ 6,07 — Revisar ao emitir passagens/ingressos.",
    font=f_nota, com_borda=False)


# ═════════════════════════════════════════════════════════════════════════════
# ABA 3 — GASTOS (input do usuario)
# ═════════════════════════════════════════════════════════════════════════════
ws3 = wb.create_sheet("Gastos")
ws3.column_dimensions['A'].width = 12
ws3.column_dimensions['B'].width = 18
ws3.column_dimensions['C'].width = 18
ws3.column_dimensions['D'].width = 32
ws3.column_dimensions['E'].width = 13
ws3.column_dimensions['F'].width = 13
ws3.column_dimensions['G'].width = 16
ws3.column_dimensions['H'].width = 28

ws3.merge_cells('A1:H1')
cel(ws3, 1, 1, "Gastos da Viagem — preencha aqui durante a viagem (1 linha por gasto)",
    font=f_titulo, align=AL_C, com_borda=False)
ws3.row_dimensions[1].height = 26

# Instrucoes
ws3.merge_cells('A2:H2')
cel(ws3, 2, 1,
    "Preencha: Data | Cidade (dropdown) | Categoria (dropdown) | Descricao | EUR. "
    "R$ e calculado automaticamente. Balanco e Por Cidade atualizam sozinhos.",
    font=f_nota, com_borda=False)

HDRS3 = ["Data", "Cidade", "Categoria", "Descricao",
          "EUR", "R$", "Quem Pagou", "Observacao"]
for i, h in enumerate(HDRS3, 1):
    cel(ws3, 3, i, h, font=f_header, fill=p_header, align=AL_C)
ws3.row_dimensions[3].height = 18

G_INICIO = 4
G_FIM    = 253   # 250 linhas para lancamentos

for row in range(G_INICIO, G_FIM + 1):
    for col in range(1, 9):
        c = ws3.cell(row=row, column=col)
        c.font   = f_normal
        c.border = borda
        c.alignment = AL_L
    # EUR
    ws3.cell(row=row, column=5).number_format = FMT_EUR
    ws3.cell(row=row, column=5).alignment = AL_R
    # R$ — formula automatica baseada em EUR
    c_brl = ws3.cell(row=row, column=6,
                     value=f'=IF(E{row}<>"",E{row}*{CAMBIO},"")')
    c_brl.number_format = FMT_BRL
    c_brl.alignment     = AL_R
    c_brl.font          = f_cinza

# Linha de total
TR = G_FIM + 1
ws3.merge_cells(f'A{TR}:D{TR}')
cel(ws3, TR, 1, "TOTAL GASTO", font=f_money, align=AL_R)
for col in [2, 3, 4]:
    ws3.cell(row=TR, column=col).border = borda
cel(ws3, TR, 5, f"=SUM(E{G_INICIO}:E{G_FIM})",
    font=f_money, align=AL_R, fmt=FMT_EUR)
cel(ws3, TR, 6, f"=SUM(F{G_INICIO}:F{G_FIM})",
    font=f_money, align=AL_R, fmt=FMT_BRL)
cel(ws3, TR, 7, None)
cel(ws3, TR, 8, None)

# Dropdowns
dv_cat = DataValidation(
    type="list",
    formula1='"Transporte,Alimentacao,Ingresso,Hospedagem,Compras,Gorjeta,Emergencia,Outro"',
    allow_blank=True,
    showDropDown=False)
dv_cat.sqref = f"C{G_INICIO}:C{G_FIM}"
ws3.add_data_validation(dv_cat)

dv_cid = DataValidation(
    type="list",
    formula1='"Lisboa,Madrid,Roma,Florenca,Veneza,Verona,Milao,Outro"',
    allow_blank=True,
    showDropDown=False)
dv_cid.sqref = f"B{G_INICIO}:B{G_FIM}"
ws3.add_data_validation(dv_cid)

r_nota = TR + 2
ws3.merge_cells(f'A{r_nota}:H{r_nota}')
cel(ws3, r_nota, 1,
    "R$ calculado automaticamente (EUR x 6,07). "
    "Para mudar o cambio: edite a formula da coluna F na primeira linha e arraste para baixo.",
    font=f_nota, com_borda=False)


# ═════════════════════════════════════════════════════════════════════════════
# ABA 4 — BALANCO (SUMIF por categoria)
# ═════════════════════════════════════════════════════════════════════════════
ws4 = wb.create_sheet("Balanco")
ws4.column_dimensions['A'].width = 24
ws4.column_dimensions['B'].width = 15
ws4.column_dimensions['C'].width = 15
ws4.column_dimensions['D'].width = 15
ws4.column_dimensions['E'].width = 12

ws4.merge_cells('A1:E1')
cel(ws4, 1, 1, "Balanco — Orcado vs Gasto Real por Categoria",
    font=f_titulo, align=AL_C, com_borda=False)
ws4.row_dimensions[1].height = 26

ws4.merge_cells('A2:E2')
cel(ws4, 2, 1,
    "Atualiza automaticamente conforme voce preenche a aba Gastos.",
    font=f_nota, com_borda=False)

HDRS4 = ["Categoria", "EUR Orcado", "EUR Gasto", "Diferenca", "% Usado"]
for i, h in enumerate(HDRS4, 1):
    cel(ws4, 3, i, h, font=f_header, fill=p_header, align=AL_C)
ws4.row_dimensions[3].height = 18

# Categorias: (label, orcado_eur, filtro_na_aba_gastos)
# Os filtros precisam casar exatamente com os valores do dropdown da aba Gastos
CATS = [
    ("Hospedagem",   1440, ["Hospedagem"]),
    ("Alimentacao",  1560, ["Alimentacao"]),
    ("Transporte",   1200, ["Transporte"]),
    ("Ingresso",      750, ["Ingresso"]),
    ("Gorjeta",        60, ["Gorjeta"]),
    ("Compras",       150, ["Compras"]),
    ("Emergencia",    285, ["Emergencia", "Outro"]),
]

GE = G_INICIO
GF = G_FIM

r = 4
for cat_label, orcado, filtros in CATS:
    cel(ws4, r, 1, cat_label, font=f_normal)
    cel(ws4, r, 2, orcado,    font=f_normal, align=AL_R, fmt=FMT_INT)

    # formula SUMIF — soma todos os filtros da categoria
    partes = "+".join(
        f'SUMIF(Gastos!C{GE}:C{GF},"{f}",Gastos!E{GE}:E{GF})'
        for f in filtros
    )
    cel(ws4, r, 3, f"={partes}", font=f_normal, align=AL_R, fmt=FMT_EUR)

    # diferenca = orcado - gasto (positivo = sobrou)
    cel(ws4, r, 4, f"=B{r}-C{r}", font=f_normal, align=AL_R, fmt=FMT_EUR)

    # % usado
    cel(ws4, r, 5, f"=IF(B{r}>0,C{r}/B{r},0)", font=f_normal, align=AL_C, fmt=FMT_PCT)
    r += 1

# Total
cel(ws4, r, 1, "TOTAL", font=f_money, align=AL_C)
cel(ws4, r, 2, f"=SUM(B4:B{r-1})", font=f_money, align=AL_R, fmt=FMT_INT)
cel(ws4, r, 3, f"=SUM(C4:C{r-1})", font=f_money, align=AL_R, fmt=FMT_EUR)
cel(ws4, r, 4, f"=B{r}-C{r}",      font=f_money, align=AL_R, fmt=FMT_EUR)
cel(ws4, r, 5, f"=IF(B{r}>0,C{r}/B{r},0)", font=f_money, align=AL_C, fmt=FMT_PCT)
r += 2

ws4.merge_cells(f'A{r}:E{r}')
cel(ws4, r, 1,
    "Diferenca positiva = ainda dentro do orcamento. "
    "Diferenca negativa = estourou o limite dessa categoria.",
    font=f_nota, com_borda=False)


# ═════════════════════════════════════════════════════════════════════════════
# ABA 5 — POR CIDADE (SUMIF por cidade)
# ═════════════════════════════════════════════════════════════════════════════
ws5 = wb.create_sheet("Por Cidade")
ws5.column_dimensions['A'].width = 22
ws5.column_dimensions['B'].width = 16
ws5.column_dimensions['C'].width = 16
ws5.column_dimensions['D'].width = 16

ws5.merge_cells('A1:D1')
cel(ws5, 1, 1, "Por Cidade — Orcado vs Gasto Real",
    font=f_titulo, align=AL_C, com_borda=False)
ws5.row_dimensions[1].height = 26

ws5.merge_cells('A2:D2')
cel(ws5, 2, 1,
    "Atualiza automaticamente conforme voce preenche a aba Gastos.",
    font=f_nota, com_borda=False)

HDRS5 = ["Cidade", "EUR Orcado (3p)", "EUR Gasto Real", "Saldo"]
for i, h in enumerate(HDRS5, 1):
    cel(ws5, 3, i, h, font=f_header, fill=p_header, align=AL_C)
ws5.row_dimensions[3].height = 18

# Os valores orcados sao estimativas por cidade; filtro casa com dropdown da aba Gastos
CIDADES = [
    ("Lisboa",  490),  # dias 08+parte09+18chegada+19+20
    ("Madrid",  620),  # parte09+10+11+parte12
    ("Roma",    820),  # parte12+13+14+parte15
    ("Florenca", 420), # parte15+16
    ("Veneza",  150),  # manha dia17
    ("Verona",   60),  # tarde dia17
    ("Milao",   480),  # noite dia17+18manha
]

r = 4
for cidade, orcado in CIDADES:
    cel(ws5, r, 1, cidade, font=f_normal)
    cel(ws5, r, 2, orcado, font=f_normal, align=AL_R, fmt=FMT_INT)
    cel(ws5, r, 3,
        f'=SUMIF(Gastos!B{GE}:B{GF},"{cidade}",Gastos!E{GE}:E{GF})',
        font=f_normal, align=AL_R, fmt=FMT_EUR)
    cel(ws5, r, 4, f"=B{r}-C{r}", font=f_normal, align=AL_R, fmt=FMT_EUR)
    r += 1

# Total
cel(ws5, r, 1, "TOTAL", font=f_money, align=AL_C)
cel(ws5, r, 2, f"=SUM(B4:B{r-1})", font=f_money, align=AL_R, fmt=FMT_INT)
cel(ws5, r, 3, f"=SUM(C4:C{r-1})", font=f_money, align=AL_R, fmt=FMT_EUR)
cel(ws5, r, 4, f"=B{r}-C{r}",      font=f_money, align=AL_R, fmt=FMT_EUR)
r += 2

ws5.merge_cells(f'A{r}:D{r}')
cel(ws5, r, 1,
    "Orcado por cidade e estimativa — o total nao inclui reserva de risco (EUR 495) "
    "nem custos de transporte entre cidades.",
    font=f_nota, com_borda=False)


# ── Salvar ────────────────────────────────────────────────────────────────────
OUTPUT = "/Users/maia/Documents/Viagem Portugal 2026/FINANCEIRO.xlsx"
wb.save(OUTPUT)
print(f"Criado: {OUTPUT}")
print("Abas: Ja Pago | Orcamento | Gastos | Balanco | Por Cidade")
