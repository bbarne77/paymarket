'use strict';
const products = [
  { title:'ChatGPT', maker:'OpenAI', style:'openai', icon:'openai', text:'Для работы с текстом, анализа файлов и создания изображений.',
    plans:[{name:'ChatGPT Go', price:499, term:'1 месяц', start:'chatgpt_go'}, {name:'ChatGPT Plus',price:1499,term:'1 месяц',start:'chatgpt_plus'}, {name:'ChatGPT Pro',price:null,term:'1 месяц'}] },
  { title:'Claude Pro', maker:'Anthropic', style:'anthropic', icon:'claude', text:'Для сложных задач, длинных документов и работы с кодом.',
    plans:[{name:'Claude Pro',price:1799,term:'1 месяц',start:'claude_pro'}] },
  { title:'Gemini', maker:'Google AI Pro', style:'google', icon:'gemini-color', text:'Для поиска информации и создания изображений в Nano Banana.',
    plans:[{name:'Google AI Pro',price:349,term:'',start:'google_ai_pro'}] }
];
const botLink = plan=>'https://t.me/payymarket_bot?start='+encodeURIComponent(plan.start);
const buyLink = plan=>`<a href="${botLink(plan)}" class="primary telegram" target="_blank" rel="noopener noreferrer" aria-label="Купить в боте — ${plan.name}">
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M21.8 3.2c-.3-.3-.9-.4-1.6-.1L2.6 9.9c-1.5.6-1.5 1.4-.3 1.8l4.6 1.5L18 6.3c.5-.3.9-.1.6.2l-9.1 8.2-.3 4.5c.4 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.3 1.8-.9l3-14.4c.1-.7 0-1.2-.3-1.5Z"/></svg>Купить в боте</a>`;
const $ = s=>document.querySelector(s);
const dlg = $('dialog');
const rub = n=>new Intl.NumberFormat('ru-RU',{useGrouping:'always'}).format(n)+' ₽';
const product = p=>`<div class="product"><div class="logo ${p.style}"><img src="${p.icon}.svg" alt=""></div><div><h3>${p.title}</h3><span class="maker">${p.maker}</span></div></div>`;
$('#items').innerHTML=products.map((p,i)=>{
  const multiple=p.plans.length>1;
  const plan=p.plans[0];
  return `<article>${product(p)}<p>${p.text}</p>
  <div class="price"><b>${multiple?'от ':''}${rub(plan.price)}</b>${plan.term?'за '+plan.term:''}</div>
  ${multiple?`<button class="primary" data-buy="${i}" aria-label="Выбрать тариф ${p.title}">Выбрать тариф</button>`:buyLink(plan)}</article>`;
}).join('');
function show(title,html){
  $('#content').innerHTML=`<h2 tabindex="-1" id="modalTitle">${title}</h2>${html}`;
  if(!dlg.open)dlg.showModal();
  dlg.scrollTop=0;
  $('.close').focus({preventScroll:true});
}

function checkout(i){
  const p=products[i];
  const selected=p.plans.findIndex(plan=>plan.price && plan.start);
  if(selected<0)return;
  const options=p.plans.map((plan,n)=>`<label class="option">
    ${p.plans.length>1?`<input type="radio" name="plan" value="${n}" ${plan.price===null?'disabled':n===selected?'checked':''}>`:''}
    <span>${plan.name}${plan.term?`<small>${plan.term}</small>`:''}</span>
    <strong>${plan.price===null?'Недоступно':rub(plan.price)}</strong></label>`).join('');
  show(p.plans.length>1?'Выберите тариф':'Оформление',`${product(p)}
    <div class="plans" data-product="${i}">${options}</div>
    <div class="row">Итого<strong id="sum" aria-live="polite">${rub(p.plans[selected].price)}</strong></div>
    <p class="note">После запуска в Telegram бот автоматически откроет тариф <b id="chosen">${p.plans[selected].name}</b>.</p>
    ${buyLink(p.plans[selected])}`);
}
dlg.addEventListener('change',e=>{
  if(e.target.name!=='plan')return;
  const plan=products[+$('.plans').dataset.product].plans[+e.target.value];
  if(!plan?.price || !plan.start)return;
  $('#chosen').textContent=plan.name;
  const link=dlg.querySelector('.telegram');
  link.href=botLink(plan);
  link.setAttribute('aria-label','Купить в боте — '+plan.name);
  $('#sum').textContent=rub(plan.price);
});
function toggleMenu(open){
  $('#menu').classList.toggle('open',open);
  $('#burger').setAttribute('aria-expanded',open);
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
document.addEventListener('click',e=>{
  const btn=e.target.closest('button');
  if(btn===$('#burger'))return toggleMenu(!$('#menu').classList.contains('open'));
  toggleMenu(false);
  if(e.target===dlg){
    const r=dlg.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();
  }
  if(!btn)return;
  const d=btn.dataset;
  if(btn.matches('.close'))dlg.close();

  if(d.buy)checkout(+d.buy);
  if('help' in d)show('Поддержка',`<p>Напишите одному из администраторов в Telegram. Если вопрос по заказу, укажите <strong>номер заказа</strong> и тариф. Если уже оплатили, добавьте время оплаты.</p>
  <div class="contacts">
    <a href="https://t.me/bbarne77" target="_blank" rel="noopener noreferrer" class="primary">Написать @bbarne77</a>
    <a href="https://t.me/mironcoin" target="_blank" rel="noopener noreferrer" class="primary">Написать @mironcoin</a>
  </div>
  <p class="note">Не отправляйте пароли, данные карты и коды подтверждения.</p>`);
});
$('#ribbons').innerHTML=Array.from({length:28},(_,i)=>`<path opacity="${.12+i*.007}" d="M-50 ${315+i*6} C230 ${322-i*6} 330 ${578-i*4} 790 ${-80+i*9}"/>`).join('');
