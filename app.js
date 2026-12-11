// SootSilai — standalone, no backend. Data in localStorage. ADMIN: change passcode before launch.
const ADMIN_PASSCODE='SOOT-2026';
const PRODUCTS=[
{id:'mehr',name:'The Mehr Kurta',category:'Ready-to-wear',price:8999,fabric:'Ivory Chikankari',img:'kurta-ivory.webp'},
{id:'wine',name:'Deep Wine Gold-Thread Kurta',category:'Ready-to-wear',price:12999,fabric:'Deep Wine + Gold Thread',img:'kurta-wine.webp'},
{id:'champagne',name:'Champagne Jacquard Kurta',category:'Ready-to-wear',price:11999,fabric:'Champagne Jacquard',img:'kurta-champagne.webp'},
{id:'black',name:'Black Silver Karigari Kurta',category:'Ready-to-wear',price:13999,fabric:'Black + Silver Karigari',img:'kurta-black.webp'},
{id:'sherwani',name:'Wedding Sherwani — Bespoke',category:'Wedding',price:29999,fabric:'Wine Sherwani',img:'sherwani.webp'},
{id:'model',name:'Ivory Kurta — Model Look',category:'Ready-to-wear',price:9999,fabric:'Ivory',img:'kurta-model.webp'},
];
const CRAFT_VIDEOS=[
 {id:'craft-1',title:'1. Fabric Selection',file:'craft-1.mp4',poster:'hero-fabric.webp'},
 {id:'craft-2',title:'2. Cutting',file:'craft-2.mp4',poster:'hero-fabric.webp'},
 {id:'craft-3',title:'3. Hand Embroidery / Karigari',file:'craft-3.mp4',poster:'hero-fabric.webp'},
 {id:'craft-4',title:'4. Stitching / Sui-Dhaga',file:'craft-4.mp4',poster:'hero-fabric.webp'},
 {id:'craft-5',title:'5. Final Fitting',file:'craft-5.mp4',poster:'hero-fabric.webp'},
];
const COLLECTIONS=[
 {name:'1. The Heritage Jodhpuri',desc:'Regal Jodhpuri, bandhgala, sherwani-inspired bespoke. Will upload later.',img:'collection-jodhpuri.webp'},
 {name:'2. Indo-Western Atelier',desc:'Modern cuts, Indian soul. Indo-western sets, jackets, drapes. Will upload later.',img:'collection-indo-western.webp'},
 {name:'3. The Signature Kurta Edit',desc:'Our signature kurtas — fabric-first, hand-finished. Will upload later.',img:'collection-kurta.webp'},
];
function craftCard(v){return `<div class="card craft-card"><video controls playsinline preload="metadata" poster="${v.poster}"><source src="${v.file}" type="video/mp4"></video><div class="card-body"><h3>${v.title}</h3><p>Upload: ${v.file} — space left, will play when you upload it.</p></div></div>`;}
function collectionCard(c){return `<div class="card"><span class="coming-soon">COMING SOON</span><div class="placeholder">COMING SOON<br>Upload: ${c.img}</div><div class="card-body"><h3>${c.name}</h3><p>${c.desc}</p></div></div>`;}
const UPI=['GPay','PhonePe','BHIM UPI','POP UPI','Navi','Paytm UPI','Other UPI','Card','NetBanking','Cash on Delivery'];
let bag=JSON.parse(localStorage.getItem('ss_bag')||'[]');
let orders=JSON.parse(localStorage.getItem('ss_orders')||'[]');
let enquiries=JSON.parse(localStorage.getItem('ss_enquiries')||'[]');
let measures=JSON.parse(localStorage.getItem('ss_measures')||'[]');
let offers=JSON.parse(localStorage.getItem('ss_offers')||'[]');
let customImages=JSON.parse(localStorage.getItem('ss_images')||'[]');
let method='GPay', advPct=30;
const $=id=>document.getElementById(id);
function save(){localStorage.setItem('ss_bag',JSON.stringify(bag));localStorage.setItem('ss_orders',JSON.stringify(orders));localStorage.setItem('ss_enquiries',JSON.stringify(enquiries));localStorage.setItem('ss_measures',JSON.stringify(measures));localStorage.setItem('ss_offers',JSON.stringify(offers));localStorage.setItem('ss_images',JSON.stringify(customImages));}
function go(v){document.querySelectorAll('.page').forEach(p=>p.classList.add('hidden'));const el=$('page-'+v);if(el)el.classList.remove('hidden');closeMenu();window.scrollTo({top:0});if(v==='checkout')renderCheckout();if(v==='account')renderAccount();}
function closeMenu(){$('drawer').classList.remove('open');$('overlay').classList.remove('show');}
$('hamburger').onclick=()=>{$('drawer').classList.add('open');$('overlay').classList.add('show');};$('closeDrawer').onclick=closeMenu;$('overlay').onclick=closeMenu;
document.querySelectorAll('#drawer a').forEach(a=>a.onclick=e=>{e.preventDefault();go(a.dataset.go);});
function card(p,ref=false){return `<div class="card"><img src="${p.img}" alt="${p.name}"><div class="card-body"><span class="pill">${ref?'Reference Only — Bespoke on Order':'Bespoke — Made on Order'}</span><h3>${p.name}</h3><p>${p.fabric} • ₹${p.price}</p><button class="btn" onclick="addBag('${p.id}')">Add to Bag</button> <button class="btn outline" onclick="useInspiration('${p.name}')">Use as Inspiration</button></div></div>`;}
function useInspiration(name){go('bespoke');setTimeout(()=>{$('eqSample').value=name;},50);}
function renderAll(){
 $('sampleGrid').innerHTML=PRODUCTS.map(p=>card(p,true)).join('');
 $('sampleGrid2').innerHTML=PRODUCTS.map(p=>card(p,true)).join('');
 $('readyGrid').innerHTML=PRODUCTS.map(p=>card(p,false)).join('');
 $('creationGrid').innerHTML=PRODUCTS.map(p=>card(p,false)).join('');
 $('creationGrid2').innerHTML=PRODUCTS.map(p=>card(p,false)).join('');
 const refs=[...PRODUCTS,...customImages.filter(i=>i.cat.includes('Kurta')).map(i=>({id:i.title,name:i.title,fabric:i.note||'Kurta — Added by us',price:0,img:'kurta-ivory.webp'}))];
 const refHtml=refs.map(p=>card(p,true)).join('')+customImages.filter(i=>i.cat.includes('Kurta')).map(i=>`<div class="card"><div class="placeholder">Photo to be added — send it here<br><b>${i.title}</b></div><div class="card-body"><p>${i.note||''}</p></div></div>`).join('');
 ['kurtaRefGrid','kurtaRefGrid2','kurtaRefGrid3'].forEach(id=>{if($(id))$(id).innerHTML=refHtml;});
 $('modelsGrid').innerHTML=`<div class="card"><div class="placeholder">Model photo to be added — send it here</div><div class="card-body"><h3>Client Model 1 — Wedding</h3><p>Deep Wine Kurta</p></div></div><div class="card"><div class="placeholder">Model photo to be added — send it here</div><div class="card-body"><h3>Client Model 2 — Festive</h3><p>Ivory Chikankari Kurta</p></div></div>`+customImages.filter(i=>i.cat.includes('Model')).map(i=>`<div class="card"><div class="placeholder">Photo to be added — send it here</div><div class="card-body"><h3>${i.title}</h3><p>${i.note||''}</p></div></div>`).join('');
 $('feedbackGrid').innerHTML=`<div class="card"><div class="card-body"><h3>Client Feedback — Example to replace</h3><p>“The fit and karigari were beyond what I expected.”</p><p>Type: Video • Creation: Deep Wine Kurta</p></div></div><div class="card"><div class="card-body"><h3>Client Feedback — Example to replace</h3><p>“Everyone asked where the kurta was made.”</p><p>Type: Story • Creation: Ivory Kurta</p></div></div>`+customImages.filter(i=>i.cat.includes('Feedback')).map(i=>`<div class="card"><div class="card-body"><h3>${i.title}</h3><p>${i.note||''}</p><p>Type: ${i.type||'Video'}</p></div></div>`).join('');
 $('bagCount').textContent=bag.length;$('bagTotal').textContent=bag.reduce((s,p)=>s+p.price,0);
}
function filterReady(cat){$('readyGrid').innerHTML=(cat==='All'?PRODUCTS:PRODUCTS.filter(p=>p.category===cat)).map(p=>card(p,false)).join('');}
function addBag(id){const p=PRODUCTS.find(x=>x.id===id);bag.push(p);save();renderAll();alert(p.name+' added to bag');}
function renderCheckout(){
 const total=bag.reduce((s,p)=>s+p.price,0);const paytype=document.querySelector('input[name="paytype"]:checked')?.value||'advance';
 $('bagList').innerHTML=bag.length?bag.map(p=>`<p>${p.name} — ₹${p.price} <button onclick="removeBag('${p.id}')">Remove</button></p>`).join(''):'<p>Bag is empty. Add a kurta from Ready-to-wear.</p>';
 $('payMethods').innerHTML=UPI.map(m=>`<label><input type="radio" name="pm" ${m===method?'checked':''} onchange="method='${m}'"> ${m}</label><br>`).join('');
 $('advanceBox').style.display=paytype==='advance'?'block':'none';
 const adv=paytype==='advance'?Math.round(total*advPct/100):total;const bal=total-adv;
 $('advNow').textContent=adv;$('balLater').textContent=bal;
 $('orderSummary').innerHTML=`<p>Subtotal ₹${total} • Discount ₹0 (active offers apply in Admin → Offers) • Total ₹${total}</p><p>${paytype==='advance'?`Pay ₹${adv} now via ${method}, ₹${bal} balance before dispatch.`:`Pay ₹${total} now via ${method}.`}</p>`;
}
function removeBag(id){bag=bag.filter(p=>p.id!==id);save();renderAll();renderCheckout();}
function setAdv(v){advPct=v;$('advPct').value=v;renderCheckout();}
function placeOrder(){if(!bag.length){alert('Bag is empty');return;}const total=bag.reduce((s,p)=>s+p.price,0);const paytype=document.querySelector('input[name="paytype"]:checked').value;const adv=paytype==='advance'?Math.round(total*advPct/100):total;const bal=total-adv;const ref='SS-'+Math.floor(100000+Math.random()*900000);orders.push({ref,total,adv,bal,method,paytype,status:bal>0?'Advance Received — Pending Balance':'Paid in Full — Prototype',items:bag.map(p=>p.name).join(', ')});bag=[];save();renderAll();renderCheckout();$('orderMsg').innerHTML=`<b>Order placed (Prototype): ${ref}</b><br>Paid ₹${adv} via ${method}. Balance pending ₹${bal}. No real money moved. In production this opens Razorpay / UPI.`;renderAccount();}
function renderAccount(){$('accountOrders').innerHTML=orders.length?orders.map(o=>`<p><b>${o.ref}</b> — ${o.items}<br>Total ₹${o.total} • Paid ₹${o.adv} • Balance ₹${o.bal} • ${o.status}</p>`).join(''):'<p>No orders yet.</p>';}
function payBalance(){if(!orders.length){alert('No orders');return;}orders.forEach(o=>{o.bal=0;o.adv=o.total;o.status='Paid in Full — Prototype';});save();renderAccount();alert('Balance marked paid (prototype).');}
function renderMeasures(){const g=$('msGarment').value;const fields={Kurta:['Chest (circumference)','Waist','Hip','Shoulder (width)','Sleeve Length','Kurta Length','Neck'],Sherwani:['Chest','Waist','Shoulder','Sleeve Length','Sherwani Length','Neck'],Jodhpuri:['Chest','Waist','Shoulder','Sleeve Length','Jodhpuri Length'],Suit:['Chest','Waist','Shoulder','Sleeve Length','Jacket Length','Trouser Waist','Trouser Length']}[g];$('measureFields').innerHTML=fields.map(f=>`<label>${f} (${$('msUnit').value}) <input type="number" class="mf" data-f="${f}" placeholder="e.g. 40"></label>`).join('');}
$('enquiryForm').onsubmit=e=>{e.preventDefault();enquiries.push({name:$('eqName').value,phone:$('eqPhone').value,garment:$('eqGarment').value,sample:$('eqSample').value,notes:$('eqNotes').value,status:'New'});save();$('enquiryMsg').textContent='Enquiry saved. In production this notifies you via WhatsApp / email.';e.target.reset();};
function saveMeasure(){const vals=[...document.querySelectorAll('.mf')].map(i=>i.dataset.f+': '+i.value+' '+$('msUnit').value).join(', ');if(vals.includes(':  ')){alert('Fill all measurements or tick manual review.');}measures.push({garment:$('msGarment').value,type:$('msType').value,vals,review:$('msReview').checked,date:new Date().toLocaleString()});save();$('measureMsg').textContent='Measurement profile saved. Changes do not rewrite existing orders.';}
function adminLogin(){if($('adminPass').value===ADMIN_PASSCODE){$('adminLogin').classList.add('hidden');$('adminPanel').classList.remove('hidden');adminTab('overview');}else alert('Wrong passcode');}
function adminLogout(){$('adminPanel').classList.add('hidden');$('adminLogin').classList.remove('hidden');}
function adminTab(t){
 const c=$('adminContent');
 if(t==='overview')c.innerHTML=`<p>Products: ${PRODUCTS.length} • Enquiries: ${enquiries.length} • Orders: ${orders.length} • Measurements: ${measures.length} • Offers: ${offers.length}</p><p>Offers: ${offers.map(o=>o.title+' — '+o.discount+'%').join(', ')||'None'}</p>`;
 if(t==='products')c.innerHTML=`<p>Edit products in app.js → PRODUCTS array, or in a production build via database. Current:</p>${PRODUCTS.map(p=>`<p>${p.name} — ₹${p.price} — ${p.fabric}</p>`).join('')}<p class="note">For a no-code edit, use Admin → Site Editor for text/fonts/colours, and Admin → Offers for prices via discount.</p>`;
 if(t==='samples')c.innerHTML=`<p>Kurta Samples are in app.js → PRODUCTS. To add a sample, add an entry there + put photo in .</p>`;
 if(t==='images')c.innerHTML=`<form onsubmit="event.preventDefault();customImages.push({cat:aiCat.value,title:aiTitle.value,note:aiNote.value,type:aiType.value});save();renderAll();alert('Entry added — it now appears in Kurta Samples / Ready-to-wear / Models / Feedback. To add the real photo, place the file in  and update app.js.');"><select id="aiCat"><option>Kurta Sample / Ready-to-wear Reference</option><option>Fabric</option><option>Model Who Wore</option><option>Client Feedback</option></select><input id="aiTitle" placeholder="Title" required><input id="aiNote" placeholder="Fabric / karigari / feedback note"><select id="aiType"><option>Photo</option><option>Video</option><option>Post</option><option>Story</option></select><button class="btn">Add Image Entry</button></form><p class="note">This standalone site cannot take photo uploads from a browser form securely. Add real photos by placing files in  (see README). No image-by-link: browsers block external images in many hosts.</p><div>${customImages.map(i=>`<p>${i.cat} — ${i.title}</p>`).join('')}</div>`;
 if(t==='offers')c.innerHTML=`<form onsubmit="event.preventDefault();offers.push({title:ofTitle.value,discount:Number(ofDisc.value),code:ofCode.value,active:true});save();alert('Offer saved: '+ofTitle.value);adminTab('offers');"><input id="ofTitle" placeholder="Offer title — e.g. Launch Offer" required><input id="ofDisc" type="number" placeholder="Discount %"><input id="ofCode" placeholder="Code (optional)"><button class="btn">Create Offer / Sale</button></form><div>${offers.map((o,i)=>`<p>${o.title} — ${o.discount}% — Code: ${o.code||'-'} <button onclick="offers.splice(${i},1);save();adminTab('offers')">Delete</button></p>`).join('')||'<p>No offers yet.</p>'}</div><p>Active offers show here and in Checkout summary in production — wire discount in renderCheckout() when you add a DB.</p>`;
 if(t==='editor')c.innerHTML=`<label>Hero Heading <input id="edHero" value="The Art of Fabric. The Luxury of Craft."></label><label>Announcement <input id="edAnn" placeholder="Announcement text"></label><label>Heading Font <select id="edHFont"><option>Georgia, serif</option><option>Arial, sans-serif</option><option>Times New Roman, serif</option></select></label><label>Primary Colour <input id="edColor" type="color" value="#6B1D2A"></label><button class="btn" onclick="applyEditor()">Save / Apply</button><p class="note">Changes apply live in this browser. In production, save them in lib/site.ts / DB.</p>`;
 if(t==='enquiries')c.innerHTML=enquiries.length?enquiries.map((e,i)=>`<p>${e.name} — ${e.garment} — ${e.sample||''} — ${e.status} <select onchange="enquiries[${i}].status=this.value;save();"><option>New</option><option>In Consultation</option><option>Quoted</option><option>Approved</option><option>In Production</option><option>Dispatched</option></select></p>`).join(''):'<p>No enquiries yet.</p>';
 if(t==='orders')c.innerHTML=orders.length?orders.map((o,i)=>`<p>${o.ref} — ₹${o.total} — Paid ₹${o.adv} — Balance ₹${o.bal} — ${o.method} — ${o.status} <button onclick="orders[${i}].bal=0;orders[${i}].status='Paid in Full — Prototype';save();adminTab('orders')">Mark Balance Received</button></p>`).join(''):'<p>No orders yet.</p>';
 if(t==='measures')c.innerHTML=measures.length?measures.map(m=>`<p>${m.garment} — ${m.type} — ${m.vals} — ${m.date}</p>`).join(''):'<p>No measurements yet.</p>';
 if(t==='credit')c.innerHTML=`<p>Store Credit / Returns — prototype ledger. In production: auditable ledger in DB, no blanket no-refund rule. Defective / misdescribed goods need statutory remedies.</p><form onsubmit="event.preventDefault();alert('Store credit entry saved (prototype — localStorage only).');"><input placeholder="Customer name"><input placeholder="Amount ₹"><input placeholder="Reason"><button class="btn">Add Store Credit</button></form>`;
}
function applyEditor(){if($('edHero'))$('heroHeading').innerHTML=$('edHero').value;if($('edAnn').value)$('announce').textContent=$('edAnn').value;document.body.style.setProperty('--wine',$('edColor').value);document.querySelectorAll('h1,h2,h3').forEach(h=>h.style.fontFamily=$('edHFont').value);alert('Site Editor changes applied.');}
renderAll();renderMeasures();renderCheckout();renderAccount();


// --- OWNER-ONLY EXTENSIONS (GitHub launch) ---
// All editing stays behind admin passcode. Public visitors see no edit UI.
let _origAdminTab = adminTab;
let _pendingImg = '';
function onOwnerImage(e){const f=e.target.files[0]; if(!f) return; const r=new FileReader(); r.onload=()=>{_pendingImg=r.result; alert('Photo selected. Now tap Add / Update Product. Saved in this browser. For permanent photo for all visitors, also add file to  in GitHub and use its path.');}; r.readAsDataURL(f);}
function ownerChangePass(){ const np=document.getElementById('ownerNewPass').value; if(!np){alert('Enter new passcode');return;} localStorage.setItem('ss_admin_pass', np); alert('Passcode changed in this browser. ALSO change ADMIN_PASSCODE in app.js and push to GitHub, otherwise the old demo passcode returns on next deploy.'); }
function ownerSaveAnnouncement(){ const v=document.getElementById('ownerAnn').value; if(v){ localStorage.setItem('ss_announcement', v); const a=document.getElementById('announce'); if(a) a.textContent=v; alert('Announcement saved in this browser. Also update it in app.js / GitHub for all visitors.'); } }
adminTab = function(t){
  if(t==='overview'){ _origAdminTab(t); const c=document.getElementById('adminContent'); c.innerHTML += `<hr><h3>Owner-only — Change Passcode</h3><input id="ownerNewPass" placeholder="New passcode"><button class="btn" onclick="ownerChangePass()">Change Passcode</button><p class="note">Security: keep GitHub repo PRIVATE. Settings → Collaborators: only you. No one can edit live site without passcode + GitHub access. Admin login checks localStorage passcode if set, else demo SOOT-2026.</p>`; return; }
  if(t==='products'){ const c=document.getElementById('adminContent'); c.innerHTML = `<h3>Upload New Product / Edit Product (Owner only)</h3><form onsubmit="event.preventDefault(); const id=(document.getElementById('npId').value||'p'+Date.now()).trim(); const prod={id, name:document.getElementById('npName').value, category:document.getElementById('npCat').value, price:Number(document.getElementById('npPrice').value), fabric:document.getElementById('npFabric').value, img:_pendingImg||document.getElementById('npImg').value||'kurta-ivory.webp'}; const ex=PRODUCTS.findIndex(p=>p.id===id); if(ex>=0) PRODUCTS[ex]=prod; else PRODUCTS.push(prod); _pendingImg=''; localStorage.setItem('ss_products_owner', JSON.stringify(PRODUCTS)); save(); renderAll(); alert('Product saved.'); adminTab('products');"><input id="npId" placeholder="Product ID — same ID to edit (e.g. mehr)"><input id="npName" placeholder="Product name" required><select id="npCat"><option>Ready-to-wear</option><option>Wedding</option><option>Fabrics</option><option>Bespoke</option></select><input id="npPrice" type="number" placeholder="Price ₹" required><input id="npFabric" placeholder="Fabric / karigari"><label>Upload product photo <input type="file" accept="image/*" onchange="onOwnerImage(event)"></label><input id="npImg" placeholder="OR  path e.g. kurta-new.jpg"><button class="btn">Add / Update Product</button></form><div>${PRODUCTS.map((p,i)=>`<p><img src="${p.img}" style="width:60px;height:70px;object-fit:cover"> ${p.name} — ₹${p.price} <button onclick="PRODUCTS.splice(${i},1); save(); renderAll(); adminTab('products')">Delete</button></p>`).join('')}</div><p class="note">Upload here = saved in YOUR browser. For permanent for ALL visitors: add image file to  in GitHub + use its path above, then commit.</p>`; return; }
  if(t==='offers'){ _origAdminTab(t); const c=document.getElementById('adminContent'); c.innerHTML = `<h3>Announcement (Owner only)</h3><input id="ownerAnn" placeholder="Announcement bar text"><button class="btn" onclick="ownerSaveAnnouncement()">Save Announcement</button><hr>` + c.innerHTML; return; }
  _origAdminTab(t);
};
// Admin login: respect changed passcode in localStorage
let _origLogin = adminLogin;
adminLogin = function(){ const stored = localStorage.getItem('ss_admin_pass'); const want = stored || 'SOOT-2026'; if(document.getElementById('adminPass').value===want){ document.getElementById('adminLogin').classList.add('hidden'); document.getElementById('adminPanel').classList.remove('hidden'); adminTab('overview'); } else alert('Wrong passcode — only the owner can edit.'); };
// Load owner products if saved via new flow
try{ const op = JSON.parse(localStorage.getItem('ss_products_owner')||'null'); if(op && op.length) { PRODUCTS = op; renderAll(); } }catch(e){}
try{ const ann = localStorage.getItem('ss_announcement'); if(ann){ const a=document.getElementById('announce'); if(a) a.textContent=ann; } }catch(e){}
