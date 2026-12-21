"""Generate public training blanks only. Requires python-docx."""
from docx import Document
from docx.shared import Mm,Pt,RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH as Align
from pathlib import Path
import base64,json,io
data={}
for n,key in enumerate(['A5-study','A6-blank','A7-blank'],5):
 d=Document()
 s=d.sections[0]
 s.page_width,s.page_height=Mm(210),Mm(297)
 s.left_margin,s.right_margin=Mm(25 if n<7 else 16),Mm(15)
 s.top_margin=s.bottom_margin=Mm(18 if n<7 else 13)
 st=d.styles['Normal']
 st.font.name='Times New Roman' if n<7 else 'Courier New'
 st.font.size=Pt({5:13,6:12,7:10}[n])
 st.font.color.rgb=RGBColor(0,0,0)
 st.paragraph_format.space_after=Pt(7 if n<7 else 3)
 st.paragraph_format.line_spacing=1.1 if n<7 else 1
 def line(t='',pos='',container=None):
  p=d.add_paragraph() if container is None else container.paragraphs[0]
  if pos=='right':p.paragraph_format.left_indent=Mm(83)
  if pos=='title':p.alignment=Align.CENTER
  r=p.add_run(t or '_'*(25 if pos=='right' else 56))
  r.bold=pos=='title'
  if pos=='label':r.font.size=Pt(9)
  return p
 if n==5:
  for _ in range(3):line('','right')
  line('ЗАЯВЛЕНИЕ','title')
  line('Прошу выдать разрешение на выполнение работ на территории:')
  line()
  for t in ['Вид работ и цель','Воздушное судно, количество, номера, масса','Район использования воздушного пространства','Точки взлёта и посадки','Сроки, местное время и резерв','Приложения','Дата                           Подпись                 Расшифровка']:
   line(t,'label');line()
 if n==6:
  line('','right');line('ПРЕДСТАВЛЕНИЕ','title')
  line('на установление режима использования воздушного пространства','title')
  for t in ['1. Вид режима и ближайший географический объект','2. Разработчик и руководитель мероприятия, контакты','3. Воздушные суда и сведения о работах','4. Основные и резервные дни, начало и окончание (UTC)','5. Границы района, точки взлёта и посадки','6. Высоты, эшелоны, предлагаемые ограничения и условия связи','7. Цель, дополнительные сведения и согласования']:
   line(t,'label');line()
  line('Дата ____________     Подпись ____________     Ф.И.О. __________________')
 if n==7:
  line('ПРЕДСТАВЛЕННЫЙ ПЛАН ПОЛЕТА ВОЗДУШНОГО СУДНА (FPL)','title')
  def row(*labels):
   table=d.add_table(rows=1,cols=len(labels));table.style='Table Grid'
   for c,t in zip(table.rows[0].cells,labels):
    line(t,'label',c)
    c.add_paragraph('_'*(68//len(labels)))
  row('Срочность','Адресат')
  row('Дата и время представления','Отправитель')
  row('3 Тип сообщения','7 Опознавательный индекс','8 Правила и тип полёта')
  row('9 Количество, тип ВС, категория следа','10 Оборудование и возможности')
  row('13 Аэродром и время вылета')
  row('15 Маршрут')
  row('16 Аэродром назначения, общее расчётное истекшее время, запасные')
  row('18 Прочая информация')
  line('19 Дополнительная информация (с FPL не передаётся)','title')
  row('E/ Запас топлива','P/ Число лиц','R/ Радио U V E')
  row('S/ Спасательное оборудование P D M J','J/ Жилеты L F U V')
  row('D/ Лодки, число, вместимость, закрытые, цвет')
  row('A/ Цвет и знаки ВС')
  row('N/ Примечание')
  row('C/ Командир воздушного судна')
 footer=s.footer.paragraphs[0];footer.alignment=Align.CENTER
 footer.add_run('Учебный макет. Не для подачи.').font.size=Pt(9)
 d.core_properties.author=''
 buf=io.BytesIO();d.save(buf);data[key]=base64.b64encode(buf.getvalue()).decode()
Path('templates.js').write_text('window.localDocs='+json.dumps(data)+';')
