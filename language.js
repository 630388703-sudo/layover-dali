'use strict';
// UI text is bilingual. Form values and guest-written notes stay in the original language.
const zh = {
'Jacket 07':'07 号外套',
'Leave a clean jacket before noon. The desk holds it until the time you agree.':'请在中午前送来干净的外套，前台会保管到约定时间。',
'All five spots are in use. Check again after a pickup.':'五个挂位都已占用，等有旅人取件后再来看看。',
'Packing checklist':'寄放清单',
'Before you take a jacket to the front desk':'把外套交给前台之前，先检查这五项。',
'Empty the pockets and remove personal items.':'清空口袋，取走随身物品。',
'Check the zip and cuffs. Note any marks or tears.':'检查拉链与袖口，记下污渍或破损。',
'Bring it clean and dry. Remember the last wash date.':'洗净晾干，记下上次清洗的日期。',
'Measure the chest width with the jacket flat.':'将外套平铺，量好胸宽。',
'Choose a deadline and a plan if nobody collects it.':'定好领取期限，想好无人领取时怎么办。',
'Two guests, one rain jacket. Choose an ending to see what changes at the hostel.':'一件防雨夹克，两位旅人。换个结局，看看前台会如何处理。',
'Play route':'播放旅程','Pause route':'暂停播放','Replay route':'重新开始','Choose an ending':'选择结局','Choose a stop':'选择一站','Next day':'次日',
'Wrong fit':'不合身','Missed fitting':'错过试穿','Unclaimed':'无人领取','No reply':'未回复',
'At the desk, the traveller shows code 4826. The host finds tag 07. The jacket fits over a jumper, so the traveller takes it.':'旅人出示取件码 4826，前台找到挂着 07 号吊牌的夹克。套在毛衣外面刚好，旅人就带走了它。',
'Out in the rain':'穿着它出门',
'On the walk to a café, the new owner wears the jacket. They open their pass and tap “Yes, I wore it.”':'去咖啡馆的路上下起了雨。新主人穿上这件夹克，打开凭证点了“穿过了”。',
'Too tight at the shoulders':'肩膀有点紧',
'The sleeves are long enough, but the jacket pulls across the back. The traveller decides to leave it.':'袖子够长，后背却有点绷。旅人决定把夹克留在这里。',
'Back on the rail':'重新上架',
'The guest releases the booking. Another traveller can reserve a fitting before the 20:00 deadline.':'旅人取消预约，在晚上八点截止前，其他人还能预约试穿。',
'A meeting runs late':'会议延长了',
'The traveller can still change the time in My passes or cancel so someone else gets the slot.':'旅人可以在“我的凭证”里改约，也可以取消，把时段让给别人。',
'The slot ends':'试穿时段结束',
'The guest missed the 30-minute fitting. Staff release the reservation and the old code stops working.':'旅人错过了半小时的试穿时段。前台重新开放预约，原取件码随即失效。',
'Still on the rail':'还挂在衣架上',
'Nobody has reserved the jacket. The owner’s instructions stay with tag 07.':'还没有人预约，前台保留着与 07 号吊牌对应的到期处理约定。',
'An hour to go':'还剩一小时',
'The host checks the agreed deadline. A donation needs permission from the owner and a partner who can take the jacket.':'前台核对寄放期限。捐赠需要原主同意，也需要有合作方确认接收。',
'Closing time':'寄放到期',
'The listing closes. Staff follow the agreed plan, either holding the jacket for its owner or handing it to a confirmed partner.':'外套下架。根据事先约定，前台保留外套等待原主取回，或转交给已确认接收的合作方。',
'Did it get worn?':'后来穿过吗？',
'The guest hasn’t answered. The pass shows a pickup, but wear stays unconfirmed. They can still reply later.':'旅人尚未回复。凭证上记录了领取，穿着情况仍待确认，之后也可以补充反馈。',
'Living out of a bag':'行李箱里的生活',
'Three digital nomads told us what makes a jacket worth carrying to the next city.':'三位数字游民分享了他们的取舍。什么样的外套值得带去下一座城市？',
'Traveller interviews':'旅人访谈','Time':'时间','Cost':'费用','Giving':'赠送',
'No time to list a coat':'赶路时，哪有空挂二手',
'One traveller wanted to hand a coat straight to the next guest. Taking photos, answering messages and mailing it would take too long.':'一位旅人想把大衣直接留给下一位住客。拍照、回消息、寄快递，实在太花时间。',
'The hostel can hold it between checkout and the next guest’s arrival.':'青旅前台可以暂存衣服，补上退房和下一位住客到店之间的时间差。',
'Is it worth sending?':'这件衣服值得寄吗？',
'One traveller found that sorting, washing and shipping clothes could cost more than selling them would bring in. She wanted a local collection point.':'一位旅人觉得，整理、清洗和寄送的成本可能超过卖衣服的收入。她希望当地能有方便的回收点。',
'The front desk records the last wash and checks the condition before putting the jacket on the rail.':'前台记录清洗时间、查看衣况，确认后直接在本地上架。',
'An awkward offer':'送衣服也有点尴尬',
'A third traveller worried that a friend might feel obliged to accept unwanted clothes. Selling online could mean negotiating a return after leaving town.':'另一位旅人担心朋友碍于情面收下不想要的衣服。要是在网上卖，离开后可能还得处理退货。',
'A guest can try the jacket on, then put it back without having to explain.':'在青旅里，住客可以先试穿，不合适就放回衣架，不需要解释。',
'Skip to content':'跳到正文','Layover home':'Layover 首页','Main':'主导航','Menu':'菜单','Find a jacket':'找件外套','How it works':'使用指南','Dali pop-up':'大理快闪店','Host desk':'前台管理','My passes':'我的凭证','Dali Old Town, China':'中国 · 大理古城',
'One more stop':'让外套','for your':'去往','jacket.':'下一站',
'Moving on? Leave a jacket at the hostel desk. The next guest can try it on after you’ve checked out.':'准备出发了？把穿不上的外套留在青旅前台。即使你已经退房，下一位旅人也能来试穿。',
'Pass one on':'寄放外套','WEAR IT AGAIN ✦ PASS IT ON ✦':'再穿一次 ✦ 传给下一位旅人 ✦','Old Town Hostel':'古城青旅','Desk hours 08:00 – 20:00':'前台时间 08:00 – 20:00','Free to take & share':'免费领取与寄放','Desk details':'前台详情',
'On the rail':'在架外套','Filter by size':'筛选尺码','All sizes':'全部尺码','Rain jacket':'防雨夹克','Denim jacket':'牛仔外套','Fleece jacket':'摇粒绒外套','Compare fit':'对比胸宽','Saved':'已收藏','Save jacket':'收藏外套','Remove from saved':'取消收藏','No jackets in this view':'没有符合条件的外套','Try another size or check your passes.':'换个尺码试试，或查看我的凭证。','Show all jackets':'查看全部外套',
'Interactive prototype. Bookings stay on this device. No real hostel is contacted.':'这是交互原型。预约只保存在这台设备上，不会联系真实青旅。','Add a jacket':'添加外套','Follow jacket 07':'跟着 07 号外套走',
'Leave it before checkout':'退房前寄放','Tell the desk about the fit and last wash. Agree on a pickup deadline and what happens if no one comes.':'向前台说明版型和上次清洗时间。约定领取期限，以及无人领取时的处理方式。',
'Meet at the rail':'到店试穿','Book a time, show your code and try the jacket on. If it doesn’t fit, release it for someone else.':'选好时段，到前台出示取件码再试穿。如果不合身，就把机会留给下一位旅人。',
'Tell us if you wore it':'告诉我们有没有穿过','Open your pass after pickup and share how it went. A jacket only gets a second life when someone wears it.':'领取后，打开凭证分享穿着体验。外套真正被穿上，才算开启了下一段旅程。',
'A pop-up at a hostel café gives digital nomads a place to work, try on a jacket and pass it on between stays.':'青旅咖啡馆里的快闪空间，让数字游民可以在旅途中办公、试穿外套，也能在离开前把衣服留给下一位旅人。',
'Choose a view':'选择视角','Concept model of the outdoor Dali pop-up':'大理户外快闪店概念模型','Entrance':'入口','Try-on rail':'试衣区','Café and workspace':'咖啡与共享办公区','Arrive with your luggage and follow the hanger to reception.':'带着行李，跟随衣架标识前往前台。','Check the tag, compare sizes and try the jacket on inside.':'核对吊牌，比对尺码，在店里试穿。','The left path leads to coffee. The right leads to desks for remote work.':'左侧通往咖啡区，右侧是远程办公区。',
'Before you go':'出发前，想问问','Do I need to swap a jacket to take one?':'必须用自己的外套来交换吗？','No. You can take a jacket for free, even if you have nothing to leave. Each handover happens at the hostel desk.':'不用。即使没有外套可以寄放，也能免费领取一件。交接都在青旅前台完成。',
'How do I check the size and condition?':'怎么判断尺码和衣况？','Lay a jacket you like flat and measure between the armpits. Use Compare fit to see the difference. Check the wash date and visible wear before you book.':'将一件合身的外套平铺，量一下两侧腋下之间的距离。点“对比胸宽”查看差距。预约前还可以查看清洗时间和磨损情况。',
'What if I miss my fitting?':'错过试穿时间怎么办？','You can change the time or cancel from My passes. The host can release a missed slot so someone else can try the jacket.':'你可以在“我的凭证”里改约或取消。逾时后，前台可以重新开放预约，让其他旅人试穿。',
'What happens to an unclaimed jacket?':'一直没人领取怎么办？','Choose a return or a donation when you drop it off. Staff only arrange a donation with your permission and a confirmed local partner.':'寄放时可以选择取回或捐赠。只有你已授权且当地合作方确认接收，前台才会安排捐赠。',
'Clothing exchange concept · Dali':'衣物流转设计 · 大理','Reset demo':'重置演示','Back to top':'回到顶部','Back':'返回','Close panel':'关闭弹窗','Layover / Dali':'Layover / 大理',
'Yesterday':'昨天','Today':'今天','Two days ago':'两天前','Within the last week':'一周内','Small mark on the right cuff':'右袖口有小污渍','Soft collar, lightly faded elbows':'衣领柔软，手肘处稍有褪色','Light pilling near the zip':'拉链附近轻微起球','Donate to a local partner':'捐给本地合作机构','Return to owner':'由原主取回','Awaiting drop-off':'待寄放','Reserved':'已预约','Collected':'已领取','Worn again':'已再次穿着','Not worn yet':'暂未穿过','Ready for partner':'等待合作方领取','Offer cancelled':'寄放已取消','Changes will last for this visit only.':'本次更改只在当前访问期间有效。',
'The rail is full':'衣架已满','There are five hangers at this desk. Check back after a pickup or take the jacket with you.':'前台共五个挂位。等其他旅人取件后再来看看，或先带上外套。',
'Pass on a jacket':'寄放一件外套','Old Town Hostel · Drop it off before noon. Please bring a clean, dry jacket. Choose the closest style. Photos are illustrative.':'古城青旅 · 请在中午前送来干净、干燥的外套。选择最接近的款式，图片仅供参考。',
'Jacket style':'外套款式','Label size':'标签尺码','Chest width (cm)':'平铺胸宽（厘米）','Visible wear':'磨损情况','Small mark on cuff, or none':'例如袖口有小污渍，或填写“无”','Last washed':'上次清洗','Keep at the desk until':'寄放截止时间','If nobody collects it':'无人领取时','I agree to this deadline and the plan above.':'我同意上述寄放期限和处理方式。','Create drop-off pass':'生成寄放凭证','Describe any wear or enter “none”.':'请描述磨损情况，没有请填写“无”。',
'Jacket':'外套','Hostel':'青旅','Hold until':'寄放至','Dali Old Town':'大理古城','Show this code at the desk':'请向前台出示取件码','Try it on at the desk':'到前台试穿','Change time':'更改时间','Cancel reservation':'取消预约','Bring your jacket to reception before checkout. Staff will match the tag and check its condition.':'退房前将外套交给前台，工作人员会核对吊牌并检查衣况。','After the deadline':'到期处理','Open host check-in':'进入前台登记','Cancel offer':'取消寄放','Come back after your first day with the jacket.':'领取一天后，回来分享穿着情况。','Did you wear it?':'你穿过这件外套了吗？','The jacket is on the rail. A guest can now book a fitting.':'外套已经上架，旅人现在可以预约试穿。','View listing':'查看外套','Thanks for telling us. This jacket has been worn again.':'谢谢反馈，这件外套又有人穿了。','Pickup pass':'取件凭证','Garment pass':'衣物凭证',
'Look for the yellow hangtag by the café entrance. The mirror and pickup rail are beside reception.':'在咖啡馆入口寻找黄色吊牌。试衣镜和取件衣架就在前台旁。','Location':'位置','Front desk':'前台时间','Drop-off':'寄放时间','Before 12:00':'中午 12 点前','Open hangers':'空余挂位','This is a simulated hostel for the design prototype.':'这里的青旅仅用于设计演示。','Browse jackets':'浏览外套','Your drop-off and pickup passes will appear here.':'你的寄放和取件凭证会显示在这里。','Size / chest width':'尺码 / 平铺胸宽','Condition':'衣况','Try it on today · 30 minutes':'今天试穿 · 每次 30 分钟','Reserve a fitting':'预约试穿','Update reservation':'更新预约',
'Release this jacket?':'要取消这次预约吗？','Another traveller can reserve it as soon as you cancel.':'取消后，其他旅人就可以预约这件外套。','Release jacket':'取消并开放预约','Keep reservation':'保留预约','The jacket is available again.':'外套已重新开放预约。','Offer cancelled.':'已取消寄放。','How does it fit?':'穿着合身吗？','Show code':'请出示取件码','to staff and check the cuffs, zip and fit. Confirm only if you take the jacket.':'，检查袖口、拉链和版型。决定带走外套后再确认。','I took the jacket':'我已领取外套','It doesn’t fit · Release':'不合身，留给下一位','Pickup confirmed':'已确认领取','Preview next-day check-in':'预览次日回访','Done':'完成',
'Yes, I wore it':'穿过了','Not yet':'还没有','What got in the way?':'是什么原因呢？','Choose a reason':'选择原因','Too warm':'天气太热','Fit felt wrong':'不太合身','Needed washing':'需要先清洗','No occasion yet':'暂时没机会穿','Other':'其他','Save feedback':'保存反馈','Thanks. You can update your pass later.':'谢谢，你可以稍后在凭证中更新反馈。',
'Staff simulation · Old Town Hostel. Manage the five hangers on this device.':'前台模拟 · 古城青旅。在此设备上管理五个挂位。','Add a drop-off':'新增寄放','Washed':'清洗时间','Deadline':'截止时间','Fallback':'到期安排','Check the owner’s consent, attach the tag and hang the jacket on the rail.':'核对原主的授权，挂上吊牌并将外套上架。','Accept drop-off':'确认上架','Decline item':'拒收外套','Guest pickup code':'旅人取件码','4 digits':'四位数字','Check code':'核验取件码','Missed slot · Release':'已逾时，重新开放预约','Preview deadline':'模拟到期处理','Desk record':'前台记录','Code doesn’t match this tag.':'取件码与吊牌不匹配。','Agreed plan':'约定安排','Remove the listing. Only transfer the jacket after the owner agrees and a partner confirms they can collect it.':'将外套下架。只有原主已同意、合作机构确认可以取走后，才能转交外套。','Set aside for return':'留待原主取回','Confirm partner acceptance':'确认合作方接收','Keep on the rail':'继续上架','Start the demo over?':'重新开始演示吗？','This clears the demo offers, reservations and feedback on this device.':'这会清除本机的模拟寄放、预约、收藏与反馈记录。','Keep my passes':'保留我的凭证','The demo is ready.':'已重置演示。',
'Compare chest widths':'对比平铺胸宽','Zip up a jacket that fits you. Lay it flat and measure from armpit to armpit.':'把一件合身的外套拉上拉链，平铺后量两侧腋下之间的距离。','Your jacket (cm)':'你的外套胸宽（厘米）','Compare jackets':'按胸宽差距排序','Closest widths first':'胸宽最接近的排在前面','Measurements are flat widths. Allow room for layers and try on before taking a jacket.':'这里比较的是平铺宽度。请预留内搭空间，领取之前先试穿。','Same width':'胸宽相同','Measure again':'重新测量','No jackets available right now.':'目前没有可以试穿的外套。',
'One jacket, two travellers':'一件外套，两位旅人','A day in Dali':'大理的一天','Leave a jacket':'寄放外套','At the hostel desk':'青旅前台','Reserve a fitting time':'预约试穿','Try it on':'到店试穿','One day later':'一天后','A remote worker is packing for a warmer city. The rain jacket still fits, but the cabin bag is full.':'一位远程工作者正准备去更暖和的城市。防雨夹克依然合身，但登机箱已经装满了。','The host checks the cuffs and last wash, attaches tag DALI 07 and agrees to hold the jacket until 20:00.':'前台检查袖口和上次清洗时间，挂上 DALI 07 吊牌，约定保留到晚上八点。','Another traveller spots the jacket between meetings and books a fitting for after work.':'另一位旅人在会议间隙看到了这件外套，预约下班后来试穿。','The traveller shows a pickup code, tries the jacket over a jumper and decides to take it.':'旅人出示取件码，把夹克套在毛衣外试穿，决定带走。','A quick check-in asks if the jacket was worn. Only the new wearer can confirm that.':'次日回访问起外套有没有穿上。只有新主人知道答案。','Next stop':'下一站','Previous stop':'上一站','Check the rail':'查看在架外套',
'Enter a value.':'请填写此项。','Please tick this box.':'请先勾选此项。','Enter four digits.':'请输入四位数字。','Enter a whole number from 20 to 110.':'请输入 20 至 110 的整数。'
};
zh['This clears the demo offers, reservations, saved items and feedback on this device.']='这会清除本机的模拟寄放、预约、收藏与反馈记录。';
const sourceText=new WeakMap(),sourceAttrs=new WeakMap();
let lang='en';
try { if(localStorage.getItem('layover.lang')==='zh')lang='zh' } catch {}
function tr(s){
 if(lang==='en')return s;
 const k=s.trim().replace(/\s+/g,' ');
 if(!k)return s;
 let v=Object.hasOwn(zh,k)?zh[k]:undefined;
 if(v===undefined){
  v=k.replace(/^Size (S|M|L|XL)$/,'尺码 $1')
    .replace(/^(\d+) of 5 hangers free$/,'还剩 $1 个空挂位，共 5 个')
    .replace(/^(\d+) cm chest width · Available until (.+)$/,'胸宽 $1 厘米 · 可领至 $2')
    .replace(/^(\d+) jackets? available$/,'可预约 $1 件')
    .replace(/^(\d+) saved jackets?$/,'已收藏 $1 件')
    .replace(/^([\d.]+) cm (wider|narrower)$/,(_,d,kind)=>'比你的'+(kind==='wider'?'宽':'窄')+' '+d+' 厘米')
    .replace(/^After (\d\d:\d\d)$/,'$1 之后')
    .replace(/^The desk can now reuse hanger (DALI \d+)\. After a day, let us know whether you wore the jacket\.$/,'前台可以重新使用 $1 挂位。一天后，告诉我们你有没有穿上这件外套。')
    .replace(/^One day after pickup · /,'领取一天后 · ')
    .replace(/ · Today at /,' · 今天 ')
    .replace(/\bcm\b/g,'厘米').split(' · ').map(w=>Object.hasOwn(zh,w)?zh[w]:w==='Free'?'免费':w).join(' · ');
 }
 return s.replace(s.trim(),v);
}
function translate(root){
 const nodes=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let n;
 while(n=nodes.nextNode()){
   if(!n.data.trim()||n.parentElement.closest('script,style,[data-user],[data-lang]'))continue;
   if(!sourceText.has(n))sourceText.set(n,n.data);
   const result=tr(sourceText.get(n));if(n.data!==result)n.data=result;
 }
 root.querySelectorAll('[aria-label],[placeholder],[alt]').forEach(n=>{
   if(n.hasAttribute('data-lang'))return;
   if(!sourceAttrs.has(n))sourceAttrs.set(n,['aria-label','placeholder','alt'].filter(a=>n.hasAttribute(a)).map(a=>[a,n.getAttribute(a)]));
   for(const [key,val] of sourceAttrs.get(n))n.setAttribute(key,tr(val));
 });
 root.querySelectorAll('[data-lang]').forEach(b=>{
   b.textContent=lang==='en'?'中文':'EN';
   b.lang=lang==='en'?'zh-CN':'en';
   b.setAttribute('aria-label',lang==='en'?'Switch to Chinese':'切换为英文');
 });
}
function applyLanguage(){
 document.documentElement.lang=lang==='zh'?'zh-CN':'en';
 document.title=lang==='zh'?'Layover · 大理青旅外套交换':'Layover — A jacket exchange in Dali';
 translate(document.body);
}
document.addEventListener('click',e=>{
 if(!e.target.closest('[data-lang]'))return;
 lang=lang==='en'?'zh':'en';
 try{localStorage.setItem('layover.lang',lang)}catch{}
 applyLanguage();
});
document.addEventListener('invalid',e=>{
 const n=e.target;
 n.setCustomValidity('');
 const msg=n.type==='checkbox'?'Please tick this box.':n.name==='code'?'Enter four digits.':n.type==='number'?'Enter a whole number from 20 to 110.':'Enter a value.';
 n.setCustomValidity(tr(msg));
},true);
document.addEventListener('input',e=>e.target.setCustomValidity?.(''));
