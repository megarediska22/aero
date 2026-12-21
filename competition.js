const originals={
 A5:['Шаблон заявления','d5176509396b1e48a68db0e610f7c02895b3ed870a6d74d4b83ed4dd34f3ec19'],
 D11:['Дефектная ведомость','0a037f71e9998c4327609a11de499eaa285ee302517d7188fa5ca489e0ed1bf5'],
 D12:['Ведомость замены и ремонта элементов','550a036a248cc9db5da02fc3f5539695d670112723c7648f34ce5b64c13e7f3a']
}
async function importPack(input){
 const f=input.files[0];if(!f)return
 const found={}
 async function accept(bytes){
  const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('')
  for(const [k,[,hash]] of Object.entries(originals))if(hash===digest)found[k]=btoa(Array.from(new Uint8Array(bytes),b=>String.fromCharCode(b)).join(''))
 }
 try{
  if(f.size>80000000)throw Error('Размер превышает 80 МБ')
  if(/\.zip$/i.test(f.name)){
   const z=await JSZip.loadAsync(f)
   for(const a of Object.values(z.files))if(/\.docx$/i.test(a.name)&&a._data?.uncompressedSize<100000)await accept(await a.async('arraybuffer'))
  }else if(f.size<100000)await accept(await f.arrayBuffer())
  if(!Object.keys(found).length)throw Error('Совпадений нет. Ранее выбранные бланки не изменены.')
  Object.assign(localDocs,found);refreshPack();review()
  el('packstatus').textContent='Подключено: '+Object.keys(found).join(', ')
 }catch(e){el('packstatus').textContent=e.message}
 input.value=''
}
function refreshPack(){
 el('packlinks').innerHTML=Object.entries(originals).map(([k,[name]])=>'<p>'+name+' · '+(localDocs[k]?button('Скачать оригинал '+k,"download('"+k+"')"):'нет файла')+'</p>').join('')
 if(localDocs.A5)el('packlinks').innerHTML+=button('А5 · пример на копии оригинала',"download('A5-sample')")
 document.querySelectorAll('.blank5').forEach(b=>b.textContent=localDocs.A5?'Скачать оригинал А5':'Скачать учебный бланк А5')
}
const fieldRefs={id:'54, 69, 88',city:'48, 51',place:'51',who:'48',tel:'48',sign:'48',extra:'48',area:'52',begin:'50, 62',end:'50, 63',plane:'49, 61',goal:'48, 67',work:'48, 67',dep:'53, 65, 79',dest:'53, 65, 80',centre:'57',regime:'57–58',people:'59–60',days:'62–63',limits:'64, 66',permit:'68',a6:'65, 89',kind:'87',call:'72',from:'73',to:'74',time:'75',level:'76',a7:'77, 89',duration:'78',date:'81',typ:'82',opr:'83',org:'84',rmk:'85',perm7:'86',air9:'82'}
function auditInput(v){
 const notes=[]
 function warn(test,txt){if(test)notes.push(txt)}
 warn(v.a6&&v.a6.split(/\s+/)[0]!==v.a6.split(/\s+/).at(-1),'65 · А6 требует замкнутого контура')
 warn(v.org&&(!/[A-Za-z]/.test(v.org)||!/[0-9]/.test(v.org)||/[а-яё]/i.test(v.org)),'84 · ORGN/ — латиница и телефон')
 warn(v.air9&&!v.air9.includes('ZZZZ'),'82 · проверь ZZZZ для БВС')
 warn(v.typ&&!/^\d*BLA[123]$/.test(v.typ),'82 · проверь TYP/ по массе')
 warn(v.regime&&v.centre&&(/местн/i.test(v.regime)&&/ГЦ/.test(v.centre)||/временн/i.test(v.regime)&&/РЦ/.test(v.centre)),'57 · сверь режим с центром')
 warn(v.days&&!/UTC/i.test(v.days),'62 · укажи UTC')
 warn(v.begin&&!/UTC/i.test(v.begin),'50 · не указан пояс')
 warn(v.days&&!/резерв/i.test(v.days),'63 · проверь необходимость резерва по погоде')
 warn(v.level&&!/AMSL/i.test(v.level),'76 · проверь приведение к AMSL')
 warn(v.permit&&!v.perm7,'68, 86 · проверь применимость PERM/ вручную')
 warn(v.area&&!/\d/.test(v.area),'52 · впиши границу зоны координатами')
 const mins=(h,m)=>60*Number(h)+Number(m)
 const utc=s=>{const m=s.match(/(\d\d)\.(\d\d)\.(\d{4})\s+(\d\d):(\d\d)\s*UTC([+-]\d{1,2})?(?![:.\d])/i);return m?Date.UTC(+m[3],+m[2]-1,+m[1],+m[4]-Number(m[6]||0),+m[5])/60000:NaN}
 let start=utc(v.begin),end=utc(v.end)
 warn(end<=start,'50 · окончание не позже начала')
 const d=v.days.match(/(\d\d)\.(\d\d)\.(\d{4}).*?(\d\d):(\d\d)\s*[–—-]\s*(\d\d):(\d\d)\s*UTC/i)
 if(d){
  let base=Date.UTC(+d[3],+d[2]-1,+d[1])/60000,a=base+mins(d[4],d[5]),b=base+mins(d[6],d[7])
  if(b<a)b+=1440
  warn(Number.isFinite(start)&&start!==a||Number.isFinite(end)&&end!==b,'50, 62 · окна А5 и А6 не совпали после перевода UTC')
  if(!issues('date',v.date)&&!issues('time',v.time)&&!issues('duration',v.duration)){
   let dep=Date.UTC(2000+Number(v.date.slice(0,2)),Number(v.date.slice(2,4))-1,+v.date.slice(4))/60000+mins(v.time.slice(0,2),v.time.slice(2))
   warn(dep<a||dep+mins(v.duration.slice(0,2),v.duration.slice(2))>b,'75, 78 · полёт вне основного окна А6. Проверь резерв')
  }
 }else if(v.days)notes.push('62 · время сравни вручную. Автосверка: ДД.ММ.ГГГГ … ЧЧ:ММ–ЧЧ:ММ UTC')
 const band=s=>s.match(/(\d+)\s*[–—-]\s*(\d+)\s*м\s*AMSL/i)
 let x=band(v.limits),y=band(v.level)
 if(x&&y)warn(+y[1]<+x[1]||+y[2]>+x[2]||+y[2]<+y[1],'76 · диапазон полёта вне высот А6 или перепутаны пределы')
 if(v.a6&&!issues('a6',v.a6)){
  const poly=polygon(v.a6.split(/\s+/).map(s=>parse(s)))
  const inside=([x,y])=>{let ok=false
   for(let i=1;i<poly.length;i++){let [a,b]=poly[i-1],[c,d]=poly[i]
    if(Math.abs((x-a)*(d-b)-(y-b)*(c-a))<1e-12&&(x-a)*(x-c)<=0&&(y-b)*(y-d)<=0)return true
    if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)ok=!ok
   }return ok}
  for(let k of ['dep','dest'])if(!issues(k,v[k]))warn(!inside(parse(v[k])),'79–80 · '+(k==='dep'?'старт':'посадка')+' вне контура А6')
  if(!issues('a7',v.a7)&&!v.a7.startsWith('/ZONA R'))warn(v.a7.slice(6,-1).trim().split(/\s+/).some(s=>!inside(parse(s))),'89 · вершина А7 за границей А6')
 }
 return notes
}
function competition(){
 const pack='<article><h2>Оригиналы из комплекта 2027</h2><label>Выбери 08-Приложения.zip или отдельный DOCX<input type=file accept=".zip,.docx" onchange="importPack(this)"></label><small>Проверка точного совпадения на устройстве. Документы не отправляются. После подключения А5 форма и пример используют копию оригинала. Д11 и Д12 заполняй в Word.</small><p id=packstatus role=status></p><div id=packlinks></div>'+button('Отключить оригиналы','clearPack()')+'</article>'
 const guide=[
 ['А5 · 48–55 · 3,1 б.','Для каждого населённого пункта установи юрисдикцию. Если полномочия различаются, подготовь отдельные заявления. Сначала проверь форму муниципалитета, затем выданный шаблон. Сверху — адресат и заявитель с телефоном. В тексте — муниципалитет, вид и цель работ, количество, тип, учётный и заводской номера из паспорта. Впиши границу координатами, затем взлёт и посадку из проекта. Время местное, если регламент не предписывает иное. Перечисли приложения, поставь дату, оставь место подписи и расшифровку. Проверь каждый файл: ошибка в одном может обнулить аспект 48–54. Решение 55 принимают эксперты, порог по строке — не более одной ошибки.'],
 ['А6 · 57–70 · 3,0 б.','Уточни вид режима, центр и ближайший объект. Не смешивай контакты разработчика и руководителя. Сверь тип, номер и при необходимости индекс аэродрома. Пересчитай окно заявления в UTC с датой. Уточни резерв по погоде. Укажи разрешённые и запрещённые ВС, замкнутую границу, высоты и уровень отсчёта, эшелоны и резервный эшелон по п. 7б. Цель, дополнительные условия, выданные согласования и номера перепиши из задания. Не придумывай разрешений.'],
 ['А7 · 72–90 · 3,8 б.','Заполняй с образцом приложения 3 к Табелю. В строке 87 и приложении 4 — FPL, в КЗ — SHR/FPL. Приоритет для тренировки у FPL, уточни у главного эксперта. Строка 79 содержит DER/ в примере при заголовке DEP/. Используй DEP/. В 77 допускаются секунды, для /ZONA по п. 67 бери минуты. Повтори первую вершину по примеру. Проверь высоты AMSL по профилю (допуск 30 м в 76), весь контур и время окончания относительно А6. В 84 латиницей укажи составителя и телефон. Для 85 сверь номер ограничения, для 86 — разрешения.'],
 ['Сохранение в Word','Открой выданный бланк → Файл → Сохранить как → создай DOCX-копию до правок. Заполняй в существующих строках без изменения полей страницы. Проверь печатный вид. Рабочий стол / Конкурсант №___ / Модуль А / Конкурсант №___ (Заявление в администрацию), (Представление), (План полёта). ТЗ и строки 54, 69, 88 требуют файлы «на отправку». Распакуй ZIP, уточни вложенность, расширения и различение нескольких заявлений до сдачи. Не перезаписывай предыдущие файлы. Ничего реально не отправляй.'],
 ['Д · ведомости 11 и 12','Открой отдельные копии в Word. В обеих заполни тип, назначение, номера по паспорту. В 11 внеси №, узел, состояние, описание и фото повреждения, заключение. В 12 укажи фактическую замену или ремонт, фото исправного узла и результат. В обеих проверь налёт (357, 369), место записи уточни при отсутствии графы. Итог по терминологии производителя, Z после таблицы и заключения, номер листа, дата и время, ФИО, должность и подпись. Исправления заверь. Распечатай по приложению 9. Фото и работы — только по правилам площадки с инструктором.']]
 pages.files=pack+guide.map(([t,v])=>box(t,v)).join('')+pages.files
 pages.form='<p>'+link('files','Подключить исходный ZIP или бланки Д')+'</p>'+pages.form
 pages['Д']+=link('files','Ведомости 11 и 12 · импорт и инструкция')
 pages.rules+='<article>07 · предусмотрены 30% изменений. Перед стартом уточни итоговое ТЗ, региональный Б, оборудование и порядок помощи в Д−2. По КЗ перед §2.1 помощь экспертов в Б и В ограничена перечисленными действиями по запросу, отдельно оговорено снятие натяжения после запуска. Инструкция ОТ 3.3.4 и 3.4 — сообщи об угрозе эксперту, используй выданные СИЗ. Доступ в интернет не разрешает справочник.</article>'
 const configs={101:'В приложениях 5–9 отдельное назначение 101 или Lite не подтверждено.',201:'А · 201 5S Геодезия, Sony ZV-E10 20 мм или аналог. В и Д · 201 или аналог.',401:'А · 401 Геодезия, Sony ZV-E10 20 мм или аналог. Г · Геоскан 401.',701:'А · 701 Геодезия, Sony ZV-E10 55 мм или аналог. Б · 701 или аналог.'}
 for(const [id,t] of Object.entries(configs))pages['g'+id]='<article><b>Приложения 5–9 · базовое ТЗ</b><p>'+t+'</p>ИЛ 02, лист «Рабочее место конкурсантов», строки 35–38 задают требования к классам систем. Паспорт конкретного борта и окончательный ИЛ площадки уточни отдельно.</article>'+pages['g'+id]
 for(const m of 'АБВГДЕ'){
  const a=aspectRows.filter(([k])=>k[0]===m)
  pages[m==='А'?'plan':m]+=box('05 · Критерии оценки · '+a.length+' аспектов',Array.from(new Set(a.map(r=>r[0]))).map(k=>box(k,a.filter(r=>r[0]===k).map(([k,i,v])=>'стр. '+i+' · '+v+' б.').join('<br>'))).join('')+'Суммы относятся к заданию, не к готовности участника.')
 }
}
function clearPack(){for(const k in originals)delete localDocs[k];el('packstatus').textContent='Отключено';document.querySelector('#page-form input[type=file]').value='';review()}
