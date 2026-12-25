document.documentElement.classList.add('js');
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];

/* Delivery note slides in beside the invoice */
const sheets=$('.sheets');
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){sheets.classList.add('in');io.disconnect()}},{threshold:.08});
  io.observe(sheets);
}else sheets.classList.add('in');

/* Price history: one step line per ingredient, six invoices */
const dates=['8 Sep','15 Sep','22 Sep','29 Sep','6 Oct','13 Oct'];
$$('svg[data-prices]').forEach(svg=>{
  const v=svg.dataset.prices.split(',').map(Number), W=480,H=132,L=8,R=64,T=30,B=34;
  const hi=Math.max(...v), lo=Math.min(...v), span=Math.max(hi-lo,hi*.06);
  const x=i=>L+i*(W-L-R)/6, y=p=>H-B-10-(p-lo)/span*(H-T-B-10);
  const up=v[5]>v[4];
  let d=`M${x(0)} ${y(v[0])}`; v.forEach((p,i)=>{d+=`V${y(p)}H${x(i+1)}`});
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  svg.innerHTML=(up?`<rect x="${x(5)}" y="${T-14}" width="${x(6)-x(5)}" height="${H-B-T+14}" fill="#ffc4d1"/>`:'')
   +`<path d="M${L} ${H-B}H${x(6)}" stroke="#8d97a3"/>`
   +dates.map((t,i)=>`<path d="M${x(i)} ${H-B}v5" stroke="#8d97a3"/>`+`<text${i%2?' class="alt"':''} x="${x(i)}" y="${H-10}">${t}</text>`).join('')
   +`<path d="${d}" fill="none" stroke="#1d2160" stroke-width="3" stroke-linejoin="round"/>`
   +`<text x="${x(0)}" y="${y(v[0])-9}">${v[0].toFixed(2)}</text>`
   +`<text x="${x(6)+8}" y="${y(v[5])+6}" style="font-size:20px;font-weight:700">${v[5].toFixed(2)}</text>`;
});

/* Butter dial */
const dial=$('#butter');
const plates=$$('.plate').map(el=>({el,base:+el.dataset.base,g:+el.dataset.butter,sell:+el.dataset.sell}));
const cents=n=>(Math.round(n*100+1e-6)/100);
function price(p,b){return cents(p.base+p.g/1000*b)}
function draw(){
  const b=+dial.value, min=+dial.min, max=+dial.max;
  dial.style.setProperty('--p',(b-min)/(max-min)*100+'%');
  dial.setAttribute('aria-valuetext',b.toFixed(2)+' EUR a kilo');
  $('#butter-out').firstChild.data=b.toFixed(2)+' ';
  let n=0;
  plates.forEach(p=>{
    const c=price(p,b), pc=c/p.sell*100, d=cents(c-price(p,7.6)), over=pc>30; n+=over;
    p.el.classList.toggle('over',over);
    $('.cost',p.el).firstChild.data=c.toFixed(2);
    $('.gauge',p.el).style.setProperty('--g',Math.min(pc/40*100,100)+'%');
    $('.pc',p.el).textContent=pc.toFixed(1)+'%';
    $('.diff',p.el).textContent=Math.abs(d)<.005?'Same as Monday':(d>0?'Up ':'Down ')+Math.abs(d).toFixed(2)+' since Monday';
  });
  $('#over-count').textContent=n===0?'No dish is over 30%.':n===1?'One dish is over 30%.':['','','Two dishes are','Three dishes are','All four dishes are'][n]+' over 30%.';
}
dial.addEventListener('input',draw);
$$('.marks button').forEach(b=>b.addEventListener('click',()=>{dial.value=b.value;draw()}));
draw();

/* Restaurants on the bill */
let qty=1; const less=$('#less'), more=$('#more');
function bill(){
  $('#qty').textContent=qty; $('#later').textContent=(qty*49).toFixed(2);
  less.disabled=qty===1; more.disabled=qty===9;
  $('[name=restaurants]').value=qty;
}
less.addEventListener('click',()=>{qty--;bill()}); more.addEventListener('click',()=>{qty++;bill()}); bill();

/* Trial forms. Set data-endpoint on each <form> to the sign-up URL. */
$$('form[data-trial]').forEach(f=>{
  const mail=$('input[type=email]',f), msg=$('.msg',f), btn=$('button[type=submit]',f);
  mail.addEventListener('input',()=>{mail.removeAttribute('aria-invalid');msg.textContent=''});
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    const val=mail.value.trim();
    if(!val||!mail.validity.valid){
      mail.setAttribute('aria-invalid','true');
      msg.textContent=val?'That address looks incomplete. It should read like name@restaurant.com.':'Enter your email so we can set up the trial.';
      mail.focus();return;
    }
    if(!f.dataset.endpoint){msg.textContent='We can’t take sign-ups just yet. Your address was not sent or saved.';return}
    btn.disabled=true;
    try{
      const r=await fetch(f.dataset.endpoint,{method:'POST',body:new FormData(f)});
      if(!r.ok)throw 0;
      msg.textContent=`Your trial is set up for ${val}. Keep the next invoice within reach.`;
    }catch{msg.textContent='That did not go through. Your address is still here, please try again.'}
    btn.disabled=false;
  });
});
