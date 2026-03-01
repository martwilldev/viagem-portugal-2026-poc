"""
Cria CHECKLISTS.xlsx com 4 abas:
  1. Documentos     — passaporte, seguro, cartao, formalidades
  2. Mala           — roupas, eletronicos, higiene, acessorios
  3. Compras Abertas — o que ainda precisa ser comprado/reservado
  4. Pre-Viagem     — apps, mapas, alarmes, logistica final
"""

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side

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

r = 4

# Passaporte
secao(ws1, r, NC1, "PASSAPORTE"); r += 1
d_row(ws1, r, "Passaporte valido (vencimento >= 20/out/2026)",
              "Verificar agora — renovacao leva semanas"); r += 1
d_row(ws1, r, "Foto do passaporte salva no celular (offline)",
              "Antes de viajar"); r += 1
d_row(ws1, r, "Copia impressa do passaporte na mala",
              "Na mala (separada do original)"); r += 1

# Seguro
r += 1
secao(ws1, r, NC1, "SEGURO VIAGEM"); r += 1
d_row(ws1, r, "Contratar seguro Schengen com cobertura medica + atraso/cancelamento",
              "Antes de 08/abr — obrigatorio UE"); r += 1
d_row(ws1, r, "Numero da apolice salvo offline (celular + impresso)",
              "Apos contratar"); r += 1
d_row(ws1, r, "Telefone de emergencia da seguradora anotado",
              "Apos contratar"); r += 1

# Cartao
r += 1
secao(ws1, r, NC1, "CARTAO BANCARIO"); r += 1
d_row(ws1, r, "Cartao sem IOF / sem taxa de cambio definido para a viagem",
              "Antes de viajar (Wise, C6, Nomad, etc.)"); r += 1
d_row(ws1, r, "Habilitar uso internacional + contactless (NFC) no cartao",
              "Antes de viajar — ligar para o banco"); r += 1
d_row(ws1, r, "Telefone de bloqueio de emergencia do banco anotado offline",
              "Antes de viajar"); r += 1
d_row(ws1, r, "Limite disponivel: EUR 250 para caucao Madrid + folga de viagem",
              "Verificar dias antes de embarcar"); r += 1

# Madrid — formalidades
r += 1
secao(ws1, r, NC1, "FORMALIDADES MADRID — Numancia (Booking #5982852411)",
      bg=LARANJA_L); r += 1
d_row(ws1, r, "Receber e assinar contrato de locacao (enviado pelo anfitriao)",
              "Assim que receber — devolver ANTES da chegada", bg=LARANJA_L); r += 1
d_row(ws1, r, "Completar registro de hospedes na webapp",
              "Antes do check-in (09/abr)", bg=LARANJA_L); r += 1
d_row(ws1, r, "Salvar codigo de acesso (webapp) offline — print screen",
              "Apos receber o codigo", bg=LARANJA_L); r += 1
d_row(ws1, r, "Confiracao Booking 5982852411 e PIN 6166 salvos offline",
              "Antes de embarcar", bg=LARANJA_L); r += 1
d_row(ws1, r, "Cartao de credito com limite EUR 250 para caucao",
              "Verificar antes de embarcar", bg=LARANJA_L); r += 1

# Roma — formalidades
r += 1
secao(ws1, r, NC1, "FORMALIDADES ROMA — Beauty Palace (Booking #6549088429)",
      bg=VERDE_L); r += 1
d_row(ws1, r, "Separar EUR 45 em dinheiro/cartao para taxa municipal",
              "Na chegada (12/abr) — paga na propriedade", bg=VERDE_L); r += 1
d_row(ws1, r, "Confirmacao Booking 6549088429 e PIN 4156 salvos offline",
              "Antes de embarcar", bg=VERDE_L); r += 1
d_row(ws1, r, "Planejar chegada antes das 23:30 (sobretaxa EUR 30 apos)",
              "Dia 12/abr", bg=VERDE_L); r += 1

# Dindin
r += 1
secao(ws1, r, NC1, "DINHEIRO E CAMBIO"); r += 1
d_row(ws1, r, "Separar euros em especie para gorjetas (free tours, flamenco)",
              "EUR 50-80 em notas pequenas"); r += 1
d_row(ws1, r, "EUR 45 em especie para taxa municipal Roma",
              "Separar antes de embarcar"); r += 1
d_row(ws1, r, "EUR 10 para cupula da Basilica de Sao Pedro (dinheiro)",
              "Levar no dia 14/abr"); r += 1
d_row(ws1, r, "Verificar cotacao EUR/BRL e atualizar planilha FINANCEIRO",
              "Na semana da viagem"); r += 1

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

# Bagagem
secao(ws2, r, NC2, "BAGAGEM"); r += 1
m_row(ws2, r, "Mochila / mala de mao (max 40x20x25 cm para low-cost)",
      "1", "Conferir medidas na cia emitida"); r += 1
m_row(ws2, r, "Se mala 55 cm: comprar Priority boarding",
      "—", "Obrigatorio para levar no compartimento"); r += 1
m_row(ws2, r, "Cadeado para mochila / mala",
      "1", "Para hoteis e lockers"); r += 1

# Roupas
r += 1
secao(ws2, r, NC2, "ROUPAS (maquina de lavar no apê de Madrid)"); r += 1
m_row(ws2, r, "Calca jeans / calca social",         "2", "1 para passeio, 1 para noite/jantares"); r += 1
m_row(ws2, r, "Camiseta manga curta",               "5", ""); r += 1
m_row(ws2, r, "Camiseta manga longa / camisa",      "2", "Para museus (dress code) e noites frias"); r += 1
m_row(ws2, r, "Moletom leve / casaco corta-vento",  "1", "Abril fresco — obrigatorio"); r += 1
m_row(ws2, r, "Casaco para noite (jaqueta leve)",   "1", "Madrid/Veneza noites frias"); r += 1
m_row(ws2, r, "Cueca/calcinha",                     "7", ""); r += 1
m_row(ws2, r, "Meia",                               "7 pares", "Confortaveis para muito caminhar"); r += 1
m_row(ws2, r, "Roupa de dormir",                    "1", ""); r += 1
m_row(ws2, r, "Roupa para museus (ombros/joelhos cobertos)",
      "1 conjunto", "Obrigatorio: Vaticano e basilicas"); r += 1
m_row(ws2, r, "Tenis confortavel (ja amacado)",     "1 par", "Principal — muitos km a pe por dia"); r += 1
m_row(ws2, r, "Sapato social leve (opcional jantar)","1 par", "Opcional — pesa na bagagem"); r += 1
m_row(ws2, r, "Chinelo para hotel",                 "1 par", "Leve e compacto"); r += 1

# Eletronicos
r += 1
secao(ws2, r, NC2, "ELETRONICOS"); r += 1
m_row(ws2, r, "Celular + carregador",               "1", "Principal ferramenta da viagem"); r += 1
m_row(ws2, r, "Adaptador de tomada (padrao europeu tipo C/F)",
      "1", "Obrigatorio — tomadas diferentes no BR"); r += 1
m_row(ws2, r, "Powerbank carregado (max 100Wh no aviao)",
      "1", "Para dias longos sem parar em cafe"); r += 1
m_row(ws2, r, "Fone de ouvido",                     "1", "Para audio guias e voos"); r += 1
m_row(ws2, r, "Camera (opcional)",                  "—", "Celular geralmente suficiente"); r += 1
m_row(ws2, r, "Cabo USB / carregador universal",    "1", ""); r += 1

# Higiene
r += 1
secao(ws2, r, NC2, "HIGIENE E SAUDE"); r += 1
m_row(ws2, r, "Protetor solar FPS 30+",             "1", "Abril ja tem sol forte em Espanha/Italia"); r += 1
m_row(ws2, r, "Hidratante corporal (bisnaga 100ml)", "1", "Regra liquidos 100ml no aviao"); r += 1
m_row(ws2, r, "Shampoo + condicionador (100ml)",    "1 cada", "Ou usar dos hoteis"); r += 1
m_row(ws2, r, "Desodorante",                        "1", ""); r += 1
m_row(ws2, r, "Escova + pasta de dente",            "1 cada", ""); r += 1
m_row(ws2, r, "Aparelho de barbear / depilatório",  "1", ""); r += 1
m_row(ws2, r, "Kit primeiros socorros basico",      "1",
      "Dorflex, antidiarreico, band-aid, antiacido"); r += 1
m_row(ws2, r, "Remedio para enjoo (se viagem de trem/barco)",
      "—", "Opcional — vaporetto pode balancear"); r += 1
m_row(ws2, r, "Medica de uso continuo (dose para 14d + extra)",
      "—", "Nunca despachar medicamento controlado"); r += 1

# Acessorios
r += 1
secao(ws2, r, NC2, "ACESSORIOS DE VIAGEM"); r += 1
m_row(ws2, r, "Capa de chuva compacta / guarda-chuva dobravel",
      "1", "Abril chuvoso em Lisboa e Veneza"); r += 1
m_row(ws2, r, "Oculos de sol",                      "1", ""); r += 1
m_row(ws2, r, "Bone / chapeu",                      "1", "Sol forte + visitas longas"); r += 1
m_row(ws2, r, "Garrafa de agua reutilizavel",        "1", "Fontanelas gratis em Roma e Florenca"); r += 1
m_row(ws2, r, "Pochete / cinto de seguranca",        "1",
      "Para zonas de pickpocket (Sol/MAD, metro, Coliseu)"); r += 1
m_row(ws2, r, "Sacola reutilizavel dobravel",        "1", "Para compras e praia"); r += 1
m_row(ws2, r, "Travesseiro de pescoco (aviao longo)","—", "Opcional"); r += 1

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

# Seguro
secao(ws3, r, NC3, "SEGURO"); r += 1
c_row(ws3, r, "URGENTE",
      "Seguro viagem — cobertura Schengen medica + atraso/cancelamento",
      "Antes de 08/abr", 0,
      "minhaviagem.com.br / segurosunimed / assist card"); r += 1

# Voos
r += 1
secao(ws3, r, NC3, "VOOS PENDENTES"); r += 1
c_row(ws3, r, "alta",
      "Voo MAD -> FCO (12/abr — manha)",
      "Quanto antes — preco sobe", 0,
      "Ryanair / Vueling / Iberia — Google Flights"); r += 1
c_row(ws3, r, "alta",
      "Voo MIL -> LIS (18/abr — noite >19:00)",
      "Quanto antes — confirmar LIN vs MXP", 0,
      "Ryanair / easyJet / TAP — Google Flights"); r += 1
c_row(ws3, r, "alta",
      "Voo LIS -> Origem (20/abr — 11:00)",
      "Quanto antes", 0,
      "Companhia de preferencia — confirmar 11:00"); r += 1

# Trens
r += 1
secao(ws3, r, NC3, "TRENS (comprar 30+ dias antes para tarifa menor)"); r += 1
c_row(ws3, r, "alta",
      "Trem Roma -> Florenca AV (15/abr, ~08:30)",
      "Quanto antes (30+ dias)", 0,
      "trenitalia.com / italotreno.it"); r += 1
c_row(ws3, r, "alta",
      "Trem Florenca -> Veneza AV (17/abr, 06:30-08:35)",
      "Quanto antes (30+ dias)", 0,
      "trenitalia.com / italotreno.it"); r += 1
c_row(ws3, r, "alta",
      "Trem Veneza -> Verona (17/abr, ~15:00-16:40)",
      "Junto com outros trens dia 17", 0,
      "trenitalia.com"); r += 1
c_row(ws3, r, "alta",
      "Trem Verona -> Milao AV (17/abr, ~18:00-19:20)",
      "Junto com outros trens dia 17", 0,
      "trenitalia.com / italotreno.it"); r += 1

# Hospedagem
r += 1
secao(ws3, r, NC3, "HOSPEDAGEM PENDENTE"); r += 1
c_row(ws3, r, "alta",
      "Hotel Lisboa — 08/abr (1 noite) zona Saldanha/Alameda",
      "Quanto antes", 0,
      "Booking.com / Airbnb — metro direto ao aeroporto"); r += 1
c_row(ws3, r, "alta",
      "Hotel Florenca — 15-17/abr (2 noites) zona SMN",
      "Quanto antes — check-out 05:45 dia 17", 0,
      "Booking.com — perto estacao SMN; confirmar check-out cedo"); r += 1
c_row(ws3, r, "alta",
      "Hotel Milao — 17-18/abr (1 noite) zona Centrale/Brera",
      "Quanto antes", 0,
      "Booking.com — locker disponivel dia 18"); r += 1
c_row(ws3, r, "alta",
      "Hotel Lisboa — 18-20/abr (2 noites) zona Campo Pequeno/Arroios",
      "Quanto antes — check-out 08:00 dia 20", 0,
      "Booking.com — metro direto ao aeroporto"); r += 1

# Ingressos pagos
r += 1
secao(ws3, r, NC3, "INGRESSOS PAGOS (comprar com cancelamento gratis)"); r += 1
c_row(ws3, r, "alta",
      "Palacio Real Madrid — slot 09:00 (10/abr)",
      "30+ dias antes", 45,
      "patrimonionacional.es"); r += 1
c_row(ws3, r, "alta",
      "Museu do Prado — slot 16:00 (10/abr)",
      "30+ dias antes", 45,
      "museodelprado.es"); r += 1
c_row(ws3, r, "alta",
      "Flamenco Cardamomo combo tapas+show — 21:00 (10/abr)",
      "Quanto antes — esgota rapido", 195,
      "cardamomo.com / civitatis.com/madrid"); r += 1
c_row(ws3, r, "alta",
      "Museu Reina Sofia — slot 11:00 (11/abr)",
      "30+ dias antes", 36,
      "museoreinasofia.es"); r += 1
c_row(ws3, r, "URGENTE",
      "Coliseu + Foro + Palatino GUIADO Civitatis — 09:00 (13/abr)",
      "Agora — vagas limitadas em abril", 174,
      "civitatis.com/en/rome/colosseum-roman-forum-palatine-hill"); r += 1
c_row(ws3, r, "URGENTE",
      "Museus Vaticanos + Sistina GUIADO Civitatis — 08:30 (14/abr)",
      "Agora — slot cedo esgota em semanas", 174,
      "civitatis.com/en/rome/vatican-museums-sistine-chapel"); r += 1
c_row(ws3, r, "alta",
      "Uffizi — ingresso simples 09:00 (16/abr)",
      "30+ dias antes", 75,
      "uffizi.it/biglietti"); r += 1
c_row(ws3, r, "alta",
      "Accademia (David) — ingresso simples 14:00 (16/abr)",
      "30+ dias antes", 51,
      "galleriaaccademiafirenze.it"); r += 1
c_row(ws3, r, "alta",
      "Duomo Milao + rooftop — 12:00 (18/abr)",
      "15+ dias antes", 45,
      "duomomilano.it"); r += 1

# Tours gratuitos (reservar online)
r += 1
secao(ws3, r, NC3, "FREE TOURS (gratis — mas reservar online)"); r += 1
c_row(ws3, r, "media",
      "Free walking tour Milao Civitatis — 09:00 (18/abr)",
      "1-2 semanas antes", 0,
      "civitatis.com/en/milan/free-walking-tour-milan"); r += 1
c_row(ws3, r, "media",
      "Free walking tour Veneza — 11:00 (17/abr) OPCIONAL",
      "1 semana antes", 0,
      "civitatis.com/en/venice — cancelar se apertar trem 15h"); r += 1
c_row(ws3, r, "baixa",
      "Free tour Verona — 17:00 (17/abr) OPCIONAL",
      "Poucos dias antes", 0,
      "freetourverona.org — cancelar se trem atrasar"); r += 1

# Transporte local
r += 1
secao(ws3, r, NC3, "TRANSPORTE LOCAL (comprar na chegada ou online)"); r += 1
c_row(ws3, r, "media",
      "Vaporetto 24h Veneza (17/abr)",
      "Comprar ao chegar em S. Lucia", 75,
      "actv.avmspa.it — validar antes de embarcar"); r += 1
c_row(ws3, r, "media",
      "Locker estacao Verona P. Nuova (17/abr)",
      "No dia na chegada", 10,
      "Lockers na estacao — EUR ~3-5 por horas"); r += 1

# Restaurantes
r += 1
secao(ws3, r, NC3, "RESTAURANTES (reserva recomendada)"); r += 1
c_row(ws3, r, "media",
      "Trattoria Trastevere Roma (12 ou 13/abr)",
      "D-2 do jantar", 0,
      "Telefone / Google Maps — reservar mesa"); r += 1
c_row(ws3, r, "media",
      "Trattoria Mario ou Oltrarno Florenca (16/abr)",
      "D-1 do jantar", 0,
      "Telefone direto"); r += 1
c_row(ws3, r, "media",
      "Fado leve Alfama Lisboa (19/abr)",
      "D-2 do jantar", 0,
      "Restaurante com fado — reservar mesa"); r += 1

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

# Apps
secao(ws4, r, NC4, "APPS — baixar e configurar"); r += 1
p_row(ws4, r, "Trenitalia",
      "Esta semana",
      "Criar conta e testar compra de trens AV"); r += 1
p_row(ws4, r, "Italo (alternativa Trenitalia)",
      "Esta semana",
      "Verificar precos e disponibilidade"); r += 1
p_row(ws4, r, "Google Maps — baixar mapas offline",
      "1 semana antes",
      "Lisboa, Madrid, Roma, Florenca, Veneza, Milao"); r += 1
p_row(ws4, r, "Uber / Bolt",
      "Antes de embarcar",
      "Ativas para todos os paises do roteiro"); r += 1
p_row(ws4, r, "App da cia aerea (voos emitidos)",
      "Apos emitir cada voo",
      "Ativar notificacoes de portao e atraso"); r += 1
p_row(ws4, r, "Hi!Tide Venezia — nivel da agua em Veneza",
      "1 semana antes",
      "Verificar previsao de acqua alta para 17/abr"); r += 1
p_row(ws4, r, "Moovit / Citymapper",
      "Antes de embarcar",
      "Metro/bus em Roma, Lisboa, Madrid, Milao"); r += 1
p_row(ws4, r, "Duolingo / Google Tradutor offline (italiano)",
      "Agora",
      "Baixar pacote italiano offline"); r += 1

# Documentos digitais
r += 1
secao(ws4, r, NC4, "DOCUMENTOS DIGITAIS — salvar offline"); r += 1
p_row(ws4, r, "QR / PDF de todos os ingressos comprados",
      "Apos cada compra",
      "Salvar em pasta offline + nuvem (Google Drive/iCloud)"); r += 1
p_row(ws4, r, "Boarding passes (voos)",
      "D-1 de cada voo",
      "Check-in online; salvar em Apple Wallet / Google Pay"); r += 1
p_row(ws4, r, "Bilhetes de trem AV",
      "Apos comprar",
      "Salvar QR offline — fiscalizacao a bordo"); r += 1
p_row(ws4, r, "Confirmacoes de hotel (Booking + PIN)",
      "Antes de embarcar",
      "Madrid: 5982852411/PIN6166 | Roma: 6549088429/PIN4156"); r += 1
p_row(ws4, r, "Apolice de seguro viagem",
      "Apos contratar",
      "PDF com numero da apolice e telefone emergencia"); r += 1
p_row(ws4, r, "Foto do passaporte + copia seguro",
      "Antes de embarcar",
      "Enviar para email e salvar offline"); r += 1

# Mapas e pinos
r += 1
secao(ws4, r, NC4, "MAPAS OFFLINE — marcar pinos"); r += 1
p_row(ws4, r, "Pinos Lisboa: hotel (x2), Belem, Alfama, aeroporto",
      "1 semana antes", "Google Maps — salvar em lista 'Viagem PT 2026'"); r += 1
p_row(ws4, r, "Pinos Madrid: Numancia (40.3886,-3.6580), Sol, Prado, Retiro, Debod, aeroporto",
      "1 semana antes", ""); r += 1
p_row(ws4, r, "Pinos Roma: Beauty Palace (41.8969,12.5035), Coliseu, Vaticano, Termini, Trastevere",
      "1 semana antes", ""); r += 1
p_row(ws4, r, "Pinos Florenca: hotel, Duomo, Uffizi, Accademia, SMN",
      "1 semana antes", ""); r += 1
p_row(ws4, r, "Pinos Veneza: S. Lucia, San Marco, Rialto, ponto vaporetto",
      "1 semana antes", ""); r += 1
p_row(ws4, r, "Pinos Milao: hotel, Duomo, Sforzesco, Milano Centrale, LIN/MXP",
      "1 semana antes", ""); r += 1

# 48h antes
r += 1
secao(ws4, r, NC4, "48 HORAS ANTES DE CADA ETAPA", bg=AMARELO_L); r += 1
p_row(ws4, r, "Verificar previsao do tempo e ajustar plano B se chuva",
      "48h antes de cada dia", "", bg=AMARELO_L); r += 1
p_row(ws4, r, "Check-in online (voos) — salvar boarding pass",
      "D-1 de cada voo", "Ativar Fast Track se disponivel", bg=AMARELO_L); r += 1
p_row(ws4, r, "Confirmar horarios de check-in/out dos hoteis",
      "2 dias antes de chegar", "", bg=AMARELO_L); r += 1
p_row(ws4, r, "Verificar acqua alta Veneza (dia 17/abr)",
      "48h antes — 15/abr", "App Hi!Tide + site CPSM", bg=AMARELO_L); r += 1
p_row(ws4, r, "Confirmar plataforma dos trens (publicada poucas horas antes)",
      "No dia / na estacao", "Painel da estacao — chegar 30 min antes", bg=AMARELO_L); r += 1

# Dia da viagem
r += 1
secao(ws4, r, NC4, "DIA DA VIAGEM (08/abr) — checklist de saida", bg=ROXO_L); r += 1
p_row(ws4, r, "Passaporte original",         "08/abr manha", "", bg=ROXO_L); r += 1
p_row(ws4, r, "Cartao de credito/debito",    "08/abr manha", "", bg=ROXO_L); r += 1
p_row(ws4, r, "Euros em especie",            "08/abr manha", "Gorjetas + taxa Roma + cupula Vaticano", bg=ROXO_L); r += 1
p_row(ws4, r, "Celular 100% carregado",      "08/abr manha", "", bg=ROXO_L); r += 1
p_row(ws4, r, "Powerbank carregado",         "08/abr manha", "", bg=ROXO_L); r += 1
p_row(ws4, r, "Documentos offline no celular","08/abr manha", "Passaporte + seguro + reservas + QRs", bg=ROXO_L); r += 1
p_row(ws4, r, "Adaptador de tomada na mala", "08/abr manha", "", bg=ROXO_L); r += 1
p_row(ws4, r, "Capa de chuva acessivel",     "08/abr manha", "", bg=ROXO_L); r += 1

r += 2
nota(ws4, r, NC4,
     "Checklist de manha em campo (leve todo dia): documento + ingressos do dia (QR) + "
     "bilhete transporte ou contactless + garrafa de agua + powerbank + capa de chuva.")


# ── Salvar ────────────────────────────────────────────────────────────────────
OUTPUT = "/Users/maia/Documents/Viagem Portugal 2026/CHECKLISTS.xlsx"
wb.save(OUTPUT)
print(f"Criado: {OUTPUT}")
print("Abas: Documentos | Mala | Compras Abertas | Pre-Viagem")
