'use strict';
const el = s=>document.querySelector(s);
const icon=n=>'<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+paths[n]+'</svg>';
document.querySelectorAll('[data-icon]').forEach(e=>e.outerHTML=icon(e.dataset.icon));
const esc=s=>String(s).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const key='layover.dali.v1';
const seed=()=>[
 {id:7,kind:0,size:'M',width:54,wash:'Yesterday',note:'Small mark on the right cuff',limit:'20:00',plan:'Donate to a local partner',state:'ready'},
 {id:8,kind:1,size:'L',width:58,wash:'Today',note:'Soft collar, lightly faded elbows',limit:'19:00',plan:'Return to owner',state:'ready'},
 {id:9,kind:2,size:'S',width:50,wash:'Two days ago',note:'Light pilling near the zip',limit:'20:00',plan:'Return to owner',state:'ready'}
];
let stock=seed(), filter='All sizes', timer;
try{const saved=JSON.parse(localStorage.getItem(key));if(Array.isArray(saved)&&saved.length)stock=saved}catch{}
const names=['Rain jacket','Denim jacket','Fleece jacket'];
const times=['17:30','18:00','18:30'];
const states={pending:'Awaiting drop-off',ready:'On the rail',booked:'Reserved',taken:'Collected',worn:'Worn again',unused:'Not worn yet',returned:'Return to owner',donation:'Ready for partner',cancelled:'Offer cancelled'};
const tag=a=>'DALI '+String(a.id).padStart(2,'0');
const art=a=>'<span aria-hidden="true" class="jacket" style="--pos:'+a.kind*50+'%"></span>';
const itemName=a=>names[a.kind];
const info=(k,v,custom=false)=>'<div class="ticketrow"><span>'+k+'</span><b'+(custom?' data-user':'')+'>'+esc(v)+'</b></div>';
const action=(g,id='')=>'data-go="'+g+'" data-id="'+id+'"';
const btn=(text,g,id='',secondary=false)=>'<button type="button" class="btn '+(secondary?'outline':'primary')+'" '+action(g,id)+'>'+text+'</button>';
const submit=label=>'<button type="submit" class="btn primary">'+label+icon('arrow-right')+'</button>';
const modal=el('#panel');
function menu(on){el('#navigation').classList.toggle('open',on);el('#menu').setAttribute('aria-expanded',on)}
el('#menu').onclick=()=>menu(!el('#navigation').classList.contains('open'));
el('header').onclick=e=>{if(e.target.closest('nav')||e.target.closest('a'))menu(false)};
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
function save(){try{localStorage.setItem(key,JSON.stringify(stock))}catch{message('Changes will last for this visit only.')}render()}
function message(m){el('#notice').textContent=m;translate(el('#notice'));clearTimeout(timer);timer=setTimeout(()=>{el('#notice').textContent=''},3600)}
const stops=[
 ['11:30','Leave a jacket','A remote worker is packing for a warmer city. The rain jacket still fits, but the cabin bag is full.'],
 ['12:00','At the hostel desk','The host checks the cuffs and last wash, attaches tag DALI 07 and agrees to hold the jacket until 20:00.'],
 ['15:00','Reserve a fitting time','Another traveller spots the jacket between meetings and books a fitting for after work.'],
 ['18:00','Try it on','The traveller shows a pickup code, tries the jacket over a jumper and decides to take it.'],
 ['+1','One day later','A quick check-in asks if the jacket was worn. Only the new wearer can confirm that.']
];
let savedOnly=false,measure=54;
el('#saved').onclick=()=>{savedOnly=!savedOnly;render()};
function render(){
 const list=stock.filter(a=>a.state==='ready'&&(filter==='All sizes'||a.size===filter)&&(!savedOnly||a.saved));
 const count=stock.filter(a=>a.state==='booked'||a.state==='pending').length;
 el('#count').hidden=!count;el('#count').textContent=count;
 el('#filters').innerHTML=['All sizes','S','M','L','XL'].map(v=>'<button data-size="'+v+'" aria-pressed="'+(v===filter)+'">'+v+'</button>').join('');
 el('#saved').setAttribute('aria-pressed',savedOnly);
 const n=list.length;
 el('#inventory').textContent=n+(savedOnly?' saved jacket':' jacket')+(n===1?'':'s')+(savedOnly?'':' available');
 el('#items').innerHTML=list.map(a=>'<div class="item"><button class="product" '+action('detail',a.id)+'><span class="photo">'+art(a)+'<em>Size '+a.size+'</em></span><span class="row"><b>'+itemName(a)+'</b>'+icon('arrow-up-right')+'</span><small>'+a.width+' cm chest width &nbsp; · &nbsp; Available until '+a.limit+'</small></button><button class="save" '+action('save',a.id)+' aria-pressed="'+!!a.saved+'" aria-label="'+(a.saved?'Remove from saved':'Save jacket')+'">'+icon('heart')+'</button></div>').join('')||'<div class="empty"><h3>No jackets in this view</h3><p>Try another size or check your passes.</p><div class="actions">'+btn('Show all jackets','browse')+btn('My passes','passes','',true)+'</div></div>';
 translate(el('#rail'));
}
function show(title,body,back='',id='',form){
 el('#panelBody').innerHTML='<div class="top"><button type="button" '+action(back||'close',id)+' aria-label="'+(back?'Back':'Close panel')+'">'+icon(back?'arrow-left':'x')+'</button><span>Layover &nbsp; / &nbsp; Dali</span><button type="button" class="lang" data-lang>中文</button>'+(back?'<button type="button" data-go="close" aria-label="Close panel">'+icon('x')+'</button>':'<span style="width:35px"></span>')+'</div><h2 tabindex="-1" id="dialogTitle">'+title+'</h2>'+body+'<p id="error" role="alert"></p>';
 translate(modal);if(!modal.open)modal.showModal();modal.scrollTop=0;el('#dialogTitle').focus({preventScroll:true});
 const f=modal.querySelector('form');if(f&&form)f.onsubmit=e=>{e.preventDefault();form(Object.fromEntries(new FormData(f)))};
}
function single(a,go){return '<button class="rack-button" '+action(go,a.id)+'>'+art(a)+'<span><b>'+itemName(a)+' · '+a.size+'</b><small>'+tag(a)+' · '+states[a.state]+'</small></span>'+icon('chevron-right')+'</button>'}
function options(label,name,values){return '<label>'+label+'<select required name="'+name+'">'+values.map(v=>'<option value="'+esc(v)+'">'+v+'</option>').join('')+'</select></label>'}
function offer(){
 if(stock.filter(a=>a.state==='pending'||a.state==='ready'||a.state==='booked').length>=5)return show('The rail is full','<p>There are five hangers at this desk. Check back after a pickup or take the jacket with you.</p>'+btn('My passes','passes'));
 show('Pass on a jacket','<p class="muted">Old Town Hostel · Drop it off before noon. Please bring a clean, dry jacket. Choose the closest style. Photos are illustrative.</p><form>'+options('Jacket style','kind',names)+'<div class="pair">'+options('Label size','size',['M','S','L','XL'])+'<label>Chest width (cm)<input type="number" name="width" value="54" required min="20" max="110"></label></div><label>Visible wear<input required name="note" maxlength="75" placeholder="Small mark on cuff, or none"></label>'+options('Last washed','wash',['Today','Yesterday','Two days ago','Within the last week'])+options('Keep at the desk until','limit',['20:00','19:00'])+options('If nobody collects it','plan',['Return to owner','Donate to a local partner'])+'<label class="tick"><input type="checkbox" required>I agree to this deadline and the plan above.</label>'+submit('Create drop-off pass')+'</form>','',null,d=>{
  if(!d.note.trim()){el('#error').textContent=tr('Describe any wear or enter “none”.');return}
  const a={...d,id:Math.max(...stock.map(x=>x.id))+1,kind:names.indexOf(d.kind),state:'pending',owner:true};stock.push(a);save();go('pass',a.id);
 });
}
function pass(a){
 const row=info('Jacket',itemName(a)+' · '+a.size)+info('Hostel','Old Town Hostel')+info('Hold until',a.limit);
 const stub=(title,code,sub)=>'<div class="stub">'+title+'<strong>'+code+'</strong><p>'+sub+'</p></div>';
 let body=stub(states[a.state],tag(a),'Dali Old Town')+row,links='';
 if(a.state==='booked'){
  body=stub('Show this code at the desk',a.code,tag(a)+' · Today at '+a.time)+row;
  links=btn('Try it on at the desk','fit',a.id)+btn('Change time','detail',a.id,true)+btn('Cancel reservation','cancel',a.id,true);
 }else if(a.state==='pending'){
  links='<p>Bring your jacket to reception before checkout. Staff will match the tag and check its condition.</p>'+info('After the deadline',a.plan)+btn('Open host check-in','staff',a.id)+btn('Cancel offer','withdraw',a.id,true);
 }else if(a.state==='taken'||a.state==='unused'){
  links='<p>Come back after your first day with the jacket.</p>'+btn('Did you wear it?','feedback',a.id);
 }else if(a.state==='ready'){
  links='<p>The jacket is on the rail. A guest can now book a fitting.</p>'+btn('View listing','detail',a.id);
 }else if(a.state==='worn'){links='<p>Thanks for telling us. This jacket has been worn again.</p>'}
 show(a.state==='booked'?'Pickup pass':'Garment pass',body+links,'passes');
}
function go(g,id){
 const a=stock.find(x=>x.id===Number(id));
 switch(g){
 case 'compare':return show('Compare chest widths','<p>Zip up a jacket that fits you. Lay it flat and measure from armpit to armpit.</p><form><label>Your jacket (cm)<input type="number" min="20" max="110" name="measurement" value="'+measure+'" required></label>'+submit('Compare jackets')+'</form>','',null,d=>{measure=+d.measurement;go('rank')});
 case 'rank':{
  const open=stock.filter(x=>x.state==='ready').sort((a,b)=>Math.abs(a.width-measure)-Math.abs(b.width-measure));
  return show('Closest widths first',info('Your jacket (cm)',measure)+(open.map(x=>{
    const diff=x.width-measure;
    return '<button class="rack-button" '+action('detail',x.id)+'>'+art(x)+'<span><b>'+itemName(x)+' · '+x.size+' · '+x.width+' cm</b><small>'+(diff===0?'Same width':Math.abs(diff)+' cm '+(diff>0?'wider':'narrower'))+'</small></span>'+icon('chevron-right')+'</button>';
  }).join('')||'<p>No jackets available right now.</p>')+'<p class="muted">Measurements are flat widths. Allow room for layers and try on before taking a jacket.</p>'+btn('Measure again','compare','',true),'compare')
 }
 case 'journey':{
   const step=Number(id)||0;
   const [at,label,desc]=stops[step];
   return show('One jacket, two travellers','<div class="story"><b>'+at+'</b>'+art(stock[0])+'<em>DALI 07</em></div><div class="steps">'+stops.map((_,i)=>'<span class="'+(i<=step?'on':'')+'"></span>').join('')+'</div><h3>'+label+'</h3><p>'+desc+'</p>'+(step===4?btn('Check the rail','browse'):btn('Next stop','journey',step+1))+(step?btn('Previous stop','journey',step-1,true):''))
 }
 case 'save':{
   if(!a)return;
   a.saved=!a.saved;save();
   (el('.save[data-id="'+a.id+'"]')||el('#saved')).focus({preventScroll:true});return;
 }
 case 'close':modal.close();return;
 case 'desk':return show('Old Town Hostel','<p>Look for the yellow hangtag by the café entrance. The mirror and pickup rail are beside reception.</p>'+info('Location','Dali Old Town')+info('Front desk','08:00 – 20:00')+info('Drop-off','Before 12:00')+info('Open hangers',Math.max(0,5-stock.filter(x=>['pending','ready','booked'].includes(x.state)).length))+'<p class="muted">This is a simulated hostel for the design prototype.</p>'+btn('Pass on a jacket','offer')+btn('Browse jackets','browse','',true));
 case 'browse':filter='All sizes';savedOnly=false;render();modal.close();location.hash='rail';el('#rail').scrollIntoView();return;
 case 'offer':return offer();
 case 'passes':{
  const active=stock.filter(x=>x.owner||['booked','taken','worn','unused'].includes(x.state));
  return show('My passes',active.reverse().map(x=>single(x,'pass')).join('')||'<p>Your drop-off and pickup passes will appear here.</p>'+btn('Browse jackets','browse')+btn('Pass one on','offer','',true));
 }
 case 'pass':return pass(a);
 case 'detail':{
  if(!['ready','booked'].includes(a.state))return pass(a);
  return show(itemName(a),'<div class="photo">'+art(a)+'</div><p class="muted">'+tag(a)+' · Old Town Hostel · Free</p>'+info('Size / chest width',a.size+' / '+a.width+' cm')+info('Last washed',a.wash)+info('Condition',a.note,a.owner)+'<form><fieldset><legend>Try it on today · 30 minutes</legend><div class="slot">'+times.map(t=>'<label><input type="radio" name="time" value="'+t+'" '+(t===(a.time||'18:00')?'checked':'')+'>'+t+'</label>').join('')+'</div></fieldset>'+submit(a.state==='ready'?'Reserve a fitting':'Update reservation')+'</form>',a.state==='ready'?'':'pass',a.id,d=>{
    a.state='booked';a.time=d.time;a.code=a.code||String(4826+(a.id-7)*137).slice(-4);save();pass(a);
  });
 }
 case 'cancel':return show('Release this jacket?','<p>Another traveller can reserve it as soon as you cancel.</p>'+btn('Release jacket','release',id)+btn('Keep reservation','pass',id,true),'pass',id);
 case 'release':if(a.state==='booked'){a.state='ready';delete a.time;delete a.code;filter='All sizes';savedOnly=false;save()}modal.close();message('The jacket is available again.');return;
 case 'withdraw':if(a.state==='pending'){a.state='cancelled';save()}modal.close();message('Offer cancelled.');return;
 case 'fit':return show('How does it fit?','<div class="photo">'+art(a)+'</div><p>Show code <b>'+a.code+'</b> to staff and check the cuffs, zip and fit. Confirm only if you take the jacket.</p>'+btn('I took the jacket','take',id)+btn('It doesn’t fit · Release','release',id,true),'pass',id);
 case 'take':if(a.state==='booked'){a.state='taken';save()}return show('Pickup confirmed','<p>The desk can now reuse hanger '+tag(a)+'. After a day, let us know whether you wore the jacket.</p>'+btn('Preview next-day check-in','feedback',id)+btn('Done','close','',true));
 case 'feedback':return show('Did you wear it?','<p>One day after pickup · '+tag(a)+'</p>'+btn('Yes, I wore it','worn',id)+btn('Not yet','why',id,true),'pass',id);
 case 'why':return show('What got in the way?','<form>'+options('Choose a reason','why',['Too warm','Fit felt wrong','Needed washing','No occasion yet','Other'])+submit('Save feedback')+'</form>','feedback',id,d=>{a.reason=d.why;a.state='unused';save();modal.close();message('Thanks. You can update your pass later.')});
 case 'worn':a.state='worn';save();return pass(a);
 case 'host':return show('Host desk','<p class="muted">Staff simulation · Old Town Hostel. Manage the five hangers on this device.</p>'+stock.filter(x=>!['cancelled','taken','worn','unused'].includes(x.state)).map(x=>single(x,'staff')).join('')+btn('Add a drop-off','offer','',true));
 case 'staff':{
  let body=info(tag(a),states[a.state])+info('Condition',a.note,a.owner)+info('Washed',a.wash)+info('Deadline',a.limit)+info('Fallback',a.plan);
  if(a.state==='pending')body+='<p>Check the owner’s consent, attach the tag and hang the jacket on the rail.</p>'+btn('Accept drop-off','accept',id)+btn('Decline item','withdraw',id,true);
  if(a.state==='booked')body+='<form><label>Guest pickup code<input name="code" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required placeholder="4 digits"></label>'+submit('Check code')+'</form>'+btn('Missed slot · Release','release',id,true);
  if(a.state==='ready')body+=btn('Preview deadline','deadline',id);
  return show('Desk record',body,'host',id,d=>{if(d.code!==a.code){el('#error').textContent=tr('Code doesn’t match this tag.');return}go('fit',id)});
 }
 case 'accept':if(a.state==='pending'){a.state='ready';filter='All sizes';savedOnly=false;save()}return pass(a);
 case 'deadline':return show('After '+a.limit,info('Agreed plan',a.plan)+'<p>Remove the listing. Only transfer the jacket after the owner agrees and a partner confirms they can collect it.</p>'+btn(a.plan==='Return to owner'?'Set aside for return':'Confirm partner acceptance','end',id)+btn('Keep on the rail','host','',true),'staff',id);
 case 'end':if(a.state==='ready'){a.state=a.plan==='Return to owner'?'returned':'donation';save()}return go('host');
 case 'reset':return show('Start the demo over?','<p>This clears the demo offers, reservations, saved items and feedback on this device.</p>'+btn('Reset demo','clear')+btn('Keep my passes','close','',true));
 case 'clear':stock=seed();filter='All sizes';savedOnly=false;save();modal.close();message('The demo is ready.');return;
 }
}
const views=[['Entrance','entrance','Arrive with your luggage and follow the hanger to reception.'],['Try-on rail','rail','Check the tag, compare sizes and try the jacket on inside.'],['Café and workspace','venue','The left path leads to coffee. The right leads to desks for remote work.']];
function view(i){el('#views').innerHTML=views.map(([label],j)=>'<button data-view="'+j+'" aria-pressed="'+(i===j)+'">'+label+icon('arrow-right')+'</button>').join('');el('#venue').src='./assets/'+views[i][1]+'.png';el('#caption').textContent=views[i][2];translate(el("#popup"))}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.go)go(b.dataset.go,b.dataset.id);
 if(b.dataset.size){filter=b.dataset.size;render();el('[data-size="'+filter+'"]').focus({preventScroll:true})}
 if(b.dataset.view){view(Number(b.dataset.view));el('[data-view="'+b.dataset.view+'"]').focus({preventScroll:true})}
});
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
render();view(0);applyLanguage();

