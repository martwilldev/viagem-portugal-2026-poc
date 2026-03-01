"""
Cria ROTEIRO.xlsx com 5 abas:
  1. Linha do Tempo  — visao macro 08-20/abr
  2. Dia a Dia       — hora a hora por dia com plano B
  3. Transporte      — voos + trens + transfers, status e codigos
  4. Hospedagem      — todas as cidades, status, datas e detalhes
  5. Passeios        — ingressos e tours, preco, slot e status
"""

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side

wb = Workbook()

# ── Paleta ────────────────────────────────────────────────────────────────────
AZUL      = "1F4E79"
AZUL_L    = "D6E4F0"
VERDE     = "1A5E1A"
VERDE_L   = "E2EFDA"
LARANJA   = "C65911"
LARANJA_L = "FCE4D6"
ROXO      = "5B2C8D"
ROXO_L    = "EDE7F6"
CINZA     = "595959"
CINZA_L   = "F5F5F5"
VERMELHO  = "CC0000"
AMARELO_L = "FFF2CC"
BRANCO    = "FFFFFF"

# Cores por cidade (para Dia a Dia)
COR_DIA = {
    "Lisboa":   ("2E75B6", "DEEAF1"),
    "Madrid":   ("843C0C", "FCE4D6"),
    "Roma":     ("833C00", "FCE4D6"),
    "Florenca": ("375623", "E2EFDA"),
    "Veneza":   ("1F4E79", "D6E4F0"),
    "Verona":   ("7030A0", "EDE7F6"),
    "Milao":    ("595959", "EDEDED"),
    "Transito": ("404040", "F2F2F2"),
}

# ── Estilos ───────────────────────────────────────────────────────────────────
def fnt(bold=False, size=10, color="000000", italic=False):
    return Font(name="Arial", size=size, bold=bold,
                color=color, italic=italic)

def fill(color):
    return PatternFill("solid", fgColor=color)

_t = Side(style="thin", color="CCCCCC")
borda = Border(left=_t, right=_t, top=_t, bottom=_t)

AL_C = Alignment(horizontal="center", vertical="center", wrap_text=True)
AL_L = Alignment(horizontal="left",   vertical="center", wrap_text=True)
AL_R = Alignment(horizontal="right",  vertical="center")

def w(ws, row, col, val=None, bold=False, color="000000", bg=None,
      align=None, fmt=None, size=10, italic=False, merge_ate=None):
    c = ws.cell(row=row, column=col, value=val)
    c.font      = fnt(bold=bold, size=size, color=color, italic=italic)
    c.alignment = align if align else AL_L
    c.border    = borda
    if bg:  c.fill = fill(bg)
    if fmt: c.number_format = fmt
    if merge_ate:
        ws.merge_cells(start_row=row, start_column=col,
                       end_row=row,   end_column=merge_ate)
    return c

def hdr(ws, row, cols, labels, bg=AZUL):
    for i, label in enumerate(labels):
        c = ws.cell(row=row, column=cols[i], value=label)
        c.font      = fnt(bold=True, color=BRANCO)
        c.fill      = fill(bg)
        c.alignment = AL_C
        c.border    = borda
    ws.row_dimensions[row].height = 18

def titulo(ws, row, ncols, texto):
    ws.merge_cells(start_row=row, start_column=1,
                   end_row=row,   end_column=ncols)
    c = ws.cell(row=row, column=1, value=texto)
    c.font      = fnt(bold=True, size=13, color=AZUL)
    c.alignment = AL_C
    ws.row_dimensions[row].height = 26


# ══════════════════════════════════════════════════════════════════════════════
# ABA 1 — LINHA DO TEMPO
# ══════════════════════════════════════════════════════════════════════════════
ws1 = wb.active
ws1.title = "Linha do Tempo"
ws1.column_dimensions['A'].width = 12
ws1.column_dimensions['B'].width = 8
ws1.column_dimensions['C'].width = 24
ws1.column_dimensions['D'].width = 12
ws1.column_dimensions['E'].width = 10
ws1.column_dimensions['F'].width = 38
ws1.column_dimensions['G'].width = 13
ws1.column_dimensions['H'].width = 13

titulo(ws1, 1, 8, "Linha do Tempo — Viagem Portugal / Espanha / Italia 2026")
hdr(ws1, 3, range(1, 9),
    ["Data", "Dia", "Cidade", "Pais", "Pernoite",
     "Objetivo do dia", "EUR Est (3p)", "R$ Est (3p)"])

TEMPO = [
    # data, dia#, cidade, pais, pernoite, objetivo, eur, brl
    ("08/abr/26", "Dia 01", "Lisboa",             "Portugal",  "Lisboa",  "Ajuste de fuso, passeio leve",                    120,   728),
    ("09/abr/26", "Dia 02", "Lisboa -> Madrid",   "PT / ES",   "Madrid",  "Voo LIS-MAD + check-in",                          160,   971),
    ("10/abr/26", "Dia 03", "Madrid",             "Espanha",   "Madrid",  "Centro historico + Prado + Flamenco",              280,  1700),
    ("11/abr/26", "Dia 04", "Madrid",             "Espanha",   "Madrid",  "Retiro + Reina Sofia + Debod",                    140,   850),
    ("12/abr/26", "Dia 05", "Madrid -> Roma",     "ES / IT",   "Roma",    "Voo MAD-FCO + Trastevere",                        210,  1275),
    ("13/abr/26", "Dia 06", "Roma",               "Italia",    "Roma",    "Coliseu + Foro Romano guiado",                    300,  1821),
    ("14/abr/26", "Dia 07", "Roma",               "Italia",    "Roma",    "Vaticano + Sistina guiado",                       310,  1882),
    ("15/abr/26", "Dia 08", "Roma -> Florenca",   "Italia",    "Florenca","Trem AV + Duomo + Oltrarno",                      190,  1153),
    ("16/abr/26", "Dia 09", "Florenca",           "Italia",    "Florenca","Uffizi + Accademia",                              230,  1396),
    ("17/abr/26", "Dia 10", "FLR->VCE->VRN->MIL","Italia",    "Milao",   "San Marco + Verona + chegada Milao",              400,  2428),
    ("18/abr/26", "Dia 11", "Milao -> Lisboa",    "IT / PT",   "Lisboa",  "Free tour + Duomo rooftop + voo MIL-LIS",         315,  1912),
    ("19/abr/26", "Dia 12", "Lisboa",             "Portugal",  "Lisboa",  "Belem + Alfama/fado",                             170,  1032),
    ("20/abr/26", "Dia 13", "Lisboa (saida)",     "Portugal",  "—",       "Voo retorno 11:00",                                35,   212),
]

r = 4
for d in TEMPO:
    data, dia, cidade, pais, pern, obj, eur, brl = d
    # cor de fundo por grupo
    if "Madrid" in cidade:   bg = LARANJA_L
    elif "Roma" in cidade or "Florenca" in cidade: bg = VERDE_L
    elif "VCE" in cidade or "Milao" in cidade:  bg = CINZA_L
    else:                    bg = AZUL_L

    w(ws1, r, 1, data,  align=AL_C, bg=bg)
    w(ws1, r, 2, dia,   align=AL_C, bg=bg)
    w(ws1, r, 3, cidade, bold=True, bg=bg)
    w(ws1, r, 4, pais,  align=AL_C, bg=bg)
    w(ws1, r, 5, pern,  align=AL_C, bg=bg)
    w(ws1, r, 6, obj,   bg=bg)
    w(ws1, r, 7, eur,   align=AL_R, fmt="#,##0", bg=bg)
    w(ws1, r, 8, brl,   align=AL_R, fmt="#,##0", bg=bg)
    r += 1

# Total
w(ws1, r, 1, "TOTAL", bold=True, color=AZUL, merge_ate=6, align=AL_R)
for col in range(2, 7): ws1.cell(row=r, column=col).border = borda
w(ws1, r, 7, f"=SUM(G4:G{r-1})", bold=True, color=AZUL, align=AL_R, fmt="#,##0")
w(ws1, r, 8, f"=SUM(H4:H{r-1})", bold=True, color=AZUL, align=AL_R, fmt="#,##0")
r += 2
ws1.merge_cells(f"A{r}:H{r}")
c = ws1.cell(row=r, column=1,
    value="Cambio referencia: EUR 1 = R$ 6,07 — 3 adultos — revisado em 2026-02-28")
c.font = fnt(size=9, italic=True, color="555555")
c.border = borda


# ══════════════════════════════════════════════════════════════════════════════
# ABA 2 — DIA A DIA
# ══════════════════════════════════════════════════════════════════════════════
ws2 = wb.create_sheet("Dia a Dia")
ws2.column_dimensions['A'].width = 7   # Hora
ws2.column_dimensions['B'].width = 36  # Atividade
ws2.column_dimensions['C'].width = 10  # Duracao
ws2.column_dimensions['D'].width = 16  # EUR (3p)
ws2.column_dimensions['E'].width = 12  # Transporte
ws2.column_dimensions['F'].width = 22  # Reserva/QR
ws2.column_dimensions['G'].width = 28  # Plano B
ws2.column_dimensions['H'].width = 14  # Tipo

titulo(ws2, 1, 8, "Dia a Dia — Hora a Hora com Plano B")

NCOLS = 8

def dia_header(ws, row, dia_num, data_str, cidade, obj, fg, bg):
    ws.merge_cells(start_row=row, start_column=1,
                   end_row=row,   end_column=NCOLS)
    c = ws.cell(row=row, column=1,
                value=f"  Dia {dia_num:02d} — {data_str} — {cidade}  |  {obj}")
    c.font      = fnt(bold=True, size=11, color=fg)
    c.fill      = fill(bg)
    c.alignment = AL_L
    c.border    = borda
    ws.row_dimensions[row].height = 20

def act(ws, row, hora, ativ, dur, eur_3p, transp, reserva, planob, tipo, bg=None):
    vals = [hora, ativ, dur, eur_3p, transp, reserva, planob, tipo]
    for col, val in enumerate(vals, 1):
        c = ws.cell(row=row, column=col, value=val)
        c.font      = fnt(size=10)
        c.alignment = AL_L
        c.border    = borda
        if bg: c.fill = fill(bg)
        if col == 4 and isinstance(val, (int, float)):
            c.number_format = "EUR #,##0.00"
    ws.row_dimensions[row].height = 15

# ─── Dados por dia ───────────────────────────────────────────────────────────
# act(): hora | atividade | duracao | EUR (3p) | transporte | reserva/QR | plano B | tipo

DIAS = [
  # DIA 01
  {"num": 1, "data": "08/abr/26", "cidade": "Lisboa",
   "obj": "Ajuste de fuso — passeio leve",
   "cor": COR_DIA["Lisboa"],
   "ativ": [
     ("11:45", "Chegada LIS — metro/VTC para hotel",     "30 min",  18,     "Metro/VTC",  "—",               "Ir direto ao hotel se cansaco",        "Pago (transporte)"),
     ("14:00", "Almoco leve — Chiado",                    "1h",      45,     "Caminhada",  "—",               "—",                                     "Pago"),
     ("16:00", "Baixa / Praca do Comercio",               "1h",       0,     "Caminhada",  "—",               "Encerrar cedo se jet lag",              "Gratis"),
     ("20:00", "Jantar — Time Out / Alfama",              "1h",      75,     "Caminhada",  "Reserva se fado", "Jantar perto do hotel",                 "Pago"),
   ]},
  # DIA 02
  {"num": 2, "data": "09/abr/26", "cidade": "Lisboa -> Madrid",
   "obj": "Voo LIS-MAD — TAP TP1010 07:45 — Ref YDYXDH",
   "cor": COR_DIA["Transito"],
   "ativ": [
     ("05:30", "Saida hotel -> aeroporto LIS (VTC/taxi)",    "20 min",  18,    "VTC/taxi",   "—",               "Metro so abre 06:30 — VTC obrigatorio", "Pago (transporte)"),
     ("07:45", "VOO TAP TP1010 LIS->MAD (chegada 10:05)",    "1h20",   270.88, "Voo",        "YDYXDH",          "—",                                     "PAGO — confirmado"),
     ("10:45", "Aeroporto MAD -> Madrid Numancia (L8->L1)",   "40 min",  12,    "Metro",      "—",               "Taxi ~EUR 30-40 se cansaco",            "Pago (transporte)"),
     ("13:30", "Almoco rapido (Vallecas ou centro)",           "1h",      42,    "Caminhada",  "—",               "—",                                     "Pago"),
     ("15:00", "Check-in Madrid Numancia (webapp + caucao)",   "30 min",   0,    "—",          "Booking 5982852411 PIN 6166", "Ter smartphone + cartao credito", "Obrigatorio"),
     ("16:00", "Passeio Gran Via / Sol",                       "1h",       0,    "Metro",      "—",               "Descansar no apartamento se cansaco",   "Gratis"),
     ("20:00", "Tapas — Sol / Gran Via",                       "1h",      53,    "Caminhada",  "Reserva?",        "—",                                     "Pago"),
   ]},
  # DIA 03
  {"num": 3, "data": "10/abr/26", "cidade": "Madrid",
   "obj": "Centro historico + Prado + Flamenco Cardamomo",
   "cor": COR_DIA["Madrid"],
   "ativ": [
     ("09:00", "Palacio Real (chegar 08:45)",          "1h30", 45,    "Caminhada", "QR Palacio Real",    "Ampliar Prado se fechado",              "Pago"),
     ("10:45", "Catedral de La Almudena",              "40min",  0,    "Caminhada", "—",                  "—",                                     "Gratis"),
     ("12:00", "Plaza Mayor",                          "45min",  0,    "Caminhada", "—",                  "—",                                     "Gratis"),
     ("13:00", "Mercado de San Miguel (petisco)",      "30min", 38,    "Caminhada", "—",                  "Nao usar como almoco principal",        "Pago"),
     ("14:00", "Almoco — menu del dia",                "1h",    45,    "Caminhada", "Reserva se lotado",  "Casa Toni / La Campana / El Sur",       "Pago"),
     ("16:00", "Museu do Prado (foco Velazquez/Goya)", "2h",    45,    "Caminhada", "QR Prado",           "Ampliar tempo no Prado (ate 20h)",      "Pago"),
     ("18:30", "Paseo do Prado -> Fonte de Cibeles",  "45min",  0,    "Caminhada", "—",                  "—",                                     "Gratis"),
     ("20:45", "Combo tapas + Flamenco Cardamomo 21h","2h",   195,    "Caminhada", "QR Cardamomo",       "Chegar 15-20 min antes — jantar incluso","Pago — Civitatis"),
   ]},
  # DIA 04
  {"num": 4, "data": "11/abr/26", "cidade": "Madrid",
   "obj": "Retiro + Reina Sofia + Debod (por do sol)",
   "cor": COR_DIA["Madrid"],
   "ativ": [
     ("09:00", "Parque do Retiro (Palacio Cristal + Lago)", "1h30",  0,  "Caminhada", "—",               "—",                                     "Gratis"),
     ("11:00", "Museu Reina Sofia (Guernica)",              "1h30", 36,  "Caminhada", "QR Reina Sofia",   "Matadero Madrid como plano B",          "Pago"),
     ("13:30", "Almoco — La Latina",                        "1h",   56,  "Caminhada", "Reserva?",         "Juana La Loca / Almeria / Casa Lucas",  "Pago"),
     ("15:00", "Passeio La Latina (ruas medievais)",         "1h",    0,  "Caminhada", "—",               "—",                                     "Gratis"),
     ("17:30", "Metro La Latina -> Plaza de Espana",         "15min", 5,  "Metro",     "—",               "—",                                     "Pago (transporte)"),
     ("18:30", "Templo de Debod (por do sol)",               "45min", 0,  "Caminhada", "—",               "Chegar 30 min antes. Chuva: Circulo de Bellas Artes", "Gratis"),
     ("20:30", "Jantar / bar — Chueca",                      "1h",   75,  "Caminhada", "—",               "—",                                     "Pago"),
   ]},
  # DIA 05
  {"num": 5, "data": "12/abr/26", "cidade": "Madrid -> Roma",
   "obj": "Voo MAD-FCO — chegada Roma + Trastevere",
   "cor": COR_DIA["Transito"],
   "ativ": [
     ("06:00", "Check-out + metro/taxi -> Aeroporto MAD",   "40min",  12,  "Metro/taxi", "—",              "Taxi ~EUR 30-40 se necessario",         "Pago (transporte)"),
     ("08:00", "VOO MAD -> FCO (manha)",                    "2h",      0,  "Voo",        "Boarding",       "Confirmar terminal MAD e FCO",          "Pago — pendente"),
     ("11:45", "Aeroporto FCO -> Termini (Leonardo Express)","35min",  42,  "Trem",       "Bilhete Leonardo","EUR 14 p.p. — maquina amarela FCO",    "Pago (transporte)"),
     ("12:30", "Termini -> Hotel Beauty Palace (350m a pe)","5min",    0,  "Caminhada",  "Booking 6549088429 PIN 4156", "Check-in a partir 14h — depositar malas", "Pago"),
     ("13:30", "Almoco leve perto do hotel",                "1h",     53,  "Caminhada",  "—",              "La Mensa do Bacco (20m) / Trattoria Cecio (20m)", "Pago"),
     ("17:00", "Passeio Trastevere",                        "1h30",    0,  "Caminhada",  "—",              "—",                                     "Gratis"),
     ("19:30", "Jantar Trastevere",                         "1h",     83,  "Caminhada",  "Reserva?",       "Chegar antes das 23:30 (sobretaxa EUR 30)", "Pago"),
   ]},
  # DIA 06
  {"num": 6, "data": "13/abr/26", "cidade": "Roma",
   "obj": "Coliseu + Foro Romano guiado (Civitatis)",
   "cor": COR_DIA["Roma"],
   "ativ": [
     ("08:15", "Saida para Coliseu (metro B)",               "15min",   5,  "Metro B",    "—",              "—",                                     "Pago (transporte)"),
     ("09:00", "Coliseu + Foro + Palatino (guiado)",         "3h",    174,  "Caminhada",  "QR Coliseu guiado","~EUR 58 p.p. — chegar 30 min antes",  "Pago — Civitatis"),
     ("12:30", "Almoco — Monti",                             "1h",     53,  "Caminhada",  "—",              "—",                                     "Pago"),
     ("14:30", "Fontana di Trevi + Piazza di Spagna",        "1h30",    0,  "Caminhada",  "—",              "Museus Capitolinos como plano B",       "Gratis"),
     ("19:30", "Jantar — Monti / Trastevere",                "1h",     75,  "Caminhada",  "Reserva?",       "—",                                     "Pago"),
   ]},
  # DIA 07
  {"num": 7, "data": "14/abr/26", "cidade": "Roma",
   "obj": "Vaticano + Sistina guiado (Civitatis)",
   "cor": COR_DIA["Roma"],
   "ativ": [
     ("08:00", "Saida para Vaticano",                        "20min",   5,  "Metro/VTC",  "—",              "—",                                     "Pago (transporte)"),
     ("08:30", "Museus Vaticanos + Sistina (guiado)",        "3h",    174,  "Caminhada",  "QR Vaticanos guiado","~EUR 58 p.p. — ombros/joelhos cobertos","Pago — Civitatis"),
     ("12:30", "Almoco — Prati",                             "1h",     53,  "Caminhada",  "Reserva?",       "—",                                     "Pago"),
     ("15:00", "Castel Sant'Angelo (opcional)",              "1h",     36,  "Caminhada",  "Ticket local",   "Doria Pamphilj como plano B",           "Pago (opcional)"),
     ("19:30", "Jantar — Navona / Pantheon",                 "1h",     75,  "Caminhada",  "Reserva?",       "—",                                     "Pago"),
   ]},
  # DIA 08
  {"num": 8, "data": "15/abr/26", "cidade": "Roma -> Florenca",
   "obj": "Trem AV + Duomo + Oltrarno",
   "cor": COR_DIA["Florenca"],
   "ativ": [
     ("08:00", "Saida hotel -> Termini (350m a pe)",         "5min",    0,  "Caminhada",  "—",              "Check-out ate 10h; depositar malas se necessario", "—"),
     ("08:30", "Trem AV ROM -> FLR (assento reservado)",     "1h35",  120,  "Trem AV",    "Bilhete AV",     "Sentar lado esquerdo para vistas",      "Pago"),
     ("12:00", "Check-in hotel + Duomo exterior",            "1h",      0,  "Caminhada",  "—",              "—",                                     "Gratis"),
     ("13:00", "Almoco — Mercato San Lorenzo",               "1h",     45,  "Caminhada",  "—",              "—",                                     "Pago"),
     ("17:00", "Passeio Oltrarno",                           "1h30",    0,  "Caminhada",  "—",              "—",                                     "Gratis"),
     ("20:00", "Jantar — Oltrarno / Trattoria Mario",        "1h",     75,  "Caminhada",  "Reserva D-1",    "Jantar perto do hotel",                 "Pago"),
   ]},
  # DIA 09
  {"num": 9, "data": "16/abr/26", "cidade": "Florenca",
   "obj": "Uffizi + Accademia (ingressos simples oficiais)",
   "cor": COR_DIA["Florenca"],
   "ativ": [
     ("08:30", "Caminhada para Uffizi",                      "15min",   0,  "Caminhada",  "—",              "—",                                     "Gratis"),
     ("09:00", "Uffizi — ingresso simples",                  "2h",     75,  "Caminhada",  "QR Uffizi",      "Chegar 15 min antes — sem mochila grande","Pago — oficial"),
     ("12:30", "Almoco — centro",                            "1h",     45,  "Caminhada",  "—",              "—",                                     "Pago"),
     ("14:00", "Accademia (David) — ingresso simples",       "1h30",   51,  "Caminhada",  "QR Accademia",   "Chegar 15 min antes",                   "Pago — oficial"),
     ("18:30", "Piazzale Michelangelo (por do sol)",         "1h",      0,  "Caminhada",  "—",              "Museo del Duomo como plano B",          "Gratis"),
     ("20:00", "Jantar — Oltrarno",                          "1h",     75,  "Caminhada",  "Reserva?",       "—",                                     "Pago"),
   ]},
  # DIA 10
  {"num": 10, "data": "17/abr/26", "cidade": "FLR -> VCE -> VRN -> Milao",
   "obj": "Dia critico: San Marco + Verona + chegada Milao (3 trens)",
   "cor": COR_DIA["Veneza"],
   "ativ": [
     ("06:15", "Saida hotel -> SMN (caminhada)",             "15min",   0,  "Caminhada",  "—",              "—",                                     "Gratis"),
     ("06:30", "Trem AV FLR -> VCE (06:30-08:35)",          "2h05",  150,  "Trem AV",    "Bilhete AV",     "Assento reservado",                     "Pago"),
     ("09:00", "Vaporetto linha 1/2 -> San Marco",           "30min",  75,  "Vaporetto",  "Bilhete 24h",    "Validar bilhete — multa alta",          "Pago"),
     ("10:00", "Caminhada San Marco <-> Rialto",             "1h",      0,  "Caminhada",  "Free tour 11h (opcional)", "Free tour Civitatis se houver folga", "Gratis (opcional)"),
     ("10:30", "Basilica de San Marco",                      "1h",      9,  "Caminhada",  "Fast-track",     "Entrada gratis; fast-track se fila",    "Gratis / Pago fast-track"),
     ("12:30", "Almoco proximo Rialto",                      "1h",     65,  "Caminhada",  "—",              "Prioridade: nao perder trem 15h",       "Pago"),
     ("15:00", "Trem VCE -> VRN (~15:00-16:40)",            "1h40",   83,  "Trem",       "Bilhete",        "Validar bilhete — conferir plataforma", "Pago"),
     ("17:00", "Verona — Piazza delle Erbe / Arena externa", "1h",      0,  "Caminhada",  "Locker estacao", "Free tour 17h se chegar a tempo",       "Gratis"),
     ("18:30", "Trem VRN -> MIL (~18:00-19:20)",            "1h20",   90,  "Trem AV",    "Bilhete AV",     "Chegar 20 min antes — Milano Centrale", "Pago"),
     ("21:00", "Jantar — Brera / Isola",                    "1h",     90,  "Caminhada",  "Reserva?",       "—",                                     "Pago"),
   ]},
  # DIA 11
  {"num": 11, "data": "18/abr/26", "cidade": "Milao -> Lisboa",
   "obj": "Manha em Milao + voo MIL-LIS (noite)",
   "cor": COR_DIA["Milao"],
   "ativ": [
     ("09:00", "Free walking tour Civitatis (ponto Duomo)", "2h30",   38,  "Caminhada",  "Reserva QR Civitatis","Chegar 08:50 — gorjeta EUR 10-15 p.p.","Gratis — Civitatis"),
     ("12:00", "Duomo + rooftop",                          "1h30",   45,  "Caminhada",  "QR Duomo (rooftop)","Chegar 15 min antes — reservar online","Pago — oficial"),
     ("13:30", "Almoco — centro / Brera",                  "1h",     60,  "Caminhada",  "—",               "—",                                     "Pago"),
     ("15:00", "Castello Sforzesco + Parco Sempione",      "2h",     15,  "Caminhada",  "Ticket local",    "Pinacoteca di Brera como plano B",      "Pago"),
     ("17:30", "Hotel -> Aeroporto LIN/MXP",               "40-60min",35, "Metro/Malpensa","Bilhete",      "Sair 17:30 — margem 3h para voo",       "Pago (transporte)"),
     ("19:30", "VOO MIL -> LIS (noite)",                   "3h",      0,  "Voo",        "Boarding",       "Confirmar LIN vs MXP com antecedencia", "Pago — pendente"),
     ("22:30", "Chegada LIS -> hotel",                     "40min",  12,  "Metro/VTC",  "—",               "Metro ou VTC dependendo do horario",    "Pago (transporte)"),
   ]},
  # DIA 12
  {"num": 12, "data": "19/abr/26", "cidade": "Lisboa",
   "obj": "Belem + Alfama + fado leve",
   "cor": COR_DIA["Lisboa"],
   "ativ": [
     ("09:00", "Belem — Mosteiro / Torre / Pasteis",       "3h",     30,  "Tram/VTC",   "Tickets online?", "Filas no Mosteiro — comprar online",    "Pago"),
     ("13:00", "Almoco — Belem / LX Factory",              "1h",     53,  "Caminhada",  "—",               "—",                                     "Pago"),
     ("15:00", "MAAT / LX Factory",                        "2h",     23,  "Caminhada",  "—",               "Museu Azulejo como plano B",            "Pago"),
     ("19:30", "Alfama + fado leve",                       "2h",     90,  "VTC/Caminhada","Reserva fado",  "Free walking Baixa/Alfama antes",       "Pago"),
   ]},
  # DIA 13
  {"num": 13, "data": "20/abr/26", "cidade": "Lisboa (saida)",
   "obj": "Voo retorno 11:00 — sair hotel 08:00",
   "cor": COR_DIA["Transito"],
   "ativ": [
     ("07:00", "Cafe da manha + ultima verificacao bagagem","30min",   0,  "—",          "—",               "—",                                     "—"),
     ("08:00", "Saida hotel -> Aeroporto LIS (3h de margem)","40min",  9,  "Metro/VTC",  "Boarding pass",   "VTC se metro instavel",                 "Pago (transporte)"),
     ("11:00", "VOO retorno",                               "—",       0,  "Voo",        "Boarding",        "—",                                     "Pago — pendente"),
   ]},
]

# ── Renderiza Dia a Dia ───────────────────────────────────────────────────────
hdr(ws2, 3, range(1, 9),
    ["Hora", "Atividade / Local", "Duracao", "EUR (3p)",
     "Transporte", "Reserva / QR", "Plano B", "Tipo"])

r = 4
for dia in DIAS:
    fg, bg = dia["cor"]
    dia_header(ws2, r, dia["num"], dia["data"], dia["cidade"], dia["obj"], fg, bg)
    r += 1
    for a in dia["ativ"]:
        act(ws2, r, *a)
        r += 1
    # linha separadora
    for col in range(1, 9):
        c = ws2.cell(row=r, column=col)
        c.fill  = fill("EEEEEE")
        c.border = borda
    ws2.row_dimensions[r].height = 6
    r += 1


# ══════════════════════════════════════════════════════════════════════════════
# ABA 3 — TRANSPORTE
# ══════════════════════════════════════════════════════════════════════════════
ws3 = wb.create_sheet("Transporte")
ws3.column_dimensions['A'].width = 8
ws3.column_dimensions['B'].width = 10
ws3.column_dimensions['C'].width = 12
ws3.column_dimensions['D'].width = 28
ws3.column_dimensions['E'].width = 18
ws3.column_dimensions['F'].width = 18
ws3.column_dimensions['G'].width = 14
ws3.column_dimensions['H'].width = 18
ws3.column_dimensions['I'].width = 32

titulo(ws3, 1, 9, "Transporte — Voos, Trens e Transfers")
hdr(ws3, 3, range(1, 10),
    ["Tipo", "Data", "Horario", "Trecho", "Modal / Cia",
     "EUR (3p)", "Status", "Codigo/Ref", "Observacao"])

# PAGO=verde, pendente=amarelo, informativo=branco
def t_row(ws, r, tipo, data, hora, trecho, modal, eur, status, cod, obs):
    bg = VERDE_L if status == "PAGO" else (AMARELO_L if status == "pendente" else None)
    bold_s = status == "PAGO"
    vals = [tipo, data, hora, trecho, modal, eur, status, cod, obs]
    for col, val in enumerate(vals, 1):
        c = ws.cell(row=r, column=col, value=val)
        c.font = fnt(bold=bold_s and col in (1, 6, 7), size=10,
                     color=VERDE if status == "PAGO" else ("000000"))
        c.alignment = AL_L
        c.border    = borda
        if bg: c.fill = fill(bg)
        if col == 6 and isinstance(val, (int, float)):
            c.number_format = "EUR #,##0.00"
    ws.row_dimensions[r].height = 15

TRANSPORTE = [
    # tipo, data, horario, trecho, modal/cia, eur(3p), status, cod, obs
    # — VOOS —
    ("Voo", "09/abr", "07:45->10:05", "LIS -> MAD",
     "TAP TP1010", 270.88, "PAGO", "YDYXDH",
     "Mala porao + Fast Track inclusos. Mastercard *0330"),
    ("Voo", "12/abr", "manha",        "MAD -> FCO",
     "Pendente (Ryanair/Vueling/Iberia)", 0, "pendente", "—",
     "Assento frente; bagagem de mao; check-in online"),
    ("Voo", "18/abr", ">19:00",       "MIL -> LIS",
     "Pendente (LIN ou MXP)", 0, "pendente", "—",
     "Confirmar aeroporto LIN vs MXP; plano B conexao via MAD"),
    ("Voo", "20/abr", "11:00",        "LIS -> Origem",
     "Pendente", 0, "pendente", "—",
     "Sair do hotel ate 08:00 — margem 3h"),
    # — TRENS —
    ("Trem AV", "15/abr", "08:30->10:05", "Roma Termini -> Firenze SMN",
     "Trenitalia / Italo", 0, "pendente", "—",
     "Assento reservado obrigatorio; comprar 30+ dias antes"),
    ("Trem AV", "17/abr", "06:30->08:35", "Firenze SMN -> Venezia S. Lucia",
     "Trenitalia / Italo", 0, "pendente", "—",
     "Assento reservado; saida hotel 06:15"),
    ("Trem",    "17/abr", "~15:00->16:40","Venezia S. Lucia -> Verona P. Nuova",
     "Trenitalia (regional/AV)", 0, "pendente", "—",
     "Validar bilhete; conferir plataforma — nao perder!"),
    ("Trem AV", "17/abr", "~18:00->19:20","Verona P. Nuova -> Milano Centrale",
     "Trenitalia / Italo", 0, "pendente", "—",
     "Chegar 20 min antes; depositar mala locker VRN"),
    # — TRANSFERS / TRANSPORTE URBANO —
    ("Transfer", "09/abr", "05:30",    "Hotel LIS -> Aeroporto LIS",
     "VTC/Taxi (metro fechado)", 18, "info", "—",
     "Metro abre 06:30 — nao da tempo para voo 07:45"),
    ("Transfer", "12/abr", "11:45",    "Aeroporto FCO -> Roma Termini",
     "Leonardo Express", 42, "info", "—",
     "EUR 14 p.p. — maquina amarela no aeroporto; 32 min"),
    ("Transfer", "17/abr", "06:30-",   "Venezia S. Lucia -> San Marco",
     "Vaporetto 24h", 75, "info", "—",
     "EUR 25 p.p. — validar antes de embarcar; multa alta"),
    ("Transfer", "18/abr", "17:30",    "Hotel Milao -> Aeroporto LIN/MXP",
     "Metro + Malpensa Express ou VTC", 35, "info", "—",
     "Malpensa Express EUR 13 p.p.; LIN via metro + onibus 73"),
    ("Transfer", "20/abr", "08:00",    "Hotel LIS -> Aeroporto LIS",
     "Metro ou VTC", 9, "info", "—",
     "VTC se metro instavel; sair 08:00 para margem 3h"),
]

r = 4
for t in TRANSPORTE:
    t_row(ws3, r, *t)
    r += 1

r += 1
ws3.merge_cells(f"A{r}:I{r}")
c = ws3.cell(row=r, column=1,
    value="Comprar trens AV com 30+ dias de antecedencia (tarifa Super Economy mais barata). "
          "Sempre assentos reservados. Voos: check-in online D-1; bagagem mao 40x20x25 cm (low-cost).")
c.font = fnt(size=9, italic=True, color="555555")


# ══════════════════════════════════════════════════════════════════════════════
# ABA 4 — HOSPEDAGEM
# ══════════════════════════════════════════════════════════════════════════════
ws4 = wb.create_sheet("Hospedagem")
ws4.column_dimensions['A'].width = 10
ws4.column_dimensions['B'].width = 16
ws4.column_dimensions['C'].width = 28
ws4.column_dimensions['D'].width = 8
ws4.column_dimensions['E'].width = 14
ws4.column_dimensions['F'].width = 14
ws4.column_dimensions['G'].width = 12
ws4.column_dimensions['H'].width = 16
ws4.column_dimensions['I'].width = 10
ws4.column_dimensions['J'].width = 20
ws4.column_dimensions['K'].width = 20
ws4.column_dimensions['L'].width = 30

titulo(ws4, 1, 12, "Hospedagem — Todas as Cidades")
hdr(ws4, 3, range(1, 13),
    ["Cidade", "Periodo", "Hotel / Local", "Noites",
     "EUR Total", "R$ Total", "Status",
     "Booking #", "PIN", "Check-in", "Check-out", "Observacao"])

def h_row(ws, r, cidade, periodo, hotel, noites, eur, brl,
          status, booking, pin, ci, co, obs):
    bg = VERDE_L if status == "CONFIRMADO" else (AMARELO_L if status == "pendente" else CINZA_L)
    vals = [cidade, periodo, hotel, noites, eur, brl,
            status, booking, pin, ci, co, obs]
    for col, val in enumerate(vals, 1):
        c = ws.cell(row=r, column=col, value=val)
        c.font = fnt(bold=(status == "CONFIRMADO" and col in (1, 7)), size=10,
                     color=VERDE if status == "CONFIRMADO" else "000000")
        c.alignment = AL_L
        c.border    = borda
        if bg: c.fill = fill(bg)
        if col == 5 and isinstance(val, (int, float)):
            c.number_format = "EUR #,##0.00"
        if col == 6 and isinstance(val, (int, float)):
            c.number_format = "R$#,##0"
    ws.row_dimensions[r].height = 15

HOSPEDAGEM = [
    # cidade, periodo, hotel, noites, eur, brl, status, booking, pin, ci, co, obs
    ("Lisboa",  "08/abr",       "A definir — zona Saldanha/Alameda (metro aeroporto)",
     1, 0, 0, "pendente", "—", "—",
     "—", "—", "Metro direto ao aeroporto; cancelamento gratis"),

    ("Madrid",  "09-12/abr",    "Madrid Numancia - Apartamento 1 dormitorio",
     3, 394.0, 2390, "CONFIRMADO", "5982852411", "6166",
     "09/abr 15:00", "12/abr 11:00",
     "Caucao EUR 250 no check-in. Acesso via webapp. Contrato assinar antes."),

    ("Roma",    "12-15/abr",    "Hotel Beauty Palace - Vertex Group",
     3, 420.30, 2545, "CONFIRMADO", "6549088429", "4156",
     "12/abr 14:00", "15/abr 10:00",
     "Taxa municipal EUR 45 na prop. CHEGAR ANTES 23:30 (sobretaxa EUR 30). Avaliacao 6,3."),

    ("Florenca", "15-17/abr",   "A definir — zona SMN / Via Nazionale",
     2, 0, 0, "pendente", "—", "—",
     "15/abr tarde", "17/abr 05:45",
     "Check-out cedo dia 17 (trem 06:30). Cancelamento gratis. Prox. estacao SMN."),

    ("Milao",   "17-18/abr",    "A definir — zona Centrale / Brera",
     1, 0, 0, "pendente", "—", "—",
     "17/abr noite", "18/abr tarde",
     "Check-out flexivel; usar locker do hotel para malas dia 18."),

    ("Lisboa",  "18-20/abr",    "A definir — zona Campo Pequeno / Arroios",
     2, 0, 0, "pendente", "—", "—",
     "18/abr noite", "20/abr 08:00",
     "Saida hotel 08:00 dia 20 (voo 11:00). Metro direto ao aeroporto."),
]

r = 4
for h in HOSPEDAGEM:
    h_row(ws4, r, *h)
    r += 1

r += 1
ws4.merge_cells(f"A{r}:L{r}")
c = ws4.cell(row=r, column=1,
    value="Regras: quarto privativo + banheiro privativo obrigatorios. "
          "Cancelamento gratis ate D-3 recomendado. "
          "Taxa de turismo local (Roma/Florenca ~EUR 4-7 p.p./noite; Lisboa ~EUR 2; Madrid ~EUR 1,50) nao inclusa.")
c.font = fnt(size=9, italic=True, color="555555")


# ══════════════════════════════════════════════════════════════════════════════
# ABA 5 — PASSEIOS
# ══════════════════════════════════════════════════════════════════════════════
ws5 = wb.create_sheet("Passeios")
ws5.column_dimensions['A'].width = 10
ws5.column_dimensions['B'].width = 10
ws5.column_dimensions['C'].width = 32
ws5.column_dimensions['D'].width = 18
ws5.column_dimensions['E'].width = 11
ws5.column_dimensions['F'].width = 11
ws5.column_dimensions['G'].width = 10
ws5.column_dimensions['H'].width = 32
ws5.column_dimensions['I'].width = 14

titulo(ws5, 1, 9, "Passeios e Ingressos — por dia")
hdr(ws5, 3, range(1, 10),
    ["Data", "Cidade", "Atracao / Tour", "Tipo",
     "EUR p.p.", "EUR (3p)", "Slot", "Site / Link", "Status"])

def p_row(ws, r, data, cidade, atracao, tipo, pp, total, slot, link, status):
    bg = (VERDE_L   if status == "PAGO"     else
          AMARELO_L if status == "pendente" else
          CINZA_L   if "opcional" in status.lower() else None)
    vals = [data, cidade, atracao, tipo, pp, total, slot, link, status]
    for col, val in enumerate(vals, 1):
        c = ws.cell(row=r, column=col, value=val)
        c.font = fnt(bold=(status == "PAGO"), size=10,
                     color=VERDE if status == "PAGO" else "000000")
        c.alignment = AL_L
        c.border    = borda
        if bg: c.fill = fill(bg)
        if col in (5, 6) and isinstance(val, (int, float)) and val > 0:
            c.number_format = "EUR #,##0.00"
    ws.row_dimensions[r].height = 15

PASSEIOS = [
    # data, cidade, atracao, tipo, pp, total(3p), slot, link, status
    ("10/abr", "Madrid", "Palacio Real",
     "Pago — oficial", 15, 45, "09:00",
     "patrimonionacional.es", "pendente"),
    ("10/abr", "Madrid", "Museu do Prado (foco Velazquez/Goya)",
     "Pago — oficial", 15, 45, "16:00",
     "museodelprado.es", "pendente"),
    ("10/abr", "Madrid", "Flamenco Cardamomo — combo tapas + show",
     "Pago — Civitatis", 65, 195, "21:00",
     "civitatis.com (cardamomo.com)", "pendente"),

    ("11/abr", "Madrid", "Museu Reina Sofia (Guernica)",
     "Pago — oficial", 12, 36, "11:00",
     "museoreinasofia.es", "pendente"),

    ("13/abr", "Roma", "Coliseu + Foro + Palatino — guiado",
     "Pago — Civitatis", 58, 174, "09:00",
     "civitatis.com/rome/colosseum", "pendente"),

    ("14/abr", "Roma", "Museus Vaticanos + Sistina — guiado",
     "Pago — Civitatis", 58, 174, "08:30",
     "civitatis.com/rome/vatican", "pendente"),
    ("14/abr", "Roma", "Castel Sant'Angelo (opcional)",
     "Pago opcional", 12, 36, "15:00",
     "castelsantangelo.beniculturali.it", "opcional"),

    ("16/abr", "Florenca", "Uffizi — ingresso simples",
     "Pago — oficial", 25, 75, "09:00",
     "uffizi.it/biglietti", "pendente"),
    ("16/abr", "Florenca", "Accademia (David) — ingresso simples",
     "Pago — oficial", 17, 51, "14:00",
     "galleriaaccademiafirenze.it", "pendente"),

    ("17/abr", "Veneza", "Vaporetto 24h",
     "Pago — oficial", 25, 75, "chegada",
     "actv.avmspa.it", "pendente"),
    ("17/abr", "Veneza", "Basilica de San Marco (fast-track)",
     "Gratis / fast-track opcional", 3, 9, "10:30",
     "venetoinside.com", "opcional"),
    ("17/abr", "Veneza", "Free walking tour Veneza (Civitatis)",
     "Gratis — Civitatis (gorjeta)", 12, 36, "11:00",
     "civitatis.com/venice/free-tour", "opcional"),

    ("17/abr", "Verona", "Free tour Verona",
     "Gratis (gorjeta)", 12, 36, "17:00",
     "freetourverona.org", "opcional"),

    ("18/abr", "Milao", "Free walking tour Milao (Civitatis)",
     "Gratis — Civitatis (gorjeta)", 12, 36, "09:00",
     "civitatis.com/milan/free-tour", "pendente"),
    ("18/abr", "Milao", "Duomo + rooftop",
     "Pago — oficial", 15, 45, "12:00",
     "duomomilano.it", "pendente"),
    ("18/abr", "Milao", "Castello Sforzesco",
     "Pago — oficial", 5, 15, "15:00",
     "milanocastello.it", "pendente"),

    ("19/abr", "Lisboa", "Belem — Mosteiro + Torre (tickets)",
     "Pago — oficial", 10, 30, "09:00",
     "mosteirojeronimos.gov.pt", "pendente"),
    ("19/abr", "Lisboa", "MAAT (opcional)",
     "Pago opcional", 10, 30, "15:00",
     "maat.pt", "opcional"),
    ("19/abr", "Lisboa", "Fado leve — Alfama",
     "Pago", 30, 90, "19:30",
     "Reservar D-2 (restaurante escolhido)", "pendente"),
]

r = 4
for p in PASSEIOS:
    p_row(ws5, r, *p)
    r += 1

r += 1
ws5.merge_cells(f"A{r}:I{r}")
c = ws5.cell(row=r, column=1,
    value="Comprar ingressos com cancelamento gratis quando possivel. "
          "Preferir horarios cedo (menos fila). "
          "Gôndola Veneza REMOVIDA do plano. Last Supper Milao REMOVIDA (fora do horario do voo).")
c.font = fnt(size=9, italic=True, color="555555")


# ── Salvar ────────────────────────────────────────────────────────────────────
OUTPUT = "/Users/maia/Documents/Viagem Portugal 2026/ROTEIRO.xlsx"
wb.save(OUTPUT)
print(f"Criado: {OUTPUT}")
print("Abas: Linha do Tempo | Dia a Dia | Transporte | Hospedagem | Passeios")
