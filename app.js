document.documentElement.classList.add('js');
const HEADER=`<div class="top">Delivery across the UK. Open 7:00 am to 12:00 midnight. Message us on <a href="https://wa.me/447405175920" target="_blank" rel="noopener">WhatsApp</a>.</div>

<header>
  <div class="wrap bar">
    <a class="logo" href="index.html">Latex Furniture <span>UK</span></a>
    <form class="search" id="sf" role="search"><input id="q" type="search" placeholder="Search sofas, beds, mattresses..." aria-label="Search products"></form>
    <div class="soc" aria-label="Social media"></div>
    <a class="tel" href="tel:+447405175920">07405 175920</a>
    <a class="btn btn-wa" href="https://wa.me/447405175920?text=Hello%20Latex%20Furniture%20UK%2C%20I%27d%20like%20to%20ask%20about%20your%20furniture." target="_blank" rel="noopener">WhatsApp us</a>
  </div>
  <nav class="menu" id="menu" aria-label="Pages"><div class="wrap">
    <a href="index.html">Home</a><a href="all.html">All products</a><a href="sofas.html">Sofas</a><a href="beds.html">Beds</a><a href="mattresses.html">Mattresses</a><a href="wardrobes.html">Wardrobes</a><a href="deals.html">Deals</a><a href="delivery.html">Delivery</a><a href="faq.html">FAQs</a><a href="contact.html">Contact</a>
  </div></nav>
</header>`,FOOTER=`<footer>
  <div class="wrap">
    <div class="cols">
      <div><h3>Latex Furniture UK</h3><p>Sofas, beds, mattresses and wardrobes with delivery across the UK.</p><div class="soc" style="margin-top:12px"></div></div>
      <div><h3>Products</h3><ul><li><a href="sofas.html">Sofas</a></li><li><a href="beds.html">Beds</a></li><li><a href="mattresses.html">Mattresses</a></li><li><a href="wardrobes.html">Wardrobes</a></li><li><a href="deals.html">Deals</a></li></ul></div>
      <div><h3>Customer care</h3><ul><li><a href="delivery.html">Delivery information</a></li><li><a href="returns.html">Returns and warranty</a></li><li><a href="faq.html">FAQs</a></li><li><a href="contact.html">Contact us</a></li></ul></div>
      <div><h3>Contact</h3><ul>
        <li><a href="https://wa.me/447405175920" target="_blank" rel="noopener">WhatsApp 07405 175920</a></li>
        <li><a href="mailto:Latexfurnitureuk@gmail.com">Latexfurnitureuk@gmail.com</a></li>
        <li>Open 7:00 am to 12:00 midnight (UK time)</li></ul></div>
    </div>
    <div class="copy">© <span id="yr">2026</span> Latex Furniture UK</div>
  </div>
</footer><a class="fab" href="https://wa.me/447405175920?text=Hello%20Latex%20Furniture%20UK" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.2-.4.700-1.300.1-.1 0-.3 0-.4l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.200 5.200 5.200 0 0 0 1.100 2.800 11.900 11.900 0 0 0 4.600 4.100c1.700.7 2.400.8 3.200.7a2.700 2.700 0 0 0 1.800-1.300 2.200 2.200 0 0 0 .2-1.300c-.1-.1-.3-.2-.5-.3z"/></svg></a>`;
document.body.insertAdjacentHTML('afterbegin',HEADER);
document.body.insertAdjacentHTML('beforeend',FOOTER);
const WA="447405175920";
const CATS=["Sofas","Beds","Mattresses","Wardrobes"];
/* Styles inside a category. Keep these names the same as in the admin "Style" list. */
const SUBS={Sofas:["Dylan sofa","Verona sofa"],Beds:["Divan bed","Panel bed","Hilton bed","Florida bed","Ottoman storage bed","Sleigh bed","Arizona bed"]};
const CATINFO={Sofas:"Two-seaters, three-seaters and corner sofas for your living room.",Beds:"Beds in a range of styles and all standard UK sizes.",Mattresses:"Comfortable mattresses in all standard UK bed sizes.",Wardrobes:"Hinged and sliding wardrobes to fit your bedroom space."};
/* Default FAQs. You can replace them in the admin panel (FAQs). */
const FAQ0=[
["How long does delivery take once I place my order?","Delivery time depends on the item and your postcode. Message or call us with your postcode and we’ll confirm the time before you order."],
["Do you deliver across the UK?","Yes, we deliver to addresses throughout the UK. Send us your postcode and we’ll confirm the delivery cost."],
["Can I choose my delivery date and time?","Tell us what suits you when you order, and we’ll confirm what we can arrange for your area."],
["Can I place my order over the phone?","Yes. Call or WhatsApp us on 07405 175920 between 7:00 am and 12:00 midnight (UK time), or email Latexfurnitureuk@gmail.com."],
["Do your products meet UK fire safety regulations?","Sofas, beds and mattresses sold in the UK must meet UK fire safety rules. Ask us about any item before you buy and we’ll give you the details."],
["Will the colour look exactly the same as in the photos?","Screens can show colours slightly differently. Message us and we’ll send more photos or details of the colour you like."],
["What are the warranty and returns terms?","Terms can differ by product. Message us about the item you like and we’ll tell you the warranty and returns details before you order."],
["Which sizes are available?","We sell beds and mattresses in standard UK sizes. Tell us the size you need and we’ll check what we have."]
].map(([question,answer])=>({question,answer}));
const ICON={
 Sofas:'<path d="M10 28v-6a6 6 0 0 1 6-6h32a6 6 0 0 1 6 6v6"/><path d="M6 36a6 6 0 0 1 12 0v4h28v-4a6 6 0 0 1 12 0v12H6z"/><path d="M12 52v4M52 52v4"/>',
 Beds:'<path d="M8 54V14M56 54V32"/><path d="M8 40h48v14"/><path d="M14 40v-8a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v8"/><path d="M38 40v-6a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v6"/>',
 Mattresses:'<rect x="6" y="22" width="52" height="20" rx="4"/><path d="M6 42v6M58 42v6"/><path d="M16 22v20M26 22v20M36 22v20M46 22v20"/>',
 Wardrobes:'<rect x="10" y="6" width="44" height="50" rx="3"/><path d="M32 6v50"/><path d="M27 30v6M37 30v6"/><path d="M14 56v3M50 56v3"/>'};
const SOC=[["facebook","Facebook",'<svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8z"/></svg>'],
["tiktok","TikTok",'<svg viewBox="0 0 24 24"><path d="M16 3c.3 2.400 1.800 4 4 4.200v3.300a7 7 0 0 1-4-1.300v6.300a5.700 5.700 0 1 1-5-5.700v3.400a2.400 2.400 0 1 0 1.700 2.300V3z"/></svg>'],
["instagram","Instagram",'<svg class="o" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.200"/><circle cx="17.500" cy="6.500" r="1"/></svg>']];
/* Bedroom scene behind the home banner. To use a real photo, set the banner photo in the admin (Site settings). */
const SCENE=`<svg class="scene" viewBox="0 0 1200 520" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
<rect width="1200" height="520" fill="#1a3a6e"/><rect y="405" width="1200" height="115" fill="#4a3825"/><rect y="400" width="1200" height="8" fill="#38291a"/>
<rect x="590" y="80" width="210" height="120" rx="4" fill="#e9eef8"/><rect x="600" y="90" width="190" height="100" fill="#0f2a55"/><path d="M600 170l55-40 40 28 30-20 65 32v20H600z" fill="#2c5aa0"/><circle cx="740" cy="125" r="13" fill="#f6d58a"/>
<ellipse cx="700" cy="462" rx="270" ry="26" fill="#2a4f8f"/>
<rect x="530" y="230" width="340" height="150" rx="12" fill="#8a5a2b"/><rect x="545" y="245" width="310" height="120" rx="8" fill="#a06a35"/>
<rect x="520" y="340" width="360" height="62" rx="10" fill="#f4f1ea"/><rect x="520" y="365" width="360" height="42" rx="6" fill="#2b5fb0"/><rect x="520" y="365" width="360" height="9" fill="#1e4a8f"/>
<rect x="552" y="305" width="125" height="48" rx="14" fill="#fff"/><rect x="723" y="305" width="125" height="48" rx="14" fill="#fff"/>
<rect x="516" y="405" width="14" height="30" fill="#38291a"/><rect x="870" y="405" width="14" height="30" fill="#38291a"/>
<rect x="440" y="352" width="62" height="56" rx="4" fill="#8a5a2b"/><rect x="448" y="410" width="8" height="22" fill="#38291a"/><rect x="486" y="410" width="8" height="22" fill="#38291a"/>
<circle cx="470" cy="318" r="34" fill="#e3b04b" opacity=".18"/><path d="M458 352l8-44h28l8 44z" fill="#f6d58a"/>
<rect x="915" y="330" width="180" height="76" rx="14" fill="#d4a24a"/><rect x="905" y="362" width="200" height="48" rx="12" fill="#c2903a"/><rect x="893" y="345" width="28" height="68" rx="12" fill="#d4a24a"/><rect x="1089" y="345" width="28" height="68" rx="12" fill="#d4a24a"/>
<rect x="940" y="368" width="64" height="38" rx="8" fill="#ecc98a"/><rect x="1010" y="368" width="64" height="38" rx="8" fill="#ecc98a"/>
<rect x="915" y="410" width="10" height="22" fill="#38291a"/><rect x="1085" y="410" width="10" height="22" fill="#38291a"/>
<rect x="1115" y="115" width="95" height="300" rx="4" fill="#7a5530" stroke="#5a3d20" stroke-width="3"/><rect x="1108" y="105" width="109" height="16" rx="3" fill="#8f6538"/>
<path d="M1162 130v270" stroke="#5a3d20" stroke-width="3"/><circle cx="1154" cy="270" r="4" fill="#e3b04b"/><circle cx="1170" cy="270" r="4" fill="#e3b04b"/>
</svg>`;

let P=[],R=[],S={},FQ=FAQ0,CUR=[],F={sort:'new',min:'',max:''};
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const num=v=>typeof v==='number'?v:parseFloat(String(v==null?'':v).replace(/[^0-9.]/g,''));
const plainMoney=v=>{const n=num(v);return isNaN(n)?String(v==null?'':v):'£'+n.toLocaleString('en-GB',{maximumFractionDigits:2})};
const money=v=>esc(plainMoney(v));
const imgs=p=>Array.isArray(p.images)?p.images.filter(Boolean):(p.images?[p.images]:[]);
const svgI=c=>'<svg viewBox="0 0 64 64" aria-hidden="true">'+(ICON[c]||ICON.Sofas)+'</svg>';
const wa=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
const slug=s=>String(s==null?'':s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
/* Standard sizes. In the admin you only type a price for each size you sell. */
const SIZEDEF={
 Sofas:[['two_seater','2 seater','W160 × D89 × H93 cm'],['three_seater','3 seater','W190 × D89 × H93 cm'],['corner','Corner sofa','230 × 230 cm, D89 cm'],['u_shape','U-shape sofa','W335 × D190 × H90 cm']],
 Beds:[['single','Single','90 × 190 cm'],['small_double','Small double','120 × 190 cm'],['double','Double','135 × 190 cm'],['king','King size','150 × 200 cm'],['super_king','Super king size','180 × 200 cm']]};
SIZEDEF.Mattresses=SIZEDEF.Beds;
const has=v=>v!==undefined&&v!==null&&String(v).trim()!=='';
const hasMat=p=>p.category==='Beds'&&Object.keys(p.prices_mattress||{}).some(k=>has(p.prices_mattress[k]));
/* Discount: if "discount" (%) is set, the entered price is the original price and the sale price is calculated. */
const pr=(p,v,o)=>{const d=num(p.discount);if(d>0&&d<100&&!isNaN(num(v)))return{price:Math.round(num(v)*(100-d)/100),old_price:v};return{price:v,old_price:o}};
const sz=(p,m)=>{
 if(Array.isArray(p.sizes)&&p.sizes.length)return p.sizes.filter(x=>x&&x.name).map(x=>({...x,key:x.name}));
 const d=SIZEDEF[p.category];if(!d)return[];
 const wm=!!m&&p.category==='Beds',src=(wm?p.prices_mattress:p.prices)||{},op=(wm?p.old_prices_mattress:p.old_prices)||{};
 return d.filter(([k])=>has(src[k])).map(([k,n,dm])=>({key:k,name:n,dims:dm,...pr(p,src[k],op[k])}));
};
const bp=p=>{const l0=sz(p,false),L=l0.length?l0:sz(p,true),a=L.filter(x=>!isNaN(num(x.price)));if(a.length){const u=a.filter(x=>!x.sold_out),l=u.length?u:a;const m=l.reduce((x,y)=>num(y.price)<num(x.price)?y:x);return{price:m.price,old:m.old_price,from:a.length>1}}const r=pr(p,p.price,p.old_price);return{price:r.price,old:r.old_price,from:false}};
const onSale=p=>{const b=bp(p);return num(b.old)>num(b.price)&&num(b.price)>=0};
const pct=p=>{const b=bp(p);return Math.round(100-num(b.price)/num(b.old)*100)};
const priceH=p=>{const b=bp(p),f=b.from?'<small>From </small>':'';return onSale(p)?`<s>${money(b.old)}</s><b>${f}${money(b.price)}</b>`:`<b>${f}${money(b.price)}</b>`};
const all=()=>P.map((p,i)=>[p,i]);

function card([p,i]){
 const im=imgs(p);
 return `<a class="card" href="product.html?p=${encodeURIComponent(p.id)}" aria-label="View ${esc(p.title)}">
  <div class="img">${im[0]?`<img src="${esc(im[0])}" alt="${esc(p.title)}" loading="lazy">`:svgI(p.category)}
  ${onSale(p)?`<span class="badge">-${pct(p)}%</span>`:''}${p.new?'<span class="badge n">New</span>':''}</div>
  <div class="bd"><h3>${esc(p.title)}</h3><div class="pr">${priceH(p)}</div><span class="btn">View details</span></div></a>`;
}
const grid=l=>l.length?`<div class="products">${l.map(card).join('')}</div>`:'<p class="empty">No products here yet. Check back soon or message us on WhatsApp.</p>';
const stars=n=>'★'.repeat(Math.round(n))+'☆'.repeat(5-Math.round(n));

function revHTML(){
 if(!R.length)return '';
 const avg=R.reduce((a,r)=>a+(+r.stars||0),0)/R.length;
 return `<section class="alt reveal"><div class="wrap"><h2>What our customers say</h2>
  <div class="rsum"><span class="big">${avg.toFixed(1)}</span><div><div class="stars">${stars(avg)}</div><small>Based on ${R.length} review${R.length>1?'s':''}</small></div></div>
  <div class="rg">${R.slice(0,6).map(r=>`<div class="rv"><div class="stars">${stars(+r.stars||0)}</div><p>${esc(r.text)}</p><small>${esc(r.name)}${r.source?' · '+esc(r.source):''}${r.date?' · '+esc(r.date):''}</small></div>`).join('')}</div></div></section>`;
}
function faqHTML(){
 return `<section class="alt reveal"><div class="wrap narrow"><h2>Frequently asked questions</h2>${FQ.map(f=>`<details><summary>${esc(f.question)}</summary><p>${esc(f.answer)}</p></details>`).join('')}</div></section>`;
}
function chips(cat,cur){
 if(!SUBS[cat])return '';
 return `<div class="chips"><b>Style:</b><a href="${slug(cat)}.html" aria-current="${!cur}">All ${cat.toLowerCase()}</a>${SUBS[cat].map(t=>`<a href="${slug(t)}.html" aria-current="${cur===t}">${t}</a>`).join('')}</div>`;
}

function home(){
 const deals=all().filter(([p])=>onSale(p)).slice(0,6);
 const nw=all().filter(([p])=>p.new);
 const fresh=(nw.length?nw:all().slice(-6)).slice(-6).reverse();
 const hero=S.hero_image?`<div class="hero" style="background-image:url('${esc(S.hero_image)}')">`:`<div class="hero">${SCENE}`;
 const fi=(ic,t,d)=>`<div class="fi"><svg viewBox="0 0 24 24">${ic}</svg><h3>${t}</h3><p>${d}</p></div>`;
 $('#app').innerHTML=`${hero}<div class="wrap"><div class="in"><h1>Furniture for every room, <em>delivered across the UK</em></h1>
  <p>Sofas, beds, mattresses and wardrobes. Message us for prices, sizes and availability and we’ll reply quickly.</p>
  <div><a class="btn btn-gold" href="${wa('Hello Latex Furniture UK, I’d like a quote.')}" target="_blank" rel="noopener">Get a quote on WhatsApp</a>
  <a class="btn btn-line" href="all.html">Shop all products</a></div></div></div></div>
  <div class="trust"><div class="wrap"><div>UK-wide delivery</div><div>Quick replies on WhatsApp</div><div>Open 7:00 am to 12:00 midnight</div></div></div>
  <section class="reveal"><div class="wrap"><h2>Why shop with us</h2><div class="feat">
  ${fi('<circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/><path d="M2 6h11v12H8M13 10h5l3 3v5h-2"/>','Delivered across the UK','We deliver to addresses throughout the UK. Send us your postcode and we’ll confirm the delivery details.')}
  ${fi('<path d="M4 5h16v11H9l-5 4z"/>','Easy to order','Ask questions or order by WhatsApp or phone, from 7:00 am to 12:00 midnight (UK time).')}
  ${fi('<rect x="3" y="3" width="8" height="8"/><rect x="13" y="3" width="8" height="8"/><rect x="3" y="13" width="8" height="8"/><rect x="13" y="13" width="8" height="8"/>','Everything for your home','Sofas, beds, mattresses and wardrobes in a range of styles and sizes, all from one shop.')}
  </div></div></section>
  <section class="alt reveal"><div class="wrap"><h2>Shop by category</h2>
  <div class="tiles">${CATS.map(c=>`<a class="tile" href="${slug(c)}.html">${svgI(c)}<h3>${c}</h3></a>`).join('')}</div>
  <h3 style="margin:28px 0 8px">Shop by style</h3>
  ${Object.keys(SUBS).map(c=>`<div class="chips"><b>${c}:</b>${SUBS[c].map(t=>`<a href="${slug(t)}.html">${t}</a>`).join('')}</div>`).join('')}</div></section>
  ${deals.length?`<section class="reveal"><div class="wrap"><div class="row"><h2>Deals and discounts</h2><a href="deals.html">See all deals</a></div>${grid(deals)}</div></section>`:''}
  ${fresh.length?`<section class="${deals.length?'alt ':''}reveal"><div class="wrap"><div class="row"><h2>New arrivals</h2><a href="all.html">See all products</a></div>${grid(fresh)}</div></section>`:''}
  <section class="reveal"><div class="wrap split"><div><h2>Mattresses for a better night’s sleep</h2><div class="pts">
  <div><h3>Find the right support</h3><p>Tell us how you sleep and we’ll suggest what to look at.</p></div>
  <div><h3>Standard UK sizes</h3><p>Tell us the size you need and we’ll check what we have.</p></div>
  <div><h3>Match it with a bed</h3><p>Choose a mattress and a bed together and get both delivered.</p></div>
  <div><h3>Simple ordering</h3><p>Message us on WhatsApp or call, and we’ll guide you.</p></div></div>
  <a class="btn btn-gold" href="mattresses.html">Shop mattresses</a></div>
  <div class="vis">${S.feature_image?`<img src="${esc(S.feature_image)}" alt="Mattress">`:svgI('Mattresses')}</div></div></section>
  ${revHTML()}${faqHTML()}
  <section class="cta reveal"><div class="wrap"><h2>Ready to order?</h2><p>Message us on WhatsApp with what you’re looking for and your postcode.</p>
  <a class="btn btn-wa" href="${wa('Hello Latex Furniture UK, I’d like to order.')}" target="_blank" rel="noopener">Chat on WhatsApp</a></div></section>`;
}

function listView(title,sub,items,gallery,extra){
 CUR=items;F={sort:'new',min:'',max:''};
 $('#app').innerHTML=`<section><div class="wrap"><h1 class="pt">${title}</h1><p class="lead">${sub}</p>${extra||''}
  <div class="tools"><label>Sort by<select id="so"><option value="new">Newest</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option></select></label>
  <label>Min price £<input id="mn" type="number" min="0" inputmode="numeric"></label><label>Max price £<input id="mx" type="number" min="0" inputmode="numeric"></label><span id="cnt"></span></div>
  <div id="gr"></div></div></section>
  ${gallery?galleryHTML(items):''}${revHTML()}`;
 drawGrid();
}
function drawGrid(){
 let l=CUR.filter(([p])=>{const n=num(bp(p).price);return(F.min===''||isNaN(n)||n>=+F.min)&&(F.max===''||isNaN(n)||n<=+F.max)});
 if(F.sort==='lo')l=l.slice().sort((a,b)=>num(bp(a[0]).price)-num(bp(b[0]).price));
 else if(F.sort==='hi')l=l.slice().sort((a,b)=>num(bp(b[0]).price)-num(bp(a[0]).price));
 else l=l.slice().reverse();
 $('#gr').innerHTML=grid(l);$('#cnt').textContent=l.length+' product'+(l.length===1?'':'s');
}
function galleryHTML(items){
 const g=[];items.forEach(([p])=>imgs(p).forEach(u=>g.push([u,p.id,p.title])));
 return g.length?`<section class="alt reveal"><div class="wrap"><h2>Photo gallery</h2><p class="lead">Tap any photo to see the product.</p><div class="gal">${g.map(([u,id,t])=>`<a href="product.html?p=${encodeURIComponent(id)}" aria-label="${esc(t)}"><img src="${esc(u)}" alt="${esc(t)}" loading="lazy"></a>`).join('')}</div></div></section>`:'';
}
function delivery(){
 $('#app').innerHTML=`<section class="info"><div class="wrap"><h1 class="pt">Delivery across the UK</h1><p class="lead">We deliver to addresses throughout the UK.</p>
  <ul><li>Tell us your postcode when you message and we’ll confirm the delivery time and cost.</li>
  <li>Send us the room size or the bed size you need and we’ll suggest what fits.</li>
  <li>We’re open 7:00 am to 12:00 midnight (UK time). Message us on WhatsApp any time in those hours.</li></ul>
  <p style="margin-top:24px"><a class="btn btn-wa" href="${wa('Hello, I’d like to ask about delivery to my postcode.')}" target="_blank" rel="noopener">Ask about delivery</a></p></div></section>`;
}
function returns(){
 $('#app').innerHTML=`<section class="info"><div class="wrap"><h1 class="pt">Returns and warranty</h1><p class="lead">Terms can differ by product, so we confirm them with you before you order.</p>
  <ul><li>Message us about the item you like and we’ll tell you the returns and warranty details for that product.</li>
  <li>Check your delivery as soon as it arrives and tell us straight away if anything is damaged or not as ordered.</li>
  <li>Send us photos and your order details on WhatsApp and we’ll help put it right.</li>
  <li>This page does not affect your legal rights as a customer in the UK.</li></ul>
  <p style="margin-top:24px"><a class="btn btn-wa" href="${wa('Hello, I’d like to ask about returns and warranty.')}" target="_blank" rel="noopener">Ask about returns</a></p></div></section>`;
}
function contact(){
 $('#app').innerHTML=`<section><div class="wrap contact-grid"><div class="details"><h1 class="pt">Contact us</h1><p class="lead">The fastest way to reach us is WhatsApp.</p>
  <p><strong>WhatsApp and phone</strong><a href="https://wa.me/447405175920" target="_blank" rel="noopener">+44 7405 175920</a></p>
  <p><strong>Email</strong><a href="mailto:Latexfurnitureuk@gmail.com">Latexfurnitureuk@gmail.com</a></p>
  <p><strong>Opening hours</strong>7:00 am to 12:00 midnight (UK time)</p></div>
  <form class="f" id="cf" action="https://formspree.io/f/xdegvwqa" method="POST">
  <div class="hp" aria-hidden="true"><label>Leave this empty<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label></div>
  <div><label class="l" for="name">Your name</label><input id="name" name="name" required autocomplete="name"></div>
  <div><label class="l" for="em">Email or phone</label><input id="em" name="contact" required></div>
  <div><label class="l" for="it">What are you looking for?</label><select id="it" name="item">${CATS.map(c=>`<option>${c}</option>`).join('')}<option>Something else</option></select></div>
  <div><label class="l" for="ms">Message</label><textarea id="ms" name="message" placeholder="Size, colour, postcode..."></textarea></div>
  <button class="btn btn-gold" type="submit">Send enquiry</button></form></div></section>`;
}
function reveal(){
 const els=document.querySelectorAll('.reveal');
 if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
 const io=new IntersectionObserver(en=>en.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.08});
 els.forEach(e=>io.observe(e));
}
function social(){
 const h=SOC.filter(([k])=>S[k]).map(([k,n,svg])=>`<a href="${esc(S[k])}" target="_blank" rel="noopener" aria-label="${n}">${svg}</a>`).join('');
 document.querySelectorAll('.soc').forEach(e=>e.innerHTML=h);
}
function meta(t,d){document.title=t;const m=$('#md');if(m)m.content=d}
const pageUrl=()=>new URLSearchParams(location.search);
function bc(p){const t=p.type&&(SUBS[p.category]||[]).find(x=>slug(x)===slug(p.type));return `<a href="index.html">Home</a> / <a href="${slug(p.category)}.html">${esc(p.category)}</a>${t?` / <a href="${slug(t)}.html">${esc(t)}</a>`:''} / <span>${esc(p.title)}</span>`}
function related(p){
 const same=all().filter(([q])=>q.id!==p.id&&q.category===p.category);
 same.sort((a,b)=>(slug(b[0].type)===slug(p.type))-(slug(a[0].type)===slug(p.type)));
 let l=same.slice(0,6);
 if(l.length<3)l=l.concat(all().filter(([q])=>q.id!==p.id&&q.category!==p.category).slice(0,6-l.length));
 return l.length?`<section class="alt reveal"><div class="wrap"><h2>You may also like</h2>${grid(l)}</div></section>`:'';
}
function renderPage(){
 const D=document.body.dataset,pg=D.page;let key=pg==='home'?'index':pg;
 if(pg==='cat'||pg==='style')key=slug(D.cat);
 if(pg==='cat')listView(D.cat,CATINFO[D.cat],all().filter(([p])=>p.category===D.cat),true,chips(D.cat,''));
 else if(pg==='style')listView(D.style,'Browse our '+D.style.toLowerCase()+' range.',all().filter(([p])=>p.category===D.cat&&slug(p.type)===slug(D.style)),true,chips(D.cat,D.style));
 else if(pg==='all')listView('All products','Everything we have, in one place.',all(),true);
 else if(pg==='deals')listView('Deals and discounts','Products with a reduced price.',all().filter(([p])=>onSale(p)),false);
 else if(pg==='search'){const q=(pageUrl().get('q')||'').trim(),k=q.toLowerCase();$('#q').value=q;
  listView('Search results','Showing results for “'+esc(q)+'”.',all().filter(([p])=>(p.title+' '+p.description+' '+p.category+' '+(p.type||'')).toLowerCase().includes(k)),false);}
 else if(pg==='delivery')delivery();
 else if(pg==='returns')returns();
 else if(pg==='faq')$('#app').innerHTML=faqHTML().replace('alt reveal','reveal');
 else if(pg==='contact')contact();
 else if(pg==='product'){const p=P.find(x=>x.id===pageUrl().get('p'));
  if(p){key=slug(p.category);productPage(p);meta(p.title+' | '+p.category+' | Latex Furniture UK',(p.description||('Buy '+p.title+' with delivery across the UK.')).replace(/\s+/g,' ').slice(0,155))}
  else{$('#app').innerHTML='<section><div class="wrap"><h1 class="pt">Product not found</h1><p class="lead">This product may have been removed. <a href="all.html" style="color:var(--gold2)">See all products</a></p></div></section>'}}
 else home();
 document.querySelectorAll('#menu a').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href').replace('.html','')===key?'page':'false'));
 reveal();
}
let FAB=[
 {name:"Soft matte",colours:["Cream","Sand","Mink","Seal Grey","Silver","Slate","Charcoal","Blue","Plum","Black"]},
 {name:"Plush velvet",colours:["Steel","Silver","Grey","Black","Mustard Gold","Duck egg","Beige","Teal","Sapphire","Maroon","White","Pink","Cream","Brown"]}];
const CH={"light grey":"#c3c7ce","dark grey":"#3b3f46","seal grey":"#8d8f93","charcoal":"#3b3f46","grey":"#8a8f98","silver":"#c0c5cc","steel":"#7b8794","slate":"#4b5360","pewter":"#8f9498","black":"#15171a","white":"#f5f5f2","cream":"#efe6cf","ivory":"#f2ead7","sand":"#cdb893","beige":"#d2b88f","camel":"#b8905a","mink":"#9b8776","truffle":"#8a7a6a","taupe":"#8b7765","brown":"#6b4a2f","chocolate":"#4a2f1f","tan":"#b98a57","mustard gold":"#d4a62a","gold":"#d4a24a","champagne":"#e6d3a8","navy":"#1d2f5c","sapphire":"#1b3f8f","denim":"#3f5d8a","sky":"#7fb2d9","duck egg":"#a9d3d0","royal blue":"#2f62b5","blue":"#2f62b5","teal":"#1f8f95","green":"#2f7a4d","emerald":"#0f7a55","olive":"#6b7a2f","red":"#b3262d","burgundy":"#6e1a2c","maroon":"#6b1428","wine":"#6e1a2c","pink":"#e6a3b4","blush":"#e8c4c0","purple":"#5b3a8a","plum":"#5a2a4a","aubergine":"#3b1f3a","orange":"#d9772b","yellow":"#e3c04a","mustard":"#c9a227"};
const CHK=Object.keys(CH).sort((a,b)=>b.length-a.length);
const hex=n=>{const k=String(n).toLowerCase().trim();if(CH[k])return CH[k];const m=CHK.find(w=>k.includes(w));return m?CH[m]:null};
const fabFor=p=>(p.category==='Sofas'||p.category==='Beds')?FAB:[];
let PR=null,SEL={};
function curPrice(){const s=sz(PR,SEL.mattress).find(x=>x.key===SEL.size);return s?{price:s.price,old:s.old_price}:{price:bp(PR).price,old:bp(PR).old}}
function selLines(){const s=sz(PR,SEL.mattress).find(x=>x.key===SEL.size),c=curPrice();return[PR.title,hasMat(PR)?'Mattress: '+(SEL.mattress?'With mattress':'Without mattress'):'',s?'Size: '+s.name+(s.dims?' ('+s.dims+')':''):'',SEL.side?'Corner side: '+SEL.side:'',SEL.fabric?'Fabric: '+SEL.fabric:'',SEL.colour?'Colour: '+SEL.colour:'',c.price!==undefined&&c.price!==''?'Price: '+plainMoney(c.price):''].filter(Boolean).join('\n')}
function refresh(){
 const L=sz(PR,SEL.mattress);
 if(L.length&&!L.find(x=>x.key===SEL.size))SEL.size=L[0].key;
 const c=curPrice(),sale=num(c.old)>num(c.price);
 const szc=$('#szc');if(szc)szc.innerHTML=L.map(s=>`<button type="button" class="chip" data-sz="${esc(s.key)}" aria-pressed="${s.key===SEL.size}"${s.sold_out?' disabled':''}>${esc(s.name)}${s.dims?`<em>${esc(s.dims)}</em>`:''}<small>${s.sold_out?'Sold out':money(s.price)}</small></button>`).join('');
 const sdw=$('#sdw');if(sdw){const on=SEL.size==='corner';sdw.hidden=!on;if(!on)SEL.side=null;$('#sdc').innerHTML=on?['Left corner','Right corner'].map(v=>`<button type="button" class="chip" data-sd="${v}" aria-pressed="${SEL.side===v}">${v}</button>`).join(''):''}
 $('#mp').innerHTML=(sale?`<s>${money(c.old)}</s>`:'')+money(c.price)+(sale?` <span class="badge" style="position:static;display:inline-block">-${Math.round(100-num(c.price)/num(c.old)*100)}%</span>`:'');
 const a=$('#ocn');if(a)a.textContent=SEL.colour?SEL.fabric+' · '+SEL.colour:'Choose a colour';
 const t=$('#oi');if(t&&t.dataset.auto!=='0')t.value=selLines();
 const e=$('#eb');if(e)e.href=wa('Hello, I’m interested in:\n'+selLines());
}
function productPage(p){
 const im=imgs(p),FB=fabFor(p),hm=hasMat(p),L0=sz(p,false);
 PR=p;SEL={size:null,mattress:hm&&!L0.length,side:null,colour:null,fabric:null};
 const L1=sz(p,SEL.mattress);SEL.size=L1.length?L1[0].key:null;
 const matH=hm?`<div class="opt"><div class="ol">Mattress</div><div class="oc"><button type="button" class="chip" data-mt="0" aria-pressed="${!SEL.mattress}">Without mattress</button><button type="button" class="chip" data-mt="1" aria-pressed="${SEL.mattress}">With mattress</button></div></div>`:'';
 const sizeH=L1.length?`<div class="opt"><div class="ol">Size</div><div class="oc" id="szc"></div></div>`:'';
 const sideH=p.category==='Sofas'?`<div class="opt" id="sdw" hidden><div class="ol">Corner side</div><div class="oc" id="sdc"></div></div>`:'';
 const clH=FB.length?`<div class="opt"><div class="ol">Fabric and colour: <b id="ocn">Choose a colour</b></div>${FB.map(f=>`<div class="fabg"><div class="fn">${esc(f.name)}</div><div class="oc">${f.colours.map(c=>`<button type="button" class="swb" data-fb="${esc(f.name)}" data-cl="${esc(c)}" aria-pressed="false" aria-label="${esc(f.name)}, ${esc(c)}"><span class="sw" style="background:${hex(c)||'#556'}"></span><span>${esc(c)}</span></button>`).join('')}</div></div>`).join('')}</div>`:'';
 $('#app').innerHTML=`<section><div class="wrap"><nav class="bc">${bc(p)}</nav><div class="pm prod"><div class="g"><div class="big" id="big">${im[0]?`<img src="${esc(im[0])}" alt="${esc(p.title)}">`:svgI(p.category)}</div>
  ${im.length>1?`<div class="th">${im.map((u,k)=>`<button type="button" data-u="${esc(u)}" aria-current="${k===0}" aria-label="Photo ${k+1}"><img src="${esc(u)}" alt=""></button>`).join('')}</div>`:''}</div>
  <div class="t"><span class="cat">${esc(p.category)}${p.type?' · '+esc(p.type):''}</span><h1 class="pn">${esc(p.title)}</h1>
  <div class="pr" id="mp"></div><p>${esc(p.description)}</p>${matH}${sizeH}${sideH}${clH}
  <a class="btn btn-wa" id="eb" href="#" target="_blank" rel="noopener">Enquire on WhatsApp</a>
  <button class="btn btn-gold" type="button" id="ob">Order this item</button>
  <form class="f ord" id="of" hidden data-t="${esc(p.title)}">
   <div class="hp" aria-hidden="true"><label>Leave this empty<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label></div>
   <div><label class="l" for="on">Customer name</label><input id="on" name="name" required autocomplete="name"></div>
   <div><label class="l" for="om">Mobile number</label><input id="om" name="mobile" type="tel" inputmode="tel" required autocomplete="tel" placeholder="07..."></div>
   <div><label class="l" for="oa">Address</label><textarea id="oa" name="address" required autocomplete="street-address"></textarea></div>
   <div><label class="l" for="op">Postcode</label><input id="op" name="postcode" required autocomplete="postal-code"></div>
   <div><label class="l" for="oi">Item details</label><textarea id="oi" name="item" data-auto="1" required></textarea></div>
   <p class="err" id="oerr" role="alert"></p>
   <button class="btn btn-gold" type="submit">Place order request</button>
   <small>We use these details only to process your order. After you tap the button, WhatsApp opens with your order ready: tap Send to confirm it with us.</small>
  </form></div></div></div></section>${related(p)}`;
 refresh();
}
document.addEventListener('change',e=>{if(e.target.id==='so'){F.sort=e.target.value;drawGrid()}});
document.addEventListener('input',e=>{if(e.target.id==='oi')e.target.dataset.auto='0';if(e.target.id==='mn'){F.min=e.target.value;drawGrid()}if(e.target.id==='mx'){F.max=e.target.value;drawGrid()}});
document.addEventListener('click',e=>{
 if(e.target.id==='ob'){const f=$('#of');f.hidden=!f.hidden;if(!f.hidden){f.scrollIntoView({block:'nearest'});f.querySelector('input[name=name]').focus()}return}
 const o=e.target.closest('[data-sz],[data-mt],[data-sd],[data-cl]');
 if(o&&!o.disabled){const D=o.dataset;
  if(D.sz!==undefined)SEL.size=D.sz;
  else if(D.sd!==undefined)SEL.side=D.sd;
  else if(D.mt!==undefined){SEL.mattress=D.mt==='1';o.parentNode.querySelectorAll('[aria-pressed]').forEach(x=>x.setAttribute('aria-pressed',x===o))}
  else{SEL.fabric=D.fb;SEL.colour=D.cl;document.querySelectorAll('.swb').forEach(x=>x.setAttribute('aria-pressed',x===o))}
  refresh();return}
 const t=e.target.closest('.th button');if(t){$('#big').innerHTML=`<img src="${t.dataset.u}" alt="">`;document.querySelectorAll('.th button').forEach(x=>x.setAttribute('aria-current',x===t));return}
});
const FORM='https://formspree.io/f/xdegvwqa';
function orderSubmit(f){
 const err=$('#oerr'),need=[],L=sz(PR,SEL.mattress),s0=L.find(x=>x.key===SEL.size);
 if(L.length&&!s0)need.push('a size');
 if(s0&&s0.sold_out)need.push('an available size');
 if(SEL.size==='corner'&&!SEL.side)need.push('left or right corner');
 if($('#ocn')&&!SEL.colour)need.push('a fabric and colour');
 if(need.length){err.textContent='Please choose '+need.join(', ')+' above.';return}
 err.textContent='';
 const fd=new FormData(f),d=Object.fromEntries(fd);
 const msg='New order request\nItem: '+d.item+'\nName: '+d.name+'\nMobile: '+d.mobile+'\nAddress: '+d.address+'\nPostcode: '+d.postcode;
 const url=wa(msg);
 window.open(url,'_blank');
 fd.append('_subject','Order request: '+f.dataset.t);fd.append('product',f.dataset.t);
 if(s0)fd.append('size',s0.name);if(hasMat(PR))fd.append('mattress',SEL.mattress?'With mattress':'Without mattress');
 if(SEL.side)fd.append('corner_side',SEL.side);if(SEL.colour){fd.append('fabric',SEL.fabric);fd.append('colour',SEL.colour)}
 fetch(FORM,{method:'POST',body:fd,headers:{Accept:'application/json'}}).catch(()=>{});
 f.outerHTML='<div class="thanks" role="status"><h3>Almost done</h3><p>WhatsApp should now be open with your order ready. <b>Tap Send</b> in WhatsApp to confirm it with us. We’ll reply to check the details and arrange delivery.</p><p style="margin-top:14px"><a class="btn btn-wa" href="'+url+'" target="_blank" rel="noopener">Open WhatsApp again</a></p></div>';
}
document.addEventListener('submit',e=>{
 const f=e.target;if(f.id==='of'){e.preventDefault();orderSubmit(f);return}
 if(f.id!=='cf')return;e.preventDefault();
 const bt=f.querySelector('button[type=submit]');bt.disabled=true;bt.textContent='Sending...';
 fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(r=>{
  if(!r.ok)throw 0;
  f.outerHTML='<div class="thanks" role="status"><h3>Thank you, we’ve got your message</h3><p>We’ll reply as soon as we can (we’re open 7:00 am to 12:00 midnight, UK time). For a faster answer, message us on WhatsApp.</p><p style="margin-top:14px"><a class="btn btn-wa" href="'+wa('Hello, I just sent an enquiry on your website.')+'" target="_blank" rel="noopener">Chat on WhatsApp</a></p></div>';
 }).catch(()=>{bt.disabled=false;bt.textContent='Send enquiry';alert('Sorry, the message could not be sent. Please message us on WhatsApp or email Latexfurnitureuk@gmail.com.')});
});
const HD=document.querySelector('header');
window.addEventListener('scroll',()=>{const y=window.scrollY;if(!HD)return;if(y>160)HD.classList.add('compact');else if(y<30)HD.classList.remove('compact')},{passive:true});
$('#sf').addEventListener('submit',e=>{e.preventDefault();const q=$('#q').value.trim();if(q)location.href='search.html?q='+encodeURIComponent(q)});
$('#yr').textContent=new Date().getFullYear();

const J=(u,d)=>fetch(u+'?v='+Date.now()).then(r=>r.ok?r.json():d).catch(()=>d);
Promise.all([J('data/products.json',[]),J('data/reviews.json',[]),J('data/settings.json',{}),J('data/faqs.json',[]),J('data/fabrics.json',[]),J('data/sofas.json',[]),J('data/beds.json',[]),J('data/mattresses.json',[]),J('data/wardrobes.json',[])]).then(([p,r,s,f,fa,so,be,ma,wd])=>{
 const A=v=>Array.isArray(v)?v:[],tag=(l,c)=>A(l).filter(x=>x&&x.title).map(x=>({...x,category:c}));
 P=[...(Array.isArray(p)?p:(p.products||[])),...tag(so,'Sofas'),...tag(be,'Beds'),...tag(ma,'Mattresses'),...tag(wd,'Wardrobes')];R=Array.isArray(r)?r:(r.reviews||[]);S=s||{};
 const fv=Array.isArray(fa)?fa.filter(x=>x&&x.name&&Array.isArray(x.colours)&&x.colours.length&&!x.hidden):[];if(fv.length)FAB=fv;
 const fl=Array.isArray(f)?f.filter(x=>x&&x.question&&x.answer):[];if(fl.length)FQ=fl;
 const seen={};P.forEach(p=>{const b=(slug(p.category)+'-'+slug(p.title)).replace(/-$/,'')||'item';let id=b,n=2;while(seen[id])id=b+'-'+(n++);seen[id]=1;p.id=id});
 social();renderPage();
});
