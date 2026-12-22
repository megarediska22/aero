/* Educational zone-flight subset of Order 15, paragraphs 17–110. */
const fplSource='https://favt.gov.ru/public/materials/5/e/0/4/5/5e04521af7ae70352bf5f3fbbf6e4330.pdf#page=120'
function fplErrors(v){
 const errors=[]
 const check=(ok,message)=>{if(!ok)errors.push(message)}
 check(/^[IV][SNGMX]$/.test(v.rules8),'8: выбери правила I или V и тип (Y/Z требует отдельного маршрута)')
 check(/^(?:[1-9][0-9]?)?ZZZZ(?:\/[HJML])?$/.test(v.air9),'9: ZZZZ, количество и след по применимости')
 check(/^(?:N|[A-Z][A-Z0-9]*)\/(?:N|[A-Z][A-Z0-9]*)$/.test(v.equipment),'10: укажи подтверждённые коды связи/навигации и наблюдения через /')
 const [comm,surveillance='']=(v.equipment||'').split('/')
 const communicationPattern=/^(?:N|(?:[SABCD FGHIKLO RTUVWXYZ]|E[123]|J[1-7]|M[123]|P[1-9])+)$/
 const surveillancePattern=/^(?:N|(?:[ACEHILPSX]|B[12]|U[12]|V[12]|D1|G1)+)$/
 check(communicationPattern.test(comm)&&!comm.includes(' '),'10: неизвестный код оборудования (пп.26–28)')
 check(surveillancePattern.test(surveillance)&&surveillance.length<=20,'10: проверь код наблюдения по п.30')
 if(comm.includes('Z'))check(/(?:^| )COM\/\S+/.test(v.site18)||/(?:^| )(?:NAV|DAT)\/\S+/.test(v.site18),'10 Z: требуется расшифровка COM/NAV/DAT')
 if(comm.includes('R'))check(/(?:^| )PBN\/\S+/.test(v.site18),'10 R: требуется PBN/')
 check(/^(?:M\d{4}\/M\d{4}|S\d{4}\/S\d{4}|F\d{3}\/F\d{3})$/.test(v.levelCode),'15: диапазон по п.66, например M0021/M0025')
 if((v.levelCode||'').includes('/')){let [a,b]=v.levelCode.split('/');check(+a.slice(1)<=+b.slice(1),'15: нижний предел выше верхнего')}
 check(/^BLA[123]$/.test(v.typ),'18 TYP: выбери BLA по массе')
 if(v.from==='ZZZZ')check(!!v.depName,'DEP/: уточни название площадки')
 if(v.to==='ZZZZ')check(!!v.destName,'DEST/: уточни название площадки')
 check(!Object.values(v).some(x=>/УТОЧНИТЬ|UNKNOWN|НЕИЗВЕСТНО/i.test(x)),'Есть неустановленные сведения — заполни по ТЗ')
 check(![v.call,v.rules8,v.air9,v.equipment,v.from,v.to,v.levelCode,v.date,v.time,v.duration,v.opr,v.org,v.rmk,v.site18,v.perm7,v.depName,v.destName].some(x=>/[()\r\n]/.test(x||'')),'FPL: скобки и переносы внутри полей недопустимы')
 return errors
}
function fplInfo(v){
 return [v.site18,v.from==='ZZZZ'?'DEP/'+[v.depName,v.dep].filter(Boolean).join(' '):'',v.to==='ZZZZ'?'DEST/'+[v.destName,v.dest].filter(Boolean).join(' '):'','DOF/'+v.date,'TYP/'+v.typ,'OPR/'+v.opr,'ORGN/'+v.org,'RMK/'+v.rmk,v.perm7?'PERM/'+v.perm7:''].filter(Boolean).join(' ')
}
function fplMessage(v){
 return ['(FPL',v.call,v.rules8,v.air9,v.equipment,v.from+v.time,v.levelCode+' '+v.a7,(v.to+v.duration+' '+v.alternate).trim(),fplInfo(v)+')'].join('\n-')
}
function exportFpl(){
 const v=values(),missing=all.filter(([k,,,s])=>s.includes('7')&&issues(k,v[k])).map(x=>x[1]),errors=[...missing,...fplErrors(v)]
 if(errors.length){msg(errors.join(' · '));return}
 if(!el('approve').checked){msg('Сначала проверь данные и подтверди учебный экспорт');return}
 save(new Blob([fplMessage(v)],{type:'text/plain;charset=utf-8'}),'FPL-учебный.txt')
}
function flightClock(){
 const start=Date.parse(el('fplStart').value+'Z'),end=Date.parse(el('fplEnd').value+'Z'),offset=el('fplOffset').valueAsNumber
 const duration=(end-start)/60000
 if(!Number.isFinite(start)||!Number.isFinite(end)||!Number.isFinite(offset)||!Number.isInteger(offset*60)||offset< -12||offset>14||duration<1||duration>5999)return msg('Проверь обе даты, пояс и длительность')
 const utc=new Date(start-offset*3600000).toISOString()
 el('date').value=utc.slice(2,10).replaceAll('-','');el('time').value=utc.slice(11,16).replace(':','')
 el('duration').value=String(Math.floor(duration/60)).padStart(2,'0')+String(duration%60).padStart(2,'0');review()
}
function fplClockHtml(){return '<details><summary>Рассчитать UTC и длительность</summary><label>Местный вылет<input id=fplStart type=datetime-local></label><label>Местная посадка<input id=fplEnd type=datetime-local></label><label>Пояс обеих дат (UTC+3 → 3)<input id=fplOffset type=number step=0.25></label>'+button('Перенести в 13, 16, DOF/','flightClock()')+'</details>'}
function fplLesson(){
 const rows=[
 ['3 · FPL','16','Тип сообщения — FPL (стр.87), SHR относится к другим видам деятельности.'],
 ['7','17–18','Из паспорта/учётного документа: регистрационный бортовой номер до 7 знаков либо учётный знак до 8; до 0,15 кг — ZZZZ. TEST42 — вымышленный знак только для примера.'],
 ['8','19–21','I — ППП, V — ПВП; Y/Z — переход между правилами с точками перехода в 15. Тип S регулярный, N нерегулярный, G авиация общего назначения, M государственная военная/спецназначения, X прочие. VX в условном примере — заданное сочетание. Не выбирай автоматически.'],
 ['9','22–24','Один БВС — ZZZZ; количество впереди при группе. След H/J/M/L при маршруте ОВД или взлёте/посадке на гражданском аэродроме по массе и типу. Для примера зона вне аэродрома — ZZZZ.'],
 ['10','25–31','Только исправное подтверждённое оборудование. N — отсутствие, S — стандартный комплект, G — GNSS; наблюдение отдельно после /. R требует PBN/, Z — COM/NAV/DAT, для линии управления БАС Z и COM/C2 либо C3 по п.28. Учебное допущение GZ/N и COM/C2 означает заданные GNSS, линию C2, отсутствие наблюдения. Реальный состав уточни по паспорту.'],
 ['13','32','Индекс площадки и ЧЧММ UTC без пробела; ZZZZ0830, если нет индекса, название и положение перенести в DEP/.'],
 ['15','33–68','Обычный маршрут: скорость K плюс 4 цифры км/ч или N плюс 4 цифры узлов, затем высота/эшелон по п.35; точки и трассы по пп.36–64. Для зоны БВС отдельный п.65: диапазон п.66 и границы, без подстановки крейсерской скорости. M — десятки метров абсолютной высоты, S — десятки метров по стандартному давлению, F — номер эшелона. 210–250 м AMSL по условию → M0021/M0025. /ZONA с DDMMNDDDMME, W/S при необходимости, либо R002 и центр — круг 2 км. Пункт 67 также допускает идентификатор зоны или NOTAM.'],
 ['16','71–74','Индекс назначения и истекшее время ЧЧММ, не время посадки. ZZZZ0045; при ZZZZ — DEST/. Запасные по применимости, ALTN/ при отсутствии индекса.'],
 ['18','75–109','DEP/ и DEST/ при ZZZZ — название и положение, до секунд DDMMSSNDDDMMSSE; DOF/ YYMMDD UTC; TYP/BLA1–3 по массе; OPR/ собственник; ORGN/ контакт составителя и внешнего пилота; RMK/ модель и номер ограничения по КЗ; PERM/ только фактические разрешения. STS/PBN/NAV/COM/DAT/SUR/CODE/DLE/PAP/ALTN/RALT/TALT/RIF и др. только по условиям соответствующих пунктов.'],
 ['19','110','E/ запас времени топлива/энергии в формате формы, P/ число лиц, R/S/J/D/A/N/C — спасательное оборудование, окраска, примечание, командир. Заполняй применимые по п.110 сведения, отсутствующие данные уточни. Поле не входит в текст FPL.']
 ]
 return '<h1>Модуль А — подготовка документов с нуля</h1><article><h2>FPL вручную в Word</h2><p>Приказ №15 зарегистрирован 27.02.2026 №85512, действует 01.03.2026–01.03.2032. Приложение 3 — рекомендуемый образец. Открой его, затем создай чистый документ A4. Вставь таблицу с рядами 3/7/8, 9/10, 13, 15, 16, 18. Сверху вынеси срочность, адресата, время представления и отправителя. Снизу отдельный блок 19. Сохрани как DOCX. Если эксперт допускает сообщение вместо бумажного бланка, используй текстовую структуру ниже.</p>'+external(fplSource,'Официальный образец PDF · приложение 3')+' · '+external('https://publication.pravo.gov.ru/document/0001202602270047','Официальное опубликование')+' · '+external('https://www.garant.ru/products/ipo/prime/doc/413673356/','Доступный текст с приложениями')+'</article>'+rows.map(([t,p,d])=>'<article><b>'+t+' · п. '+p+'</b><p>'+d+'</p></article>').join('')+'<article><h2>Учебные файлы</h2><a href="resources/FPL-blank.docx" download>Бланк DOCX (адаптация)</a> · <a href="resources/FPL-example.docx" download>Пример DOCX</a> · <a href="resources/FPL-example.pdf" download>Пример PDF</a> · <a href="resources/FPL-example.txt" download>Текст примера</a><p>В примере все реквизиты условны. Прямой PDF первоисточника не удалось скачать; точное визуальное совпадение не подтверждено.</p></article><article><h2>Адресат</h2>Из выданного контура и высот определи район ответственности органа ОВД, классы и пересечения зон по актуальным аэронавигационным данным. Проверь АИП и контакты ЕС ОрВД через '+external('https://ovdrf.ru/','овдрф')+'. По пп.10–13 №15 уточни у эксперта оперативный орган и способ представления. Если район затрагивает несколько органов, учти все. Небосвод помогает найти территорию, полномочия сверяются отдельно. А6: ВР — главный центр, МР — региональный/зональный; А5: конкретный муниципальный регламент при применимости п.49 ФП ИВП, включая действующие исключения. '+link('files','А5 и А6 · оригиналы и инструкция')+'</article><article><h2>Перед сдачей</h2>Сверь строки 72–90 Excel, даты UTC, длительность, номер борта, коды и высоты, контур А6 и А7, обе точки, разрешения. Уточни отличие секунд в строке 77 от минут п.67, DER/ в строке 79 от DEP/, папку «на отправку» и требуемый вид FPL. Сохрани «Конкурсант №___ (План полёта).docx». Только учебная работа, ничего не передавай.</article>'
}
