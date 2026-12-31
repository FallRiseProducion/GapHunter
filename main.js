const $=s=>document.querySelector(s)
const icon=name=>`<svg aria-hidden="true"><use href="./media/icons.svg#${name}"/></svg>`
const fullLogo='<img src="./media/gaphunter-full.svg" alt="GapHunter">'
const logo='<img src="./media/gaphunter.svg" alt="GapHunter">'
const modal=$('dialog')
const themeColor=$('meta[name=theme-color]')
const defaultTheme=themeColor.content
const mobile=matchMedia('(max-width:760px), (max-width:960px) and (max-height:500px)')
const features=[
 ['shield-check','security','Безопасность','Для просмотра сигналов не нужны приватные ключи или доступ к средствам. Вы сами решаете, где и когда совершать сделку.'],
 ['clock','trades','Скорость','Цены на биржах меняются каждую секунду. В одной строке видны обе площадки, цены покупки и продажи и разница между ними.'],
 ['users','referral','Реферальная программа','Делитесь приглашением с другими трейдерами. На схеме показан пример того, как могут распределяться вознаграждения между участниками программы.'],
 ['gauge','fees','Комиссии','Комиссии за вывод, перевод и торговлю уменьшают спред. На графике показан пример изменения комиссии при росте объёма торгов.']
]
const nav=[['bolt','Арбитраж','signals'],['lock','Закрытые связки','closed'],['wallet','Оттоки с CEX','flows'],['chart-candle','Фьючерсы','futures'],['rocket','DEX-терминал','dex'],['planet','MOEX | FOREX','markets'],['adjustments-horizontal','Настройки','settings'],['diamond','Подписка','pricing'],['folder','Документация','docs'],['headphones','Поддержка','support']]
const plans=['Бесплатный','Plus','Pro']
const signals=[
 ['BTC','Binance','Bybit',94580,94780,0],['ETH','OKX','Bitget',3231,3245,0],['SOL','Bybit','OKX',148.2,149.33,1],['LINK','Binance','Uniswap',14.52,14.68,1],['ARB','Uniswap','SushiSwap',0.382,0.388,2],['AVAX','OKX','Bybit',23.31,23.76,2]
]
const data={
 flows:['Оттоки с CEX',['Биржа','Актив','Выведено за сутки'],[['Binance','BTC','320 BTC'],['OKX','ETH','824 ETH'],['Bybit','SOL','16 900 SOL']]],
 dex:['DEX-терминал',['Биржа','Сеть','Ликвидность ETH/USDC'],[['Uniswap','Ethereum','24,2 млн $'],['SushiSwap','Arbitrum','1,5 млн $'],['PancakeSwap','Base','820 тыс. $']]],
 futures:['Фьючерсы',['Контракт','Биржа','Фандинг'],[['BTCUSDT','Bybit','0,011 %'],['ETHUSDT','OKX','0,008 %'],['SOLUSDT','Binance','−0,014 %']]],
 markets:['MOEX | FOREX',['Инструмент','Рынок','Цена'],[['EUR/USD','FOREX','1,0952'],['CNY/RUB','MOEX','12,40'],['USD/JPY','FOREX','153,01']]],
 closed:['Закрытые связки',['Актив','Направление','Спред при закрытии'],[['ETH','Bybit → OKX','0,03 %'],['BTC','OKX → Binance','0,01 %'],['AVAX','Bitget → Bybit','0,02 %']]]
}
let tab=0,requested='signals',level=+(localStorage.ghPlan||0),signed=localStorage.ghDemo==='yes',page='home',filter='Все'
const social=['brand-youtube','brand-telegram','brand-instagram'].map((name,i)=>`<button data-act="share${i}" aria-label="${['YouTube','Telegram','Instagram'][i]}">${icon(name)}</button>`).join('')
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
 const expanded=document.body.classList.contains('wide')
 const drawer=mobile.matches&&expanded
 themeColor.content=drawer?'#10111b':defaultTheme
 $('aside').classList.toggle('drawer',mobile.matches)
 $('main').inert=drawer
 const links=nav.map(([ic,label,key],i)=>`<button class="${i===4||i===5?'hot ':''}${page===key?'active':''}" data-act="${key}" aria-label="${label}" title="${label}">${icon(ic)}<span>${label}</span>${!signed&&(i<4||i===6)?'<small>Вход '+icon('lock')+'</small>':''}</button>`)
 const brand=`<button class="logo" data-act="home">${mobile.matches?'<img src="./media/wordmark.svg" alt="GapHunter">':fullLogo}</button>`
 $('#mobileBar').innerHTML=mobile.matches?`<button id="openMenu" aria-label="Меню" data-act="menu" aria-expanded="${expanded}">${icon('menu')}</button>${brand}<button class="launch barLogin" data-act="signals">${icon('rocket')}${signed?'Кабинет':'Войти'}</button>`:''
 $('#mobileBar').inert=drawer
 $('aside').inert=mobile.matches&&!drawer
 $('aside').innerHTML=`${brand}<button aria-label="${mobile.matches?'Закрыть меню':'Меню'}" id="toggle" data-act="menu" aria-expanded="${expanded}">${icon('chevron-right')}${icon('x')}</button><div class="menuList"><nav>${links.slice(0,6).join('')}</nav><nav>${links.slice(6).join('')}<div class="social">${social}</div></nav></div><button class="profile" data-act="${signed?'settings':'signals'}" title="${signed?'Профиль':'Войти'}" aria-label="${signed?'Профиль':'Войти'}">${logo}<span>${signed?'Профиль · '+plans[level]:'Вход / Регистрация'}</span></button>`
}
function table([,headers,rows]){
 return '<table><thead><tr>'+headers.map(s=>'<th>'+s+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(s=>'<td>'+s+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
}
const spread=([,,,buy,sell])=>((sell/buy-1)*100).toFixed(2).replace('.',',')+' %'
const route=s=>s[1]+' → '+s[2]
const scenarios=[
 ['bolt','CEX–CEX','Спот на двух биржах','Bybit','MEXC',100,102,3,
 ['Покупка','Покупаем 10 SOL на споте Bybit за 1 000 USDT. Проверяем, открыт ли ввод на MEXC.','Куплено 10 SOL','Ожидание перевода'],
 ['Перевод','Отправляем 10 SOL по сети Solana на MEXC. Комиссию оплачиваем отдельно. Пока идёт перевод, спред может измениться.','Отправлено 10 SOL','Зачислено 10 SOL'],
 ['Продажа','Продаём 10 SOL на MEXC за 1 020 USDT. Разница цен составила 2 USDT на монету.','Перевод завершён','Продано 10 SOL']],
 ['planet','DEX–CEX','Из кошелька на биржу','Jupiter','MEXC',99,101,4,
 ['Обмен','В DEX-терминале Jupiter меняем 990 USDT на 10 SOL. Проверяем итоговую цену с учётом проскальзывания.','Получено 10 SOL','Ожидание перевода'],
 ['Перевод','Отправляем 10 SOL из кошелька на адрес пополнения MEXC в сети Solana. Оставляем запас SOL на газ.','Отправлено 10 SOL','Зачислено 10 SOL'],
 ['Продажа','Продаём 10 SOL на споте MEXC за 1 010 USDT. Вычитаем торговые и сетевые комиссии.','Транзакция подтверждена','Продано 10 SOL']],
 ['chart-candle','Спот и фьючерс','Фандинг на одной бирже','Bybit','Bybit',100,100,3,
 ['Открытие','На Bybit покупаем 10 SOL на споте и одновременно открываем шорт на 10 SOL в бессрочном контракте.','Куплено 10 SOL','Шорт · 10 SOL'],
 ['Фандинг','На споте фандинга нет. При положительной ставке лонги платят шортам. За четыре выплаты по 0,10% от 1 000 USDT получаем 4 USDT.','Без фандинга','Получено 4 USDT'],
 ['Закрытие','Продаём спот и закрываем шорт по 101 USDT. Прибыль спота и убыток шорта компенсируют друг друга. Остаётся фандинг за вычетом комиссий.','Продажа · +10 USDT','Шорт закрыт · −10 USDT']],
 ['stack-2','Два фьючерса','Фандинг на разных биржах','MEXC','Bybit',102,100,2,
 ['Открытие','Открываем шорт на 10 SOL по 102 USDT на MEXC и лонг на 10 SOL по 100 USDT на Bybit. Оба контракта бессрочные.','Шорт · 10 SOL','Лонг · 10 SOL'],
 ['Фандинг','За один расчёт при номинале 1 000 USDT на каждой площадке шорт получает 0,20%, а лонг платит 0,05%. Разница составляет 1,50 USDT.','Получено 2 USDT','Уплачено 0,50 USDT'],
 ['Закрытие','Когда цены сходятся на 101 USDT, закрываем обе позиции. Шорт и лонг приносят по 10 USDT. К результату добавляем разницу фандинга.','Шорт закрыт · +10 USDT','Лонг закрыт · +10 USDT']]
]
let step=0,playing=false,timer,inView=false
const money=n=>n.toLocaleString('ru',{maximumFractionDigits:2})+' USDT'
function candles(seed){
 let y=47
 return '<svg class="candles" viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true">'+Array.from({length:37},(_,i)=>{
  const last=y
  y=36+13*Math.sin(i*.31+seed)+8*Math.sin(i*2.3+seed)+6*Math.cos(i*1.31)-i*.32
  const top=Math.min(last,y),h=Math.abs(y-last)
  return `<g stroke="${y<last?'#43e2c7':'#fb7389'}"><path d="M${5+i*8} ${top-5}v${h+10}"/><path stroke-width="5" d="M${5+i*8} ${last}V${y}"/></g>`
 }).join('')+'</svg>'
}
function screen(side){
 const s=scenarios[tab],dex=tab===1&&!side,future=tab===3||(tab===2&&side)
 const price=step===2&&tab>=2?101:s[5+side]
 const rate=tab===2?'0,10':side?'0,05':'0,20'
 return `<div class="terminal">
 <div class="venue"><b>${s[3+side]}</b><small>${dex?'DEX':future?'Фьючерс':'Спот'}</small></div>
 ${dex?`<div class="swap">Отдаёте<b>990 USDT</b>↓<br>Получаете<b>10 SOL</b></div>`:`<div class="ticker">SOL/USDT <b>${money(price)}</b></div>${candles(tab*3+side)}`}
 <div class="ticket">${future?'Фандинг +'+rate+'%':dex?'1 SOL = 99 USDT':'Объём · 10 SOL'}</div>
 <div class="fill ${s[8+step][2+side].match(/Шорт ·|Уплачено|−10|Продано/)?'sell':''}">${s[8+step][2+side]}</div></div>`
}
function schedule(){
 clearTimeout(timer)
 if(step<2&&playing&&inView&&!modal.open&&!$('#home').hidden)timer=setTimeout(()=>{step++;playing=step<2;renderDeal()},5800)
}
function renderDeal(){
 const s=scenarios[tab]
 $('#deal').innerHTML=`<div class="head"><span class="pill">Учебный пример</span><button data-act="playDeal">${playing?'Пауза':step===2?'Повторить':'Запустить показ'}</button></div>
 <div class="screens">${screen(0)}${screen(1)}</div>
 <div class="steps">${s.slice(8).map(([title],i)=>`<button data-act="step${i}" aria-pressed="${step===i}">0${i+1} · ${title}</button>`).join('')}</div>
 <p aria-live="polite">${s[8+step][1]}</p>`
 schedule()
}
function tools(){
 $('#tabs').innerHTML=scenarios.map(([ic,title,desc],i)=>`<button class="${tab===i?'active':''}" aria-pressed="${tab===i}" data-act="tab${i}"><span>${icon(ic)}${title}</span>${desc}</button>`).join('')
 renderDeal()
}
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;schedule()},{threshold:.15}).observe($('#tools'))
modal.addEventListener('close',schedule)
function feature(i){
 $('#featurePic').src='./media/'+features[i][1]+'.png'
 $('#featureList').innerHTML=features.map(([ic,,title,desc],k)=>`<button class="${i===k?'active':''}" aria-pressed="${i===k}" data-act="feat${k}">${icon(ic)}<b>${title}</b>${desc}</button>`).join('')
}
function pop(title,body,step='GapHunter',wide=false){
 modal.className=wide?'big':''
 modal.innerHTML=`<button class="close" aria-label="Закрыть" data-act="close">${icon('x')}</button><small>${step}</small><h3>${title}</h3>${body}`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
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
 document.body.classList.toggle('inside',page!=='home')
 if(page!=='home')dashboard()
 sidebar()
 window.scrollTo(0,0)
}
function action(a){
 if(a==='menu'){
  const open=document.body.classList.toggle('wide')
  if(!mobile.matches) sidebar()
  else{
   themeColor.content=open?'#10111b':defaultTheme
   $('main').inert=$('#mobileBar').inert=open
   $('aside').inert=!open
   $('#openMenu').setAttribute('aria-expanded',open)
   $('#toggle').setAttribute('aria-expanded',open)
   if(open) $('.menuList').scrollTop=0
  }
  $(mobile.matches&&!open?'#openMenu':'#toggle').focus({preventScroll:true})
  return
 }
 if(mobile.matches&&document.body.classList.contains('wide'))action('menu')
 if(a==='close')return modal.close()
 if(a==='home')return show('home')
 if(a.startsWith('tab')){
  tab=+a.at(-1);step=0;playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
  const strip=$('#tabs')
  Array.from(strip.children).forEach((button,i)=>{
   button.classList.toggle('active',i===tab)
   button.setAttribute('aria-pressed',String(i===tab))
  })
  const active=strip.children[tab].getBoundingClientRect()
  const bounds=strip.getBoundingClientRect()
  strip.scrollLeft+=Math.min(0,active.left-bounds.left)+Math.max(0,active.right-bounds.right)
  renderDeal()
  return
 }
 if(a.startsWith('step')){step=+a.at(-1);playing=false;return renderDeal()}
 if(a==='playDeal'){if(step===2)step=0;playing=!playing;return renderDeal()}
 if(a.startsWith('feat'))return feature(+a.at(-1))
 if(a.startsWith('method'))return login(+a.at(-1))
 if(a==='enter'){localStorage.ghDemo='yes';signed=true;modal.close();sidebar();return action(requested)}
 if(a==='exit'){signed=false;level=0;filter='Все';['ghDemo','ghPlan','ghMin'].forEach(k=>localStorage.removeItem(k));return show('home')}
 if(info[a]){let [title,...ps]=info[a];return pop(title,ps.map(p=>'<p>'+p+'</p>').join('')+'<button class="secondary" data-act="close">Закрыть</button>')}
 if(a.startsWith('share')){
 const url=location.href.split('#')[0]
 pop('Поделиться в '+['YouTube','Telegram','Instagram'][+a.at(-1)],'<p>Скопируйте ссылку для публикации. Локальная версия доступна только в вашей среде.</p><input readonly aria-label="Ссылка"><button class="primary" data-act="copy">Скопировать</button>')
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
 if(button){
  const key=button.dataset.act
  // Only local controls are interactive while navigation destinations are disconnected.
  if(/^(menu|playDeal|(?:tab|step|feat)\d+)$/.test(key))action(key)
  const target=button.isConnected?button:document.querySelector('[data-act="'+key+'"]')
  if(target && target.id!=='shade' && !matchMedia('(prefers-reduced-motion: reduce)').matches){
   const scale=target.offsetWidth>150?'0.97':'0.89'
   target.animate([{scale,opacity:.72},{scale:'1',opacity:1}],{duration:210,easing:'ease-out'})
  }
 }
 if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}
})
document.addEventListener('pointerdown',()=>document.body.classList.remove('keyboard'),true)
document.addEventListener('keydown',()=>document.body.classList.add('keyboard'),true)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.open&&document.body.classList.contains('wide'))action('menu')})
mobile.onchange=()=>{document.body.classList.remove('wide');sidebar()}
sidebar();tools();feature(0)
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
