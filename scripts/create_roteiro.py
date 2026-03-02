"""
Cria ROTEIRO.docx — documento principal de planejamento e campo.

Secoes:
  1. Capa e Resumo
  2. Linha do Tempo (13 dias)
  3. Status de Reservas (voos, hospedagem, ingressos)
  4. Hospedagem Confirmada (Madrid + Roma — detalhes completos)
  5. Hospedagem Pendente (zonas recomendadas)
  6. Transporte Intercidades (voos + trens)
  7. Transporte Local por Cidade
  8. Roteiro Diario (Dias 01–13, hora a hora com plano B)
  9. Ingressos e Passeios (todos com preco e links)
 10. Orcamento (resumo por categoria + por cidade)
 11. Contatos e Emergencias
 12. Apps Essenciais
 13. Checklist de Manha
 14. Clima por Cidade
"""

from docx import Document
from docx.shared import Pt, Cm, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_ALIGN_VERTICAL, WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

doc = Document()

# ── Margens ───────────────────────────────────────────────────────────────────
sec = doc.sections[0]
sec.top_margin    = Cm(1.8)
sec.bottom_margin = Cm(1.8)
sec.left_margin   = Cm(2.0)
sec.right_margin  = Cm(2.0)

# ── Cores ─────────────────────────────────────────────────────────────────────
AZUL     = RGBColor(0x1F, 0x4E, 0x79)
AZUL2    = RGBColor(0x2E, 0x75, 0xB6)   # Lisboa
VERDE    = RGBColor(0x1A, 0x5E, 0x1A)
VERMELHO = RGBColor(0xCC, 0x00, 0x00)
LARANJA  = RGBColor(0xC6, 0x59, 0x11)   # Madrid
ROXO     = RGBColor(0x5B, 0x2C, 0x8D)   # Verona
MARROM   = RGBColor(0x83, 0x3C, 0x00)   # Roma
VERDE2   = RGBColor(0x37, 0x56, 0x23)   # Florenca
CINZA    = RGBColor(0x59, 0x59, 0x59)   # Milao
PRETO    = RGBColor(0x00, 0x00, 0x00)
BRANCO   = RGBColor(0xFF, 0xFF, 0xFF)

COR_CIDADE = {
    "Lisboa":   (AZUL2,   "DEEAF1"),
    "Madrid":   (LARANJA, "FCE4D6"),
    "Roma":     (MARROM,  "FCE4D6"),
    "Florenca": (VERDE2,  "E2EFDA"),
    "Veneza":   (AZUL,    "D6E4F0"),
    "Verona":   (ROXO,    "EDE7F6"),
    "Milao":    (CINZA,   "EDEDED"),
    "Transito": (CINZA,   "F2F2F2"),
}

# ── Helpers gerais ─────────────────────────────────────────────────────────────
def set_cell_bg(cell, hex_color):
    tc   = cell._tc
    tcPr = tc.get_or_add_tcPr()
    shd  = OxmlElement('w:shd')
    shd.set(qn('w:val'),   'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'),  hex_color)
    tcPr.append(shd)

def set_col_width(table, col_idx, width_cm):
    for row in table.rows:
        row.cells[col_idx].width = Cm(width_cm)

def add_run(para, texto, bold=False, italic=False, color=PRETO, size=10):
    r = para.add_run(texto)
    r.bold = bold; r.italic = italic
    r.font.color.rgb = color
    r.font.size = Pt(size)
    r.font.name = "Arial"
    return r

def heading(texto, level=1, color=AZUL, sb=10, sa=4):
    p = doc.add_heading(texto, level=level)
    p.paragraph_format.space_before = Pt(sb)
    p.paragraph_format.space_after  = Pt(sa)
    for run in p.runs:
        run.font.color.rgb = color
        run.font.name = "Arial"
    return p

def para(texto="", bold=False, italic=False, color=PRETO, size=10,
         sb=2, sa=2, align=None):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(sb)
    p.paragraph_format.space_after  = Pt(sa)
    if align == "center":
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    if texto:
        add_run(p, texto, bold=bold, italic=italic, color=color, size=size)
    return p

def bullet(texto, prefix=None, alert=False, color=PRETO):
    p = doc.add_paragraph(style="List Bullet")
    p.paragraph_format.space_before = Pt(1)
    p.paragraph_format.space_after  = Pt(1)
    c = VERMELHO if alert else (AZUL if prefix else color)
    if prefix:
        r = p.add_run(prefix)
        r.bold = True; r.font.color.rgb = c
        r.font.name = "Arial"; r.font.size = Pt(10)
    r2 = p.add_run(texto)
    r2.font.color.rgb = VERMELHO if alert else color
    r2.font.name = "Arial"; r2.font.size = Pt(10)
    return p

def alerta(texto):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after  = Pt(2)
    r = p.add_run(f"⚠  {texto}")
    r.bold = True; r.font.color.rgb = VERMELHO
    r.font.name = "Arial"; r.font.size = Pt(10)
    return p

def ok(texto):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(1)
    p.paragraph_format.space_after  = Pt(1)
    r = p.add_run(f"✓  {texto}")
    r.font.color.rgb = VERDE
    r.font.name = "Arial"; r.font.size = Pt(10)
    return p

def kv(chave, valor, cv=PRETO, bold_v=False):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(1)
    p.paragraph_format.space_after  = Pt(1)
    rk = p.add_run(f"{chave}:  ")
    rk.bold = True; rk.font.color.rgb = AZUL
    rk.font.name = "Arial"; rk.font.size = Pt(10)
    rv = p.add_run(valor)
    rv.bold = bold_v; rv.font.color.rgb = cv
    rv.font.name = "Arial"; rv.font.size = Pt(10)
    return p

def divider():
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(6)
    p.paragraph_format.space_after  = Pt(6)
    pPr = p._p.get_or_add_pPr()
    pBdr = OxmlElement('w:pBdr')
    bottom = OxmlElement('w:bottom')
    bottom.set(qn('w:val'),   'single')
    bottom.set(qn('w:sz'),    '6')
    bottom.set(qn('w:space'), '1')
    bottom.set(qn('w:color'), '1F4E79')
    pBdr.append(bottom)
    pPr.append(pBdr)
    return p

def page_break():
    doc.add_page_break()

# ── Helpers de tabela ──────────────────────────────────────────────────────────
def make_table(cols, widths_cm, header_labels, header_bg="1F4E79"):
    table = doc.add_table(rows=1, cols=cols)
    table.style = "Table Grid"
    table.alignment = WD_TABLE_ALIGNMENT.LEFT
    row0 = table.rows[0]
    for i, (label, w) in enumerate(zip(header_labels, widths_cm)):
        cell = row0.cells[i]
        cell.width = Cm(w)
        set_cell_bg(cell, header_bg)
        cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(label)
        r.bold = True; r.font.color.rgb = BRANCO
        r.font.name = "Arial"; r.font.size = Pt(9)
    return table

def add_table_row(table, values, widths_cm=None, bg=None, bold_first=False,
                  aligns=None, size=9):
    row = table.add_row()
    for i, val in enumerate(values):
        cell = row.cells[i]
        if widths_cm:
            cell.width = Cm(widths_cm[i])
        if bg:
            set_cell_bg(cell, bg)
        cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        p = cell.paragraphs[0]
        if aligns and i < len(aligns):
            p.alignment = aligns[i]
        r = p.add_run(str(val) if val is not None else "")
        r.bold = (bold_first and i == 0)
        r.font.name = "Arial"; r.font.size = Pt(size)
    return row


# ══════════════════════════════════════════════════════════════════════════════
# 1. CAPA
# ══════════════════════════════════════════════════════════════════════════════
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_before = Pt(20)
r = p.add_run("ROTEIRO COMPLETO — VIAGEM EUROPA 2026")
r.bold = True; r.font.size = Pt(20); r.font.color.rgb = AZUL; r.font.name = "Arial"

p2 = doc.add_paragraph()
p2.alignment = WD_ALIGN_PARAGRAPH.CENTER
r2 = p2.add_run("Portugal  ·  Espanha  ·  Itália\n"
                 "3 adultos  |  08/abr – 20/abr/2026  |  13 dias")
r2.font.size = Pt(12); r2.font.color.rgb = CINZA; r2.font.name = "Arial"

divider()
para("Documento principal de planejamento e referencia de campo. "
     "Contém todos os dados necessários — use offline.",
     italic=True, color=CINZA, size=9)

para("Lisboa → Madrid → Roma → Florença → Veneza → Verona → Milão → Lisboa",
     bold=True, color=AZUL, size=10, align="center")


# ══════════════════════════════════════════════════════════════════════════════
# 2. LINHA DO TEMPO
# ══════════════════════════════════════════════════════════════════════════════
heading("1. LINHA DO TEMPO", level=1)

TEMPO = [
    # dia, data, diasem, cidade, pais, pernoite, objetivo, eur, brl, bg
    (1,  "08/abr/26","Qua","Lisboa",                 "Portugal",  "Lisboa",   "Ajuste fuso — passeio leve Baixa/Alfama",              120,  728,  "DEEAF1"),
    (2,  "09/abr/26","Qui","Lisboa → Madrid",         "PT / ES",   "Madrid",   "Voo TAP TP1010 07:45 (YDYXDH) + check-in",            160,  971,  "FCE4D6"),
    (3,  "10/abr/26","Sex","Madrid",                  "Espanha",   "Madrid",   "Palácio Real + Prado + Flamenco Cardamomo 21h",        280, 1700,  "FCE4D6"),
    (4,  "11/abr/26","Sáb","Madrid",                  "Espanha",   "Madrid",   "Retiro + Reina Sofia + Debod (pôr do sol)",            140,  850,  "FCE4D6"),
    (5,  "12/abr/26","Dom","Madrid → Roma",            "ES / IT",   "Roma",     "Voo MAD–FCO + Trastevere",                            210, 1275,  "FCE4D6"),
    (6,  "13/abr/26","Seg","Roma",                    "Itália",    "Roma",     "Coliseu + Foro Romano guiado (Civitatis)",             300, 1821,  "FCE4D6"),
    (7,  "14/abr/26","Ter","Roma",                    "Itália",    "Roma",     "Vaticano + Sistina guiado (Civitatis)",                310, 1882,  "FCE4D6"),
    (8,  "15/abr/26","Qua","Roma → Florença",         "Itália",    "Florença", "Trem AV + Duomo exterior + Oltrarno",                  190, 1153,  "E2EFDA"),
    (9,  "16/abr/26","Qui","Florença",                "Itália",    "Florença", "Uffizi + Accademia + Piazzale Michelangelo",           230, 1396,  "E2EFDA"),
    (10, "17/abr/26","Sex","Florença→Veneza→Verona→Milão","Itália","Milão",  "San Marco + 3 trens + parada Verona",                  400, 2428,  "D6E4F0"),
    (11, "18/abr/26","Sáb","Milão → Lisboa",          "IT / PT",   "Lisboa",   "Free tour + Duomo rooftop + voo noturno MIL–LIS",      315, 1912,  "EDEDED"),
    (12, "19/abr/26","Dom","Lisboa",                  "Portugal",  "Lisboa",   "Belém + Alfama + fado leve",                          170, 1032,  "DEEAF1"),
    (13, "20/abr/26","Seg","Lisboa (saída 11:00)",    "Portugal",  "—",        "Voo retorno",                                          35,  212,  "F2F2F2"),
]

t = make_table(8,
    [1.0, 2.2, 1.2, 4.0, 1.5, 1.5, 1.8, 1.8],
    ["Dia", "Data", "Semana", "Cidade / Rota", "País", "Pernoite", "EUR (3p)", "R$ (3p)"])

for d in TEMPO:
    num, data, dsem, cidade, pais, pern, obj, eur, brl, bg = d
    row = t.add_row()
    vals = [f"Dia {num:02d}", data, dsem, cidade, pais, pern, f"€{eur}", f"R${brl:,}"]
    for i, v in enumerate(vals):
        row.cells[i].width = Cm([1.0,2.2,1.2,4.0,1.5,1.5,1.8,1.8][i])
        set_cell_bg(row.cells[i], bg)
        row.cells[i].vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        p0 = row.cells[i].paragraphs[0]
        p0.alignment = WD_ALIGN_PARAGRAPH.CENTER if i != 3 else WD_ALIGN_PARAGRAPH.LEFT
        r0 = p0.add_run(v)
        r0.font.name = "Arial"; r0.font.size = Pt(9)
        if i == 3:
            r0.bold = True

# Objetivo numa segunda linha (coluna 3, span)
para("Objetivos por dia:", italic=True, color=CINZA, size=9, sb=4, sa=1)
for d in TEMPO:
    num, data, _, cidade, _, _, obj, _, _, _ = d
    p0 = doc.add_paragraph(style="List Bullet")
    p0.paragraph_format.space_before = Pt(1)
    p0.paragraph_format.space_after  = Pt(1)
    add_run(p0, f"Dia {num:02d} ({data[:5]}): ", bold=True, color=AZUL, size=9)
    add_run(p0, obj, size=9)


# ══════════════════════════════════════════════════════════════════════════════
# 3. STATUS DE RESERVAS
# ══════════════════════════════════════════════════════════════════════════════
page_break()
heading("2. STATUS DE RESERVAS", level=1)
para("Verde = confirmado/pago · Amarelo = pendente · Cinza = informativo",
     italic=True, color=CINZA, size=9, sa=6)

RESERVAS = [
    # tipo, item, data, valor, status, codigo, obs
    ("Voo",        "TAP TP1010 LIS → MAD",                "09/abr 07:45","€270,88 (3p)","PAGO",    "YDYXDH",      "Mala porão + Fast Track. Mastercard *0330"),
    ("Voo",        "MAD → FCO (manha)",                   "12/abr",      "—",           "PENDENTE","—",            "Ryanair/Vueling/Iberia — Google Flights"),
    ("Voo",        "MIL → LIS (noite >19:00)",            "18/abr",      "—",           "PENDENTE","—",            "Confirmar LIN vs MXP — Ryanair/easyJet/TAP"),
    ("Voo",        "LIS → Origem",                        "20/abr 11:00","—",           "PENDENTE","—",            "Sair hotel 08:00"),
    ("Trem AV",    "Roma Termini → Firenze SMN",          "15/abr ~08:30","—",          "PENDENTE","—",            "Trenitalia/Italo — comprar 30+ dias antes"),
    ("Trem AV",    "Firenze SMN → Venezia S. Lucia",      "17/abr 06:30","—",           "PENDENTE","—",            "Assento reservado; saída hotel 06:15"),
    ("Trem",       "Venezia S. Lucia → Verona P. Nuova",  "17/abr ~15:00","—",          "PENDENTE","—",            "Validar bilhete; conferir plataforma"),
    ("Trem AV",    "Verona P. Nuova → Milano Centrale",   "17/abr ~18:00","—",          "PENDENTE","—",            "Chegar 20 min antes; locker VRN para malas"),
    ("Hospedagem", "Madrid Numancia — 3 noites",          "09–12/abr",   "€394 / R$2.390","PAGO", "5982852411",   "PIN 6166 | Caucao €250 no check-in"),
    ("Hospedagem", "Roma Beauty Palace — 3 noites",       "12–15/abr",   "€375,30+€45 taxa","PAGO","6549088429",  "PIN 4156 | Chegar ANTES 23:30!"),
    ("Hospedagem", "Lisboa 1ª noite (zona Saldanha)",     "08/abr",      "—",           "PENDENTE","—",            "Metro direto ao aeroporto"),
    ("Hospedagem", "Florença 2 noites (zona SMN)",        "15–17/abr",   "—",           "PENDENTE","—",            "Check-out 05:45 dia 17"),
    ("Hospedagem", "Milão 1 noite (zona Centrale)",       "17–18/abr",   "—",           "PENDENTE","—",            "Locker hotel para malas dia 18"),
    ("Hospedagem", "Lisboa 2ª estadia 2 noites",          "18–20/abr",   "—",           "PENDENTE","—",            "Check-out 08:00 dia 20"),
    ("Ingresso",   "Palácio Real Madrid",                 "10/abr 09:00","€45 (3p)",   "PENDENTE","—",            "patrimonionacional.es"),
    ("Ingresso",   "Museu do Prado",                      "10/abr 16:00","€45 (3p)",   "PENDENTE","—",            "museodelprado.es"),
    ("Ingresso",   "Flamenco Cardamomo (combo tapas)",    "10/abr 21:00","€195 (3p)",  "PENDENTE","—",            "civitatis.com — esgota rapido!"),
    ("Ingresso",   "Museu Reina Sofia (Guernica)",        "11/abr 11:00","€36 (3p)",   "PENDENTE","—",            "museoreinasofia.es"),
    ("Ingresso",   "Coliseu+Foro+Palatino (guiado)",      "13/abr 09:00","€174 (3p)",  "PENDENTE","—",            "civitatis.com — URGENTE, vagas limitadas"),
    ("Ingresso",   "Museus Vaticanos+Sistina (guiado)",   "14/abr 08:30","€174 (3p)",  "PENDENTE","—",            "civitatis.com — URGENTE, slot cedo esgota"),
    ("Ingresso",   "Uffizi (ingresso simples)",           "16/abr 09:00","€75 (3p)",   "PENDENTE","—",            "uffizi.it/biglietti"),
    ("Ingresso",   "Accademia / David (ingresso simples)","16/abr 14:00","€51 (3p)",   "PENDENTE","—",            "galleriaaccademiafirenze.it"),
    ("Ingresso",   "Duomo Milão + rooftop",               "18/abr 12:00","€45 (3p)",   "PENDENTE","—",            "duomomilano.it"),
]

BG_PAGO     = "E2EFDA"
BG_PENDENTE = "FFF2CC"
BG_INFO     = "F5F5F5"

t2 = make_table(7,
    [1.5, 4.0, 2.0, 2.0, 1.8, 2.0, 3.5],
    ["Tipo", "Item", "Data", "Valor", "Status", "Código/Ref", "Observação"])

for rec in RESERVAS:
    tipo, item, data, valor, status, cod, obs = rec
    bg = BG_PAGO if status == "PAGO" else BG_PENDENTE
    row = t2.add_row()
    vals = [tipo, item, data, valor, status, cod, obs]
    widths = [1.5, 4.0, 2.0, 2.0, 1.8, 2.0, 3.5]
    for i, v in enumerate(vals):
        row.cells[i].width = Cm(widths[i])
        set_cell_bg(row.cells[i], bg)
        row.cells[i].vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        p0 = row.cells[i].paragraphs[0]
        r0 = p0.add_run(v)
        r0.font.name = "Arial"; r0.font.size = Pt(8)
        if i == 4:
            r0.bold = True
            r0.font.color.rgb = VERDE if status == "PAGO" else VERMELHO


# ══════════════════════════════════════════════════════════════════════════════
# 4. HOSPEDAGEM CONFIRMADA
# ══════════════════════════════════════════════════════════════════════════════
page_break()
heading("3. HOSPEDAGEM CONFIRMADA", level=1)

# MADRID
heading("Madrid — Numancia Apartamento  (09/abr a 12/abr)", level=2, color=LARANJA)
ok("Reserva confirmada e paga — Booking #5982852411")
kv("Endereço",    "2 Calle de Pico de la Peña Golosa, Ponte de Vallecas, 28038 Madrid")
kv("Booking #",   "5982852411", cv=AZUL, bold_v=True)
kv("PIN acesso",  "6166",       cv=AZUL, bold_v=True)
kv("Check-in",    "qui 09/abr — 15:00 a 00:00  (webapp + caução no cartão)")
kv("Check-out",   "dom 12/abr — até 11:00  (sair ~06:00 para voo MAD–FCO)")
kv("Telefone",    "+34 910 42 02 00")
kv("Preço total", "€394 / R$ 2.390  (3 noites — já pago via Booking.com)")
kv("Breakdown",   "Apto €302 + ISS 10% €30 + Taxa limpeza €62")

para("O que tem no apartamento:", bold=True, color=AZUL, sb=6, sa=2)
for item in ["Cozinha completa (fogão, geladeira, micro-ondas, utensílios) — economize no café da manhã",
             "Máquina de lavar roupa — lavar no dia 11/abr antes de Roma",
             "Banheiro privativo com banheira, secador",
             "Wi-Fi, ar-condicionado, aquecimento, TV, ferro de passar",
             "Sofá + sofá-cama — acomoda 3 adultos com conforto",
             "Não tem café da manhã — usar cozinha ou supermercado próximo"]:
    bullet(item)

para("", sb=4)
alerta("CAUÇÃO €250 cobrada no cartão de crédito NA CHEGADA — devolvida em até 14 dias após check-out")
alerta("ACESSO POR WEBAPP — smartphone com internet obrigatório para receber código de porta")
alerta("Salvar o código OFFLINE (print screen) imediatamente após receber")
alerta("CONTRATO DE LOCAÇÃO — assinar e devolver ao anfitrião ANTES da chegada")
alerta("REGISTRO DE HÓSPEDES — obrigatório pela lei espanhola (via webapp antes do código)")
alerta("Horário de silêncio: 22h–09h | Não fumar | Sem festas")

para("Como chegar:", bold=True, color=AZUL, sb=6, sa=2)
bullet("Do aeroporto MAD:  Linha 8 → Nuevos Ministerios → Linha 1 → Puente de Vallecas (~37 min, €3–5)")
bullet("Taxi do aeroporto: ~17 min (~€30–40)")
bullet("Do centro (Sol):   Linha 1 direto = ~11 min (~€1,50/viagem)")
bullet("Último metro: ~01:30h — após flamenco (23h) o metro ainda funciona")

para("Checklist pré-chegada Madrid:", bold=True, color=AZUL, sb=6, sa=2)
bullet("☐  Assinar e devolver contrato de locação")
bullet("☐  Completar registro de hóspedes na webapp")
bullet("☐  Garantir cartão de crédito com €250 de limite disponível (caução)")
bullet("☐  Salvar Booking 5982852411 e PIN 6166 offline")
bullet("☐  Ter smartphone com internet para receber código")

kv("Cancelamento grátis até", "03/abr/2026 23:59  (após: €166 sem reembolso)")

divider()

# ROMA
heading("Roma — Hotel Beauty Palace  (12/abr a 15/abr)", level=2, color=MARROM)
ok("Reserva confirmada e paga — Booking #6549088429")
kv("Endereço",    "Via Principe Amedeo 79, Estação Termini, 00185 Roma")
kv("Booking #",   "6549088429", cv=AZUL, bold_v=True)
kv("PIN",         "4156",       cv=AZUL, bold_v=True)
kv("Check-in",    "dom 12/abr — 14:00 a 23:30  (CHEGAR ANTES DAS 23:30!)")
kv("Check-out",   "qua 15/abr — 05:00 a 10:00  (sair ~08:00 para trem AV 08:30)")
kv("Telefone",    "+39 329 222 4441")
kv("Preço",       "€375,30 pago + €45 taxa municipal na prop. = €420,30 total  (R$ 2.545)")
kv("Quarto",      "Triplo com banheiro privativo — 3 camas de solteiro — 16m²")

para("", sb=4)
alerta("CHEGAR ANTES DAS 23:30 — sobretaxa de €30 após esse horário!")
alerta("TAXA MUNICIPAL €45 (€5/p.p./noite × 3 pessoas × 3 noites) — pagar na propriedade")
alerta("Avaliação geral 6,3 — hotel 2 estrelas, não esperar luxo. Localização excelente 8,6")
alerta("Sem café da manhã — cafés próximos: La Mensa do Bacco (20m), Trattoria Cecio (20m)")

para("Como chegar:", bold=True, color=AZUL, sb=6, sa=2)
bullet("Do aeroporto FCO: Leonardo Express → Termini (32 min, €14/p.p.) + 350m a pé (~5 min)")
bullet("Do aeroporto CIA: ônibus → Termini (~40 min, €6–7) + 350m a pé")
bullet("Ao Coliseu: Metro B (2 paradas) ou 20 min a pé (1,6 km)")
bullet("Metro mais próximo: Termini (450m) — Linhas A e B")

para("Checklist pré-chegada Roma:", bold=True, color=AZUL, sb=6, sa=2)
bullet("☐  Salvar Booking 6549088429 e PIN 4156 offline")
bullet("☐  Separar €45 em dinheiro/cartão para taxa municipal")
bullet("☐  Separar €42 total (€14 p.p.) para Leonardo Express")
bullet("☐  Planejar chegada antes das 23:30 (controlar horário do voo MAD–FCO)")

kv("Cancelamento grátis até", "06/abr/2026 23:59  (após: custo total sem reembolso)")


# ══════════════════════════════════════════════════════════════════════════════
# 5. HOSPEDAGEM PENDENTE
# ══════════════════════════════════════════════════════════════════════════════
heading("4. HOSPEDAGEM PENDENTE — Zonas Recomendadas", level=1)

PEND_HOSP = [
    ("Lisboa 1ª noite\n08/abr (1 noite)",    "Saldanha / Alameda",       "€70–100",  "Metro direto ao aeroporto (Linha Vermelha). Cancelamento grátis."),
    ("Florença\n15–17/abr (2 noites)",        "SMN / Via Nazionale",      "€100–130", "Check-out 05:45 dia 17 — confirmar no hotel. Perto de Firenze SMN."),
    ("Milão\n17–18/abr (1 noite)",            "Centrale / Brera / Isola", "€110–150", "Usar locker do hotel para malas no dia 18."),
    ("Lisboa 2ª estadia\n18–20/abr (2 noites)","Campo Pequeno / Arroios", "€80–110",  "Check-out 08:00 dia 20 (voo 11:00). Metro direto ao aeroporto."),
    ("Veneza (se pernoitar)",                  "Mestre — ao lado da estação","€70–110","Sem pernoite no plano atual. Só se mudar o itinerário."),
]

t3 = make_table(4, [3.5, 3.5, 2.0, 6.0],
    ["Cidade / Período", "Zona Recomendada", "Faixa €/noite", "Observação"])

for r_ in PEND_HOSP:
    add_table_row(t3, r_, widths_cm=[3.5,3.5,2.0,6.0], size=9)

para("Regras obrigatórias: quarto e banheiro privativos. Cancelamento grátis até D-3. "
     "3 adultos em todas as reservas. Checar taxa de turismo local incluída.",
     italic=True, color=CINZA, size=9, sb=4)


# ══════════════════════════════════════════════════════════════════════════════
# 6. TRANSPORTE INTERCIDADES
# ══════════════════════════════════════════════════════════════════════════════
page_break()
heading("5. TRANSPORTE INTERCIDADES", level=1)

TRANSPORTE_IC = [
    # tipo, data, horario, trecho, cia, eur3p, status, cod, obs
    ("Voo",     "09/abr","07:45→10:05","LIS → MAD",       "TAP TP1010",                "€270,88","PAGO",   "YDYXDH","Mala porão + Fast Track. Sair hotel 05:30 (taxi/VTC)."),
    ("Voo",     "12/abr","manhã",      "MAD → FCO",       "Ryanair/Vueling/Iberia",    "—",      "PEND",   "—",     "Bagagem mão. Check-in online. Confirmar terminal."),
    ("Voo",     "18/abr",">19:00",     "MIL → LIS",       "Ryanair/easyJet/TAP (LIN/MXP)","—",  "PEND",   "—",     "Confirmar aeroporto LIN vs MXP. Sair hotel 17:30."),
    ("Voo",     "20/abr","11:00",      "LIS → Origem",    "—",                         "—",      "PEND",   "—",     "Sair hotel 08:00. Margem de 3h."),
    ("Trem AV", "15/abr","~08:30",     "Roma → Firenze",  "Trenitalia / Italo",        "—",      "PEND",   "—",     "Assento reservado obrigatório. Comprar 30+ dias antes."),
    ("Trem AV", "17/abr","06:30→08:35","Firenze → Venezia","Trenitalia / Italo",       "—",      "PEND",   "—",     "Saída hotel 06:15. Assento reservado."),
    ("Trem",    "17/abr","~15:00",     "Venezia → Verona","Trenitalia (regional/AV)",  "—",      "PEND",   "—",     "Validar bilhete. Conferir plataforma. Não perder!"),
    ("Trem AV", "17/abr","~18:00",     "Verona → Milão",  "Trenitalia / Italo",        "—",      "PEND",   "—",     "Chegar 20 min antes. Locker Verona para malas."),
]

t4 = make_table(9,
    [1.4, 1.5, 2.0, 3.0, 2.5, 1.5, 1.2, 1.8, 3.5],
    ["Tipo","Data","Horário","Trecho","Cia / Modal","€ (3p)","Status","Código","Observação"])

for rec in TRANSPORTE_IC:
    tipo, data, hora, trecho, cia, eur, status, cod, obs = rec
    bg = BG_PAGO if status == "PAGO" else BG_PENDENTE
    row = t4.add_row()
    vals = [tipo, data, hora, trecho, cia, eur, status, cod, obs]
    widths = [1.4,1.5,2.0,3.0,2.5,1.5,1.2,1.8,3.5]
    for i, v in enumerate(vals):
        row.cells[i].width = Cm(widths[i])
        set_cell_bg(row.cells[i], bg)
        row.cells[i].vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        p0 = row.cells[i].paragraphs[0]
        r0 = p0.add_run(v)
        r0.font.name = "Arial"; r0.font.size = Pt(8)
        if i == 6:
            r0.bold = True
            r0.font.color.rgb = VERDE if status == "PAGO" else VERMELHO

para("Trens AV italianos: comprar 30+ dias antes para tarifa Super Economy. "
     "Assentos reservados obrigatórios em AV. Voos low-cost: bagagem mão 40×20×25 cm (Ryanair).",
     italic=True, color=CINZA, size=9, sb=4)


# ══════════════════════════════════════════════════════════════════════════════
# 7. TRANSPORTE LOCAL POR CIDADE
# ══════════════════════════════════════════════════════════════════════════════
heading("6. TRANSPORTE LOCAL POR CIDADE", level=1)

TRANS_LOCAL = [
    ("Lisboa",   "Metro (Viva Viagem)",      "€1,65/viagem",  "€6,80/dia",  "Linha Vermelha do aeroporto. Comprar Viva Viagem €0,50 na máquina."),
    ("Lisboa",   "Tram 15E (Belém)",         "€3,00",         "—",           "Lotado. Uber/VTC mais prático com bagagem."),
    ("Madrid",   "Metro",                    "€1,50–2,50",    "€8,40/dia",   "Linha 8 (aeroporto) + €3 suplemento. 10 viagens = €12,20."),
    ("Madrid",   "Taxi / FREE NOW / Uber",   "€8–40",         "—",           "Disponível 24h. Aeroporto ~€30–40."),
    ("Roma",     "Metro + Ônibus (BIT)",     "€1,50/100min",  "€7,00/24h",   "€12,50/48h. Linha B para Coliseu. Contactless aceito em algumas."),
    ("Roma",     "Leonardo Express (FCO)",   "€14/p.p.",      "—",           "32 min FCO → Termini. Máquina amarela no aeroporto."),
    ("Florença", "A pé!",                    "Grátis",         "—",          "Completamente caminhável. Tram T1 do aeroporto se necessário."),
    ("Veneza",   "Vaporetto 24h",            "€25/p.p.",      "€75 (3p)",    "VALIDAR antes de embarcar — multa €60+. Linha 1 (Grand Canal)."),
    ("Veneza",   "Traghetto (atravessar)",   "€2/p.p.",       "—",           "Gôndola pública para atravessar o Grande Canal."),
    ("Verona",   "A pé + locker",            "Grátis + €5",   "—",           "Centro caminhável. Locker Porta Nuova ~€3–5."),
    ("Milão",    "Metro",                    "€2,20/viagem",  "—",           "Contactless aceito. Para Duomo, Brera, Centrale."),
    ("Milão",    "Malpensa Express (MXP)",   "€13/p.p.",      "—",           "52 min até Milano Centrale. Aeroporto Linate (LIN): Metro M4."),
]

t5 = make_table(5, [2.0, 3.0, 2.5, 2.0, 5.5],
    ["Cidade", "Transporte", "€ Simples / p.p.", "€ Dia (3p)", "Dica"])

for rec in TRANS_LOCAL:
    cidade, modal, simples, dia, dica = rec
    bg_cor = COR_CIDADE.get(cidade, (CINZA, "F5F5F5"))[1]
    row = t5.add_row()
    vals = [cidade, modal, simples, dia, dica]
    widths = [2.0, 3.0, 2.5, 2.0, 5.5]
    for i, v in enumerate(vals):
        row.cells[i].width = Cm(widths[i])
        set_cell_bg(row.cells[i], bg_cor)
        row.cells[i].vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        p0 = row.cells[i].paragraphs[0]
        r0 = p0.add_run(v)
        r0.font.name = "Arial"; r0.font.size = Pt(9)
        if i == 0:
            r0.bold = True
            r0.font.color.rgb = COR_CIDADE.get(cidade, (CINZA, ""))[0]


# ══════════════════════════════════════════════════════════════════════════════
# 8. ROTEIRO DIÁRIO
# ══════════════════════════════════════════════════════════════════════════════
page_break()
heading("7. ROTEIRO DIÁRIO — HORA A HORA", level=1)

# Dados dos 13 dias
# act: hora, atividade, duracao, eur_3p, transporte, reserva, plano_b, tipo
DIAS_DADOS = [
  {
    "num": 1, "data": "08/abr/26 (Qua)", "cidade": "Lisboa",
    "obj": "Ajustar fuso e descansar — passeio leve",
    "dicas": "Comprar Viva Viagem no metro. Hidratar. Evitar compromissos pagos.",
    "obrig": "Passaporte, contactless, reserva do hotel.",
    "pins": "Hotel LIS 38.7071,−9.1354 | Aeroporto LIS 38.7680,−9.1287",
    "cor": "Lisboa",
    "ativ": [
      ("11:45","Chegada LIS — metro/VTC para hotel","30 min","€18 (3p)","Metro/VTC","—","Se cansaço: ir direto ao hotel","Pago"),
      ("14:00","Almoço leve — Chiado","1h","€45 (3p)","A pé","—","—","Pago"),
      ("16:00","Baixa / Praça do Comércio","1h","Grátis","A pé","—","Encerrar cedo se jet lag","Grátis"),
      ("20:00","Jantar — Time Out / Alfama","1h","€75 (3p)","A pé/VTC","Reserva se fado","Jantar perto do hotel","Pago"),
    ],
    "total": "~€120 / R$ 728",
    "planob": "Descanso no hotel se cansaço intenso",
  },
  {
    "num": 2, "data": "09/abr/26 (Qui)", "cidade": "Lisboa → Madrid",
    "obj": "Voo TAP TP1010 07:45 — Ref YDYXDH — Chegada Madrid 10:05",
    "dicas": "Taxi/VTC obrigatório às 05:30 (metro abre 06:30). Check-in online D-1.",
    "obrig": "Boarding pass, passaporte, bagagem 40×20×25 cm, Booking #5982852411, PIN 6166, cartão com €250.",
    "pins": "Madrid Numancia 40.3886,−3.6580 | Aeroporto MAD 40.4928,−3.5933",
    "cor": "Transito",
    "ativ": [
      ("05:30","Saída hotel → Aeroporto LIS (taxi/VTC OBRIGATÓRIO)","20 min","€18 (3p)","VTC/taxi","—","Metro só abre 06:30 — NÃO DÁ TEMPO!","Pago"),
      ("07:45","VOO CONFIRMADO TAP TP1010 LIS → MAD (cheg. 10:05) — YDYXDH","1h20","€270,88 (3p)","Voo","YDYXDH","Mala porão + Fast Track inclusos","PAGO"),
      ("10:45","Aeroporto MAD → Madrid Numancia (L8→L1 Puente Vallecas)","40 min","€9–15 metro","Metro/taxi","—","L8→Nuevos Ministerios→L1→Puente Vallecas. Chegada ~11:30","Pago"),
      ("13:30","Almoço rápido (Vallecas ou centro)","1h","€42 (3p)","A pé","—","—","Pago"),
      ("15:00","Check-in Madrid Numancia — webapp + caução €250","30 min","€0 (caução retida)","—","Booking 5982852411 / PIN 6166","Ter smartphone + cartão + documento","Obrigatório"),
      ("16:00","Passeio Gran Vía / Sol","1h","Grátis","Metro","—","Descansar no apt. se cansaço","Grátis"),
      ("20:00","Tapas — Sol / Gran Vía","1h","€53 (3p)","A pé","Reserva?","—","Pago"),
    ],
    "total": "~€160 / R$ 971",
    "planob": "Passeio noturno leve em vez de tapas se cansaço",
  },
  {
    "num": 3, "data": "10/abr/26 (Sex)", "cidade": "Madrid",
    "obj": "Centro histórico + Prado + Flamenco Cardamomo",
    "dicas": "Chegar 15 min antes no Palácio Real. Não comer como refeição no Mercado San Miguel.",
    "obrig": "QR Palácio Real, QR Prado, QR Cardamomo, bilhete metro.",
    "pins": "Palácio Real 40.4179,−3.7143 | Prado 40.4138,−3.6921 | Cardamomo 40.4147,−3.6997",
    "cor": "Madrid",
    "ativ": [
      ("09:00","Palácio Real (chegar 08:45)","1h30","€45 (3p)","A pé","QR Palácio Real","Ampliar Prado se fechado","Pago"),
      ("10:45","Catedral de La Almudena","40 min","Grátis","A pé","—","—","Grátis"),
      ("12:00","Plaza Mayor","45 min","Grátis","A pé","—","—","Grátis"),
      ("13:00","Mercado de San Miguel (petisco)","30 min","€38 (3p)","A pé","—","Não usar como almoço principal","Pago"),
      ("14:00","Almoço menu del día","1h","€45 (3p)","A pé","Reserva?","Casa Toni/La Campana/El Sur","Pago"),
      ("16:00","Museu do Prado (foco Velázquez/Goya)","2h","€45 (3p)","A pé","QR Prado","Ampliar até 20h","Pago"),
      ("18:30","Paseo del Prado → Cibeles","45 min","Grátis","A pé","—","—","Grátis"),
      ("20:45","Combo tapas + Flamenco Cardamomo 21h","2h","€195 (3p)","A pé","QR Cardamomo","Chegar 15–20 min antes. Jantar incluso.","Pago — Civitatis"),
    ],
    "total": "~€280 / R$ 1.700",
    "planob": "Ampliar Prado + shopping Gran Vía",
  },
  {
    "num": 4, "data": "11/abr/26 (Sáb)", "cidade": "Madrid",
    "obj": "Retiro + Reina Sofia + Debod (pôr do sol)",
    "dicas": "Metro só no trecho La Latina→Debod. Chegar cedo no Debod.",
    "obrig": "QR Reina Sofia, bilhete metro, casaco leve.",
    "pins": "Retiro 40.4153,−3.6844 | Reina Sofia 40.4087,−3.6942 | Debod 40.4240,−3.7178",
    "cor": "Madrid",
    "ativ": [
      ("09:00","Parque do Retiro (Palácio de Cristal + Lago)","1h30","Grátis","A pé","—","—","Grátis"),
      ("11:00","Museu Reina Sofia (Guernica)","1h30","€36 (3p)","A pé","QR Reina Sofia","Matadero Madrid como plano B","Pago"),
      ("13:30","Almoço — La Latina","1h","€56 (3p)","A pé","Reserva?","Juana La Loca/Casa Lucas","Pago"),
      ("15:00","Passeio La Latina (ruas medievais)","1h","Grátis","A pé","—","—","Grátis"),
      ("17:30","Metro La Latina → Plaza de España","15 min","€4,50 (3p)","Metro","—","—","Pago"),
      ("18:30","Templo de Debod (pôr do sol)","45 min","Grátis","A pé","—","Chegar 30 min antes. Chuva: Círculo de Bellas Artes","Grátis"),
      ("20:30","Jantar / bar — Chueca","1h","€75 (3p)","A pé","—","—","Pago"),
    ],
    "total": "~€140 / R$ 850",
    "planob": "Reina Sofia extra + Matadero",
  },
  {
    "num": 5, "data": "12/abr/26 (Dom)", "cidade": "Madrid → Roma",
    "obj": "Voo MAD–FCO (manhã) + Trastevere",
    "dicas": "Separar €42 para Leonardo Express. Jantar ANTES das 23:30 (sobretaxa hotel).",
    "obrig": "Boarding pass, passaporte, €14/p.p. Leonardo Express, Booking #6549088429, PIN 4156.",
    "pins": "Termini 41.9010,12.5018 | Beauty Palace 41.8969,12.5035 | Trastevere 41.8896,12.4708",
    "cor": "Transito",
    "ativ": [
      ("06:00","Check-out + metro/taxi → Aeroporto MAD","40 min","€12–40","Metro/taxi","Check-in online","Check-out até 11h; sair cedo","Pago"),
      ("08:00","VOO MAD → FCO","2h","—","Voo","Boarding","Confirmar terminal MAD e FCO","Pago — pendente"),
      ("11:45","FCO → Termini (Leonardo Express)","35 min","€42 (3p)","Trem","Bilhete Leonardo","€14 p.p. — máquina amarela FCO","Pago"),
      ("12:30","Termini → Hotel Beauty Palace (350m a pé)","5 min","€0","A pé","Booking 6549088429 / PIN 4156","Check-in a partir das 14h — depositar malas","—"),
      ("13:30","Almoço leve perto do hotel","1h","€53 (3p)","A pé","—","La Mensa do Bacco (20m) / Trattoria Cecio (20m)","Pago"),
      ("17:00","Passeio Trastevere","1h30","Grátis","A pé","—","—","Grátis"),
      ("19:30","Jantar Trastevere","1h","€83 (3p)","A pé","Reserva D-2","CHEGAR AO HOTEL ANTES DAS 23:30!","Pago"),
    ],
    "total": "~€210 / R$ 1.275",
    "planob": "Jantar perto do hotel se cansaço",
  },
  {
    "num": 6, "data": "13/abr/26 (Seg)", "cidade": "Roma",
    "obj": "Coliseu + Foro Romano + Palatino — tour guiado Civitatis",
    "dicas": "Chegar 30 min antes do slot. Evitar mochila grande. Água e chapéu.",
    "obrig": "QR Coliseu guiado, bilhete Metro B.",
    "pins": "Coliseu 41.8902,12.4922 | Trevi 41.9009,12.4833 | Monti 41.8956,12.4929",
    "cor": "Roma",
    "ativ": [
      ("08:15","Saída para Coliseu (Metro B → Colosseo)","15 min","€4,50 (3p)","Metro B","—","—","Pago"),
      ("09:00","Coliseu + Foro + Palatino (guiado 3h)","3h","€174 (3p)","A pé","QR Coliseu guiado","~€58/p.p. — chegar 30 min antes","Pago — Civitatis"),
      ("12:30","Almoço — Monti","1h","€53 (3p)","A pé","—","—","Pago"),
      ("14:30","Fontana di Trevi + Piazza di Spagna","1h30","Grátis","A pé","—","Museus Capitolinos como plano B","Grátis"),
      ("19:30","Jantar — Monti / Trastevere","1h","€75 (3p)","A pé","Reserva?","—","Pago"),
    ],
    "total": "~€300 / R$ 1.821",
    "planob": "Museus Capitolinos (aberto lun–dom)",
  },
  {
    "num": 7, "data": "14/abr/26 (Ter)", "cidade": "Roma",
    "obj": "Vaticano + Sistina — tour guiado Civitatis",
    "dicas": "Ombros e joelhos cobertos obrigatórios. Dinheiro para cúpula (€10/p.p.).",
    "obrig": "QR Vaticanos guiado, dress code, documento.",
    "pins": "Vaticano 41.9065,12.4533 | Castel Sant'Angelo 41.9031,12.4663 | Prati 41.9098,12.4668",
    "cor": "Roma",
    "ativ": [
      ("08:00","Saída para Vaticano","20 min","€4,50 (3p)","Metro/VTC","—","—","Pago"),
      ("08:30","Museus Vaticanos + Sistina (guiado 3h)","3h","€174 (3p)","A pé","QR Vaticanos guiado","~€58/p.p. — ombros/joelhos cobertos","Pago — Civitatis"),
      ("12:30","Almoço — Prati","1h","€53 (3p)","A pé","Reserva?","—","Pago"),
      ("15:00","Castel Sant'Angelo (opcional)","1h","€36 (3p)","A pé","Ticket local","Doria Pamphilj como alternativa","Pago (opcional)"),
      ("19:30","Jantar — Navona / Pantheon","1h","€75 (3p)","A pé","Reserva?","—","Pago"),
    ],
    "total": "~€310 / R$ 1.882",
    "planob": "Doria Pamphilj (gratuito para sob 26 anos)",
  },
  {
    "num": 8, "data": "15/abr/26 (Qua)", "cidade": "Roma → Florença",
    "obj": "Trem AV + Duomo exterior + Oltrarno",
    "dicas": "Sentar lado esquerdo para vistas. Check-out até 10h; depositar malas se necessário.",
    "obrig": "Bilhete AV Roma→Florença, reserva hotel Florença, mapa offline.",
    "pins": "Firenze SMN 43.7760,11.2480 | Duomo FLR 43.7731,11.2556",
    "cor": "Florenca",
    "ativ": [
      ("08:00","Saída hotel → Termini (350m a pé)","5 min","Grátis","A pé","—","Check-out até 10h","—"),
      ("08:30","Trem AV Roma → Firenze SMN","1h35","€120 (3p)","Trem AV","Bilhete AV","Assento reservado — lado esquerdo para vistas","Pago"),
      ("12:00","Check-in hotel + Duomo exterior","1h","Grátis","A pé","—","—","Grátis"),
      ("13:00","Almoço — Mercato San Lorenzo","1h","€45 (3p)","A pé","—","—","Pago"),
      ("17:00","Passeio Oltrarno","1h30","Grátis","A pé","—","—","Grátis"),
      ("20:00","Jantar — Oltrarno / Trattoria Mario","1h","€75 (3p)","A pé","Reserva D-1","—","Pago"),
    ],
    "total": "~€190 / R$ 1.153",
    "planob": "Só Duomo + jantar perto do hotel se cansaço do trem",
  },
  {
    "num": 9, "data": "16/abr/26 (Qui)", "cidade": "Florença",
    "obj": "Uffizi + Accademia + Piazzale Michelangelo",
    "dicas": "Chegar 15 min antes dos slots. Sem mochila grande nos museus.",
    "obrig": "QR Uffizi, QR Accademia, garrafa de água.",
    "pins": "Uffizi 43.7687,11.2554 | Accademia 43.7765,11.2580 | Piazzale 43.7629,11.2659",
    "cor": "Florenca",
    "ativ": [
      ("08:30","Caminhada para Uffizi","15 min","Grátis","A pé","—","—","Grátis"),
      ("09:00","Uffizi — ingresso simples","2h","€75 (3p)","A pé","QR Uffizi","Chegar 15 min antes — sem mochila grande","Pago — oficial"),
      ("12:30","Almoço centro","1h","€45 (3p)","A pé","—","—","Pago"),
      ("14:00","Accademia / David — ingresso simples","1h30","€51 (3p)","A pé","QR Accademia","Chegar 15 min antes","Pago — oficial"),
      ("18:30","Piazzale Michelangelo (pôr do sol)","1h","Grátis","A pé","—","Museo del Duomo como plano B","Grátis"),
      ("20:00","Jantar — Oltrarno","1h","€75 (3p)","A pé","Reserva?","—","Pago"),
    ],
    "total": "~€230 / R$ 1.396",
    "planob": "Museo dell'Opera del Duomo",
  },
  {
    "num": 10, "data": "17/abr/26 (Sex)", "cidade": "Florença → Veneza → Verona → Milão",
    "obj": "DIA CRÍTICO: San Marco + 3 trens + parada Verona",
    "dicas": "Prioridade absoluta: não perder os trens. Validar vaporetto antes de embarcar.",
    "obrig": "3 bilhetes de trem, passe 24h vaporetto, QR Basílica San Marco, locker Verona.",
    "pins": "Venezia S. Lucia 45.4410,12.3210 | San Marco 45.4340,12.3397 | Verona P.N. 45.4305,10.9830 | Milano Centrale 45.4845,9.2040",
    "cor": "Veneza",
    "ativ": [
      ("06:15","Saída hotel → SMN (a pé)","15 min","Grátis","A pé","—","—","Grátis"),
      ("06:30","Trem AV Florença → Venezia S. Lucia","2h05","€150 (3p)","Trem AV","Bilhete AV","Assento reservado","Pago"),
      ("09:00","Vaporetto Linha 1/2 → San Marco","30 min","€75 (3p)","Vaporetto","Bilhete 24h","VALIDAR bilhete — multa €60+","Pago"),
      ("10:00","Caminhada San Marco ↔ Rialto (+ free tour 11h opcional)","1h","Grátis (+gorjeta)","A pé","Reserva se tour","Cancelar se apertar trem 15h","Grátis/opcional"),
      ("10:30","Basílica de San Marco","1h","Grátis (fast-track €3)","A pé","Fast-track","Entrada base gratuita","Grátis"),
      ("12:30","Almoço próximo Rialto","1h","€65 (3p)","A pé","—","PRIORIDADE: não perder trem 15h","Pago"),
      ("15:00","Trem Venezia → Verona P. Nuova (~15:00–16:40)","1h40","€83 (3p)","Trem","Bilhete","Validar bilhete — conferir plataforma!","Pago"),
      ("17:00","Verona — Piazza delle Erbe / Arena (externa)","1h","Grátis","A pé","Locker estação","Deixar mala no locker (€3–5)","Grátis"),
      ("18:30","Trem Verona → Milano Centrale (~18:00–19:20)","1h20","€90 (3p)","Trem AV","Bilhete AV","Chegar 20 min antes","Pago"),
      ("21:00","Jantar — Brera / Isola","1h","€90 (3p)","A pé","Reserva?","—","Pago"),
    ],
    "total": "~€400 / R$ 2.428",
    "planob": "Se atraso em Veneza: pular Verona e ir direto a Milão. Accademia VCE se sobrar tempo.",
  },
  {
    "num": 11, "data": "18/abr/26 (Sáb)", "cidade": "Milão → Lisboa",
    "obj": "Manhã em Milão + voo noturno MIL–LIS",
    "dicas": "Reservar Duomo rooftop. Usar locker do hotel para malas. Sair 17:30 para aeroporto.",
    "obrig": "QR Duomo rooftop, boarding MIL–LIS, passaporte, confirmar LIN vs MXP.",
    "pins": "Duomo MIL 45.4642,9.1919 | Milano Centrale 45.4845,9.2040 | MXP 45.6301,8.7231",
    "cor": "Milao",
    "ativ": [
      ("09:00","Free walking tour Civitatis (ponto Duomo)","2h30","Gorjeta €30–45","A pé","Reserva QR Civitatis","Chegar 08:50. Gorjeta €10–15/p.p.","Grátis — Civitatis"),
      ("12:00","Duomo + rooftop","1h30","€45 (3p)","A pé","QR Duomo (rooftop)","Chegar 15 min antes","Pago — oficial"),
      ("13:30","Almoço — centro / Brera","1h","€60 (3p)","A pé","—","—","Pago"),
      ("15:00","Castello Sforzesco + Parco Sempione","2h","€15 (3p)","A pé","Ticket local","Pinacoteca di Brera como plano B","Pago"),
      ("17:30","Hotel → Aeroporto LIN/MXP","40–60 min","€35 (3p)","Metro/Malpensa","Bilhete","Confirmar LIN vs MXP! Sair 17:30 sem falta","Pago"),
      ("19:30+","VOO MIL → LIS (noite)","~3h","—","Voo","Boarding","Confirmar aeroporto com antecedência","Pago — pendente"),
      ("22:30+","Chegada LIS → hotel","40 min","€12 (3p)","Metro/VTC","—","Metro ou VTC dependendo do horário","Pago"),
    ],
    "total": "~€315 / R$ 1.912",
    "planob": "Pinacoteca di Brera (em vez de Castello)",
  },
  {
    "num": 12, "data": "19/abr/26 (Dom)", "cidade": "Lisboa",
    "obj": "Belém + LX Factory + Alfama + fado leve",
    "dicas": "Pastel de Belém — chegar cedo. Tram 15E lotado, preferir Uber/VTC.",
    "obrig": "Tickets Belém (se online), reserva fado D-2.",
    "pins": "Belém 38.6972,−9.2159 | LX Factory 38.6955,−9.1973 | Alfama 38.7133,−9.1256",
    "cor": "Lisboa",
    "ativ": [
      ("09:00","Belém — Mosteiro / Torre / Pastéis","3h","€30 (3p)","Tram/VTC","Tickets online?","Filas no Mosteiro — comprar online","Pago"),
      ("13:00","Almoço — Belém / LX Factory","1h","€53 (3p)","A pé","—","—","Pago"),
      ("15:00","MAAT / LX Factory","2h","€23 (3p)","A pé","—","Museu do Azulejo como plano B","Pago"),
      ("19:30","Alfama + fado leve","2h","€90 (3p)","VTC/A pé","Reserva fado D-2","—","Pago"),
    ],
    "total": "~€170 / R$ 1.032",
    "planob": "Museu do Azulejo + Mercado da Ribeira",
  },
  {
    "num": 13, "data": "20/abr/26 (Seg)", "cidade": "Lisboa (saída)",
    "obj": "Saída tranquila — voo retorno 11:00",
    "dicas": "Deixar hotel às 08:00. Confirmar portão cedo.",
    "obrig": "Passaporte, boarding pass, recibo bagagem.",
    "pins": "Aeroporto LIS 38.7680,−9.1287",
    "cor": "Transito",
    "ativ": [
      ("07:00","Café da manhã + verificação final da bagagem","30 min","—","—","—","—","—"),
      ("08:00","Saída hotel → Aeroporto LIS (3h de margem)","40 min","€9 (3p)","Metro/VTC","Boarding pass","VTC se metro instável","Pago"),
      ("11:00","VOO retorno","—","—","Voo","Boarding","—","Pago — pendente"),
    ],
    "total": "~€35 / R$ 212",
    "planob": "VTC antecipado se metro fechado",
  },
]

HDRS_DIA = ["Hora","Atividade / Local","Duração","€ (3p)","Transporte","Reserva / QR","Plano B","Tipo"]
WIDTHS_DIA = [1.3, 4.5, 1.5, 1.8, 2.0, 2.5, 3.0, 2.0]

for dia in DIAS_DADOS:
    cor_rgb, bg_hex = COR_CIDADE.get(dia["cor"], (CINZA, "F5F5F5"))

    # Cabeçalho do dia
    p_dia = doc.add_paragraph()
    p_dia.paragraph_format.space_before = Pt(10)
    p_dia.paragraph_format.space_after  = Pt(2)
    run_dia = p_dia.add_run(
        f"  Dia {dia['num']:02d}  —  {dia['data']}  —  {dia['cidade']}"
    )
    run_dia.bold = True; run_dia.font.size = Pt(12)
    run_dia.font.color.rgb = cor_rgb; run_dia.font.name = "Arial"

    # Objetivo + dicas
    p_obj = doc.add_paragraph()
    p_obj.paragraph_format.space_before = Pt(1)
    p_obj.paragraph_format.space_after  = Pt(1)
    add_run(p_obj, "Objetivo: ", bold=True, color=AZUL, size=9)
    add_run(p_obj, dia["obj"], size=9)

    p_dic = doc.add_paragraph()
    p_dic.paragraph_format.space_before = Pt(1)
    p_dic.paragraph_format.space_after  = Pt(1)
    add_run(p_dic, "Dicas: ", bold=True, color=CINZA, size=9)
    add_run(p_dic, dia["dicas"], italic=True, color=CINZA, size=9)

    p_obr = doc.add_paragraph()
    p_obr.paragraph_format.space_before = Pt(1)
    p_obr.paragraph_format.space_after  = Pt(2)
    add_run(p_obr, "Obrigatório: ", bold=True, color=VERMELHO, size=9)
    add_run(p_obr, dia["obrig"], size=9)

    # Tabela das atividades
    tbl_dia = make_table(8, WIDTHS_DIA, HDRS_DIA, header_bg=bg_hex.replace("F","D")+"" if len(bg_hex)==6 else "1F4E79")
    # Recolorer header text para a cor da cidade
    for cell in tbl_dia.rows[0].cells:
        set_cell_bg(cell, "404040")
        for para0 in cell.paragraphs:
            for run0 in para0.runs:
                run0.font.color.rgb = BRANCO

    for hora, ativ, dur, eur, transp, reserva, planob, tipo in dia["ativ"]:
        row = tbl_dia.add_row()
        vals = [hora, ativ, dur, eur, transp, reserva, planob, tipo]
        for i, v in enumerate(vals):
            row.cells[i].width = Cm(WIDTHS_DIA[i])
            set_cell_bg(row.cells[i], bg_hex)
            row.cells[i].vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            p0 = row.cells[i].paragraphs[0]
            r0 = p0.add_run(v)
            r0.font.name = "Arial"; r0.font.size = Pt(8)
            if i == 0:
                r0.bold = True
                r0.font.color.rgb = cor_rgb

    # Total + plano B
    p_tot = doc.add_paragraph()
    p_tot.paragraph_format.space_before = Pt(2)
    p_tot.paragraph_format.space_after  = Pt(1)
    add_run(p_tot, f"Total estimado: {dia['total']}  |  Plano B: ", bold=True, color=AZUL, size=9)
    add_run(p_tot, dia["planob"], italic=True, size=9)

    add_run(p_tot, f"  |  Pins: ", bold=True, color=CINZA, size=8)
    add_run(p_tot, dia["pins"], italic=True, color=CINZA, size=8)

    doc.add_paragraph()  # espaçamento entre dias


# ══════════════════════════════════════════════════════════════════════════════
# 9. INGRESSOS E PASSEIOS
# ══════════════════════════════════════════════════════════════════════════════
page_break()
heading("8. INGRESSOS E PASSEIOS", level=1)
para("Comprar com cancelamento grátis quando possível. Preferir horários cedo.",
     italic=True, color=CINZA, size=9, sa=6)

PASSEIOS = [
    # data, cidade, atracao, tipo, pp, total3p, slot, link, status
    ("10/abr","Madrid","Palácio Real","Pago — oficial",15,45,"09:00","patrimonionacional.es","PENDENTE"),
    ("10/abr","Madrid","Museu do Prado (Velázquez/Goya)","Pago — oficial",15,45,"16:00","museodelprado.es","PENDENTE"),
    ("10/abr","Madrid","Flamenco Cardamomo (combo tapas+show)","Pago — Civitatis",65,195,"21:00","civitatis.com / cardamomo.com","PENDENTE"),
    ("11/abr","Madrid","Museu Reina Sofia (Guernica)","Pago — oficial",12,36,"11:00","museoreinasofia.es","PENDENTE"),
    ("13/abr","Roma","Coliseu+Foro+Palatino guiado","Pago — Civitatis URGENTE",58,174,"09:00","civitatis.com/rome/colosseum","PENDENTE"),
    ("14/abr","Roma","Museus Vaticanos+Sistina guiado","Pago — Civitatis URGENTE",58,174,"08:30","civitatis.com/rome/vatican","PENDENTE"),
    ("14/abr","Roma","Castel Sant'Angelo (opcional)","Pago opcional",12,36,"15:00","castelsantangelo.beniculturali.it","OPCIONAL"),
    ("16/abr","Florença","Uffizi — ingresso simples","Pago — oficial",25,75,"09:00","uffizi.it/biglietti","PENDENTE"),
    ("16/abr","Florença","Accademia / David — ingresso simples","Pago — oficial",17,51,"14:00","galleriaaccademiafirenze.it","PENDENTE"),
    ("17/abr","Veneza","Vaporetto 24h","Pago — oficial",25,75,"chegada","actv.avmspa.it","PENDENTE"),
    ("17/abr","Veneza","Basílica San Marco (fast-track opcional)","Grátis/fast-track",3,9,"10:30","venetoinside.com","OPCIONAL"),
    ("17/abr","Veneza","Free walking tour Veneza (Civitatis)","Grátis — gorjeta",12,36,"11:00","civitatis.com/venice","OPCIONAL"),
    ("17/abr","Verona","Free tour Verona","Grátis — gorjeta",12,36,"17:00","freetourverona.org","OPCIONAL"),
    ("18/abr","Milão","Free walking tour Milão (Civitatis)","Grátis — gorjeta",12,36,"09:00","civitatis.com/milan","PENDENTE"),
    ("18/abr","Milão","Duomo + rooftop","Pago — oficial",15,45,"12:00","duomomilano.it","PENDENTE"),
    ("18/abr","Milão","Castello Sforzesco","Pago — oficial",5,15,"15:00","milanocastello.it","PENDENTE"),
    ("19/abr","Lisboa","Belém — Mosteiro + Torre","Pago — oficial",10,30,"09:00","mosteirojeronimos.gov.pt","PENDENTE"),
    ("19/abr","Lisboa","MAAT (opcional)","Pago opcional",10,30,"15:00","maat.pt","OPCIONAL"),
    ("19/abr","Lisboa","Fado leve — Alfama","Pago",30,90,"19:30","Reservar D-2 no restaurante","PENDENTE"),
]

t6 = make_table(9,
    [1.4, 1.8, 3.5, 2.5, 1.3, 1.5, 1.3, 3.5, 1.8],
    ["Data","Cidade","Atração / Tour","Tipo",
     "€/p.p.","€ (3p)","Slot","Site / Link","Status"])

for rec in PASSEIOS:
    data, cidade, atr, tipo, pp, total, slot, link, status = rec
    bg = BG_PAGO if status == "PAGO" else (BG_INFO if status == "OPCIONAL" else BG_PENDENTE)
    bg_cidade = COR_CIDADE.get(cidade, (CINZA,"F5F5F5"))[1]
    row = t6.add_row()
    vals = [data, cidade, atr, tipo, f"€{pp}", f"€{total}", slot, link, status]
    widths = [1.4,1.8,3.5,2.5,1.3,1.5,1.3,3.5,1.8]
    for i, v in enumerate(vals):
        row.cells[i].width = Cm(widths[i])
        set_cell_bg(row.cells[i], bg if i != 1 else bg_cidade)
        row.cells[i].vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        p0 = row.cells[i].paragraphs[0]
        r0 = p0.add_run(v)
        r0.font.name = "Arial"; r0.font.size = Pt(8)
        if i == 8:
            r0.bold = True
            r0.font.color.rgb = VERDE if status == "PAGO" else (CINZA if status == "OPCIONAL" else VERMELHO)


# ══════════════════════════════════════════════════════════════════════════════
# 10. ORCAMENTO
# ══════════════════════════════════════════════════════════════════════════════
page_break()
heading("9. ORÇAMENTO", level=1)
para("Câmbio de referência: €1 ≈ R$ 6,07 | 3 adultos", italic=True, color=CINZA, size=9, sa=4)

heading("Por Categoria", level=2, color=AZUL, sb=6)
CATS = [
    ("Hospedagem",   1440, 8741, "~€120/noite × 12 noites — Madrid e Roma confirmados"),
    ("Alimentação",  1560, 9469, "~€40/p.p./dia × 3 × 13 dias"),
    ("Transporte",   1200, 7284, "Voos intra-Europa × 3 + trens AV × 3 + metro/vaporetto"),
    ("Passeios",      750, 4553, "Coliseu, Vaticano, Uffizi, Accademia, Prado, Flamenco, Duomo..."),
    ("Gorjeta",        60,  364, "Free tours em Milão, Veneza, Verona (~€10–15/p.p. cada)"),
    ("Compras",       150,  910, "Souvenirs, supermercados, farmácia"),
    ("Reserva risco", 495, 3004, "~10% do subtotal — emergências e imprevistos"),
]
t7 = make_table(4, [3.5, 2.5, 2.5, 7.0],
    ["Categoria", "€ Total (3p)", "R$ Total (3p)", "Observação"])
for cat, eur, brl, obs in CATS:
    add_table_row(t7, [cat, f"€{eur:,}", f"R${brl:,}", obs],
                  widths_cm=[3.5,2.5,2.5,7.0], size=9, bold_first=True)
# Total
row_tot = t7.add_row()
for i, v in enumerate(["TOTAL", "€5.445", "R$33.051", "Revisar após compra de voos e trens"]):
    set_cell_bg(row_tot.cells[i], "D6E4F0")
    p0 = row_tot.cells[i].paragraphs[0]
    r0 = p0.add_run(v); r0.bold = True
    r0.font.name = "Arial"; r0.font.size = Pt(9)
    r0.font.color.rgb = AZUL

heading("Por Cidade", level=2, color=AZUL, sb=8)
CIDADES_ORC = [
    ("Lisboa",   "08/abr + 18–20/abr",  490,  2975),
    ("Madrid",   "09–12/abr",            620,  3763),
    ("Roma",     "12–15/abr",            820,  4977),
    ("Florença", "15–17/abr",            420,  2549),
    ("Veneza",   "manhã 17/abr",         150,   910),
    ("Verona",   "tarde 17/abr",          60,   364),
    ("Milão",    "noite 17/abr + 18/abr",480,  2914),
]
t8 = make_table(4, [3.0, 4.0, 3.0, 3.0],
    ["Cidade", "Período", "€ Estimado (3p)", "R$ Estimado (3p)"])
for cid, per, eur, brl in CIDADES_ORC:
    bg = COR_CIDADE.get(cid, (CINZA,"F5F5F5"))[1]
    add_table_row(t8, [cid, per, f"€{eur}", f"R${brl:,}"],
                  widths_cm=[3.0,4.0,3.0,3.0], bg=bg, bold_first=True, size=9)

para("O total por cidade não inclui reserva de risco nem transporte intercidades.",
     italic=True, color=CINZA, size=9, sb=4)

heading("Já Pago (pré-viagem)", level=2, color=VERDE, sb=8)
JA_PAGO = [
    ("Voo LIS→MAD TAP TP1010 (3 adultos)", "—", 270.88, 1644, "Mastercard *0330", "YDYXDH", "PAGO"),
    ("Apartamento Madrid Numancia (3 noites)", "—", 394.00, 2390, "Booking.com", "5982852411", "PAGO"),
    ("Hotel Roma Beauty Palace (3 noites)", "—", 375.30, 2272, "Booking.com", "6549088429", "PAGO"),
    ("Taxa municipal Roma (na propriedade)", "12–15/abr", 45.00, 273, "Dinheiro/cartão", "—", "PENDENTE"),
    ("Caução Madrid (estornada em 14 dias)", "09/abr", 250.00, 1518, "Mastercard *0330", "—", "CAUÇÃO"),
]
t9 = make_table(7, [4.5, 1.8, 1.8, 1.8, 2.5, 2.0, 2.0],
    ["Item", "Data", "€", "R$", "Pagamento", "Ref", "Status"])
for item in JA_PAGO:
    nome, data, eur, brl, pgto, ref, status = item
    bg = BG_PAGO if status == "PAGO" else (BG_PENDENTE if status == "PENDENTE" else BG_INFO)
    add_table_row(t9, [nome, data, f"€{eur:.2f}", f"R${brl}", pgto, ref, status],
                  widths_cm=[4.5,1.8,1.8,1.8,2.5,2.0,2.0], bg=bg, size=9)


# ══════════════════════════════════════════════════════════════════════════════
# 11. CONTATOS E EMERGENCIAS
# ══════════════════════════════════════════════════════════════════════════════
page_break()
heading("10. CONTATOS E EMERGÊNCIAS", level=1)

kv("Emergência geral (toda Europa)", "112  — multilíngue, 24h", cv=VERMELHO, bold_v=True)

para("Por país:", bold=True, color=AZUL, sb=6, sa=2)
bullet("Portugal:  Polícia 217 654 242 | INEM (ambulância) 112")
bullet("Espanha:   Policía Nacional 091 | Guardia Civil 062 | Ambulância 061")
bullet("Itália:    Carabinieri 112 | Polizia 113 | Ambulância 118")

para("Consulado / Embaixada do Brasil:", bold=True, color=AZUL, sb=6, sa=2)
bullet("Lisboa:  +351 213 247 552")
bullet("Madrid:  +34 917 004 650")
bullet("Roma:    +39 06 491 269")

para("Hospedagem confirmada:", bold=True, color=AZUL, sb=6, sa=2)
bullet("Madrid Numancia:     +34 910 42 02 00  |  Booking #5982852411  |  PIN 6166")
bullet("Roma Beauty Palace:  +39 329 222 4441  |  Booking #6549088429  |  PIN 4156")

para("Seguro viagem (preencher após contratar):", bold=True, color=AZUL, sb=6, sa=2)
bullet("Seguradora:        ___________________________")
bullet("Número da apólice: ___________________________")
bullet("Telefone 24h:      ___________________________")
bullet("App / site:        ___________________________")

para("Cartão bancário — bloqueio emergência:", bold=True, color=AZUL, sb=6, sa=2)
bullet("Banco / cartão 1:  _______________ | Tel: _______________")
bullet("Banco / cartão 2:  _______________ | Tel: _______________")


# ══════════════════════════════════════════════════════════════════════════════
# 12. APPS ESSENCIAIS
# ══════════════════════════════════════════════════════════════════════════════
heading("11. APPS ESSENCIAIS", level=1)

APPS = [
    ("Trenitalia",          "Comprar e mostrar bilhetes de trem na Itália",               "Sim — baixar bilhetes"),
    ("Italo",               "Alternativa ao Trenitalia — trens AV Itália",                "Sim — baixar bilhetes"),
    ("Google Maps",         "Navegação + mapas offline por cidade",                        "Sim — baixar cada cidade"),
    ("Uber / Bolt",         "VTC em PT, ES e IT — backup para taxi",                      "Não — precisa internet"),
    ("Hi!Tide Venezia",     "Nível da água em Veneza — checar acqua alta dia 17/abr",      "Parcial"),
    ("Moovit / Citymapper", "Metro e ônibus em tempo real (Roma, Lisboa, Madrid, Milão)",  "Não"),
    ("Google Tradutor",     "Tradução italiano offline — útil em restaurantes",            "Sim — baixar pacote IT"),
    ("App da cia aérea",    "Boarding pass digital + notificações de portão",              "Sim — boarding"),
    ("Booking.com",         "Acesso rápido às reservas e dados dos hotéis",                "Parcial"),
    ("Carris/CP (Lisboa)",  "Horários de tram e metro em Lisboa",                          "Não"),
    ("EMT (Madrid)",        "Horários de metro em Madrid",                                 "Não"),
]

t10 = make_table(3, [4.0, 8.0, 3.0], ["App", "Para que serve", "Offline?"])
for app, uso, offline in APPS:
    bg = BG_PAGO if offline.startswith("Sim") else (BG_PENDENTE if offline == "Parcial" else BG_INFO)
    add_table_row(t10, [app, uso, offline],
                  widths_cm=[4.0,8.0,3.0], bg=bg, bold_first=True, size=9)


# ══════════════════════════════════════════════════════════════════════════════
# 13. CHECKLIST DE MANHÃ
# ══════════════════════════════════════════════════════════════════════════════
heading("12. CHECKLIST DE MANHÃ — levar todo dia", level=1)

para("Antes de sair do hotel:", bold=True, color=AZUL)
bullet("☐  Documento (passaporte original ou foto offline)")
bullet("☐  Ingressos do dia (QR offline no celular ou impresso)")
bullet("☐  Bilhete de transporte ou contactless ativo (NFC ligado)")
bullet("☐  Powerbank carregado")
bullet("☐  Garrafa de água")
bullet("☐  Capa de chuva compacta")
bullet("☐  Óculos de sol e boné")
bullet("☐  Para dias de trem ou voo: chegar 30–40 min antes do embarque")

para("Em zonas de pickpocket (Sol/Madrid, metro, Coliseu, vaporetto lotado):",
     bold=True, color=VERMELHO, sb=6)
bullet("Carteira e celular no bolso FRONTAL ou em pochete", alert=True)
bullet("Mochila na frente em locais muito cheios", alert=True)
bullet("Não deixar celular na mesa em restaurantes", alert=True)

para("Antes de dormir:", bold=True, color=AZUL, sb=6)
bullet("☐  Celular e powerbank carregando")
bullet("☐  Ingressos do dia seguinte salvos offline")
bullet("☐  Checar horário de check-out / horário de saída do dia seguinte")


# ══════════════════════════════════════════════════════════════════════════════
# 14. CLIMA POR CIDADE
# ══════════════════════════════════════════════════════════════════════════════
heading("13. CLIMA MÉDIO — ABRIL", level=1)
para("Referência para roupas e plano B.", italic=True, color=CINZA, size=9, sa=4)

CLIMA = [
    ("Lisboa",   "12/19°C","~50mm","Vento fim de tarde. Casaco leve obrigatório."),
    ("Madrid",   " 8/19°C","~40mm","Ar seco. Manhãs frescas."),
    ("Roma",     "10/19°C","~60mm","Chuvas curtas possíveis. Capa de chuva."),
    ("Florença", " 9/18°C","~70mm","Levar corta-vento. Mais úmido."),
    ("Veneza",   " 8/17°C","~60mm","Risco de acqua alta — checar app Hi!Tide."),
    ("Verona",   " 8/18°C","~55mm","Similar a Florença."),
    ("Milão",    " 9/19°C","~70mm","Chuvas frequentes em abril."),
]

t11 = make_table(4, [3.0, 2.5, 2.5, 7.5],
    ["Cidade", "Min/Max °C", "Chuva média", "Nota"])
for cid, temp, chuva, nota in CLIMA:
    bg = COR_CIDADE.get(cid, (CINZA,"F5F5F5"))[1]
    add_table_row(t11, [cid, temp, chuva, nota],
                  widths_cm=[3.0,2.5,2.5,7.5], bg=bg, bold_first=True, size=9)

# Rodapé
divider()
para(f"Gerado em 2026-03-01 a partir de ROTEIRO_BASE.md v0.5.0 — 3 adultos | 08/abr–20/abr",
     italic=True, color=CINZA, size=8, align="center")


# ── Salvar ────────────────────────────────────────────────────────────────────
OUTPUT = "/Users/maia/Documents/Viagem Portugal 2026/ROTEIRO.docx"
doc.save(OUTPUT)
print(f"Criado: {OUTPUT}")
print("Seções: Linha do Tempo | Reservas | Hospedagem | Transporte | Roteiro Diário (13 dias)")
print("         Ingressos | Orçamento | Emergências | Apps | Checklist | Clima")
