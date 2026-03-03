"""
Cria RESERVAS.docx — documento de campo para usar offline.
Secoes:
  1. Voo confirmado (TAP TP1010)
  2. Hospedagem confirmada (Madrid + Roma)
  3. Hospedagem pendente (resumo das zonas)
  4. Transporte urbano por cidade
  5. Emergencias e contatos
  6. Apps essenciais
  7. Checklist de manha (levar todo dia)

Dados de reservas lidos de diario/data.js via parse_data.load_diario().
"""

import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from parse_data import load_diario

from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_ALIGN_VERTICAL
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

# ── Carregar dados de diario/data.js ─────────────────────────────────────────
_fin  = load_diario(('FINANCEIRO',))['FINANCEIRO']
_res  = _fin['reservasConfirmadas']
_voo  = _res['vooLisMad']
_mad  = _res['madrid']
_rom  = _res['roma']

doc = Document()

# ── Margens menores para caber mais conteudo ──────────────────────────────────
section = doc.sections[0]
section.top_margin    = Cm(1.8)
section.bottom_margin = Cm(1.8)
section.left_margin   = Cm(2.0)
section.right_margin  = Cm(2.0)

# ── Cores ─────────────────────────────────────────────────────────────────────
AZUL     = RGBColor(0x1F, 0x4E, 0x79)
VERDE    = RGBColor(0x1A, 0x5E, 0x1A)
VERMELHO = RGBColor(0xCC, 0x00, 0x00)
LARANJA  = RGBColor(0xC6, 0x59, 0x11)
CINZA    = RGBColor(0x59, 0x59, 0x59)
BRANCO   = RGBColor(0xFF, 0xFF, 0xFF)
PRETO    = RGBColor(0x00, 0x00, 0x00)

# ── Helpers ───────────────────────────────────────────────────────────────────
def set_cell_bg(cell, hex_color):
    tc   = cell._tc
    tcPr = tc.get_or_add_tcPr()
    shd  = OxmlElement('w:shd')
    shd.set(qn('w:val'),   'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'),  hex_color)
    tcPr.append(shd)

def add_heading(doc, texto, level=1, color=AZUL, space_before=12, space_after=4):
    p = doc.add_heading(texto, level=level)
    p.paragraph_format.space_before = Pt(space_before)
    p.paragraph_format.space_after  = Pt(space_after)
    for run in p.runs:
        run.font.color.rgb = color
        run.font.name      = "Arial"
    return p

def add_para(doc, texto="", bold=False, italic=False, color=PRETO,
             size=10, space_before=2, space_after=2, align=None):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(space_before)
    p.paragraph_format.space_after  = Pt(space_after)
    if align == "center":
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    if texto:
        run = p.add_run(texto)
        run.bold          = bold
        run.italic        = italic
        run.font.color.rgb = color
        run.font.size     = Pt(size)
        run.font.name     = "Arial"
    return p

def add_bullet(doc, texto, bold_prefix=None, color=PRETO, alert=False):
    p = doc.add_paragraph(style="List Bullet")
    p.paragraph_format.space_before = Pt(1)
    p.paragraph_format.space_after  = Pt(1)
    if bold_prefix:
        rb = p.add_run(bold_prefix)
        rb.bold           = True
        rb.font.color.rgb = VERMELHO if alert else AZUL
        rb.font.name      = "Arial"
        rb.font.size      = Pt(10)
    r = p.add_run(texto)
    r.font.color.rgb = VERMELHO if alert else color
    r.font.name      = "Arial"
    r.font.size      = Pt(10)
    return p

def add_alerta(doc, texto):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after  = Pt(2)
    r = p.add_run(f"⚠  {texto}")
    r.bold           = True
    r.font.color.rgb = VERMELHO
    r.font.name      = "Arial"
    r.font.size      = Pt(10)
    return p

def add_ok(doc, texto):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(1)
    p.paragraph_format.space_after  = Pt(1)
    r = p.add_run(f"✓  {texto}")
    r.font.color.rgb = VERDE
    r.font.name      = "Arial"
    r.font.size      = Pt(10)
    return p

def add_kv(doc, chave, valor, color_v=PRETO, bold_v=False):
    """Linha 'Chave: Valor' com chave em negrito azul."""
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(1)
    p.paragraph_format.space_after  = Pt(1)
    rk = p.add_run(f"{chave}:  ")
    rk.bold           = True
    rk.font.color.rgb = AZUL
    rk.font.name      = "Arial"
    rk.font.size      = Pt(10)
    rv = p.add_run(valor)
    rv.bold           = bold_v
    rv.font.color.rgb = color_v
    rv.font.name      = "Arial"
    rv.font.size      = Pt(10)
    return p

def add_divider(doc):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(4)
    p.paragraph_format.space_after  = Pt(4)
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

def table_header_row(table, labels, bg="1F4E79"):
    row = table.rows[0]
    for i, label in enumerate(labels):
        cell = row.cells[i]
        cell.text = label
        cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        set_cell_bg(cell, bg)
        for para in cell.paragraphs:
            para.alignment = WD_ALIGN_PARAGRAPH.CENTER
            for run in para.runs:
                run.bold           = True
                run.font.color.rgb = BRANCO
                run.font.name      = "Arial"
                run.font.size      = Pt(9)

def table_data_row(table, row_idx, values, bgs=None):
    row = table.rows[row_idx]
    for i, val in enumerate(values):
        cell = row.cells[i]
        cell.text = str(val)
        cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        if bgs and i < len(bgs) and bgs[i]:
            set_cell_bg(cell, bgs[i])
        for para in cell.paragraphs:
            for run in para.runs:
                run.font.name = "Arial"
                run.font.size = Pt(9)


# ══════════════════════════════════════════════════════════════════════════════
# CAPA
# ══════════════════════════════════════════════════════════════════════════════
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_before = Pt(20)
r = p.add_run("RESERVAS E GUIA DE CAMPO")
r.bold           = True
r.font.size      = Pt(18)
r.font.color.rgb = AZUL
r.font.name      = "Arial"

p2 = doc.add_paragraph()
p2.alignment = WD_ALIGN_PARAGRAPH.CENTER
r2 = p2.add_run("Viagem Portugal / Espanha / Italia — Abril 2026\n3 adultos | 08/abr–20/abr")
r2.font.size      = Pt(11)
r2.font.color.rgb = CINZA
r2.font.name      = "Arial"

add_divider(doc)
add_para(doc, "Use este documento offline como referencia rapida. "
              "Todos os PINs, codigos de reserva e contatos de emergencia estao aqui.",
         italic=True, color=CINZA, size=9)


# ══════════════════════════════════════════════════════════════════════════════
# 1. VOO CONFIRMADO
# ══════════════════════════════════════════════════════════════════════════════
add_heading(doc, "1. VOO CONFIRMADO", level=1)

add_heading(doc, f"{_voo['companhia']} {_voo['voo']} — Lisboa → Madrid ({_voo['data']})", level=2, color=VERDE)
add_kv(doc, "Referencia (PNR)", _voo['ref'],    color_v=VERDE, bold_v=True)
add_kv(doc, "Horario",          _voo['horario'])
add_kv(doc, "Incluido",         _voo['inclui'])
add_kv(doc, "Pagamento",        f"{_voo['cartao']} — EUR {_voo['valor_eur']:.2f} (3 adultos)")
add_kv(doc, "Check-in online",  "D-1 do voo — salvar boarding pass no Apple/Google Wallet")
add_alerta(doc, "Sair do hotel 05:30 de taxi/VTC — metro so abre 06:30, nao da tempo!")
add_alerta(doc, "Fast Track ja incluso — usar fila dedicada no embarque")

add_divider(doc)


# ══════════════════════════════════════════════════════════════════════════════
# 2. HOSPEDAGEM CONFIRMADA
# ══════════════════════════════════════════════════════════════════════════════
add_heading(doc, "2. HOSPEDAGEM CONFIRMADA", level=1)

# Madrid
add_heading(doc, f"Madrid — Numancia Apartamento (09/abr a 12/abr)", level=2, color=LARANJA)
add_kv(doc, "Nome",         _mad['nome'])
add_kv(doc, "Endereco",     _mad['endereco'])
add_kv(doc, "Booking #",    _mad['booking'],  color_v=AZUL, bold_v=True)
add_kv(doc, "PIN acesso",   _mad['pin'],      color_v=AZUL, bold_v=True)
add_kv(doc, "Check-in",     _mad['checkin'])
add_kv(doc, "Check-out",    _mad['checkout'])
add_kv(doc, "Telefone",     _mad['telefone'])
add_kv(doc, "Preco total",  _mad['preco'])

add_para(doc, space_before=4)
add_alerta(doc, "CAUCAO EUR 250 cobrada no cartao de credito NA CHEGADA — devolvida em 14 dias apos check-out")
add_alerta(doc, "ACESSO POR WEBAPP — precisa smartphone com internet para receber codigo de porta")
add_alerta(doc, "Salvar o codigo OFFLINE (print screen) assim que receber — pode ficar sem internet")
add_alerta(doc, "CONTRATO DE LOCACAO — assinar e devolver ANTES da chegada")
add_alerta(doc, "REGISTRO DE HOSPEDES — obrigatorio pela lei espanhola (feito via webapp)")
add_alerta(doc, "SEM cafe da manha incluso — usar a cozinha ou supermercado proximo")
add_alerta(doc, "Horario de silencio: 22h00–09h00 | Nao fumar | Sem festas")

add_para(doc, space_before=4)
add_para(doc, "Como chegar:", bold=True, color=AZUL, space_after=1)
add_bullet(doc, "Do aeroporto MAD: Linha 8 ate Nuevos Ministerios → trocar Linha 1 ate Puente de Vallecas (~37 min, EUR 3-5)")
add_bullet(doc, "Taxi do aeroporto: ~17 min (~EUR 30-40)")
add_bullet(doc, "Do centro (Sol): Linha 1 direto = ~11 min (~EUR 1,50)")
add_bullet(doc, "Ultimo metro: ~01:30h — apos flamenco (23h) o metro ainda funciona")

add_para(doc, space_before=4)
add_para(doc, "Checklist pre-chegada Madrid:", bold=True, color=AZUL, space_after=1)
add_bullet(doc, "Assinar e devolver contrato de locacao")
add_bullet(doc, "Completar registro de hospedes na webapp")
add_bullet(doc, "Garantir cartao de credito com EUR 250 de limite disponivel")
add_bullet(doc, "Salvar Booking 5982852411 e PIN 6166 offline")
add_bullet(doc, "Ter smartphone com internet para receber codigo")

add_divider(doc)

# Roma
add_heading(doc, "Roma — Hotel Beauty Palace (12/abr a 15/abr)", level=2, color=VERDE)
add_kv(doc, "Nome",         _rom['nome'])
add_kv(doc, "Endereco",     _rom['endereco'])
add_kv(doc, "Booking #",    _rom['booking'],  color_v=AZUL, bold_v=True)
add_kv(doc, "PIN",          _rom['pin'],      color_v=AZUL, bold_v=True)
add_kv(doc, "Check-in",     _rom['checkin'])
add_kv(doc, "Check-out",    _rom['checkout'])
add_kv(doc, "Telefone",     _rom['telefone'])
add_kv(doc, "Preco",        _rom['preco'])

add_para(doc, space_before=4)
add_alerta(doc, "CHEGAR ANTES DAS 23:30 — sobretaxa de EUR 30 apos esse horario!")
add_alerta(doc, "TAXA MUNICIPAL EUR 45 (EUR 5 p.p./noite x 3 pessoas x 3 noites) — paga na propriedade em dinheiro ou cartao")
add_alerta(doc, "Avaliacao geral 6,3 — hotel 2 estrelas, nao esperar luxo. Localizacao excelente (8,6)")
add_alerta(doc, "3 camas de solteiro (nao tem cama de casal). Quarto 16m²")
add_alerta(doc, "SEM cafe da manha incluso — cafes proximo: La Mensa do Bacco (20m), Trattoria Cecio (20m)")

add_para(doc, space_before=4)
add_para(doc, "Como chegar:", bold=True, color=AZUL, space_after=1)
add_bullet(doc, "Do aeroporto FCO: Leonardo Express ate Termini (32 min, EUR 14 p.p.) + 350m a pe (~5 min)")
add_bullet(doc, "Do aeroporto CIA: onibus ate Termini (~40 min, EUR 6-7) + 350m a pe")
add_bullet(doc, "Ao Coliseu: Metro B (2 paradas) ou 20 min a pe (1,6 km)")
add_bullet(doc, "Metro mais proximo: Termini (450m) — Linhas A e B")

add_para(doc, space_before=4)
add_para(doc, "Checklist pre-chegada Roma:", bold=True, color=AZUL, space_after=1)
add_bullet(doc, "Salvar Booking 6549088429 e PIN 4156 offline")
add_bullet(doc, "Separar EUR 45 em dinheiro/cartao para taxa municipal")
add_bullet(doc, "Separar EUR 14 p.p. (EUR 42 total) para Leonardo Express")
add_bullet(doc, "Planejar chegada antes das 23:30 (controlar horario do voo MAD-FCO)")
add_bullet(doc, "Levar documento de identidade para check-in")

add_divider(doc)


# ══════════════════════════════════════════════════════════════════════════════
# 3. HOSPEDAGEM PENDENTE
# ══════════════════════════════════════════════════════════════════════════════
add_heading(doc, "3. HOSPEDAGEM PENDENTE — Zonas Recomendadas", level=1)

tbl = doc.add_table(rows=7, cols=4)
tbl.style = "Table Grid"
table_header_row(tbl, ["Cidade / Periodo", "Zona Recomendada", "Faixa EUR/noite", "Observacao"])

rows_h = [
    ("Lisboa  08/abr (1 noite)",  "Saldanha / Alameda",       "70–100",   "Metro direto ao aeroporto"),
    ("Florenca  15–17/abr (2n)",   "SMN / Via Nazionale",      "100–130",  "Check-out 05:45 dia 17 — confirmar"),
    ("Milao  17–18/abr (1 noite)", "Centrale / Brera / Isola", "110–150",  "Locker disponivel dia 18"),
    ("Lisboa  18–20/abr (2n)",     "Campo Pequeno / Arroios",  "80–110",   "Check-out 08:00 dia 20; metro aeroporto"),
    ("Veneza  (se pernoitar)",     "Mestre ao lado da estacao","70–110",   "+15 min trem ate S. Lucia — so se mudar plano"),
    ("Verona  (so stop)",          "Locker Porta Nuova",       "~EUR 5",   "Sem pernoite — locker na estacao"),
]

for i, row_data in enumerate(rows_h, 1):
    table_data_row(tbl, i, row_data)

add_para(doc, "Regras: quarto e banheiro privativos obrigatorios. Cancelamento gratis ate D-3. "
              "Cafe incluso preferido. Sempre checar taxa de turismo local (Roma/Florenca EUR 4-7 p.p./noite).",
         italic=True, color=CINZA, size=9, space_before=4)

add_divider(doc)


# ══════════════════════════════════════════════════════════════════════════════
# 4. TRANSPORTE URBANO POR CIDADE
# ══════════════════════════════════════════════════════════════════════════════
add_heading(doc, "4. TRANSPORTE URBANO POR CIDADE", level=1)

# Lisboa
add_heading(doc, "Lisboa", level=2, color=RGBColor(0x2E, 0x75, 0xB6))
add_bullet(doc, "Metro: comprar cartao Viva Viagem (EUR 0,50) + carregar. Linha Vermelha do aeroporto.")
add_bullet(doc, "Belem: Tram 15E (lotado) ou Uber/VTC. Volta: mesmo tram ou VTC.")
add_bullet(doc, "Alfama: caminhada ou VTC (subida ingreme).")
add_bullet(doc, "Dia 20: sair 08:00 — metro ou VTC para aeroporto (3h de margem para voo 11:00).")

# Madrid
add_heading(doc, "Madrid", level=2, color=RGBColor(0x84, 0x3C, 0x0C))
add_bullet(doc, "Metro: bilhete simples EUR 1,50–2,50. Usar apenas La Latina → Debod e retornos noturnos.")
add_bullet(doc, "Aeroporto → Numancia: Linha 8 → Nuevos Ministerios → Linha 1 → Puente de Vallecas (~37 min).")
add_bullet(doc, "Ultimo metro: ~01:30h da madrugada — apos flamenco (23h) ainda funciona.")
add_bullet(doc, "Taxi: aplicativos FREE NOW e Uber funcionam bem.")

# Roma
add_heading(doc, "Roma", level=2, color=RGBColor(0x83, 0x3C, 0x00))
add_bullet(doc, "Metro BIT 100 min: EUR 1,50 — valido em metro + onibus. Linha B para o Coliseu (estacao Colosseo).")
add_bullet(doc, "Leonardo Express FCO → Termini: EUR 14 p.p., 32 min. Maquina amarela no aeroporto.")
add_bullet(doc, "Andar a pe: Coliseu → Trevi → Spagna ~40 min. Trastevere ~25 min do hotel.")
add_bullet(doc, "Contactless aceito em algumas maquinas de metro.")

# Florenca
add_heading(doc, "Florenca", level=2, color=RGBColor(0x37, 0x56, 0x23))
add_bullet(doc, "Cidade completamente caminhavel — sem necessidade de passe.")
add_bullet(doc, "Tram T1 do aeroporto ate SMN (se necessario).")
add_bullet(doc, "Dia 17: saida 06:15 a pe para estacao SMN — trem 06:30.")

# Veneza
add_heading(doc, "Veneza", level=2, color=AZUL)
add_bullet(doc, "Vaporetto 24h: EUR 25 p.p. (EUR 75 total). Comprar ao chegar em S. Lucia ou online.")
add_bullet(doc, "VALIDAR bilhete antes de embarcar — multa e alta (EUR 60+).")
add_bullet(doc, "Linha 1: S. Lucia → San Marco (Grand Canal, todas as paradas, ~45 min).")
add_bullet(doc, "Linha 2: mais rapido, menos paradas — usar para voltar a S. Lucia.")
add_bullet(doc, "Traghetto: gondola publica para atravessar o Grande Canal — EUR 2.")
add_alerta(doc, "Prioridade: nao perder trem VCE → VRN as 15:00!")

# Verona
add_heading(doc, "Verona", level=2, color=RGBColor(0x5B, 0x2C, 0x8D))
add_bullet(doc, "Centro caminhavel — locker na estacao Porta Nuova (~EUR 3-5).")
add_bullet(doc, "Deixar mala no locker e passear a pe: Piazza delle Erbe → Arena → Castelvecchio.")
add_bullet(doc, "Trem VRN → MIL ~18:00 — chegar 20 min antes na estacao.")

# Milao
add_heading(doc, "Milao", level=2, color=CINZA)
add_bullet(doc, "Metro: EUR 2,20 — usar para Duomo, Brera, Centrale. Contactless aceito.")
add_bullet(doc, "Malpensa Express (MXP): EUR 13 p.p., 52 min, ate Milano Centrale.")
add_bullet(doc, "Aeroporto Linate (LIN): Metro M4 + onibus 73 ou VTC (~30 min, EUR 5-10).")
add_bullet(doc, "Dia 18: sair 17:30 para aeroporto — margem de 3h para voo noturno.")

add_divider(doc)


# ══════════════════════════════════════════════════════════════════════════════
# 5. EMERGENCIAS E CONTATOS
# ══════════════════════════════════════════════════════════════════════════════
add_heading(doc, "5. EMERGENCIAS E CONTATOS", level=1)

add_kv(doc, "Emergencia geral (toda Europa)", "112  — multilíngue, 24h",
       color_v=VERMELHO, bold_v=True)

add_para(doc, space_before=6)
add_para(doc, "Por pais:", bold=True, color=AZUL)
add_bullet(doc, "Portugal:  PSP (policia) 217 654 242 | INEM (ambulancia) 112")
add_bullet(doc, "Espanha:   Policia Nacional 091 | Guardia Civil 062 | Ambulancia 061")
add_bullet(doc, "Italia:    Carabinieri 112 | Polizia 113 | Ambulancia 118")

add_para(doc, space_before=6)
add_para(doc, "Consulado / Embaixada do Brasil:", bold=True, color=AZUL)
add_bullet(doc, "Lisboa:  +351 213 247 552")
add_bullet(doc, "Madrid:  +34 917 004 650")
add_bullet(doc, "Roma:    +39 06 491 269")

add_para(doc, space_before=6)
add_para(doc, "Seguro viagem (preencher apos contratar):", bold=True, color=AZUL)
add_bullet(doc, "Seguradora:        ___________________________")
add_bullet(doc, "Numero da apolice: ___________________________")
add_bullet(doc, "Telefone 24h:      ___________________________")
add_bullet(doc, "App / site:        ___________________________")

add_para(doc, space_before=6)
add_para(doc, "Cartao bancario — bloqueio de emergencia:", bold=True, color=AZUL)
add_bullet(doc, "Banco / cartao 1:  _______________ | Tel: _______________")
add_bullet(doc, "Banco / cartao 2:  _______________ | Tel: _______________")

add_para(doc, space_before=6)
add_para(doc, "Contatos de hospedagem confirmados:", bold=True, color=AZUL)
add_bullet(doc, "Madrid Numancia:     +34 910 42 02 00")
add_bullet(doc, "Roma Beauty Palace:  +39 329 222 4441")

add_divider(doc)


# ══════════════════════════════════════════════════════════════════════════════
# 6. APPS ESSENCIAIS
# ══════════════════════════════════════════════════════════════════════════════
add_heading(doc, "6. APPS ESSENCIAIS", level=1)

tbl2 = doc.add_table(rows=10, cols=3)
tbl2.style = "Table Grid"
table_header_row(tbl2, ["App", "Para que serve", "Offline?"])

apps = [
    ("Trenitalia",         "Comprar e mostrar bilhetes de trem na Italia",             "Sim — baixar bilhetes"),
    ("Italo",              "Alternativa ao Trenitalia (trens AV Italia)",               "Sim — baixar bilhetes"),
    ("Google Maps",        "Navegacao + mapas offline por cidade",                      "Sim — baixar cada cidade"),
    ("Uber / Bolt",        "VTC em PT, ES e IT — backup para taxas altas",             "Nao — precisa internet"),
    ("Hi!Tide Venezia",    "Nivel da agua em Veneza — checar acqua alta em 17/abr",    "Parcial"),
    ("Moovit / Citymapper","Metro e onibus em tempo real (Roma, Lisboa, Madrid, Milao)","Nao"),
    ("Google Tradutor",    "Traducao italiano offline — util em restaurantes",          "Sim — baixar pacote IT"),
    ("App da cia aerea",   "Boarding pass digital + notificacoes de portao",           "Sim — boarding"),
    ("Booking.com",        "Acesso rapido as reservas e dados dos hoteis",              "Parcial"),
]

for i, row_data in enumerate(apps, 1):
    table_data_row(tbl2, i, row_data)

add_divider(doc)


# ══════════════════════════════════════════════════════════════════════════════
# 7. CHECKLIST DE MANHA
# ══════════════════════════════════════════════════════════════════════════════
add_heading(doc, "7. CHECKLIST DE MANHA — levar todo dia", level=1)

add_para(doc, "Antes de sair do hotel, confirmar:", bold=True, color=AZUL)
add_bullet(doc, "Documento (passaporte original ou foto salva offline)")
add_bullet(doc, "Ingressos do dia (QR offline no celular ou impresso)")
add_bullet(doc, "Bilhete de transporte ou contactless ativo (NFC ligado)")
add_bullet(doc, "Powerbank carregado")
add_bullet(doc, "Garrafa de agua")
add_bullet(doc, "Capa de chuva compacta")
add_bullet(doc, "Oculos de sol e bone")
add_bullet(doc, "Para dias de trem ou voo: chegar 30–40 min antes do embarque")

add_para(doc, space_before=8)
add_para(doc, "Em zonas de pickpocket (Sol/Madrid, metro, Coliseu, vaporetto lotado):",
         bold=True, color=VERMELHO)
add_bullet(doc, "Carteira e celular no bolso FRONTAL ou em pochete")
add_bullet(doc, "Mochila na frente em locais muito cheios")
add_bullet(doc, "Nao deixar celular na mesa em restaurantes", alert=True)

add_para(doc, space_before=8)
add_para(doc, "Gerado em 2026-03-01 a partir de ROTEIRO_BASE.md v0.5.0",
         italic=True, color=CINZA, size=8, align="center")


# ── Salvar ────────────────────────────────────────────────────────────────────
OUTPUT = "/Users/maia/Documents/Viagem Portugal 2026/RESERVAS.docx"
doc.save(OUTPUT)
print(f"Criado: {OUTPUT}")
print("Secoes: Voo | Hospedagem Confirmada | Hospedagem Pendente | Transporte | Emergencias | Apps | Checklist")
