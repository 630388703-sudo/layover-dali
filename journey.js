'use strict';
// The example trip never reserves an item or changes the guest’s saved passes.
const itinerary=(()=>{
 const pack=['11:30',0,'Leave a jacket','A remote worker is packing for a warmer city. The rain jacket still fits, but the cabin bag is full.'];
 const desk=['12:00',2,'At the hostel desk','The host checks the cuffs and last wash, attaches tag DALI 07 and agrees to hold the jacket until 20:00.'];
 const book=['15:00',1,'Reserve a fitting time','Another traveller spots the jacket between meetings and books a fitting for after work.'];
 const fit=['18:00',5,'Try it on','At the desk, the traveller shows code 4826. The host finds tag 07. The jacket fits over a jumper, so the traveller takes it.'];
 const stories=[
  ['Worn again',pack,desk,book,fit,['Next day',4,'Out in the rain','On the walk to a café, the new owner wears the jacket. They open their pass and tap “Yes, I wore it.”']],
  ['Wrong fit',pack,desk,book,['18:00',5,'Too tight at the shoulders','The sleeves are long enough, but the jacket pulls across the back. The traveller decides to leave it.'],['18:10',3,'Back on the rail','The guest releases the booking. Another traveller can reserve a fitting before the 20:00 deadline.']],
  ['Missed fitting',pack,desk,book,['18:00',6,'A meeting runs late','The traveller can still change the time in My passes or cancel so someone else gets the slot.'],['18:30',3,'The slot ends','The guest missed the 30-minute fitting. Staff release the reservation and the old code stops working.']],
  ['Unclaimed',pack,desk,['15:00',3,'Still on the rail','Nobody has reserved the jacket. The owner’s instructions stay with tag 07.'],['19:00',6,'An hour to go','The host checks the agreed deadline. A donation needs permission from the owner and a partner who can take the jacket.'],['20:00',7,'Closing time','The listing closes. Staff follow the agreed plan, either holding the jacket for its owner or handing it to a confirmed partner.']],
  ['No reply',pack,desk,book,fit,['Next day',6,'Did it get worn?','The guest hasn’t answered. The pass shows a pickup, but wear stays unconfirmed. They can still reply later.']]
 ];
 const play=el('#playTrip'), stopsEl=el('#stations'), endings=el('#endings'), next=el('#nextStop'), prev=el('#prevStop');
 let branch=0, index=0, timerId;
 const paintPlay=()=>{
  const playing=!!timerId;
  play.setAttribute('aria-pressed',playing);
  play.innerHTML='<span aria-hidden="true"></span>'+(playing?'Pause route':'Play route');
  translate(play);
 };
 function pause(){
  clearInterval(timerId);timerId=null;paintPlay();
 }
 function draw(){
  const trip=stories[branch].slice(1);
  Array.from(endings.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===branch));
  trip.forEach(([at,artIndex,title],i)=>{
    const station=stopsEl.children[i];
    station.classList.toggle('visited',i<index);
    station.setAttribute('aria-pressed',i===index);
    station.innerHTML='<span class="scene"><span class="spot spot-'+artIndex+'"></span></span><span class="at">'+at+'</span><span class="sr">'+title+'</span>';
  });
  el('.travelled').style.strokeDashoffset=100-index*25;
  const [at,,title,desc]=trip[index];
  el('#chapter').innerHTML='<div class="reveal"><div class="chapter-meta"><span>'+at+'</span> · <span>'+stories[branch][0]+'</span></div><h3>'+title+'</h3><p>'+desc+'</p></div>';
  next.innerHTML=icon(index===4?'refresh-cw':'arrow-right');
  next.setAttribute('aria-label',index===4?'Replay route':'Next stop');
  sourceAttrs.delete(next);
  prev.disabled=index===0;
  translate(el('#trip'));
 }
 function move(to){pause();index=to;draw()}
 function playTrip(){
  if(index===4){index=0;draw()}
  timerId=setInterval(()=>{
   if(document.hidden||modal.open){pause();return}
   index++;draw();if(index===4)pause();
  },4600);
  paintPlay();
 }
 play.onclick=()=>timerId?pause():playTrip();
 endings.innerHTML=stories.map(([name])=>'<button>'+name+'</button>').join('');
 Array.from(endings.children).forEach((b,i)=>b.onclick=()=>{
  branch=i;move(i===0?0:4);
 });
 for(let i=0;i<5;i++){
  const b=document.createElement('button');b.onclick=()=>move(i);stopsEl.append(b);
 }
 prev.onclick=()=>move(Math.max(index-1,0));
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&timerId)pause()});
 if('IntersectionObserver' in window){
  new IntersectionObserver(entries=>{if(!entries[0].isIntersecting&&timerId)pause()}).observe(el('#trip'));
 }
 paintPlay();draw();
 return {advance:()=>move((index+1)%5),reset:()=>{branch=0;move(0)}};
})();

const packingChecks=new Set();
function packingList(){
 const tasks=[
  'Empty the pockets and remove personal items.',
  'Check the zip and cuffs. Note any marks or tears.',
  'Bring it clean and dry. Remember the last wash date.',
  'Measure the chest width with the jacket flat.',
  'Choose a deadline and a plan if nobody collects it.'
 ];
 show('Packing checklist','<p>Before you take a jacket to the front desk</p><div class="pack-progress"><progress max="5" value="0"></progress><b aria-live="polite"></b></div>'+
 tasks.map((task,i)=>'<label class="tick packing-task"><input type="checkbox" '+(packingChecks.has(i)?'checked':'')+'><span>'+task+'</span></label>').join('')+
 btn('Pass one on','offer')+btn('Done','close','',true));
 function count(){
  el('.pack-progress progress').value=packingChecks.size;
  el('.pack-progress b').textContent=packingChecks.size+' / 5';
 }
 count();
 document.querySelectorAll('.packing-task input').forEach((input,i)=>input.onchange=()=>{
  if(input.checked)packingChecks.add(i);else packingChecks.delete(i);
  count();
 });
}

// Condensed, anonymous interview themes. No personal information is stored.
const notes=[
 ['Time','clock-3','No time to list a coat','One traveller wanted to hand a coat straight to the next guest. Taking photos, answering messages and mailing it would take too long.','The hostel can hold it between checkout and the next guest’s arrival.','Desk details','desk'],
 ['Cost','baggage-claim','Is it worth sending?','One traveller found that sorting, washing and shipping clothes could cost more than selling them would bring in. She wanted a local collection point.','The front desk records the last wash and checks the condition before putting the jacket on the rail.','Packing checklist','checklist'],
 ['Giving','heart','An awkward offer','A third traveller worried that a friend might feel obliged to accept unwanted clothes. Selling online could mean negotiating a return after leaving town.','A guest can try the jacket on, then put it back without having to explain.','Compare fit','compare']
];
function readNote(index){
 const [,symbol,title,body,response,label,target]=notes[index];
 Array.from(el('#noteChoices').children).forEach((n,i)=>n.setAttribute('aria-pressed',i===index));
 el('#note').innerHTML='<div class="note-sheet reveal"><span class="postmark" aria-hidden="true">DALI'+icon(symbol)+'<span>✦ 07 ✦</span></span><div class="note-text"><span class="folio">0'+(index+1)+' / 03</span><h3>'+title+'</h3><p>'+body+'</p><p>'+response+'</p><button class="link" '+action(target)+'>'+label+' '+icon('arrow-up-right')+'</button></div></div>';
 translate(el('#notes'));
}
notes.forEach(([label],i)=>{
 const b=document.createElement('button');b.textContent=label;
 b.onclick=()=>readNote(i);el('#noteChoices').append(b);
});
readNote(0);
