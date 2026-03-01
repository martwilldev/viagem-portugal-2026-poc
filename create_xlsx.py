from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

wb = Workbook()

# --- SHEET 1: Hospedagem Madrid ---
ws = wb.active
ws.title = "Hospedagem Madrid"

title_font = Font(name="Arial", size=14, bold=True, color="1F4E79")
header_font = Font(name="Arial", size=11, bold=True, color="FFFFFF")
header_fill = PatternFill("solid", fgColor="1F4E79")
section_font = Font(name="Arial", size=11, bold=True, color="1F4E79")
section_fill = PatternFill("solid", fgColor="D6E4F0")
normal_font = Font(name="Arial", size=10)
alert_font = Font(name="Arial", size=10, bold=True, color="CC0000")
positive_font = Font(name="Arial", size=10, color="006600")
money_font = Font(name="Arial", size=10, bold=True)
border = Border(
    left=Side(style="thin", color="CCCCCC"),
    right=Side(style="thin", color="CCCCCC"),
    top=Side(style="thin", color="CCCCCC"),
    bottom=Side(style="thin", color="CCCCCC")
)

ws.column_dimensions['A'].width = 35
ws.column_dimensions['B'].width = 55

def add_row(ws, row, col_a, col_b, font_a=normal_font, font_b=normal_font, fill=None):
    ws.cell(row=row, column=1, value=col_a).font = font_a
    ws.cell(row=row, column=2, value=col_b).font = font_b
    if fill:
        ws.cell(row=row, column=1).fill = fill
        ws.cell(row=row, column=2).fill = fill
    ws.cell(row=row, column=1).border = border
    ws.cell(row=row, column=2).border = border
    ws.cell(row=row, column=1).alignment = Alignment(vertical="top", wrap_text=True)
    ws.cell(row=row, column=2).alignment = Alignment(vertical="top", wrap_text=True)

r = 1
ws.merge_cells('A1:B1')
ws.cell(row=1, column=1, value="Hospedagem Madrid — Madrid Numancia").font = title_font
ws.cell(row=1, column=1).alignment = Alignment(horizontal="center")

r = 3
add_row(ws, r, "DADOS DA RESERVA", "", section_font, section_font, section_fill); r+=1
add_row(ws, r, "Nome", "Madrid Numancia - Apartamento de 1 dormitorio"); r+=1
add_row(ws, r, "Endereco", "2 Calle de Pico de la Peña Golosa, Ponte de Vallecas, 28038 Madri"); r+=1
add_row(ws, r, "Confirmacao Booking", "5982852411", normal_font, money_font); r+=1
add_row(ws, r, "Codigo PIN", "6166", normal_font, money_font); r+=1
add_row(ws, r, "Check-in", "qui 09/abr/2026 — 15:00 a 00:00"); r+=1
add_row(ws, r, "Check-out", "dom 12/abr/2026 — 00:00 a 11:00"); r+=1
add_row(ws, r, "Hospedes", "3 adultos"); r+=1
add_row(ws, r, "Capacidade maxima", "4 adultos"); r+=1
add_row(ws, r, "Pagamento", "Pago integralmente via Booking.com"); r+=1

r += 1
add_row(ws, r, "CUSTOS", "", section_font, section_font, section_fill); r+=1
add_row(ws, r, "Apartamento (3 noites)", "€302 / R$ 1.831", normal_font, money_font); r+=1
add_row(ws, r, "ISS 10%", "€30 / R$ 183", normal_font, money_font); r+=1
add_row(ws, r, "Taxa de limpeza", "€62 / R$ 376", normal_font, money_font); r+=1
add_row(ws, r, "TOTAL PAGO", "€394 / R$ 2.390", normal_font, Font(name="Arial", size=12, bold=True, color="1F4E79")); r+=1
add_row(ws, r, "Deposito caucao (retido no cartao)", "€250 / R$ 1.516 — devolvido em ate 14 dias", normal_font, alert_font); r+=1

r += 1
add_row(ws, r, "CANCELAMENTO", "", section_font, section_font, section_fill); r+=1
add_row(ws, r, "Ate 03/abr/2026 23:59", "€0 (gratis)", normal_font, positive_font); r+=1
add_row(ws, r, "A partir de 04/abr/2026 00:00", "€166 / R$ 1.007 (sem alterar datas)", normal_font, alert_font); r+=1
add_row(ws, r, "A partir de 10/abr/2026 00:00", "€332 / R$ 2.015 (sem alterar datas)", normal_font, alert_font); r+=1

r += 1
add_row(ws, r, "PONTOS POSITIVOS", "", section_font, section_font, section_fill); r+=1
positivos = [
    "Apartamento inteiro — privacidade total, sem quartos compartilhados",
    "Banheiro privativo com banheira/chuveiro e secador",
    "Cozinha completa: geladeira, micro-ondas, fogao, torradeira, chaleira, cafeteira",
    "Maquina de lavar roupas (otimo para viagem longa)",
    "Ar-condicionado + aquecimento",
    "WiFi gratuito",
    "Sofa + sofa-cama (acomoda bem 3 adultos)",
    "TV tela plana + ferro de passar roupa",
    "Cancelamento gratis ate 03/abr/2026",
    "Metro L1 Puente de Vallecas — direto ate Sol (~11 min, ~€1,50/viagem)"
]
for p in positivos:
    add_row(ws, r, "✓", p, positive_font, positive_font); r+=1

r += 1
add_row(ws, r, "PONTOS DE ATENCAO", "", section_font, section_font, section_fill); r+=1
atencoes = [
    "DEPOSITO €250 cobrado no cartao de credito NA CHEGADA (reembolsavel em 14 dias)",
    "ACESSO POR WEBAPP — precisa de smartphone com internet para codigo de porta",
    "SALVE O CODIGO OFFLINE (print screen) assim que receber",
    "REGISTRO DE HOSPEDES obrigatorio pela lei espanhola (via webapp)",
    "CONTRATO DE LOCACAO — assinar e devolver ANTES da chegada",
    "DOCUMENTO DE IDENTIDADE + CARTAO DE CREDITO obrigatorio no check-in",
    "Se reserva no mesmo dia, apartamento pode nao estar pronto antes das 17:30",
    "NAO tem cafe da manha incluso — usar cozinha ou supermercado",
    "Horario de silencio: 22h00–09h00",
    "Nao fumar / Nao permitido festas ou eventos",
    "Pets nao permitidos"
]
for a in atencoes:
    add_row(ws, r, "⚠", a, alert_font, alert_font); r+=1

r += 1
add_row(ws, r, "COMO CHEGAR", "", section_font, section_font, section_fill); r+=1
add_row(ws, r, "Do aeroporto MAD", "L8 → Nuevos Ministerios → L1 Puente de Vallecas (~37 min, €3-5/R$ 18-30) OU taxi ~17 min (~€30-40/R$ 182-243)"); r+=1
add_row(ws, r, "Ao centro (Sol)", "L1 direto = ~11 min (~€1,50/R$ 9 por viagem)"); r+=1
add_row(ws, r, "Ultimo metro", "~01:30h da madrugada"); r+=1

r += 1
add_row(ws, r, "CONTATO", "", section_font, section_font, section_fill); r+=1
add_row(ws, r, "Telefone", "+34 910 42 02 00"); r+=1
add_row(ws, r, "Mensagem/email", "Via plataforma Booking.com"); r+=1

r += 1
add_row(ws, r, "CHECKLIST PRE-VIAGEM", "", section_font, section_font, section_fill); r+=1
checklist = [
    "Assinar e devolver contrato de locacao",
    "Completar registro de hospedes na webapp",
    "Garantir cartao de credito com limite para deposito €250",
    "Salvar confirmacao (5982852411) e PIN (6166) offline",
    "Ter smartphone com internet para receber codigo",
    "Levar documento de identidade valido com foto",
    "Informar horario previsto de chegada ao anfitriao"
]
for c in checklist:
    add_row(ws, r, "☐", c); r+=1

# --- SHEET 1B: Hospedagem Roma ---
ws_roma = wb.create_sheet("Hospedagem Roma")
ws_roma.column_dimensions['A'].width = 35
ws_roma.column_dimensions['B'].width = 55

r = 1
ws_roma.merge_cells('A1:B1')
ws_roma.cell(row=1, column=1, value="Hospedagem Roma — Hotel Beauty Palace - CONFIRMADO").font = title_font
ws_roma.cell(row=1, column=1).alignment = Alignment(horizontal="center")

r = 3
add_row(ws_roma, r, "DADOS DA RESERVA", "", section_font, section_font, section_fill); r+=1
add_row(ws_roma, r, "Nome", "Hotel Beauty Palace - Vertex Group"); r+=1
add_row(ws_roma, r, "Endereco", "Via Principe Amedeo 79, Estacao Termini, 00185 Roma"); r+=1
add_row(ws_roma, r, "Confirmacao Booking", "6549088429", normal_font, money_font); r+=1
add_row(ws_roma, r, "Codigo PIN", "4156", normal_font, money_font); r+=1
add_row(ws_roma, r, "Check-in", "dom 12/abr/2026 — 14:00 a 23:30"); r+=1
add_row(ws_roma, r, "Check-out", "qua 15/abr/2026 — 05:00 a 10:00"); r+=1
add_row(ws_roma, r, "Quarto", "Triplo c/ Banheiro Privativo (3 camas de solteiro)"); r+=1
add_row(ws_roma, r, "Hospedes", "3 adultos"); r+=1
add_row(ws_roma, r, "Pagamento", "Pago via Booking.com (€375,30). Taxa municipal €45 na propriedade."); r+=1
add_row(ws_roma, r, "Telefone", "+39 329 222 4441"); r+=1

r += 1
add_row(ws_roma, r, "CUSTOS", "", section_font, section_font, section_fill); r+=1
add_row(ws_roma, r, "Quarto Triplo (3 noites)", "€341 / R$ 2.066", normal_font, money_font); r+=1
add_row(ws_roma, r, "ISS 10%", "€34 / R$ 206", normal_font, money_font); r+=1
add_row(ws_roma, r, "SUBTOTAL PAGO (Booking)", "€375,30 / R$ 2.272", normal_font, Font(name="Arial", size=12, bold=True, color="1F4E79")); r+=1
add_row(ws_roma, r, "Taxa municipal (na propriedade)", "€45 / R$ 272 (€5/pessoa/noite x3x3)", normal_font, alert_font); r+=1
add_row(ws_roma, r, "TOTAL COM TAXA", "€420,30 / R$ 2.545", normal_font, Font(name="Arial", size=12, bold=True, color="1F4E79")); r+=1

r += 1
add_row(ws_roma, r, "CANCELAMENTO", "", section_font, section_font, section_fill); r+=1
add_row(ws_roma, r, "Ate 06/abr/2026 23:59", "Reembolso total (gratis)", normal_font, positive_font); r+=1
add_row(ws_roma, r, "A partir de 07/abr/2026", "Cobranca total sem reembolso", normal_font, alert_font); r+=1
add_row(ws_roma, r, "No-show", "Cobranca total", normal_font, alert_font); r+=1

r += 1
add_row(ws_roma, r, "PONTOS POSITIVOS", "", section_font, section_font, section_fill); r+=1
roma_pos = [
    "Localizacao excelente (8,6) — 350m de Roma Termini",
    "3 min a pe de Santa Maria Maggiore",
    "5 min a pe da estacao de metro Termini",
    "Quarto triplo unico (nao precisa de 2 quartos)",
    "Banheiro privativo + WiFi + ar-condicionado",
    "TV tela plana, secador, geladeira, chaleira eletrica",
    "Deposito de bagagens + elevador",
    "Perto do Coliseu (1,6 km), Fontana di Trevi (1,8 km)",
    "Cancelamento gratis ate 06/abr/2026"
]
for p in roma_pos:
    add_row(ws_roma, r, "✓", p, positive_font, positive_font); r+=1

r += 1
add_row(ws_roma, r, "PONTOS DE ATENCAO", "", section_font, section_font, section_fill); r+=1
roma_att = [
    "Avaliacao geral 6,3 — limpeza (6,7) e conforto (6,6) medianos",
    "CHEGADA APOS 23:30 = SOBRETAXA DE €30!",
    "Taxa municipal €45 paga na propriedade (nao inclusa no Booking)",
    "NAO tem cafe da manha incluso",
    "3 camas de solteiro (nao tem cama casal). Quarto 16m²",
    "Bercos e camas extras NAO disponiveis",
    "Pets nao permitidos / Nao fumantes"
]
for a in roma_att:
    add_row(ws_roma, r, "⚠", a, alert_font, alert_font); r+=1

r += 1
add_row(ws_roma, r, "COMO CHEGAR", "", section_font, section_font, section_fill); r+=1
add_row(ws_roma, r, "Do aeroporto FCO", "Leonardo Express → Termini (32 min, €14/pessoa) + 350m a pe"); r+=1
add_row(ws_roma, r, "Metro mais proximo", "Termini (450m) — Linhas A e B"); r+=1
add_row(ws_roma, r, "Ao Coliseu", "Metro B (2 paradas) ou 20 min a pe (1,6 km)"); r+=1

r += 1
add_row(ws_roma, r, "CHECKLIST PRE-VIAGEM ROMA", "", section_font, section_font, section_fill); r+=1
roma_check = [
    "Salvar confirmacao (6549088429) e PIN (4156) offline",
    "Ter €45 para taxa municipal (ou cartao)",
    "Chegar antes das 23:30 (sobretaxa €30!)",
    "Ter €14/pessoa para Leonardo Express",
    "Documento de identidade valido"
]
for c in roma_check:
    add_row(ws_roma, r, "☐", c); r+=1

# --- SHEET 2: Orcamento Diario ---
ws2 = wb.create_sheet("Orcamento Diario (3 adultos)")
ws2.column_dimensions['A'].width = 14
ws2.column_dimensions['B'].width = 22
ws2.column_dimensions['C'].width = 14
ws2.column_dimensions['D'].width = 14
ws2.column_dimensions['E'].width = 40
ws2.column_dimensions['F'].width = 30

headers = ["Data", "Cidade", "€ Dia (3p)", "R$ Dia (3p)", "Ancoras", "Plano B"]
for i, h in enumerate(headers, 1):
    c = ws2.cell(row=1, column=i, value=h)
    c.font = header_font
    c.fill = header_fill
    c.alignment = Alignment(horizontal="center")
    c.border = border

data = [
    ["08/abr", "Lisboa", 120, 728, "Chegada + Baixa", "Hotel + jantar perto"],
    ["09/abr", "Lisboa/Madrid", 160, 971, "Voo LIS-MAD + check-in", "Passeio noturno leve"],
    ["10/abr", "Madrid", 280, 1700, "Palacio Real + Prado + Flamenco", "Prado + shopping Gran Via"],
    ["11/abr", "Madrid", 140, 850, "Retiro + Reina Sofia + Debod", "Reina Sofia + Matadero"],
    ["12/abr", "Roma", 210, 1275, "Voo MAD-FCO + Trastevere", "Jantar perto do hotel"],
    ["13/abr", "Roma", 300, 1821, "Coliseu/Foro guiado x3", "Museus Capitolinos"],
    ["14/abr", "Roma", 310, 1882, "Vaticano guiado x3", "Doria Pamphilj"],
    ["15/abr", "Florenca", 190, 1153, "Trem x3 + Duomo", "Jantar proximo"],
    ["16/abr", "Florenca", 230, 1396, "Uffizi + Accademia x3", "Museo del Duomo"],
    ["17/abr", "VCE/VRN/MIL", 400, 2428, "San Marco + trens x3 + Verona", "Accademia + Castelvecchio"],
    ["18/abr", "Milao/Lisboa", 315, 1912, "Free walking + Duomo rooftop + voo", "Pinacoteca di Brera"],
    ["19/abr", "Lisboa", 170, 1032, "Belem", "Museu do Azulejo"],
    ["20/abr", "Lisboa", 35, 212, "Voo retorno", "VTC antecipado"],
]

for i, row in enumerate(data, 2):
    for j, val in enumerate(row, 1):
        c = ws2.cell(row=i, column=j, value=val)
        c.font = normal_font
        c.border = border
        c.alignment = Alignment(vertical="top", wrap_text=True)
        if j in (3, 4):
            c.number_format = '#,##0'

total_row = len(data) + 2
ws2.cell(row=total_row, column=1, value="TOTAL").font = Font(name="Arial", size=11, bold=True)
ws2.cell(row=total_row, column=1).border = border
ws2.cell(row=total_row, column=3, value=f"=SUM(C2:C{total_row-1})").font = Font(name="Arial", size=11, bold=True)
ws2.cell(row=total_row, column=3).number_format = '#,##0'
ws2.cell(row=total_row, column=3).border = border
ws2.cell(row=total_row, column=4, value=f"=SUM(D2:D{total_row-1})").font = Font(name="Arial", size=11, bold=True)
ws2.cell(row=total_row, column=4).number_format = '#,##0'
ws2.cell(row=total_row, column=4).border = border

# --- SHEET 3: Custos Consolidados ---
ws3 = wb.create_sheet("Custos Consolidados (3p)")
ws3.column_dimensions['A'].width = 22
ws3.column_dimensions['B'].width = 16
ws3.column_dimensions['C'].width = 16
ws3.column_dimensions['D'].width = 50

headers3 = ["Categoria", "€ Total (3p)", "R$ Total (3p)", "Observacoes"]
for i, h in enumerate(headers3, 1):
    c = ws3.cell(row=1, column=i, value=h)
    c.font = header_font
    c.fill = header_fill
    c.alignment = Alignment(horizontal="center")
    c.border = border

custos = [
    ["Hospedagem", 1440, 8741, "Madrid €394 + Roma €375 + taxa €45 + demais ~€626 (6 noites)"],
    ["Transporte", 1200, 7284, "voos intra-Europa x3 + trens AV x3 + metro/vaporetto x3"],
    ["Alimentacao", 1560, 9469, "~€40/pessoa/dia x 3 x 13 dias"],
    ["Passeios", 750, 4553, "ingressos principais x3"],
    ["Reserva de risco", 495, 3004, "~10% do subtotal"],
]

for i, row in enumerate(custos, 2):
    for j, val in enumerate(row, 1):
        c = ws3.cell(row=i, column=j, value=val)
        c.font = normal_font
        c.border = border
        c.alignment = Alignment(vertical="top", wrap_text=True)
        if j in (2, 3):
            c.number_format = '#,##0'

tr = len(custos) + 2
ws3.cell(row=tr, column=1, value="TOTAL").font = Font(name="Arial", size=11, bold=True, color="1F4E79")
ws3.cell(row=tr, column=1).border = border
ws3.cell(row=tr, column=2, value=f"=SUM(B2:B{tr-1})").font = Font(name="Arial", size=12, bold=True, color="1F4E79")
ws3.cell(row=tr, column=2).number_format = '#,##0'
ws3.cell(row=tr, column=2).border = border
ws3.cell(row=tr, column=3, value=f"=SUM(C2:C{tr-1})").font = Font(name="Arial", size=12, bold=True, color="1F4E79")
ws3.cell(row=tr, column=3).number_format = '#,##0'
ws3.cell(row=tr, column=3).border = border

output = "/sessions/pensive-busy-carson/mnt/Viagem Portugal 2026/Hospedagem_Madrid_Roma_2026.xlsx"
wb.save(output)
print(f"Saved: {output}")
