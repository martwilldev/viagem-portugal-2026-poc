"""
Cria CHECKLISTS.xlsx com 4 abas:
  1. Documentos     — passaporte, seguro, cartao, formalidades
  2. Mala           — roupas, eletronicos, higiene, acessorios
  3. Compras Abertas — o que ainda precisa ser comprado/reservado
  4. Pre-Viagem     — apps, mapas, alarmes, logistica final

Dados lidos de diario/data.js via parse_data.load_diario().
"""

import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from parse_data import load_diario

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side

# ── Carregar dados de diario/data.js ─────────────────────────────────────────
_chk = load_diario(('CHECKLISTS',))['CHECKLISTS']

wb = Workbook()

# ── Paleta ────────────────────────────────────────────────────────────────────
AZUL      = "1F4E79"
AZUL_L    = "D6E4F0"
VERDE     = "1A5E1A"
VERDE_L   = "E2EFDA"
VERMELHO  = "CC0000"
LARANJA_L = "FCE4D6"
AMARELO_L = "FFF2CC"
CINZA_L   = "F5F5F5"
CINZA     = "595959"
ROXO      = "5B2C8D"
ROXO_L    = "EDE7F6"
BRANCO    = "FFFFFF"

# ── Helpers ───────────────────────────────────────────────────────────────────
def fnt(bold=False, size=10, color="000000", italic=False):
    return Font(name="Arial", size=size, bold=bold, color=color, italic=italic)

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

def titulo(ws, row, ncols, texto):
    ws.merge_cells(start_row=row, start_column=1,
                   end_row=row,   end_column=ncols)
    c = ws.cell(row=row, column=1, value=texto)
    c.font      = fnt(bold=True, size=13, color=AZUL)
    c.alignment = AL_C
    ws.row_dimensions[row].height = 26

def hdr(ws, row, labels, bg=AZUL):
    for i, label in enumerate(labels, 1):
        c = ws.cell(row=row, column=i, value=label)
        c.font      = fnt(bold=True, color=BRANCO)
        c.fill      = fill(bg)
        c.alignment = AL_C
        c.border    = borda
    ws.row_dimensions[row].height = 18

def secao(ws, row, ncols, texto, bg=AZUL_L):
    ws.merge_cells(start_row=row, start_column=1,
                   end_row=row,   end_column=ncols)
    c = ws.cell(row=row, column=1, value=f"  {texto}")
    c.font      = fnt(bold=True, size=10, color=AZUL)
    c.fill      = fill(bg)
    c.alignment = AL_L
    c.border    = borda
    ws.row_dimensions[row].height = 16

def nota(ws, row, ncols, texto):
    ws.merge_cells(start_row=row, start_column=1,
                   end_row=row,   end_column=ncols)
    c = ws.cell(row=row, column=1, value=texto)
    c.font      = fnt(size=9, italic=True, color="555555")
    c.alignment = AL_L

CAIXA = "☐"
FEITO = "✓"


# ══════════════════════════════════════════════════════════════════════════════
# ABA 1 — DOCUMENTOS
# ══════════════════════════════════════════════════════════════════════════════
ws1 = wb.active
ws1.title = "Documentos"
ws1.column_dimensions['A'].width = 5   # checkbox
ws1.column_dimensions['B'].width = 40  # item
ws1.column_dimensions['C'].width = 28  # prazo / obs
ws1.column_dimensions['D'].width = 16  # de quem
ws1.column_dimensions['E'].width = 12  # status

NC1 = 5
titulo(ws1, 1, NC1, "Documentos — Identidade, Seguro e Formalidades")
hdr(ws1, 3, ["", "Item", "Prazo / Observacao", "Responsavel", "Feito?"])

def d_row(ws, r, item, prazo, resp="Todos", bg=None):
    w(ws, r, 1, CAIXA, align=AL_C, bg=bg)
    w(ws, r, 2, item,  bg=bg)
    w(ws, r, 3, prazo, italic=True, color="444444", bg=bg)
    w(ws, r, 4, resp,  align=AL_C, bg=bg)
    w(ws, r, 5, "",    align=AL_C, bg=bg)
    ws.row_dimensions[r].height = 15

BG_MAP = {'LARANJA': LARANJA_L, 'VERDE': VERDE_L, 'AMARELO': AMARELO_L, 'ROXO': ROXO_L}

r = 4
first1 = True
for s in _chk['documentos']:
    if not first1:
        r += 1
    first1 = False
    bg = BG_MAP.get(s.get('bg', ''), None)
    secao(ws1, r, NC1, s['secao'], bg=bg or AZUL_L); r += 1
    for it in s['items']:
        d_row(ws1, r, it['item'], it['prazo'], it.get('resp', 'Todos'), bg=bg); r += 1

r += 2
nota(ws1, r, NC1,
     "Mantenha documentos e cartoes em compartimentos diferentes da mochila. "
     "Nunca carregue passaporte original em passeios — use foto no celular.")


# ══════════════════════════════════════════════════════════════════════════════
# ABA 2 — MALA
# ══════════════════════════════════════════════════════════════════════════════
ws2 = wb.create_sheet("Mala")
ws2.column_dimensions['A'].width = 5   # checkbox
ws2.column_dimensions['B'].width = 34  # item
ws2.column_dimensions['C'].width = 8   # qtde
ws2.column_dimensions['D'].width = 22  # observacao
ws2.column_dimensions['E'].width = 12  # feito?

NC2 = 5
titulo(ws2, 1, NC2, "Mala — O que levar (14 dias / lavagem em Madrid)")
hdr(ws2, 3, ["", "Item", "Qtde", "Observacao", "Feito?"])

def m_row(ws, r, item, qtde="", obs="", bg=None):
    w(ws, r, 1, CAIXA, align=AL_C, bg=bg)
    w(ws, r, 2, item,  bg=bg)
    w(ws, r, 3, qtde,  align=AL_C, bg=bg)
    w(ws, r, 4, obs,   italic=True, color="444444", bg=bg)
    w(ws, r, 5, "",    align=AL_C, bg=bg)
    ws.row_dimensions[r].height = 15

r = 4
first2 = True
for s in _chk['mala']:
    if not first2:
        r += 1
    first2 = False
    secao(ws2, r, NC2, s['secao']); r += 1
    for it in s['items']:
        m_row(ws2, r, it['item'], it.get('qtde', ''), it.get('obs', '')); r += 1

r += 2
nota(ws2, r, NC2,
     "Maquina de lavar disponivel no apartamento de Madrid — lavar no dia 11/abr (antes de seguir para Roma). "
     "Hoteis de Roma e Florenca nao tem lavanderia propria; planeje roupas para ate dia 15/abr sem lavar.")


# ══════════════════════════════════════════════════════════════════════════════
# ABA 3 — COMPRAS ABERTAS
# ══════════════════════════════════════════════════════════════════════════════
ws3 = wb.create_sheet("Compras Abertas")
ws3.column_dimensions['A'].width = 5   # checkbox
ws3.column_dimensions['B'].width = 10  # prioridade
ws3.column_dimensions['C'].width = 32  # item
ws3.column_dimensions['D'].width = 20  # prazo recomendado
ws3.column_dimensions['E'].width = 13  # EUR est
ws3.column_dimensions['F'].width = 30  # link / onde comprar
ws3.column_dimensions['G'].width = 12  # status

NC3 = 7
titulo(ws3, 1, NC3, "Compras Abertas — Tudo que ainda precisa ser comprado ou reservado")
hdr(ws3, 3, ["", "Prioridade", "Item", "Prazo recomendado",
             "EUR Est (3p)", "Link / Onde comprar", "Status"])

def c_row(ws, r, prio, item, prazo, eur, link, status="pendente"):
    bg = (VERMELHO + "22" if prio == "URGENTE"
          else AMARELO_L if prio == "alta"
          else VERDE_L   if prio == "media"
          else None)
    # simplifica cores
    bgs = {"URGENTE": "FFD7D7", "alta": AMARELO_L,
           "media": VERDE_L, "baixa": CINZA_L}
    bg = bgs.get(prio, None)
    cor_prio = {"URGENTE": VERMELHO, "alta": "B45309",
                "media": VERDE,      "baixa": CINZA}.get(prio, "000000")

    w(ws, r, 1, CAIXA, align=AL_C, bg=bg)
    w(ws, r, 2, prio,  bold=(prio == "URGENTE"), color=cor_prio,
      align=AL_C, bg=bg)
    w(ws, r, 3, item,  bg=bg)
    w(ws, r, 4, prazo, italic=True, color="444444", bg=bg)
    if isinstance(eur, (int, float)) and eur > 0:
        w(ws, r, 5, eur, align=AL_R, fmt="EUR #,##0.00", bg=bg)
    else:
        w(ws, r, 5, eur if eur else "—", align=AL_C,
          italic=True, color="888888", bg=bg)
    w(ws, r, 6, link,   italic=True, color="1155CC", bg=bg)
    w(ws, r, 7, status, align=AL_C, bg=bg)
    ws.row_dimensions[r].height = 15

r = 4
first3 = True
for s in _chk['comprasAbertas']:
    if not first3:
        r += 1
    first3 = False
    secao(ws3, r, NC3, s['secao']); r += 1
    for it in s['items']:
        c_row(ws3, r, it['prio'], it['item'], it['prazo'], it.get('eur', 0), it['link']); r += 1

r += 2
nota(ws3, r, NC3,
     "URGENTE = comprar esta semana. Alta = comprar em ate 2 semanas. "
     "Media = 1 semana antes. Baixa = poucos dias ou no dia. "
     "Sempre preferir cancelamento gratis.")


# ══════════════════════════════════════════════════════════════════════════════
# ABA 4 — PRE-VIAGEM
# ══════════════════════════════════════════════════════════════════════════════
ws4 = wb.create_sheet("Pre-Viagem")
ws4.column_dimensions['A'].width = 5   # checkbox
ws4.column_dimensions['B'].width = 36  # item
ws4.column_dimensions['C'].width = 20  # quando
ws4.column_dimensions['D'].width = 36  # obs
ws4.column_dimensions['E'].width = 12  # feito?

NC4 = 5
titulo(ws4, 1, NC4, "Pre-Viagem — Logistica Final e Preparos Digitais")
hdr(ws4, 3, ["", "Item", "Quando fazer", "Observacao", "Feito?"])

def p_row(ws, r, item, quando, obs="", bg=None):
    w(ws, r, 1, CAIXA,  align=AL_C, bg=bg)
    w(ws, r, 2, item,   bg=bg)
    w(ws, r, 3, quando, italic=True, color="444444", align=AL_C, bg=bg)
    w(ws, r, 4, obs,    italic=True, color="666666", bg=bg)
    w(ws, r, 5, "",     align=AL_C, bg=bg)
    ws.row_dimensions[r].height = 15

r = 4
first4 = True
for s in _chk['preViagem']:
    if not first4:
        r += 1
    first4 = False
    bg = BG_MAP.get(s.get('bg', ''), None)
    secao(ws4, r, NC4, s['secao'], bg=bg or AZUL_L); r += 1
    for it in s['items']:
        p_row(ws4, r, it['item'], it['quando'], it.get('obs', ''), bg=bg); r += 1

r += 2
nota(ws4, r, NC4,
     "Checklist de manha em campo (leve todo dia): documento + ingressos do dia (QR) + "
     "bilhete transporte ou contactless + garrafa de agua + powerbank + capa de chuva.")


# ── Salvar ────────────────────────────────────────────────────────────────────
OUTPUT = "/Users/maia/Documents/Viagem Portugal 2026/CHECKLISTS.xlsx"
wb.save(OUTPUT)
print(f"Criado: {OUTPUT}")
print("Abas: Documentos | Mala | Compras Abertas | Pre-Viagem")
