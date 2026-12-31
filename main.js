const $=s=>document.querySelector(s)
const icon=name=>`<svg aria-hidden="true"><use href="./media/icons.svg#${name}"/></svg>`
const logo='<img src="./media/gaphunter.svg" alt="GapHunter">'
const modal=$('dialog')
const mobile=matchMedia('(max-width:760px)')
const tabs=[
 ['bolt','Арбитраж','Разница цен между биржами',
 ['CEX–CEX','Сравнение цен на централизованных биржах','Цены покупки и продажи','Фильтры по биржам и спреду','Расчёт комиссий за торговлю и вывод','Статус ввода и вывода средств','Сравнение сетей для перевода','Настройка частоты обновления'],
 ['CEX–DEX','Связки между биржами и пулами ликвидности','Сравнение котировок','Проверка токена по адресу контракта','Выбор сети и направления перевода','Ликвидность и проскальзывание'],
 ['DEX–DEX','Обмен между децентрализованными биржами','Доступные пулы ликвидности','Сравнение сетей','Комиссии мостов и стоимость газа']],
 ['zoom-money','Трекер','Резкие изменения цен токенов',
 ['Трекер CEX','Изменения цен на биржах','Рост и падение цены','Объём торгов за сутки','Доступные торговые пары'],
 ['Трекер DEX','Движения цен в пулах','Поиск токенов по сети','Ликвидность пула','Изменения объёма торгов']],
 ['rocket','DEX-терминал','Инструменты DeFi в одном месте',['DEX-терминал','Сравнение маршрутов обмена','Выбор сети','Влияние сделки на цену','Расчёт стоимости обмена','Сравнение децентрализованных площадок']],
 ['chart-candle','Фьючерсы','Волатильность и ставки фандинга',['Фьючерсы CEX','Бессрочные контракты на биржах','Сравнение спота и фьючерсов','Ставка финансирования','Комиссии за сделку'],['Фьючерсы DEX','Бессрочные контракты в DeFi','Таймер выплаты фандинга','Проверка доступной ликвидности','Сравнение условий бирж']],
 ['wallet','Оттоки с CEX','Движение средств на биржах',['Оттоки с CEX','Переводы с бирж на внешние кошельки','Объём переводов по активам','Выбор биржи и сети','Сравнение суммы вывода и пополнения']]
]
const features=[
 ['shield-check','security','Безопасность','Для просмотра сигналов не нужны приватные ключи или доступ к средствам. Вы сами решаете, где и когда совершать сделку.'],
 ['clock','trades','Скорость','Цены на биржах меняются каждую секунду. В одной строке видны обе площадки, цены покупки и продажи и разница между ними.'],
 ['users','referral','Реферальная программа','Делитесь приглашением с другими трейдерами. На схеме показан пример того, как могут распределяться вознаграждения между участниками программы.'],
 ['gauge','fees','Комиссии','Комиссии за вывод, перевод и торговлю уменьшают спред. На графике показан пример изменения комиссии при росте объёма торгов.']
]
const nav=[['bolt','Арбитраж','signals'],['lock','Закрытые связки','closed'],['zoom-money','Трекер','track'],['wallet','Оттоки с CEX','flows'],['chart-candle','Фьючерсы','futures'],['rocket','DEX-терминал','dex'],['planet','MOEX | FOREX','markets'],['adjustments-horizontal','Настройки','settings'],['diamond','Подписка','pricing'],['folder','Документация','docs'],['headphones','Поддержка','support']]
const plans=['Бесплатный','Plus','Pro']
const signals=[
 ['BTC','Binance','Bybit',94580,94780,0],['ETH','OKX','Bitget',3231,3245,0],['SOL','Bybit','OKX',148.2,149.33,1],['LINK','Binance','Uniswap',14.52,14.68,1],['ARB','Uniswap','SushiSwap',0.382,0.388,2],['AVAX','OKX','Bybit',23.31,23.76,2]
]
const data={
 track:['Трекер',['Актив','Биржа','За 24 ч'],[['BTC','Binance','+2,43 %'],['ETH','OKX','−1,54 %'],['SOL','Bybit','+3,91 %']]],
 flows:['Оттоки с CEX',['Биржа','Актив','Выведено за сутки'],[['Binance','BTC','320 BTC'],['OKX','ETH','824 ETH'],['Bybit','SOL','16 900 SOL']]],
 dex:['DEX-терминал',['Биржа','Сеть','Ликвидность ETH/USDC'],[['Uniswap','Ethereum','24,2 млн $'],['SushiSwap','Arbitrum','1,5 млн $'],['PancakeSwap','Base','820 тыс. $']]],
 futures:['Фьючерсы',['Контракт','Биржа','Фандинг'],[['BTCUSDT','Bybit','0,011 %'],['ETHUSDT','OKX','0,008 %'],['SOLUSDT','Binance','−0,014 %']]],
 markets:['MOEX | FOREX',['Инструмент','Рынок','Цена'],[['EUR/USD','FOREX','1,0952'],['CNY/RUB','MOEX','12,40'],['USD/JPY','FOREX','153,01']]],
 closed:['Закрытые связки',['Актив','Направление','Спред при закрытии'],[['ETH','Bybit → OKX','0,03 %'],['BTC','OKX → Binance','0,01 %'],['AVAX','Bitget → Bybit','0,02 %']]]
}
let tab=0,sub=0,requested='signals',level=+(localStorage.ghPlan||0),signed=localStorage.ghDemo==='yes',page='home',filter='Все'
const social=['brand-x','brand-telegram','brand-instagram'].map((name,i)=>`<button data-act="share${i}" aria-label="Поделиться через ${['X','Telegram','Instagram'][i]}">${icon(name)}</button>`).join('')
$('.social').innerHTML=social
document.querySelectorAll('[data-icon]').forEach(e=>e.outerHTML=icon(e.dataset.icon))
document.querySelectorAll('.stars').forEach(parent=>{
 let seed=41
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let i=0;i<95;i++){
  const star=document.createElement('i'),size=rand()**3*12+3
  star.style.cssText=`left:${rand()*100}%;top:${rand()*100}%;width:${size}px;height:${size}px;animation-delay:-${rand()*5}s;animation-duration:${rand()*4+2}s`
  parent.append(star)
 }
})
function sidebar(){
 const links=nav.map(([ic,label,key],i)=>`<button class="${i===5||i===6?'hot ':''}${page===key?'active':''}" data-act="${key}" aria-label="${label}" title="${label}">${icon(ic)}<span>${label}</span>${!signed&&(i<5||i===7)?'<small>Вход '+icon('lock')+'</small>':''}</button>`)
 $('aside').innerHTML=`<button class="logo" data-act="home">${logo}<span class="brand"><img src="./media/wordmark.svg" alt=""></span></button><button aria-label="Меню" id="toggle" data-act="menu" aria-expanded="${document.body.classList.contains('wide')}">${icon('chevron-right')}${icon('menu')}</button><nav>${links.slice(0,7).join('')}</nav><nav>${links.slice(7).join('')}<div class="social">${social}</div></nav><button class="profile" data-act="${signed?'settings':'signals'}" title="${signed?'Профиль':'Войти'}">${logo}<span>${signed?'Профиль · '+plans[level]:'Вход / Регистрация'}</span></button>`
}
function table([,headers,rows]){
 return '<table><thead><tr>'+headers.map(s=>'<th>'+s+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(s=>'<td>'+s+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
}
const spread=([,,,buy,sell])=>((sell/buy-1)*100).toFixed(2).replace('.',',')+' %'
const route=s=>s[1]+' → '+s[2]
function tools(){
 $('#tabs').innerHTML=tabs.map(([ic,title,desc],i)=>`<button class="${tab===i?'active':''}" aria-pressed="${tab===i}" data-act="tab${i}"><span>${icon(ic)}${title}</span>${desc}</button>`).join('')
 $('#accordion').innerHTML=tabs[tab].slice(3).map(([title,desc,...items],i)=>`<button class="item ${i===sub?'active':''}" data-act="sub${i}" aria-expanded="${i===sub}"><b>${title}</b><p>${desc}</p>${i===sub?'<ul>'+items.map((s,k)=>'<li>'+icon(['building-bank','adjustments-horizontal','currency-dollar','stack-2','topology-star-3','clock'][k])+s+'</li>').join('')+'</ul>':''}</button>`).join('')
 const key=['signals','track','dex','futures','flows'][tab]
 let example=data[key]||['',['Актив','Маршрут','Спред'],signals.slice([0,3,4][sub],[3,4,5][sub]).map(s=>[s[0],route(s),spread(s)])]
 if(sub&&tab===1)example=['',['Актив','Биржа','За 24 ч'],[['ETH','Uniswap','+2,1 %'],['LINK','SushiSwap','−1,6 %']]]
 if(sub&&tab===3)example=['',['Контракт','Биржа','Фандинг'],[['ETH','Hyperliquid','0,004 %'],['BTC','dYdX','0,008 %']]]
 $('#sample').innerHTML=`<div class="head">${logo}<span>${tabs[tab][3+sub][0]}</span><span class="pill">Пример</span></div>${table(example)}<button class="more" data-act="${key}">Открыть в кабинете ${icon('arrow-right')}</button>`
}
function feature(i){
 $('#featurePic').src='./media/'+features[i][1]+'.png'
 $('#featureList').innerHTML=features.map(([ic,,title,desc],k)=>`<button class="${i===k?'active':''}" aria-pressed="${i===k}" data-act="feat${k}">${icon(ic)}<b>${title}</b>${desc}</button>`).join('')
}
function pop(title,body,step='GapHunter',wide=false){
 modal.className=wide?'big':''
 modal.innerHTML=`<button class="close" aria-label="Закрыть" data-act="close">${icon('x')}</button><small>${step}</small><h3>${title}</h3>${body}`
 if(!modal.open)modal.showModal()
}
function login(method=0){
 pop('Вход в GapHunter',`<p>Войдите или создайте демопрофиль. Данные останутся в этом браузере.</p><div class="methods">${['Почта','Google','Telegram'].map((s,i)=>`<button data-act="method${i}" class="${method===i?'active':''}">${s}</button>`).join('')}</div>
 ${!method?'<form id="mail"><input type="email" placeholder="name@example.com" aria-label="Электронная почта" required><button class="primary">Получить демокод</button></form>':'<p>Внешняя авторизация пока не подключена.</p>'}
 <button class="secondary" data-act="enter">Войти в демоверсию</button><button class="back" data-act="close">Назад</button>`,'02 / СПОСОБ ВХОДА')
}
modal.onsubmit=e=>{
 e.preventDefault()
 if(e.target.id==='mail'){
 const code=String(Math.floor(100000+Math.random()*900000))
 pop('Введите код',`<p>Тестовый код <strong>${code}</strong>. Письмо не отправляется.</p><form id="verify"><input aria-label="Код" inputmode="numeric" pattern="${code}" title="Введите ${code}" required maxlength="6" placeholder="6 цифр"><button class="primary">Продолжить</button></form><button class="secondary" data-act="method0">Назад</button>`,'03 / ДЕМО')
 modal.querySelector('input').focus()
 }else if(e.target.id==='verify')action('enter')
}
function pricing(){
 pop('Выберите подписку',`<p>Тестовые тарифы на 30 дней. Вы можете менять уровень доступа без оплаты.</p><div class="plans">${plans.map((plan,i)=>`<section class="box"><b>${plan}</b><h3>${[0,29,59][i]} USDT</h3><p>${['2 сигнала CEX–CEX','4 сигнала, включая CEX–DEX','Все 6 сигналов, включая DEX–DEX'][i]}</p><button class="primary" data-act="plan${i}">${signed&&level===i?'Открыть сигналы':'Выбрать'}</button></section>`).join('')}</div>`,'GapHunter / Демо',true)
}
const info={
 docs:['Как читать сигналы','Первая площадка в связке показывает, где купить актив, вторая — где его продать. Спред равен разнице цен, делённой на цену покупки. Проверьте комиссии, ликвидность и доступность перевода до сделки.','Для просмотра примеров откройте кабинет и выберите «Войти в демоверсию».'],
 terms:['Условия использования','Это интерактивная демонстрация. Все котировки, условия тарифов и примеры возможностей приведены для знакомства с интерфейсом. Сигналы не являются инвестиционной рекомендацией. Доходность не гарантируется.'],
 privacy:['Конфиденциальность','Демоверсия хранит выбранный тариф и параметры интерфейса в вашем браузере. Введённая почта не сохраняется и не отправляется на сервер. Выход из профиля сбросит тариф и настройки.'],
 support:['Поддержка','Как открыть закрытый сигнал? Нажмите на замок и выберите подходящий демотариф.','Как сменить тариф? Откройте «Подписка» в боковом меню. Платежи в демоверсии отключены.']
}
function dashboard(){
 let items=signals.map((s,i)=>({s,i})).filter(({s,i})=>(filter==='Все'||(filter==='Доступные'?s[5]<=level:filter===(i===4?'DEX–DEX':i===3?'CEX–DEX':'CEX–CEX')))&&100*(s[4]/s[3]-1)>=Number(localStorage.ghMin||0))
 const rows=items.map(({s,i})=>{
 let locked=s[5]>level
 return `<button class="row" data-act="${locked?'pricing':'detail'+i}"><b>${s[0]}/USDT</b><span>${locked?icon('lock')+' '+plans[s[5]]:route(s)}</span><strong>${spread(s)}</strong>${icon('chevron-right')}</button>`
 }).join('')
 $('#app').innerHTML=`<div class="head"><h3>${page==='signals'?'Арбитражные сигналы':data[page][0]}</h3><button class="pill" data-act="pricing">${plans[level]} · Демо</button></div><p>Учебные котировки. Цены не обновляются, сделки не проводятся.</p>${page==='signals'?`<div class="filters">${['Все','Доступные','CEX–CEX','CEX–DEX','DEX–DEX'].map((f,i)=>`<button class="${f===filter?'active':''}" data-act="filter${i}">${f}</button>`).join('')}</div><div class="box"><div class="row"><span>Пара</span><span>Покупка → Продажа</span><span>Спред</span></div>${rows||'<p>Нет сигналов с такими параметрами. Проверьте минимальный спред в настройках.</p>'}</div>`:table(data[page])}<button class="more" data-act="${page==='signals'?'pricing':'signals'}">${page==='signals'?'Управление подпиской':'К сигналам'} ${icon('arrow-right')}</button>`
}
function show(next){
 page=next
 modal.close()
 $('#home').hidden=page!=='home'
 $('#app').hidden=page==='home'
 $('#notice').hidden=page!=='home'||!!sessionStorage.ghHide
 document.body.classList.toggle('inside',page!=='home')
 if(page!=='home')dashboard()
 sidebar()
 window.scrollTo(0,0)
}
function action(a){
 if(a==='menu'){document.body.classList.toggle('wide');sidebar();return}
 if(mobile.matches){document.body.classList.remove('wide');sidebar()}
 if(a==='close')return modal.close()
 if(a==='hide'){sessionStorage.ghHide=1;$('#notice').hidden=true;return}
 if(a==='home')return show('home')
 if(a.startsWith('tab')||a.startsWith('sub')){
 const scroll=$('#tabs').scrollLeft
 if(a.startsWith('tab')){tab=+a.at(-1);sub=0}else sub=+a.at(-1)
 tools();$('#tabs').scrollLeft=scroll;return
 }
 if(a.startsWith('feat'))return feature(+a.at(-1))
 if(a.startsWith('method'))return login(+a.at(-1))
 if(a==='enter'){localStorage.ghDemo='yes';signed=true;modal.close();sidebar();return action(requested)}
 if(a==='exit'){signed=false;level=0;filter='Все';['ghDemo','ghPlan','ghMin'].forEach(k=>localStorage.removeItem(k));return show('home')}
 if(info[a]){let [title,...ps]=info[a];return pop(title,ps.map(p=>'<p>'+p+'</p>').join('')+'<button class="secondary" data-act="close">Закрыть</button>')}
 if(a.startsWith('share')){
 const url=location.href.split('#')[0]
 pop('Поделиться в '+['X','Telegram','Instagram'][+a.at(-1)],'<p>Скопируйте ссылку для публикации. Локальная версия доступна только в вашей среде.</p><input readonly aria-label="Ссылка"><button class="primary" data-act="copy">Скопировать</button>')
 modal.querySelector('input').value=url;return
 }
 if(a==='copy'){const input=modal.querySelector('input');input.select();navigator.clipboard.writeText(input.value).then(()=>modal.querySelector('.primary').textContent='Скопировано').catch(()=>modal.querySelector('.primary').textContent='Скопируйте выделенную ссылку');return}
 if(a==='pricing')return pricing()
 if(!signed){requested=a;return login()}
 if(a.startsWith('plan')){level=+a.at(-1);localStorage.ghPlan=level;filter='Все';return show('signals')}
 if(a.startsWith('filter')){filter=['Все','Доступные','CEX–CEX','CEX–DEX','DEX–DEX'][+a.at(-1)];return dashboard()}
 if(a.startsWith('detail')){
 const s=signals[+a.at(-1)]
 if(level<s[5])return pricing()
 return pop(s[0]+'/USDT · '+spread(s),`<p>Купить на ${s[1]} за ${s[3].toLocaleString('ru')} USDT</p><p>Продать на ${s[2]} за ${s[4].toLocaleString('ru')} USDT</p><p>Спред указан до вычета комиссий и проскальзывания.</p><button class="secondary" data-act="close">К сигналам</button>`,'Демо / '+plans[s[5]])
 }
 if(a==='settings')return pop('Настройки',`<p>Демопрофиль · ${plans[level]}</p><label>Минимальный спред, %<input id="min" type="number" step="0.01" min="0" max="100" required value="${Number(localStorage.ghMin||0)}"></label><button data-act="save" class="primary">Сохранить</button><button class="secondary" data-act="exit">Выйти из профиля</button>`)
 if(a==='save'){if(!$('#min').reportValidity())return;localStorage.ghMin=$('#min').value;return show('signals')}
 show(a)
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-act]')
 if(button)action(button.dataset.act)
 if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.open&&document.body.classList.contains('wide'))action('menu')})
mobile.onchange=()=>{document.body.classList.remove('wide');sidebar()}
sidebar();tools();feature(0)
$('#notice').hidden=!!sessionStorage.ghHide
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue
   reveal.unobserve(entry.target)
   entry.target.animate([{opacity:0,translate:'0 38px'},{opacity:1,translate:'0 0'}],{duration:860,easing:'cubic-bezier(.22,1,.36,1)'})
  }
 },{threshold:0.06})
 document.querySelectorAll('#tools,#features,footer').forEach(el=>reveal.observe(el))
 const type=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue
   type.unobserve(target)
   const lines=target.innerHTML.split('<br>')
   let count=0
   const timer=setInterval(()=>{
    let left=++count
    target.innerHTML=lines.map(line=>{
     const shown=line.slice(0,Math.max(left,0))
     left-=line.length
     return shown+'<span style="visibility:hidden">'+line.slice(shown.length)+'</span>'
    }).join('<br>')
    if(left>=0){clearInterval(timer);target.innerHTML=lines.join('<br>')}
   },28)
  }
 },{threshold:.12})
 document.querySelectorAll('#home h2').forEach(el=>type.observe(el))
}
