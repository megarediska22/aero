const checks={"8": "Карта и система координат в обеих программах · 0.2 б.", "9": "Покрытие рельефа по ТЗ · 0.2 б.", "10": "Безопасность и порядок рабочего места · 0.2 б.", "12": "Сопоставь контур объекта и ограничения зон · 0.2 б.", "13": "Проверь высоту по профилю рельефа и препятствиям · 0.2 б.", "14": "Отметь основной и запасной взлёт и посадку · 0.2 б.", "15": "Покажи подъезд и способ доставки · 0.2 б.", "16": "Сверь полезную нагрузку с задачей · 0.2 б.", "17": "Проверь измерение ветра до работ · 0.2 б.", "18": "Сверь маршрут с покрытием объекта · 0.2 б.", "19": "Проверь измерение ветра перед посадкой · 0.2 б.", "20": "Проверь посадочную точку и заход · 0.2 б.", "21": "Учти погоду и другие условия · 0.2 б.", "22": "Сопоставь готовый проект с ТЗ · 0.5 б.", "24": "Сопоставь контур объекта и ограничения зон · 0.2 б.", "25": "Проверь высоту по профилю рельефа и препятствиям · 0.2 б.", "26": "Отметь основной и запасной взлёт и посадку · 0.2 б.", "27": "Покажи подъезд и способ доставки · 0.2 б.", "28": "Сверь полезную нагрузку с задачей · 0.2 б.", "29": "Проверь измерение ветра до работ · 0.2 б.", "30": "Сверь маршрут с покрытием объекта · 0.2 б.", "31": "Проверь измерение ветра перед посадкой · 0.2 б.", "32": "Проверь посадочную точку и заход · 0.2 б.", "33": "Учти погоду и другие условия · 0.2 б.", "34": "Сопоставь готовый проект с ТЗ · 0.5 б.", "36": "Сопоставь контур объекта и ограничения зон · 0.2 б.", "37": "Проверь высоту по профилю рельефа и препятствиям · 0.2 б.", "38": "Отметь основной и запасной взлёт и посадку · 0.2 б.", "39": "Покажи подъезд и способ доставки · 0.2 б.", "40": "Сверь полезную нагрузку с задачей · 0.2 б.", "41": "Проверь измерение ветра до работ · 0.2 б.", "42": "Сверь маршрут с покрытием объекта · 0.2 б.", "43": "Проверь измерение ветра перед посадкой · 0.2 б.", "44": "Проверь посадочную точку и заход · 0.2 б.", "45": "Учти погоду и другие условия · 0.2 б.", "46": "Сопоставь готовый проект с ТЗ · 0.5 б.", "48": "Форма по регламенту администрации · 0.5 б.", "49": "Сверь номера БВС · 0.4 б.", "50": "Проверь даты и часы · 0.4 б.", "51": "Охвати каждый населённый пункт · 0.4 б.", "52": "Опиши зону · 0.4 б.", "53": "Отметь взлёт и посадку · 0.5 б.", "54": "Проверь передачу в учебном сценарии · 0.2 б.", "55": "Зафиксируй положительное решение · 0.3 б.", "57": "Выбери вид режима · 0.2 б.", "58": "Назови ближайший объект · 0.2 б.", "59": "Укажи составителя и связь · 0.2 б.", "60": "Укажи руководителя и связь · 0.2 б.", "61": "Внеси сведения о БВС · 0.3 б.", "62": "Проверь окно работ · 0.2 б.", "63": "Раздели основные и запасные дни · 0.2 б.", "64": "Опиши предлагаемые ограничения · 0.2 б.", "65": "Проверь границы действия ограничений · 0.3 б.", "66": "Укажи нижний и верхний предел · 0.2 б.", "67": "Добавь цель и пояснения · 0.2 б.", "68": "Перечисли разрешения · 0.3 б.", "69": "Проверь учебную отправку · 0.2 б.", "70": "Проверь решение по режиму · 0.1 б.", "72": "Сверь идентификатор · 0.2 б.", "73": "Проверь пункт вылета · 0.2 б.", "74": "Проверь назначение · 0.2 б.", "75": "Сверь время старта UTC · 0.2 б.", "76": "Проверь диапазон высот · 0.2 б.", "77": "Сверь маршрут или район · 0.2 б.", "78": "Укажи длительность, не часы посадки · 0.2 б.", "79": "DEP/ — координаты старта · 0.2 б.", "80": "DEST/ — координаты посадки · 0.2 б.", "81": "DOF/ — дата UTC · 0.2 б.", "82": "TYP/ — тип аппарата · 0.2 б.", "83": "OPR/ — эксплуатант · 0.2 б.", "84": "ORGN/ — составитель · 0.2 б.", "85": "RMK/ — примечания · 0.2 б.", "86": "PERM/ — разрешение · 0.2 б.", "87": "Выбери FPL · 0.2 б.", "88": "Проверь учебную отправку плана · 0.2 б.", "89": "Сопоставь контур с режимом · 0.2 б.", "90": "Проверь итоговое решение · 0.2 б."};
const el=id=>document.getElementById(id),esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),link=(k,t)=>'<a href="#'+k+'">'+t+'</a>',button=(t,f)=>'<button type=button onclick="'+f+'">'+t+'</button>',box=(t,s)=>'<details><summary>'+t+'</summary>'+s+'</details>',docnames=['Заявление в администрацию','Представление','План полёта'],docs=[5,6,7],local=!!localDocs.A5
const tabs={plan:'Модуль А',files:'Бланки',convert:'Градусы',zone:'Контур',form:'Данные',ready:'Word',check:'Сдача',rules:'Ресурсы'}
const hints=[
'Открой ТЗ, карту, модель рельефа и границы. В ГИС и Planner проверь систему координат, подложку и покрытие. Сравни положение известной точки в обоих окнах. Организуй безопасное рабочее место.',
'701 · Сверь тип камеры, рельеф, препятствия, ограничения и профиль высот. Покажи линию подъезда и основные и резервные точки. Проверь покрытие всех краёв.',
'201 · Проверь те же условия для электрического самолёта. Точка ожидания до съёмки должна иметь функцию измерения ветра. Одной метки мало.',
'401 · Проверь ракурсы для объёмного объекта. При совпадении ТВ и ТП допускается отсутствие маршрута захода по строке 44. Не переноси исключение на самолёт.',
'Над населёнными пунктами проверь регламент каждой администрации. От заявителя укажи цель, оба номера борта, район, взлёт и посадку, даты и местное время по форме. Не перепутай заводской номер с учётным.',
'Пользователь воздушного пространства описывает центру ЕС ОрВД ограничения. Уточни местный или временный режим, центр и ближайший объект. Раздели разработчика и руководителя. Сверь дни, резерв, время UTC, границу до секунд, высоты и имеющиеся разрешения.',
'Конкретный план для органа ОрВД. По строке 87 нужен FPL. SHR в Табеле №15 относится к шарам-зондам и пилотируемым аэростатам. Сверь весь район, профиль и время с представлением, включая окончание полёта.']
const names=n=>docnames[n-5],source='https://esim.firpo.ru/d/r/2027',fpl='https://favt.gov.ru/public/materials/5/e/0/4/5/5e04521af7ae70352bf5f3fbbf6e4330.pdf#page=119',reg='https://favt.gov.ru/public/materials/f/d/1/7/1/fd171dac75890adc7154a250fef3fec1.pdf',external=(url,t)=>'<a target="_blank" rel="noopener" href="'+url+'">'+t+' ↗</a>'
const plan=groups.map(([k,t,w,r],i)=>'<article><b>'+k+'　/　'+w+' б.　·　Excel '+r[0]+'–'+r.at(-1)+'</b><h3>'+t+'</h3>'+hints[i]+box('Проверить критерии · '+r.length,r.map(j=>'<label><input type=checkbox> '+j+' · '+checks[j]+'</label>').join(''))+(i>0&&i<4?'<p>Сохрани метеоданные, план работ KML и проект Planner. Без погоды соответствующий критерий обнуляется.</p>':i>=4?'<p>'+link('files','Бланки и примеры')+' · '+link('form','Заполнить')+'</p>':'')+'</article>').join('')
function msg(t){el('toast').textContent=t;setTimeout(()=>el('toast').textContent='',2500)}
async function copy(b){let v=b.previousElementSibling.textContent;try{await navigator.clipboard.writeText(v)}catch{let t=document.createElement('textarea');document.body.append(t);t.value=v;t.select();let ok=document.execCommand('copy');t.remove();if(!ok)return msg('Выдели текст вручную')}msg('Скопировано')}
const out=v=>'<p class=line><output>'+esc(v)+'</output>'+button('Копировать','copy(this)')+'</p>'
function save(data,name){let a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function raw(k){return Uint8Array.from(atob(localDocs[k]),x=>x.charCodeAt(0))}
async function download(k){
 if(k==='A5-study'&&localDocs.A5)k='A5'
 if(!k.endsWith('-sample'))return save(new Blob([raw(k)]),k+'.docx')
 const v=Object.fromEntries(all.map(([id,,h])=>[id,h]))
 v.a6='010000N0040000E 010600N0040000E 010600N0040600E 010000N0040000E'
 v.area='Лист · '+v.a6
 v.a7='/ZONA 0100N00400E 0106N00400E 0106N00406E 0100N00400E/'
 save(new Blob([await word(+k[1],v,false)]),k+'.docx')
}
const blank=n=>n===5?(localDocs.A5?'A5':'A5-study'):'A'+n+'-blank'
async function blanks(){let z=new JSZip;for(let n of docs)if(localDocs[blank(n)])z.file(blank(n)+'.docx',raw(blank(n)));save(await z.generateAsync({type:'blob'}),'Бланки.zip')}
const upload='<label>Оригинал А5 из приложения 5 · выбери свою копию DOCX<input type=file accept=".docx" onchange="loadA5(this)"></label>'
const order=id=>'<label>Порядок чисел <select id="'+id+'"><option value="">Выбери порядок</option><option value="lat">Широта, долгота</option><option value="lon">Долгота, широта</option></select></label>'
function bad(s){throw Error(s)}
function parse(str,ord){
 let s=str.toUpperCase().trim().replaceAll('−','-'),a
 if(/^[+-]?\d+,[-+]?\d+$/.test(s))bad('Для двух целых чисел используй ; или запятую с пробелом')
 if(!s)bad('Введи пару координат')
 if(s.includes(';'))a=s.split(';')
 else if(/[NSEW]/.test(s))a=s.match(/[NSEW][^NSEW]+|[^NSEW]+[NSEW]/g)
 else if(/,\s|,.*[,]/.test(s)&&!/^[-+]?\d+,\d+\s+[-+]?\d+,\d+$/.test(s))a=s.split(/,\s+/)
 else if(/^[-+]?\d+(\.\d+)? ,?/.test(s)||s.includes(' ')){a=s.split(/\s+/);if(a.length===4||a.length===6)a=[a.slice(0,a.length/2).join(' '),a.slice(a.length/2).join(' ')]}
 else if(s.includes('.')&&s.includes(','))a=s.split(',')
 if(!a||a.length!==2||a.join('').replace(/[;,\s]/g,'')!==s.replace(/[;,\s]/g,''))bad('Раздели широту и долготу знаком ;')
 let h=a.map(x=>x.match(/[NSEW]/)?.[0])
 if(h.some(Boolean)){if(!h.every(Boolean)||/[NS]/.test(h[0])===/[NS]/.test(h[1]))bad('Нужны широта N/S и долгота E/W');ord=/[NS]/.test(h[0])?'lat':'lon'}
 if(!ord)bad('Укажи порядок широты и долготы')
 if(ord==='lon')a.reverse()
 return a.map((v,i)=>{
 if(!v.trim())bad('Не хватает координаты')
 let dir=v.match(/[NSEW]/)?.[0],x=v.replace(/[NSEW]/g,'').trim().replace(/^,|,$/g,'').trim().replaceAll(',','.').replace(/[°º′’'″":]/g,' ').trim()
 if(dir&&/^[+-]/.test(x))bad('Используй знак или полушарие отдельно')
 if(!x)bad('Нет значения')
 let p=x.split(/\s+/)
 if(dir&&p.length===1&&/^\d+$/.test(x)&&[4+i,6+i].includes(x.length))p=[x.slice(0,2+i),x.slice(2+i,4+i),x.slice(4+i)||'0']
 if(p.length>3||p.some((t,j)=>!(j?/^\d+(\.\d+)?$/:/^[+-]?\d+(\.\d+)?$/).test(t)||j<p.length-1&&t.includes('.')))bad('Проверь градусы, минуты и секунды')
 let [d,m=0,c=0]=p.map(Number),r=Math.abs(d)+m/60+c/3600
 if(m>=60||c>=60||r>(i?180:90))bad('Широта до 90°, долгота до 180°, минуты и секунды меньше 60')
 return r*(x.startsWith('-')||dir&&/[SW]/.test(dir)?-1:1)
 })
}
function fmt(pair,type,precision=2){
 return pair.map((v,i)=>{
 let neg=v<0||Object.is(v,-0),h=(i?'EW':'NS')[+neg],pad=(x,n)=>String(x).padStart(n,'0')
 if(type==='dd')return v.toFixed(precision)
 let sec=['dms','a6','point'].includes(type),f=sec?3600:60,u=['dms','dm'].includes(type)?precision:0,k=10**u,t=Math.round(Math.abs(v)*f*k+1e-8),d=pad(Math.floor(t/(f*k)),2+i),m=pad(Math.floor(t/(sec?60*k:k))%60,2),last=pad(((t%(60*k))/k).toFixed(u),u?3+u:2)
 if(type==='dm')return d+'°'+last+'′'+h
 if(type==='dms')return d+'°'+m+'′'+last+'″'+h
 return d+m+(sec?last:'')+h
 }).join(['a6','point','a7'].includes(type)?'':' ')
}
const formats={dd:'Десятичные градусы',dm:'Градусы и минуты',dms:'Градусы, минуты, секунды',a6:'А6 · граница до секунд',point:'А7 · DEP/ и DEST/ по Excel 79–80',a7:'А7 · вершина /ZONA до минут'}
function convert(){
 try{let s=el('pair').value,p=parse(s,el('ord').value);el('result').innerHTML='<small>Ввод · '+esc(s)+'</small>'+Object.entries(formats).map(([k,t])=>'<b>'+t+'</b>'+out(fmt(p,k,+el('precision').value))).join('')}
 catch(e){el('result').textContent=e.message}
}
let points=[],zoneOK=null
function polygon(a){
 let same=(p,q)=>p.every((v,i)=>v===q[i])
 if(a.length>1&&same(a[0],a.at(-1)))a=a.slice(0,-1)
 let n=a.length
 if(n<3||new Set(a.map(String)).size!==n)bad('Нужны минимум три разные вершины без повторов')
 if(Math.max(...a.map(p=>p[1]))-Math.min(...a.map(p=>p[1]))>=180)bad('Переход через 180° не поддерживается')
 const cross=([x,y],[u,v],[p,q])=>(u-x)*(q-y)-(v-y)*(p-x),at=i=>a[i%n]
 for(let i=0;i<n;i++){
 let p=at(i),q=at(i+1),r=at(i+2)
 if(!cross(p,q,r)&&(p[0]-q[0])*(r[0]-q[0])+(p[1]-q[1])*(r[1]-q[1])>0)bad('Обратный ход по ребру')
 for(let j=i+2;j<n;j++){
 if(i===0&&j===n-1)continue
 let u=at(j),v=at(j+1)
 if([0,1].every(k=>Math.max(Math.min(p[k],q[k]),Math.min(u[k],v[k]))<=Math.min(Math.max(p[k],q[k]),Math.max(u[k],v[k])))&&cross(p,q,u)*cross(p,q,v)<=0&&cross(u,v,p)*cross(u,v,q)<=0)bad('Пересечение сторон')
 }}
 if(Math.abs(a.reduce((s,p,i)=>s+cross(a[0],p,at(i+1)),0))<1e-14)bad('Нулевая или слишком малая площадь')
 return [...a,a[0]]
}
function draw(){
 zoneOK=null;el('transfer').disabled=true
 try{
 const a=polygon(points.map(x=>parse(x,el('zord').value))),type=el('preset').value
 const list=a.map(p=>fmt(p,type,type==='dd'?7:2))
 if(new Set(list.slice(0,-1)).size!==list.length-1)bad('Округление объединяет вершины. Проверь точность.')
 polygon(list.map(x=>parse(x,'lat')))
 let xy=a.map(([y,x])=>[x,-y]),mins=[0,1].map(i=>Math.min(...xy.map(p=>p[i]))),scale=200/Math.max(...xy.flatMap(p=>p.map((x,i)=>x-mins[i]))),c=xy.map(p=>p.map((v,i)=>24+(v-mins[i])*scale))
 if(type==='dd'||(type==='a7'&&!el('closeLoop').checked))list.pop()
 zoneOK=type==='a7'?'/ZONA '+list.join(' ')+'/':list.join('\n')
 el('shape').innerHTML='<svg viewBox="0 0 250 250" width="270"><polygon fill="#593823" stroke="#ff984b" points="'+c.join(' ')+'"/>'+c.slice(0,-1).map(([x,y],j)=>'<circle fill="orange" cx="'+x+'" cy="'+y+'" r="3"/><text x="'+(x+4)+'" y="'+(y-5)+'" fill="white">'+(j+1)+'</text>').join('')+'</svg>'+out(zoneOK)+list.map((v,i)=>out(v)).join('')
 el('transfer').disabled=type==='dd'
 }catch(e){el('shape').textContent=e.message}
}
function rowsUI(){el('vertices').innerHTML=points.map((v,i)=>'<div class=line>'+(i+1)+'<input aria-label="Вершина '+(i+1)+'" value="'+esc(v)+'" oninput="points['+i+']=this.value;draw()">'+button('↑','move('+i+',-1)')+button('↓','move('+i+',1)')+button('×','move('+i+',0)')+'</div>').join('');draw()}
function move(i,d){if(!d)points.splice(i,1);else if(i+d>=0&&i+d<points.length)[points[i],points[i+d]]=[points[i+d],points[i]];rowsUI()}
function add(){points.push(...(el('batch').value.trim()||'').split(/\n+/));el('batch').value='';rowsUI()}
function transfer(){let k=el('preset').value;if(zoneOK&&k!=='dd'){el(k).value=zoneOK;backToArea();setTimeout(()=>el(k).focus(),60)}}
const fields={
 'Общие данные · карточка задания':[
 ['id','Номер участника','07','567'],['plane','Количество, тип, учётный и заводской номера, максимальная масса','1 Образец TEST42 MAKET8 5 кг','56'],['work','Вид работ','аэросъёмка','56'],['goal','Цель','ортофотоплан','56'],['dep','Точка взлёта · DDMMSSNDDDMMSSЕ','010100N0040100E','567'],['dest','Точка посадки · тот же формат','010100N0040100E','567'],['permit','Полученные разрешения · по решению эксперта','Решение Лист УЧ1','6']],
 'А5 · муниципальный регламент и исходный бланк':[
 ['city','Адресат А5 · полное обращение','В администрацию города Лист'],['place','Муниципальное образование','Лист'],['who','От заявителя','Учебный макет'],['tel','Телефон / факс','000'],['area','Район по муниципальной форме','Лист, граница по схеме 1'],['begin','Дата, начало и часовой пояс','10.02.2027 11:15 UTC+3'],['end','Дата, окончание и резерв','10.02.2027 12:45 UTC+3, резерв 11.02'],['extra','Приложения по регламенту','Нет по условию'],['sign','Дата и расшифровка · без настоящей подписи','01.02.2027 PILOT']],
 'А6 · представление, приказ №110 п. 7':[
 ['centre','Адресат А6 · центр по заданию','Начальнику РЦ Макет'],['regime','Вид режима и ближайший объект в заголовке','Местный режим, город Лист'],['people','Разработчик и руководитель · роли и контакты','Участник PILOT 000, руководитель LEAD 001'],['a6','Граница · градусы, минуты, секунды','010000N0040000E …'],['days','Основные, резервные даты и часы UTC','10.02.2027, резерв 11.02, 08:15–09:45 UTC'],['limits','Высоты, ограничения, эшелоны и сведения о связи','180–300 м AMSL, ограничения по ТЗ']],
 'А7 · план, Табель №15 и Excel 72–90':[
 ['kind','Тип сообщения по строке 87','FPL'],['call','Поле 7 · индекс борта','TEST42'],['rules8','8 · правила и тип полёта','VX'],['air9','9 · тип БВС, количество и след по условию','ZZZZ'],['equipment','10 · оборудование и возможности по заданию','GZ/N'],['from','Поле 13 · индекс','ZZZZ'],['time','Вылет UTC · ЧЧММ','0830'],['to','Поле 16 · индекс','ZZZZ'],['duration','Длительность ЧЧММ','0045'],['level','Профиль и сведения поля 15','210–250 м AMSL'],['levelCode','15 · код диапазона по п.66','M0021/M0025'],['depName','DEP/ · название площадки при ZZZZ','Лист-СТАРТ'],['destName','DEST/ · название площадки при ZZZZ','Лист-ФИНИШ'],['a7','Контур /ZONA в минутах либо круг по п. 67','/ZONA 0100N00400E …/'],['date','DOF/ · дата UTC ГГММДД','270210'],['typ','TYP/ · категория по массе','BLA2'],['opr','OPR/ · владелец','Учебный макет'],['org','ORGN/ · составитель, пилот и телефон','PILOT 000'],['rmk','RMK/ · модель и номер ограничения','Образец УЧ7'],['other','19 N/ · примечание','УЧЕБНЫЙ ПРИМЕР'],...[
 ['priority','Срочность',''],['recipient','Адресат FPL','Учебный центр Лист'],['submitted','Дата и время представления',''],['sender','Отправитель',''],['alternate','16 · запасные',''],['fuel','19 E/ · запас топлива ЧЧММ',''],['persons','19 P/ · лиц',''],['radio19','19 R/ · радио',''],['rescue','19 S/ · спасательное оборудование',''],['vest','19 J/ · жилеты',''],['boats','19 D/ · лодки',''],['colour','19 A/ · окраска и знаки',''],['commander','19 C/ · командир',''],['perm7','18 PERM/ · разрешения для плана по п.109',''],['site18','18 · дополнительные обозначения по заданию','COM/C2']
 ]]}
const conditional=new Set('depName destName priority recipient submitted sender alternate fuel persons radio19 rescue vest boats colour commander perm7 site18 other'.split(' '))
const all=Object.entries(fields).flatMap(([title,a])=>a.map(([k,t,h,s])=>[k,t,h,s||title[1]]))
function values(){return Object.fromEntries(all.map(([k])=>[k,el(k).value.trim()]))}
function issues(k,v){
 if(!v&&conditional.has(k))return ''
 if(!v)return 'Заполни по заданию'
 let p={call:/^[A-ZА-Я0-9]{1,8}$/,fuel:/^\d{2}[0-5]\d$/,persons:/^\d{1,3}$/,id:/^\d{1,5}$/,time:/^(?:[01]\d|2[0-3])[0-5]\d$/,duration:/^(?!0000)\d\d[0-5]\d$/,kind:/^FPL$/,from:/^[A-Z]{4}$/,to:/^[A-Z]{4}$/,date:/^\d{6}$/}
 if(p[k]&&!p[k].test(v))return 'Проверь формат'
 if(k==='date'){let d=new Date(Date.UTC(2000+ +v.slice(0,2),+v.slice(2,4)-1,+v.slice(4)));if(d.toISOString().slice(2,10).replaceAll('-','')!==v)return 'Нет такой даты'}
 if(['dep','dest'].includes(k)){try{if(!/^\d{6}[NS]\d{7}[EW]$/.test(v))throw Error();parse(v)}catch{return 'Проверь точку до секунд'}}
 if(k==='a6'||k==='a7'){try{let l=v.replace(/^\/ZONA\s+/,'').replace(/\/$/,'').split(/\s+/);if(k==='a7'&&!/^\/ZONA .+\/$/s.test(v))throw Error()
 if(k==='a7'&&/^R\d{1,3}$/.test(l[0])&&l.length===2&&Number(l[0].slice(1))>0){if(!/^\d{4}[NS]\d{5}[EW]$/.test(l[1]))throw Error();parse(l[1]);return ''}
 if(k==='a6'&&l[0]!==l.at(-1))throw Error();if(l.some(x=>!(k==='a6'?/^\d{6}[NS]\d{7}[EW]$/:/^\d{4}[NS]\d{5}[EW]$/).test(x)))throw Error();polygon(l.map(x=>parse(x)))}catch{return 'Проверь формат и замыкание в редакторе зоны'}}
 return ''
}
function mapped(v,original=!!localDocs.A5){
 const info=fplInfo(v)
 return [
 original?{0:v.city,1:'от '+v.who,5:'',6:'Телефон/факс '+v.tel,8:v.place,11:v.work,14:'с целью '+v.goal,17:'на воздушном судне '+v.plane,21:v.area,24:v.dep,27:v.dest,30:'дата начала использования: '+v.begin,31:'дата окончания использования: '+v.end,34:v.extra,36:v.sign.replace(/^(\S+)\s+/,'$1      ____________      ')}:{0:v.city,1:'от '+v.who,2:'Телефон / факс '+v.tel,5:v.place,7:v.work+', цель — '+v.goal,9:v.plane,11:v.area,13:'Взлёт '+v.dep+', посадка '+v.dest,15:v.begin+' — '+v.end,17:v.extra,19:v.sign+'     ____________'},
 {0:v.centre,2:'на установление режима · '+v.regime,4:v.regime,6:v.people,8:v.plane+'. '+v.work,10:v.days,12:v.a6+' · ТВ '+v.dep+' · ТП '+v.dest,14:v.limits,16:v.goal+'. '+v.permit},
 {2:v.priority,4:v.recipient,6:v.submitted,8:v.sender,10:v.kind,12:v.call,14:v.rules8,16:v.air9,18:v.equipment,20:v.from+v.time,22:v.levelCode+' '+v.a7,24:(v.to+v.duration+' '+v.alternate).trim(),26:info,29:v.fuel,31:v.persons,33:v.radio19,35:v.rescue,37:v.vest,39:v.boats,41:v.colour,43:v.other,45:v.commander}]
}
function review(){
 refreshPack()
 let v=values();el('approve').checked=false
 el('mode').textContent=localDocs.A5?'А5 · проверенный оригинал, экспорт в копию':'А5 · учебная карточка'
 el('summary').textContent='Участник № '+(v.id||'—')+' · А5: '+(v.city||'—')+' · А6: '+(v.centre||'—')+' · А7: '+(v.recipient||'адресат не подтверждён')+' · По условию или не заполнено: '+all.filter(([k])=>conditional.has(k)&&!v[k]).map(x=>x[1]).join(', ')+' · Уточнить: '+all.filter(([k])=>/уточн/i.test(v[k])).map(x=>x[1]).join(', ')
 el('fplText').textContent=fplMessage(v);el('warnings').innerHTML=auditInput(v).map(t=>'<p>'+esc(t)+'</p>').join('')
 for(let [k] of all)el(k+'error').textContent=v[k]?issues(k,v):''
 el('preview').innerHTML=docs.map(n=>{
 let errors=all.filter(([k,,,s])=>s.includes(n)&&issues(k,v[k])).map(x=>x[1]);if(n===7)errors.push(...fplErrors(v))
 return '<article><label><input id="choose'+n+'" type=checkbox '+(errors.length||!localDocs[blank(n)]?'':'checked')+'> А'+n+' · '+names(n)+(n===5&&localDocs.A5?' · оригинал':' · учебный макет')+'</label><small class=err>'+(!localDocs[blank(n)]?'Загрузи бланк. ':'')+(errors.length?'Проверь поля · '+errors.join(', '):'')+'</small>'+box('Сверить значения',Object.values(mapped(v)[n-5]).map(x=>'<p>'+esc(x)+'</p>').join(''))+button('Сформировать Word из введённых данных','generate(['+n+'])')+'</article>'
 }).join('')
}
async function loadA5(input){let f=input.files[0];if(!f)return;delete localDocs.A5;review();if(f.size>5000000)return msg('Файл слишком большой');let b=await f.arrayBuffer(),hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),v=>v.toString(16).padStart(2,'0')).join('');if(hash!=='d5176509396b1e48a68db0e610f7c02895b3ed870a6d74d4b83ed4dd34f3ec19')return msg('Версия не поддерживается. Выбрана учебная А5');localDocs.A5=btoa(Array.from(new Uint8Array(b),x=>String.fromCharCode(x)).join(''));review();msg('Бланк подключён')}
async function word(n,v,sample=false){
 let original=!sample&&!!localDocs.A5
 let z=await JSZip.loadAsync(raw(n===5&&!original?'A5-study':blank(n))),path='word/document.xml',xml=new DOMParser().parseFromString(await z.file(path).async('string'),'application/xml'),ps=xml.getElementsByTagNameNS('*','p')
 for(let [i,val] of Object.entries(mapped(v,original)[n-5])){
 if(!val&&!(original&&n===5))continue
 let p=ps[i],ts=[...p.getElementsByTagNameNS('*','t')],old=ts.map(t=>t.textContent).join('')
 if(!ts.length)bad('Не совпадает структура бланка')
 const target=n===7?ts.find(t=>t.textContent.startsWith('___')):ts[0];if(!target)bad('Нет позиции поля');if(n!==7)ts.forEach(t=>t.textContent='');target.textContent=(n===5&&original&&i==='8'?old.replace(/_+$/,'')+' ':'')+val.replace(/\s+/g,' ')
 }
 z.file(path,new XMLSerializer().serializeToString(xml));return z.generateAsync({type:'uint8array',compression:'DEFLATE'})
}
async function generate(ns,zip=false){
 try{let v=values(),z=new JSZip
 if(!ns.length)bad('Выбери документы')
 for(let n of ns){if(!localDocs[blank(n)]||all.some(([k,,,s])=>s.includes(n)&&issues(k,v[k])))bad('Проверь бланк и поля А'+n)}
 if(ns.includes(7)&&fplErrors(v).length)bad(fplErrors(v).join(' · '))
 if(!el('approve').checked)bad('Сначала сверь значения и поставь отметку')
 for(let n of ns){let data=await word(n,v),name='Конкурсант №'+v.id+' ('+names(n)+').docx';if(zip)z.file(name,data);else save(new Blob([data]),name)}
 if(zip)save(await z.generateAsync({type:'blob'}),'Модуль А.zip')
 }catch(e){msg(e.message)}
}
const selected=()=>docs.filter(n=>el('choose'+n).checked)
const sky=external('https://skyarc.ru/','Открыть Небосвод')
const guide=box('Как определить адресата документа через Небосвод','<p>1. Перемести карту к территории задания. Меняй масштаб + и −, сверь координаты DMS и границы с ТЗ.</p><p>2. Изучи доступные обозначения зон и сведения об объектах. Если видишь название организации, запиши его для проверки. Отображение компетентного адресата на карте не подтверждено.</p><p>3. Проверь полномочия и обращение по регламенту муниципалитета для А5, центр и режим по сведениям ОрВД для А6. Отдельно уточни получателя FPL. Перенеси подтверждённые названия в шаг 6. Не создавай полёт и не подавай заявку.</p>')
function usePoint(i){
 try{el(i?'dest':'dep').value=fmt(parse(el('pair').value,el('ord').value),'point');backToArea()}catch(e){msg(e.message)}
}
function backToArea(){review();location.hash='form';setTimeout(()=>nextStep(4),60)}
function both(){
 try{
 let a=polygon(points.map(x=>parse(x,el('zord').value)))
 let closed=a.slice()
 let v=closed.map(p=>fmt(p,'a6')).join(' '),w='/ZONA '+(el('closeLoop').checked?a:a.slice(0,-1)).map(p=>fmt(p,'a7')).join(' ')+'/'
 if(issues('a6',v)||issues('a7',w))bad('После округления контур недопустим')
 el('a6').value=v;el('a7').value=w;backToArea()
 }catch(e){msg(e.message)}
}
function nextStep(n){let d=el('step'+n);d.open=true;d.scrollIntoView()}
function workspace(){
 const steps=[
 ['Исходные данные','id work goal'],
 ['Сведения о заявителе','who tel'],
 ['Сведения о воздушном судне','plane call rules8 air9 equipment typ'],
 ['Территория и координаты','place area dep dest a6 a7 from to level levelCode depName destName'],
 ['Дата и время','begin end days date time duration'],
 ['Адресат и дополнительные сведения','city centre regime people limits permit extra sign kind opr org rmk perm7 site18 priority recipient submitted sender alternate fuel persons radio19 rescue vest boats colour other commander']]
 const format={id:'1–5 цифр для имени файла',dep:'Широта и долгота до секунд',dest:'Широта и долгота до секунд',from:'4 латинские буквы',to:'4 латинские буквы',kind:'Для задания А7 — FPL',date:'6 цифр, год с 2000',time:'4 цифры UTC',duration:'4 цифры, ненулевая длительность',a6:'Точки через пробел, замыкание по заданию',a7:'Минуты, замыкание по критерию 77'}
 return '<h1>Подготовка комплекта документов</h1><p>Макеты для тренировки. А5 — регламент муниципалитета, А6 — п. 7 Порядка №110, А7 — приложение 3 к Табелю №15. Проверяй условные поля вручную. Для DEP/ и DEST/ при ZZZZ внеси также названия по пп. 82–85 в Word. Электронное сообщение не создаётся.</p><small>Только вымышленные данные. Обязательность относится к учебному экспорту. Не подставляй догадки. Данные не сохраняются сайтом.</small><b id=mode></b>'+box('Свой оригинал А5 · необязательно',upload+'Обработка на устройстве. Поддерживается только точная версия приложения 5. '+button('Использовать учебную А5',"delete localDocs.A5;document.querySelector('#page-form input[type=file]').value='';review()"))+'<form id=dataform autocomplete=off onsubmit="return false">'+steps.map(([title,keys],i)=>
 '<details id=step'+(i+1)+(i?'':' open')+'><summary>'+(i+1)+' · '+title+'</summary>'+(i===3?'<p>'+link('convert','Перевести точку')+' · '+link('zone','Вставить вершины для А6 и А7')+'</p>':i===4?link('tools','Время и единицы')+fplClockHtml():i===5?sky+guide:'')+'<div class=grid>'+keys.split(' ').map(key=>{
 let [k,t,h,d]=all.find(x=>x[0]===key)
 return '<label>'+t+(k==='a6'||k==='a7'?'<textarea rows=3 id='+k+'></textarea>':'<input id='+k+'>')+'<small>'+(conditional.has(k)?'По условию · ':'Для экспорта · ')+[...d].map(n=>'А'+n).join(', ')+' · '+(format[k]||'Текст по заданию или форме')+' · '+(fieldRefs[k]?'05, стр. '+fieldRefs[k]:'Табель №15, прил. 3')+(h?'<br>Пример · '+h:' · сверить с пп. 11–16, 76–110 Табеля')+'</small><small class=err id='+k+'error></small></label>'
 }).join('')+'</div>'+(i<5?button('Далее →','nextStep('+(i+2)+')'):link('ready','Проверить'))+'</details>').join('')+'</form>'+link('ready','7–8 · Проверить и сформировать Word')+' '+button('Очистить всё',"if(confirm('Очистить ввод и отключить бланк?')){el('dataform').reset();location.reload()}")
}
function toolsPage(){
 return '<h1>Время и единицы</h1><article oninput="calc()"><input type=datetime-local id=when><label>Смещение от UTC в часах, например 3 или 5.5<input type=number step=any id=offset></label><select id=dir><option>Местное → UTC</option><option>UTC → местное</option></select><p id=clock></p><label>Величина<input type=number step=any id=amount></label><select id=unit><option value="0.3048">Футы → м</option><option value="1852">Морские мили → м</option><option value="1.852">Узлы → км/ч</option><option value="3.6">м/с → км/ч</option></select><p id=converted></p>'+external('https://www.nist.gov/document/2023-nist-handbook-133-appendix-e-pdf#page=25','NIST · единицы')+'</article><article>FPL — представленный план полёта. SHR — сообщение для шаров-зондов и пилотируемых аэростатов. Для А7 нужен FPL. Не путай длительность с часами посадки, DOF с местной датой, минуты с секундами.</article>'+link('form','К данным')
}
function calc(){
 let m=el('offset').valueAsNumber*60,t=Date.parse(el('when').value+'Z')
 el('clock').textContent=Number.isFinite(t)&&Number.isInteger(m)&&m>=-720&&m<=840?new Date(t+(el('dir').selectedIndex?1:-1)*60000*m).toISOString().slice(0,16).replace('T',' ')+(el('dir').selectedIndex?' местное':' UTC'):'Проверь дату и смещение'
 el('converted').textContent=el('amount').value?+(el('amount').valueAsNumber*el('unit').value).toFixed(6):''
}
const pages={
plan:'<b>МОДУЛЬ А　 /　18 БАЛЛОВ　 /　150 МИН</b><h1>Планирование авиационных работ</h1><p>77 критериев · <a href="#files">Документы</a> · <a href="#rules">Небосвод и Planner</a> · <a href="#check">Сдача</a></p><details><summary>Расчёты и координаты</summary>Масштаб снимка на земле (м/пикс.) ≈ высота над поверхностью × размер пикселя матрицы / фокусное расстояние (последние два в одинаковых единицах). Шаг = размер покрытия по оси × (1 − перекрытие / 100). Время участка = длина / путевая скорость. Учитывай повороты отдельно. 12,5° N = 12°30,0′ N = 12°30′00″ N. Для А6 проверь секунды, для /ZONA в А7 — минуты.</details><p>Сначала три проекта в Planner и ГИС, затем документы. Самостоятельно выбери район по ТЗ. Этот комплект ничего не отправляет.</p><div class=grid>'+plan+'</div>',
files:'<h1>Документы · А5–А7</h1>'+button('Скачать бланки ZIP · '+('3'),"blanks()")+docs.map(n=>'<article><b>А'+n+' · '+groups[n-1][2]+' б.</b><h2>'+names(n)+'</h2><p>'+(n===5?'Заявление о выдаче разрешения на выполнение авиационных работ и полётов над территорией муниципального образования · приложение 5. Подключи приложение 5 из архива, чтобы скачать и заполнить оригинал. Без подключения доступна только тренировка.':'Учебная версия. В 08 нет оригинала А6 или А7. Сверь с нормативным источником.')+'</p>' +button('Скачать бланк',"download('"+(n===5?'A5-study':blank(n))+"')")+(docs.includes(n)?button('Скачать заполненный учебный пример','download(\'A'+n+'-sample\')'):'')+box('Как заполнить','<p>'+hints[n-1]+'</p>Пример «Лист» · 11:15 местного времени UTC+3 = 08:15 UTC. Диапазон 210–250 м AMSL внутри 180–300 м над средним уровнем моря. Уточни основания и поля по ТЗ. '+link('form','Подсказки для каждого поля'))+'<p>'+'Открыть официальный источник · '+external([source,reg,fpl][n-5],['ФИРПО · требуется вход','Приказ №110 · п. 7','Бланк FPL · приложение 3, с.119'][n-5])+' · '+link('form','Заполнить автоматически')+'</p></article>').join(''),
convert:`<h1>Конвертер координат</h1><article id="conv"><label>Исходная пара · широта и долгота<input id="pair" placeholder="−12.5; 44.75 или 12°30′S 44°45′E"></label>${order('ord')}<label>Десятичных знаков <select id=precision><option>2</option><option>4</option><option selected>6</option><option>8</option></select></label><small>Разделитель пары — ; или запятая с пробелом. Для десятичной запятой используй ; между числами. Знак минуса — юг или запад. 1° = 60′ = 3600″ угла, это не время UTC.</small><button onclick="usePoint(0)">Взлёт → форма</button><button onclick="usePoint(1)">Посадка → форма</button><div id=result></div></article>`,
zone:`<h1>Координаты зоны</h1><div class=grid><article>${order('zord')}<textarea id=batch rows=4 placeholder="Одна пара на строку · 01.25; 004.52"></textarea>${button('Добавить точки','add()')}<div id=vertices></div></article><article><label><input id=closeLoop type=checkbox onchange="draw()" checked>А7 · повторить начало по примеру 77. А6 всегда замкнут (65).</label><select id=preset><option value=a6>А6 · до секунд</option><option value=a7>А7 · /ZONA до минут</option><option value=dd>Десятичные</option></select><p><button id=transfer class=hot onclick="transfer()">Перенести формат</button> <button onclick="both()">В А6 и А7 сразу</button></p><small>Схема, не карта. Повтор первой точки не установлен как общее правило Табеля. Сравни округлённые вершины с исходными. Геометрия не подтверждает право на полёт. Для круга используй поле А7 по п. 67.</small><div id=shape></div></article></div>`,
form:workspace(),
ready:'<h1>7 · Проверка данных</h1><div class=err id=warnings></div><small>Проверки частичные. Независимо сверь номера, адресатов, даты резерва, единицы, весь контур и круги. Тест вершин не доказывает вложенность рёбер.</small><p id=summary></p><p>Предпросмотр значений без макета. Шаблоны А6 и А7 охватывают конкурсные группы, не полную подачу. Проверь в Word все строки, переносы, служебные поля и ограничения. '+link('form','Вернуться к полям')+'</p><div id=preview></div><h2>8 · Формирование документов</h2><label><input id=approve type=checkbox> Сверил адресатов, даты, границы и значения вручную. Это учебные документы.</label>'+button('Сформировать выбранные документы','generate(selected())')+button('Скачать комплект ZIP','generate(selected(),true)')+button('Учебный текст FPL','exportFpl()')+box('Предпросмотр полей FPL','<pre id=fplText></pre>'),
check:'<h1>Проверка перед сдачей</h1><article>'+['Рабочий стол / Конкурсант №___ / Модуль А. Уточни вложенность «на отправку» и расширения у эксперта.','Для каждого типа — метеообстановка, план работ KML и экспорт проекта. Planner 2.8 · Проект → Мои проекты → Экспорт .gcz.','Проверь измерение ветра до рабочей части и перед посадкой (радиус 500 м по строкам 19, 31, 43). Сверь метки и резервы, условия ТЗ и время с учётом погоды.','Проверь имена по КЗ · Конкурсант №___ (Заявление в администрацию), (Представление), (План полёта). DOCX выбран для тренировки.','Сверь окно UTC, сутки DOF/, вылет и длительность, обе высоты и весь контур. При округлении точек проверь границы повторно.','Сохрани и закрой копии до сигнала. В А эксперты закроют без сохранения. Ничего реально не отправляй.'].map(x=>'<label><input type=checkbox> '+x+'</label>').join('')+'</article>',
rules:'<h1>Допуск и ресурсы</h1><article>КЗ §2.2 запрещает свои шаблоны, записи, телефон, личный ноутбук, USB, программируемые калькуляторы и внешние ресурсы вне исключений задания и инфраструктурного листа. Для А указаны сайты администраций и ovdrf.ru. Это не общее разрешение. Справочник, скачивание, расчёты и автозаполнение — только до соревнований без отдельного допуска. Региональный регламент Татарстана и правила о ранее созданных с ИИ материалах не подтверждены. ИИ во время работы сайта нет.</article>'+[ [source,'ФИРПО 2027'],[reg,'МР и ВР'],[fpl,'Табель №15'],['https://skyarc.ru/','Небосвод'],['https://ovdrf.ru/','Аэронавигация'],['https://download.geoscan.ru/site-files/planner/GCS_2.8_plane.pdf#page=63','Planner 2.8'],['https://www.agisoft.com/pdf/metashape-pro_2_3_en.pdf','Metashape 2.3']].map(([u,t])=>'<p>'+external(u,t)+'</p>').join('')+'В Небосводе изучи доступные слои, пересечения границ и названия зон. Орган муниципалитета проверь на сайте администрации, ответственного за зону и центр режима уточняй отдельно. Не создавай заявку.'
}
const extra=[['Б','701 · самолёт с ДВС',21,150,'Вариативный. Четыре такта бензинового двигателя — впуск, сжатие, рабочий ход и выпуск. Шатун передаёт усилие поршня коленвалу. Различай топливо и питание приборов. Первая пауза после заправки. Проверь паспорт, проект, снимки и привязку.'],['В','201 · электрический самолёт',18,90,'База ГНСС на известной точке. Не путай наклонную высоту с вертикальной. Первая пауза после карты ГНСС. Сохрани наблюдения базы, паспорт, Photo, GNSS_log, проект и привязку.'],['Г','401 · квадрокоптер',16,60,'Проверь вертикальную высоту вехи, измерения опознаков и экспорт TXT. Первая пауза после карты автопилота. Сохрани паспорт, Photo, GNSS_log, проект и привязку.'],['Д','Техническое обслуживание',9,90,'201 или аналог. 101 Lite — электрический самолёт для сравнения, участие не подтверждено. Ведомость 11 — дефект, фото и рекомендация. Ведомость 12 — фактический ремонт и фото результата. Проверь налёт, номера, заключения, Z, подписи и печать. СИЗ по инструкции.'],['Е','Обработка данных',18,150,'Metashape · сверь оси, систему координат и высоту антенны. Опора участвует в уравнивании, контроль оставь независимым. После выравнивания проверь маркеры и ошибки. Облако → класс земли → ЦМР. По приложению 10 нужны GeoTIFF поверхности и орто, горизонтали по Excel, модель KMZ от 40 000 полигонов, проекты и отчёты PDF. Не смешивай метры с пикселями.']]
extra.forEach(([m,t,w,d,v],i)=>pages[m]='<h1>'+m+' · '+t+'</h1><b>'+w+' б.　/　'+d+' мин</b><article>'+v+'</article>'+(i<3?'<article>СТОП до запроса подключения АКБ и после осмотров до доклада о начале ИВП. Подними руку, объяви остановку и убедись, что эксперты заметили. При пропуске обнуляют соответствующие подкритерии до точки. Радио · «Ждите» не означает разрешение. «Поправка» исправляет сообщение. Для уровня 3 уточни второй язык.</article>':'')+'КЗ §1.5.2 и §2, приложение '+(6+i)+'. Работа с техникой только с инструктором по РЭ. '+link('rules','Источники и запреты'))
pages.stop='<h1>СТОП</h1><article>Б — после заправки, В — после карты ГНСС, Г — после карты автопилота. Далее перед запросом подключения АКБ и после осмотров перед докладом о начале ИВП. Подними руку, объяви остановку, дождись реакции эксперта. Сверь полный порядок по выданному ТЗ.</article>'
pages.radio='<h1>Радиообмен</h1><article>Приложение 4 · Проверь адресата и свой позывной. Сформулируй запрос, повтори полученные условия. «Ждите» — ожидание без разрешения. При ошибке произнеси «Поправка» и верное значение. Отработай в учебном диалоге без выхода в эфир.</article>'
Object.assign(tabs,{stop:'СТОП',radio:'Радиообмен'})
pages.tools=toolsPage();tabs.tools='Расчёты';el('menu').innerHTML=link('tools','Расчёты')+link('plan','Модуль А')+extra.map(([m])=>link(m,'Модуль '+m)).join('')+link('stop','СТОП')+link('radio','Радиообмен')+link('files','Документы')+'<button id=find>Поиск</button>'
el('find').onclick=()=>{el('menu').hidden=true;el('search').focus()}
el('menu').onclick=e=>{if(e.target.tagName==='A')el('menu').hidden=true}
el('nav').innerHTML=Object.entries(tabs).map(([k,t])=>link(k,t)).join('')
const refs=library(pages,tabs,link,external,source,reg,fpl)
el('menu').insertAdjacentHTML('beforeend',refs)
pages.files='<p>'+refs+'</p>'+pages.files
pages.plan='<details><summary>Авиационные документы и нормативная база</summary><p>'+refs+'</p></details>'+pages.plan
competition()
pages.fplmanual=fplLesson();tabs.fplmanual='Документы с нуля';pages.plan='<article>'+link('fplmanual','Модуль А — подготовка документов с нуля')+'</article>'+pages.plan;pages.files='<p>'+link('fplmanual','FPL вручную и учебные файлы')+'</p>'+pages.files;el('menu').insertAdjacentHTML('beforeend',link('fplmanual','Документы с нуля'));moduleAGuide();el('main').innerHTML=Object.entries(pages).map(([k,v])=>'<section hidden id="page-'+k+'">'+v+'</section>').join('')
function route(){let k=decodeURIComponent(location.hash.slice(1));if(!Object.hasOwn(pages,k))k='learn';Object.keys(pages).forEach(id=>el('page-'+id).hidden=id!==k);document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+k));el('hits').innerHTML='';el('search').value='';el('menu').hidden=true;scrollTo(0,0)}
el('hits').onclick=e=>{if(e.target.hash===location.hash)route()}
el('search').oninput=e=>{let q=e.target.value.trim().toLowerCase();el('hits').innerHTML=q?Object.keys(pages).filter(k=>(tabs[k]+' '+el('page-'+k).textContent).toLowerCase().includes(q)).map(k=>'<p>'+link(k,tabs[k]||'Модуль '+k)+'</p>').join('')||'Нет совпадений':''}
el('page-plan').insertAdjacentHTML('afterbegin','<div class=quick>'+button('Учебные бланки ↓ ZIP','blanks()')+docs.map(n=>button('А'+n+' ↓ DOCX',"download('"+(n===5?'A5-study':blank(n))+"')")).join('')+'</div><small>Учебные формы · '+link('files','Примеры и инструкции')+'</small>')
el('page-plan').insertAdjacentHTML('afterbegin','<div class=quick><a class=btn href="#form">Подготовка комплекта документов →</a>'+sky+' · '+link('tools','UTC и единицы')+'</div>'+guide)
el('page-form').insertAdjacentHTML('afterbegin','<p>'+link('zone','Перенести границы из редактора')+' · '+link('ready','Предпросмотр')+'</p>')
el('page-rules').insertAdjacentHTML('beforeend','<article>А5 · муниципальный регламент определяет формат и состав заявления. А6 · МР означает местный режим, ВР — временный. Для контура в представлении нужны и секунды. А7 · DEP и DEST — места вылета и назначения, DOF — дата UTC, TYP — тип, OPR — владелец, ORGN — контакты составителя, RMK — дополнительные сведения, PERM — разрешения. Проверь полные реквизиты площадки и поля 8–10, 15, 18, 19 с экспертом. Часы и длительность — разные величины.</article>')
document.querySelectorAll('button').forEach(b=>{if((b.getAttribute('onclick')||'').includes('A5-study'))b.classList.add('blank5')})
el('conv').oninput=convert;el('dataform').oninput=review;el('zord').onchange=el('preset').onchange=draw;window.onhashchange=route;route();review();draw()
