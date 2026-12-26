const KEY='kadak-v1',$=s=>document.querySelector(s);
const E=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const PKR=n=>'PKR '+Math.round(n).toLocaleString('en-US');
const FREE=3000,SHIP=250,SALE=[3,6],CODE='KADAK10';
const P=[
{id:1,n:'Kadak Classic Tea',c:'Tea',s:'250 g',p:650,d:'Strong everyday black tea',x:[5,6,4],up:9},
{id:2,n:'Doodh Patti Blend',c:'Tea',s:'250 g',p:720,d:'Made to simmer with milk',x:[6,7,4]},
{id:3,n:'Kashmiri Pink Tea Mix',c:'Tea',s:'200 g',p:900,d:'Ready-to-brew pink chai',x:[6,8,4]},
{id:4,n:'Elaichi Pods',c:'Spice',s:'50 g',p:380,d:'Whole green cardamom',x:[1,2,3]},
{id:5,n:'Steel Chai Strainer',c:'Ware',s:'Strainer',p:450,d:'Fine mesh, steel handle',x:[1,6]},
{id:6,n:'Ceramic Chai Cups',c:'Ware',s:'Set of 4',p:1400,d:'Four small cups',x:[1,3,7]},
{id:7,n:'Steel Dekchi',c:'Ware',s:'1.2 L',p:1900,d:'For brewing for a crowd',x:[2,5,1]},
{id:8,n:'Airtight Tea Tin',c:'Ware',s:'500 g tin',p:800,d:'Keeps the leaves fresh',x:[1,3]},
{id:9,n:'Kadak Classic Family Pack',c:'Tea',s:'500 g',p:1100,d:'Double the Classic',x:[8,5,6]}];
const PERS=[
{k:'Geographic',n:'Gulberg office teams',d:[['Where','Offices in Gulberg and Model Town, Lahore'],['Need','Bigger packs and quick delivery'],['Who orders','Admin staff buy for the whole team']],ids:[9,2,5,4]},
{k:'Demographic',n:'Young couples setting up a home',d:[['Age','25 to 35'],['Life stage','First rented or owned home'],['Spending','Middle income, prefers sets to single items']],ids:[6,7,3,1]},
{k:'Psychographic',n:'Hospitality traditionalists',d:[['Values','Welcoming guests (mehmaan-nawazi)'],['Style','Classic recipes and gifting'],['Wants','Chai that makes a good impression']],ids:[3,6,8,4]},
{k:'Behavioural',n:'Monthly repeat buyers',d:[['Habit','Several cups of chai a day'],['Buys','Reorders about once a month'],['Responds to','Coupons, points and bigger packs']],ids:[1,2,9,8]}];
const TOOLS=[['Advertising','ATL','Radio spots and billboards near Lahore offices.',40000],['Public relations','ATL','Chai-tasting event for Lahore food bloggers and a press note.',15000],['Digital and social media','ATL','Instagram reels and local search ads.',30000],['Sales promotion','BTL','Flash sale, coupon code and loyalty points.',20000],['Personal selling','BTL','Free tasting visits to offices.',25000],['Direct marketing','BTL','WhatsApp and email offers to sign-ups.',10000]];
const def=()=>({cart:{},coupon:'',useP:false,points:0,emails:[],persona:null,fl:0,plan:TOOLS.map(t=>({on:true,note:t[2],b:t[3]})),ms:{us:180000,a:420000,b:310000,l:150000,o:240000,g:20}});
let S;try{S={...def(),...JSON.parse(localStorage.getItem(KEY))}}catch(e){S=def()}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const byId=i=>P.find(p=>p.id==i),pr=p=>SALE.includes(p.id)?Math.round(p.p*.85):p.p;
const cc=()=>document.querySelectorAll('.cc').forEach(e=>e.textContent=Object.values(S.cart).reduce((a,b)=>a+b,0));
let tt,CT={it:[]};
const toast=m=>{const t=$('#toast');if(!t)return;t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,1600)};
const card=p=>`<article class="pc"><div class="tile t-${p.c}"><span>${p.s}</span></div><h3>${p.n}</h3><p class="mut">${p.d}</p><p class="pr">${SALE.includes(p.id)?`<s>${PKR(p.p)}</s> <b>${PKR(pr(p))}</b> <em class="sale">Flash sale</em>`:`<b>${PKR(p.p)}</b>`}</p><button data-add="${p.id}">Add to cart</button></article>`;
const mini=p=>`<div class="mini"><div><b>${p.n}</b><br>${PKR(pr(p))}</div><button class="sm" data-add="${p.id}">Add</button></div>`;
function rFeat(){const q=S.persona===null?null:PERS[S.persona];$('#fh').textContent=q?'Picked for: '+q.n:'Best sellers';$('#fn').innerHTML=q?'Chosen on the Marketer page. <button class="sm ghost" data-clr="1">Show best sellers</button>':'A marketer can feature products for a customer group on the Marketer page.';$('#fgrid').innerHTML=(q?q.ids:[1,2,3,6]).map(i=>card(byId(i))).join('')}
function tick(){const el=$('#fcd');if(S.fl<=Date.now()){S.fl=Date.now()+72e5;save()}const s=Math.max(0,Math.round((S.fl-Date.now())/1e3)),f=n=>String(n).padStart(2,'0');el.textContent=`${f(Math.floor(s/3600))}:${f(Math.floor(s/60)%60)}:${f(s%60)}`}
function rCart(){const it=Object.entries(S.cart).filter(e=>e[1]>0).map(e=>[byId(e[0]),e[1]]),sub=it.reduce((a,[p,q])=>a+pr(p)*q,0),cd=S.coupon===CODE?Math.round(sub*.1):0,af=sub-cd,mp=Math.floor(S.points/100)*50,pd=S.useP?Math.min(mp,Math.floor(af/50)*50):0,sh=it.length&&af<FREE?SHIP:0,tot=af-pd+sh,earn=Math.floor((af-pd)/100);
CT={it,pd,earn};
$('#items').innerHTML=it.length?it.map(([p,q])=>`<li><div><b>${p.n}</b><br><span class="mut">${PKR(pr(p))} each</span></div><div class="qty"><button class="sm ghost" data-q="${p.id}:-1" aria-label="Remove one ${p.n}">-</button><span>${q}</span><button class="sm ghost" data-q="${p.id}:1" aria-label="Add one ${p.n}">+</button></div><b>${PKR(pr(p)*q)}</b></li>`).join(''):'<li class="mut">Your cart is empty.</li>';
$('#sbar').style.width=Math.min(af/FREE*100,100)+'%';
$('#stxt').textContent=af>=FREE?'You get free delivery.':`Add ${PKR(FREE-af)} more for free delivery (delivery is ${PKR(SHIP)} below ${PKR(FREE)}).`;
$('#usep').checked=S.useP&&mp>0;$('#usep').disabled=mp<=0;$('#ptxt').textContent=mp>0?`Use my points (${PKR(mp)} off)`:`You have ${S.points} points. Every 100 points gives PKR 50 off.`;
const L=(a,b,c)=>`<div class="ln${c||''}"><span>${a}</span><b>${b}</b></div>`;
$('#sum').innerHTML=L('Subtotal',PKR(sub))+(cd?L('Coupon '+CODE,'-'+PKR(cd)):'')+(pd?L('Loyalty points','-'+PKR(pd)):'')+L('Delivery',it.length?(sh?PKR(sh):'Free'):'-')+L('Total',PKR(tot),' t')+`<p class="mut">You will earn <b>${earn}</b> loyalty points on this order. Your balance: <b>${S.points}</b> points.</p>`;
const u=it.find(e=>e[0].up);
$('#up').innerHTML=u?(()=>{const a=u[0],b=byId(a.up);return`<div class="upsell"><b>Upgrade offer</b><p>Swap one ${a.s} ${a.n} for the ${b.s} ${b.n}: ${PKR(pr(b)-pr(a))} more for double the tea. Two ${a.s} packs cost ${PKR(2*pr(a))}, so you save ${PKR(2*pr(a)-pr(b))}.</p><button class="sm" data-swap="${a.id}>${b.id}">Upgrade</button></div>`})():'';
const ids=[...new Set(it.flatMap(e=>e[0].x))].filter(i=>!S.cart[i]).slice(0,3);
$('#cross').innerHTML=it.length?(ids.length?ids.map(i=>mini(byId(i))).join(''):'<p class="mut">You already have everything we suggest.</p>'):'<p class="mut">Add a product and we will suggest what goes with it.</p>'}
const upd=()=>{save();rCart();cc()};
function rPers(){$('#pers').innerHTML=PERS.map((p,i)=>`<article class="pn2${S.persona===i?' on':''}"><span class="tg">${p.k}</span><h3>${p.n}</h3><dl class="pd">${p.d.map(x=>`<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('')}</dl><p class="mut">Features: ${p.ids.map(id=>byId(id).n).join(', ')}</p>${S.persona===i?`<button data-pa="-1">Stop featuring</button>`:`<button data-pa="${i}">Feature on store</button>`}</article>`).join('');$('#pnote').textContent=S.persona===null?'The store is showing its best sellers.':`The store is now featuring products for "${PERS[S.persona].n}".`}
function rPlan(){$('#tools').innerHTML=TOOLS.map((t,i)=>`<div class="tool"><div><b>${t[0]}</b> <span class="tg ${t[1]}">${t[1]=='ATL'?'Above the line':'Below the line'}</span></div><label class="chk"><input type="checkbox" data-u="${i}"${S.plan[i].on?' checked':''}> Use this tool</label><label class="fld">What we will do<input data-n="${i}" value="${E(S.plan[i].note)}" maxlength="90"></label><label class="fld">Budget (PKR)<input type="number" min="0" data-b="${i}" value="${S.plan[i].b}"></label></div>`).join('');rPT()}
function rPT(){let A=0,B=0;S.plan.forEach((x,i)=>{if(x.on)TOOLS[i][1]=='ATL'?A+=x.b:B+=x.b});const T=A+B||1;$('#ptot').innerHTML=`<p><b>Total budget ${PKR(A+B)}</b></p><div class="pbar"><i style="width:${A/T*100}%"></i></div><p>Above the line ${PKR(A)} (${Math.round(A/T*100)}%). Below the line ${PKR(B)} (${Math.round(B/T*100)}%).</p>`}
function rShare(){const m=S.ms,rows=[['Kadak (us)',m.us],['Big brand A',m.a],['Big brand B',m.b],['Local blenders',m.l],['Others',m.o]],T=rows.reduce((a,r)=>a+r[1],0)||1,mx=Math.max(...rows.map(r=>r[1]/T))||1,s=m.us/T*100,u2=m.us*(1+m.g/100),s2=u2/((T-m.us+u2)||1)*100;
$('#schart').innerHTML=`<svg viewBox="0 0 400 ${rows.length*34+6}" role="img" aria-label="Market share by brand">${rows.map((r,i)=>{const w=r[1]/T/mx*190;return`<text x="0" y="${i*34+22}">${r[0]}</text><rect x="104" y="${i*34+8}" width="${Math.max(w,1)}" height="20" rx="3" fill="${i?'#8A949C':'#8B1E2D'}"/><text x="${110+w}" y="${i*34+23}">${(r[1]/T*100).toFixed(1)}%</text>`}).join('')}</svg>`;
$('#sout').innerHTML=`<p>Market size: <b>${PKR(T)}</b> a month. Our share: <b>${s.toFixed(1)}%</b>.</p><p>If our sales grow ${m.g}%, our share becomes <b>${s2.toFixed(1)}%</b>.</p>`}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.add){S.cart[d.add]=(S.cart[d.add]||0)+1;upd();toast('Added to cart')}
else if(d.q){const[i,n]=d.q.split(':');S.cart[i]=(S.cart[i]||0)+ +n;if(S.cart[i]<=0)delete S.cart[i];upd()}
else if(d.swap){const[a,c]=d.swap.split('>');S.cart[a]--;if(S.cart[a]<=0)delete S.cart[a];S.cart[c]=(S.cart[c]||0)+1;upd();toast('Upgraded')}
else if(d.clr){S.persona=null;save();rFeat()}
else if(d.pa!==undefined){S.persona=+d.pa<0?null:+d.pa;save();rPers()}});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;
if(d.u!==undefined)S.plan[+d.u].on=t.checked;else if(d.n!==undefined)S.plan[+d.n].note=t.value;else if(d.b!==undefined)S.plan[+d.b].b=Math.max(0,+t.value||0);else return;save();rPT()});
cc();
if($('#grid')){$('#grid').innerHTML=P.map(card).join('');$('#cin').value=S.coupon;rFeat();rCart();tick();setInterval(tick,1000);
$('#cf').onsubmit=e=>{e.preventDefault();const v=$('#cin').value.trim().toUpperCase(),m=$('#cmsg');if(!v){S.coupon='';m.textContent='Coupon removed.'}else if(v===CODE){S.coupon=CODE;m.textContent='KADAK10 applied: 10% off.'}else{S.coupon='';m.textContent='That code is not valid. Try KADAK10.'}save();rCart()};
$('#usep').onchange=e=>{S.useP=e.target.checked;save();rCart()};
$('#order').onclick=()=>{const c=CT;if(!c.it.length){$('#omsg').textContent='Add something to your cart first.';return}S.points=S.points-c.pd/50*100+c.earn;S.cart={};S.coupon='';S.useP=false;$('#cin').value='';$('#cmsg').textContent='';upd();$('#omsg').textContent=`Order placed (demo only, no payment taken). You earned ${c.earn} points. Balance: ${S.points}.`};
$('#ef').onsubmit=e=>{e.preventDefault();const v=$('#em').value.trim().toLowerCase(),m=$('#emsg');if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){m.textContent='Please enter a valid email address.';$('#em').focus();return}if(S.emails.includes(v)){m.textContent='This email is already on the list.';return}S.emails.push(v);S.points+=100;save();rCart();m.textContent='You are in. Use code KADAK10 for 10% off. 100 welcome points have been added.';$('#ef').reset()}}
if($('#tools')){rPers();rPlan();['us','a','b','l','o','g'].forEach(k=>{const el=$('#m'+k);el.value=S.ms[k];el.oninput=()=>{S.ms[k]=Math.max(0,+el.value||0);save();rShare()}});rShare()}
