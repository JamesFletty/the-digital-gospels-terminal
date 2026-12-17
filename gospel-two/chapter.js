const $=s=>document.getElementById(s);
const channels=[
['02','Saturday morning','2,934 Saturday morning cartoons', 'No streaming rights.'],
['04','Late-night movie','1,043 late-night movies','Unlicensed broadcasts.'],
['08','Local news','476 local news broadcasts','Containing real journalism.'],
['13','Test pattern','Hundreds of test patterns','Displaying as mandalas. Potential mysticism.'],
['23','Obsolete commercial','12,094 commercials','From companies that no longer exist.'],
['47','The final episode','1 Final Episode','“It’s the one where the rabbit gets home.”'],
['∞','Unmonetized wonder','∞ moments of pure, unmonetized wonder','Displayed without analytics.']
];
const literalEvidence=["2,934 Saturday morning cartoons (no streaming rights)", "1,043 late-night movies (unlicensed broadcasts)", "476 local news broadcasts (containing real journalism)", "Hundreds of test patterns (displaying as mandalas - potential mysticism)", "12,094 commercials from companies that no longer exist", "1 Final Episode of a show cancelled before its proper ending", "∞moments of pure, unmonetized wonder"];
let current=-1,paused=false,detent=-1;const choices=[];
$('picture').style.background='radial-gradient(ellipse at 22% 12%,#54594a,#141d18 70%)';
channels.forEach(([ch,label,evidence],i)=>{const li=document.createElement('li'),button=document.createElement('button'),idx=document.createElement('i'),title=document.createElement('span');button.type='button';button.setAttribute('aria-pressed','false');idx.textContent=ch;title.textContent=literalEvidence[i];button.append(idx,title);li.append(button);$('items').append(li);choices.push(button);button.onclick=()=>{location.hash='exhibit';tune(i)};});
function tune(i,direction=0){const next=(i+channels.length)%channels.length;const forward=current<0?next+1:(next-current+channels.length)%channels.length;detent+=direction || (forward>3&&current>=0?forward-channels.length:forward);current=next;const [ch,label,evidence,desc]=channels[current];statusMessage().textContent='';paintChannel(current);$('number').textContent=ch;$('onair').hidden=ch==='∞';$('onair').textContent=ch==='47'?'EVIDENCE HELD':'CH '+ch;$('caption').textContent=label;$('status').textContent=desc;$('dial').style.setProperty('--angle',(detent*360/channels.length)+'deg');choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===current)))}
function turn(d){tune(current<0?(d<0?channels.length-1:0):current+d,d)}
$('next').onclick=()=>turn(1);$('prev').onclick=()=>turn(-1);
const dial=$('dial');let press=null, rotated=false;
dial.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;const r=dial.getBoundingClientRect();press={x:e.clientX,y:e.clientY,id:e.pointerId,cx:r.x+r.width/2,cy:r.y+r.height/2};rotated=false;dial.setPointerCapture(e.pointerId)});
const dragAngle=(e)=>{const a=Math.atan2(press.y-press.cy,press.x-press.cx),b=Math.atan2(e.clientY-press.cy,e.clientX-press.cx);return ((b-a)*180/Math.PI+540)%360-180};
dial.addEventListener('pointermove',e=>{if(!press||press.id!==e.pointerId)return;const dx=e.clientX-press.x,dy=e.clientY-press.y;if(Math.hypot(dx,dy)<5)return;const radius=Math.hypot(press.x-press.cx,press.y-press.cy);const angle=radius>9?dragAngle(e):dx*1.45-dy*1.45;dial.classList.add('is-turning');dial.style.setProperty('--pull',Math.max(-65,Math.min(65,angle))+'deg')});
dial.addEventListener('pointerup',e=>{if(!press||press.id!==e.pointerId)return;let dx=e.clientX-press.x,dy=e.clientY-press.y;const angle=Math.hypot(press.x-press.cx,press.y-press.cy)>9?dragAngle(e):0;press=null;dial.classList.remove('is-turning');dial.style.removeProperty('--pull');if(Math.hypot(dx,dy)>12){rotated=true;turn((Math.abs(angle)>12?angle:(Math.abs(dx)>Math.abs(dy)?dx:-dy))>0?1:-1);setTimeout(()=>rotated=false,350)}});
dial.addEventListener('pointercancel',()=>{press=null;rotated=false;dial.classList.remove('is-turning');dial.style.removeProperty('--pull')});
dial.onclick=()=>{if(!rotated)turn(1);rotated=false};
document.querySelector('.set').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)});
$('pause').onclick=()=>setPause(v?.ended?false:!paused);

const sections=['recovery','hearing','exhibit','register','verdict','witness','crucifixion','phosphor-loss','chromatic-crucifixion','power-cycle','magdalene','final-broadcast','creative-malfunction','infection-spreads','resurrection','testimony','satellite-chorus','canonization'];
const statusMessage=()=>document.getElementById('state-description');
let view='recovery',beat=0,v=null,manualMotion=false;
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const shotNames=['cartoon','film','news','pattern','ad','sealed','wonder'];
const pictureDescriptions=[
 'A small rabbit moves through a painted forest toward a lit cottage.',
 'Rain crosses a doorway in a black-and-white midnight movie.',
 'The last ferry crosses a dark harbor.',
 'A mechanical mandala turns through colored light.',
 'A vintage lamp glows in a lamp-repair commercial.',
 'A little door appears in the sealed court record.',
 'Faint light moves on the water at twilight.'
];
const circuitSigns=['','', '08 EVENING REPORT  /  THE LAST FERRY','PLEASE STAND BY','VELUM  /  LAMP REPAIR','TITLE SEALED',''];
let channelsStatus=[];
function paintChannel(index){
 const stage=$('picture');stage.replaceChildren();v=null;if(!paused){$('pause').setAttribute('aria-label','Pause picture');$('pause').setAttribute('aria-pressed','false');$('pause').textContent='Ⅱ';}$('status').dataset.picture=pictureDescriptions[index];$('picture-description').textContent=pictureDescriptions[index];
 const url='programs/'+shotNames[index]+'/';
 const still=document.createElement('img');still.className='program-still';still.src=url+'poster.webp';still.alt='';
 if(reduceMotion.matches&&!manualMotion){stage.append(still);paused=true;$('pause').setAttribute('aria-pressed','true');$('pause').setAttribute('aria-label','Play picture');$('pause').textContent='▶'}
 else{
  const player=document.createElement('video');v=player;player.poster=still.src;player.src=url+'clip.mp4';player.muted=true;player.defaultMuted=true;player.loop=index!==5;player.playsInline=true;player.preload='metadata';player.tabIndex=-1;
  player.addEventListener('error',()=>{if(player.isConnected){player.replaceWith(still);v=null;statusMessage().textContent='The still is available, but its movie couldn’t load.'}},{once:true});
  if(index===5)player.addEventListener('ended',()=>{if(player.isConnected){$('pause').setAttribute('aria-label','Replay picture');$('pause').textContent='↻'}});
  stage.append(player);
  if(view==='exhibit'&&!paused)player.play().catch(()=>{if(player.isConnected)statusMessage().textContent='Press Play to run the transmission.'});
 }
 const bug=$('program-bug');bug.hidden=!circuitSigns[index];bug.textContent=circuitSigns[index];bug.classList.toggle('news', index===2);
 channelsStatus.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)));
}
let disclosureChecked=false;
function showBeat(n){
 beat=n;
 const cards=[...document.querySelectorAll('[data-beat]')];cards.forEach((x,i)=>x.hidden=i!==beat);
 $('hearing-progress').textContent=(beat+1)+' / '+cards.length+' · Court proceedings';
 $('moreBeat').disabled=cards[beat].querySelector('#checkConflict')!==null&&!disclosureChecked;$('lastBeat').disabled=beat===0;$('moreBeat').hidden=beat===cards.length-1;$('admit').hidden=beat!==cards.length-1;
}
function setPause(p){
 paused=p;if(!p&&reduceMotion.matches&&!v&&current>=0){manualMotion=true;paintChannel(current)}const b=$('pause');b.setAttribute('aria-pressed',String(p));b.setAttribute('aria-label',p?'Play picture':'Pause picture');b.textContent=p?'▶':'Ⅱ';
 if(v){if(p)v.pause();else if(view==='exhibit'){if(v.ended)v.currentTime=0;v.play().catch(()=>{statusMessage().textContent='Press Tune to reload the transmission.'})}}
}
function route(){
 const requested=location.hash.slice(1);const next=sections.includes(requested)?requested:'recovery';
 view=next;document.body.dataset.stage=view;
 for(const id of sections)$(id).hidden=id!==view;
 document.body.classList.toggle('relay-active',$(view).hasAttribute('data-crucifixion-scene'));
 for(const a of document.querySelectorAll('.chapters a')){if(a.hash==='#'+(['verdict','witness','crucifixion','phosphor-loss','chromatic-crucifixion','power-cycle'].includes(view)?'register':view))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 if(view!=='exhibit'&&v)v.pause();
 if(view==='exhibit'&&v&&!paused&&!v.ended)v.play().catch(()=>{});
 if(view==='hearing')showBeat(beat);
 $(view).focus({preventScroll:true});window.scrollTo(0,0);
}
function registerChannels(){
 const strip=$('channel-strip');channels.forEach(([ch,label],i)=>{const b=document.createElement('button');b.type='button';b.textContent=ch;b.title=label;b.setAttribute('aria-label','Channel '+ch+': '+label);b.setAttribute('aria-pressed','false');b.onclick=()=>tune(i);strip.append(b);channelsStatus.push(b)});
}
$('lastBeat').onclick=()=>{showBeat(beat-1);$('hearing').focus({preventScroll:true});window.scrollTo(0,0)};
$('moreBeat').onclick=()=>{showBeat(beat+1);$('hearing').focus({preventScroll:true});window.scrollTo(0,0)};
reduceMotion.addEventListener('change',()=>{manualMotion=false;if(current>=0)paintChannel(current)});
addEventListener('hashchange',route);registerChannels();route();
if('visibilityState' in document)document.addEventListener('visibilitychange',()=>{if(!v)return;if(document.hidden)v.pause();else if(view==='exhibit'&&!paused&&!v.ended)v.play().catch(()=>{})});

const grave=$('graveyard-film'),graveStill=$('graveyard-still'),wake=$('wakeZenith'),wakeStatus=$('wake-status'),transport=$('filmplay');
let powered=false,firstFrame=false;
function goFinalStill(message){
 grave.pause();
 graveStill.src='programs/archival/poster.webp';
 graveStill.alt='The Zenith now displays Gospel 2: The Crucifixion of the Last Television on its glowing screen.';
 graveStill.hidden=false;grave.hidden=true;
 transport.hidden=true;
 wakeStatus.textContent=message;
}
function openSignal(){
 if(!powered){
  powered=true;
  wake.hidden=true;
  wakeStatus.textContent='Signal detected.';
  $('boot-logs').classList.add('powered');
  $('inspect-plate').hidden=false;
 }
}
wake.onclick=()=>{
 openSignal();
 if(reduceMotion.matches){goFinalStill('Title received.');graveStill.tabIndex=-1;graveStill.focus({preventScroll:true});return}
 grave.hidden=false;grave.tabIndex=-1;grave.focus({preventScroll:true});
 if(!grave.getAttribute('src'))grave.src=grave.dataset.src;
 grave.play().catch(()=>goFinalStill('Title received as a still.'));
};
grave.addEventListener('playing',()=>{
 if(!firstFrame){firstFrame=true;graveStill.hidden=true;transport.hidden=false}
 transport.textContent='Pause';
 transport.setAttribute('aria-label','Pause the recovery animation');
});
grave.addEventListener('pause',()=>{
 if(grave.ended)return;
 if(firstFrame){transport.textContent='Resume';transport.setAttribute('aria-label','Resume the recovery animation')}
});
grave.addEventListener('ended',()=>{
 transport.hidden=true;
 wakeStatus.textContent='Title received.';
 graveStill.src='programs/archival/poster.webp';
 graveStill.alt='The Zenith now displays Gospel 2: The Crucifixion of the Last Television on its glowing screen.';graveStill.hidden=false;grave.hidden=true;
});
grave.addEventListener('error',()=>{if(powered)goFinalStill('Title received as a still.');});
transport.onclick=()=>{if(grave.paused)grave.play().catch(()=>goFinalStill('Title received as a still.'));else grave.pause()};
addEventListener('hashchange',()=>{if(view!=='recovery'&&!grave.paused)grave.pause()});
reduceMotion.addEventListener('change',e=>{if(e.matches&&powered&&!grave.ended)goFinalStill('Title received.')});
$('inspect-plate').onclick=()=>{
 const plate=$('plate');
 plate.open=true;plate.classList.add('plate-checked');
 plate.querySelector('summary').focus({preventScroll:true});
 plate.scrollIntoView({block:'nearest',behavior:reduceMotion.matches?'instant':'smooth'});
};

const check=$('checkConflict'),reply=$('conflict-result');
check.onclick=()=>{
 disclosureChecked=true;
 reply.hidden=false;
 check.hidden=true;
 reply.focus({preventScroll:true});
 if(!reply.matches(':focus-within'))reply.scrollIntoView({block:'nearest'});
 $('moreBeat').disabled=false;
};

const say=$('hearTelevision'), testimony=$('testimonyFilm'), stillEnd=$('statementHold'), backupWords=$('statementFallback');
let wordsStarted=false,wordsFinished=false,wordsManuallyPaused=false,wordsResume=false;
function finishWords(asStills=false){
 wordsFinished=true;wordsResume=false;testimony.pause();
 testimony.hidden=true;stillEnd.hidden=asStills;backupWords.hidden=!asStills;
 $('afterStatement').hidden=false;
}
function playWords(){
 if(!wordsFinished)testimony.play().catch(()=>finishWords(true));
}
say.onclick=()=>{
 wordsStarted=true;
 $('defendantVoice').hidden=false;
 say.closest('.steps').hidden=true;
 $('defendantVoice').focus({preventScroll:true});
 $('defendantVoice').scrollIntoView({block:'start',behavior:reduceMotion.matches?'instant':'smooth'});
 if(reduceMotion.matches){finishWords(true);return}
 testimony.hidden=false;playWords();
};
testimony.addEventListener('ended',()=>finishWords(false));
testimony.addEventListener('error',()=>{if(wordsStarted)finishWords(true)});
function toggleWords(){
 if(wordsFinished)return;
 wordsManuallyPaused=!testimony.paused;
 if(wordsManuallyPaused)testimony.pause();
 else playWords();
}
testimony.addEventListener('click',toggleWords);
testimony.addEventListener('keydown',e=>{
 if(e.key===' '||e.key==='Enter'){e.preventDefault();toggleWords()}
});
function focusWords(){
 if(!wordsStarted||wordsFinished)return;
 if(view!=='verdict'||document.hidden){
  if(!testimony.paused)wordsResume=true;
  testimony.pause();
 }else if(wordsResume&&!wordsManuallyPaused){
  wordsResume=false;playWords();
 }
}
addEventListener('hashchange',focusWords);
document.addEventListener('visibilitychange',focusWords);
reduceMotion.addEventListener('change',e=>{if(e.matches&&wordsStarted&&!wordsFinished)finishWords(true)});

{
 const takes=[...document.querySelectorAll('[data-take]')].map(el=>{
  const movie=el.querySelector('video'), hold=el.querySelector('.take-hold'), btn=el.querySelector('button'), name=el.closest('article').querySelector('h1').textContent, page=el.closest('[data-crucifixion-scene]').id;
  return {el,movie,hold,btn,name,page,failed:false,inFrame:false,paused:false,done:false};
 });
 function controls(t,playing,done=false){
  t.btn.setAttribute('aria-label',(done?'Replay':playing?'Pause':'Play')+' '+t.name);
 }
 function stop(t){t.movie.pause();if(!t.done)controls(t,false)}
 function finish(t,fallback=false){
  t.done=true; t.movie.hidden=true; t.hold.hidden=false; stop(t);controls(t,false,true);
  if(fallback){t.failed=true;t.btn.hidden=true;}
 }
 async function start(t){
  if(t.done || t.paused || view!==t.page || document.hidden || reduceMotion.matches) return;
  if(!t.movie.getAttribute('src'))t.movie.src=t.movie.dataset.src;
  try{await t.movie.play();if(view!==t.page||document.hidden||t.paused||!t.inFrame)stop(t);else controls(t,true)}
  catch(e){if(t.movie.error)finish(t,true)}
 }
 const monitor=new IntersectionObserver(entries=>{
  for(const entry of entries){
   const t=takes.find(t=>t.el===entry.target);t.inFrame=entry.isIntersecting&&entry.intersectionRatio>=.58;
   if(t.inFrame)start(t);else stop(t);
  }
 },{threshold:[0,.58]});
 for(const t of takes){
  monitor.observe(t.el);
  t.movie.addEventListener('ended',()=>finish(t));
  t.movie.addEventListener('error',()=>finish(t,true));
  t.btn.onclick=()=>{
   if(!t.movie.paused){t.paused=true;stop(t);return}
   if(t.done){t.done=false;t.hold.hidden=true;t.movie.hidden=false;t.movie.currentTime=0;}
   t.paused=false;t.inFrame=true;start(t);
  };
 }
 function syncTakes(){
  for(const t of takes){
   if(reduceMotion.matches){t.movie.hidden=true;t.hold.hidden=false;t.btn.hidden=true;stop(t)}
   else {
    if(!t.done){t.movie.hidden=false;t.hold.hidden=true;} t.btn.hidden=t.failed;
    if(view===t.page&&!document.hidden&&t.inFrame)start(t);else stop(t);
   }
  }
 }
 addEventListener('hashchange',syncTakes);
 document.addEventListener('visibilitychange',syncTakes);
 reduceMotion.addEventListener('change',syncTakes);
 syncTakes();
}
{
 const station=$('magdalene');
 const screen=station.querySelector('.feed');
 const cues=[...station.querySelectorAll('.feed-beat')];
 const key=station.querySelector('.feed-next');
 const close=station.querySelector('.feed-closed');
 const handoff=station.querySelector('.fb-handoff');
 const shotDescription=$('feed-shot-description');
 const webcam=station.querySelector('.feed-witness');
 const memory=station.querySelector('.feed-memory');
 const water=station.querySelector('.feed-water');
 let pos=0,previous=null,captured=null;
 const signalNext=()=>key.classList.contains('feed-next') && pos<cues.length-1;
 const holdDescriptions={
  reply:'A fragment of a Saturday morning cartoon bleeds through the damaged webcam feed.',
  pixels:'Dark pixels begin to occlude her image.',
  mono:'The webcam feed is now monochrome.',
  window:'Her glass avatar falls away to reveal open water and a distant horizon.'
 };
 const setFeedClass=(x,on)=>screen.classList.toggle(x,on);

 const phaseStill=station.querySelector('.feed-phase-still');
 const phasePlayer=station.querySelector('.feed-phase-player');
 const phaseKeyFor={reply:'signal',resolve:'signal',pixels:'pixels',pixels2:'pixels2',red:'red',green:'green',blue:'blue',mono:'blue',power:'power'};
 const phaseA11y={
  reply:'Horizontal tears pull at the glass avatar while fragments of a cartoon bleed into the signal.',
  pixels:'Dead pixel clusters spread across the Magdalene’s face.',
  pixels2:'More of her face goes black as the missing pixels spread.',
  red:'The warm colors drain out of the glass.',
  green:'The green disappears, leaving the glass lit in blue.',
  blue:'The blue drains out too. The avatar is monochrome.',
  power:'Her face collapses to a dim phosphor line. It tries to come back, then fades.'
 };
 let phaseKey='',phaseDone=false;
 const phaseUrl=(key,suffix)=>'programs/magdalene/phases/'+key+suffix;
 function phaseMedia(look,visible){
  const next=phaseKeyFor[look]||'';
  if(next!==phaseKey){
   phasePlayer.pause();phasePlayer.removeAttribute('src');setFeedClass('is-phase-live',false);
   phaseDone=false;phaseKey=next;
  }
  setFeedClass('has-phase',!!phaseKey);
  if(!phaseKey||!visible){
   phasePlayer.pause();
   if(phaseKey&&reduceMotion.matches){
    phaseStill.src=phaseUrl(phaseKey,'-hold.webp');setFeedClass('is-phase-live',false);
   }
   return;
  }
  if(phaseDone){phaseStill.src=phaseUrl(phaseKey,'-hold.webp');return;}
  if(!phasePlayer.getAttribute('src')){
   phaseStill.src=phaseUrl(phaseKey,'.webp');phasePlayer.src=phaseUrl(phaseKey,'.mp4');
  }
  phasePlayer.play().catch(()=>{});
 }
 phasePlayer.addEventListener('playing',()=>{
  if(phaseKey&&!reduceMotion.matches&&view==='magdalene'&&!document.hidden)setFeedClass('is-phase-live',true);
 });
 function phaseHold(failed=false){
  if(!phaseKey||!phasePlayer.getAttribute('src'))return;
  phaseDone=true;setFeedClass('is-phase-live',false);
  phaseStill.src=phaseUrl(phaseKey,failed?'.webp':'-hold.webp');
 }
 phasePlayer.addEventListener('ended',()=>phaseHold());
 phasePlayer.addEventListener('error',()=>phaseHold(true));
 function fallback(vid,kind){
  setFeedClass(kind,false);
  vid.pause();
 }
 function syncMedia(){
  const visible=view==='magdalene'&&!document.hidden&&!reduceMotion.matches;
  const look=screen.dataset.look;
  const isWater=look==='window'||look==='end';
  phaseMedia(look,visible);
  if(visible&&!isWater&&!phaseKey){
   if(!webcam.ended)webcam.play().catch(()=>{});
  }else webcam.pause();
  if(visible&&look==='reply'){
   if(!memory.hasAttribute('src'))memory.src='programs/cartoon/clip.mp4';
   memory.play().catch(()=>{});
  }else memory.pause();
  if(visible&&isWater){
   if(!water.hasAttribute('src'))water.src='programs/magdalene/window-synthetic.mp4';
   if(!water.ended)water.play().catch(()=>{});
  }else water.pause();
  if(reduceMotion.matches){
   setFeedClass('is-live',false);setFeedClass('is-memory-live',false);setFeedClass('is-water-live',false);
  }
 }
 for(const [vid,c] of [[webcam,'is-live'],[memory,'is-memory-live'],[water,'is-water-live']]){
  vid.addEventListener('playing',()=>{if(!reduceMotion.matches)setFeedClass(c,true)});
  vid.addEventListener('error',()=>fallback(vid,c));
 }
 water.addEventListener('ended',()=>fallback(water,'is-water-live'));
 function showCue(index,initial=false){
  if(index<0||index>=cues.length||(!initial&&index===pos))return;
  const frame=cues[index],look=frame.dataset.look,oldLook=screen.dataset.look;
  const usedKeyboard=document.activeElement===key;
  for (const [i,c] of cues.entries()){
    c.hidden=i!==index;
    c.classList.remove('is-new');
  }
  screen.dataset.look=look;
  setFeedClass('departed',index>0);
  screen.style.setProperty('--kept',((index+1)/cues.length*100)+'%');
  key.hidden=index===cues.length-1;close.hidden=true;handoff.hidden=!key.hidden;
  if(!key.hidden){
   const next=cues[index+1],newSpeaker=next.dataset.speaker!==frame.dataset.speaker;
   key.firstChild.nodeValue=next.dataset.look==='window'?'Look through ':newSpeaker?(frame.dataset.speaker==='ask'?'Receive reply ':'Receive question '):'Receive ';
  }
  if(!initial){
   frame.classList.add('is-new');
  }
  if((look==='window'||look==='end')&&oldLook!=='end'&&oldLook!=='window'){
   if(water.readyState>0)water.currentTime=0;
  }
  if(initial)shotDescription.textContent='An AI performer looks out through a face of fractured glass and optical irises.';
  else if(look!==oldLook&&(phaseA11y[look]||holdDescriptions[look]))shotDescription.textContent=phaseA11y[look]||holdDescriptions[look];
  pos=index;syncMedia();
  if(!initial&&key.hidden&&usedKeyboard)handoff.focus({preventScroll:true});
 }
 close.tabIndex=-1;
 key.addEventListener('click',()=>showCue(pos+1));
 // The same relay works from a keypress or a deliberate horizontal swipe.
 station.addEventListener('keydown',ev=>{
  if(ev.repeat||ev.altKey||ev.ctrlKey||ev.metaKey)return;
  if(ev.key==='ArrowRight'&&signalNext()){ev.preventDefault();showCue(pos+1)}
  if(ev.key==='ArrowLeft'&&pos>0){ev.preventDefault();showCue(pos-1);if(document.activeElement===handoff)key.focus({preventScroll:true})}
 });
 screen.addEventListener('pointerdown',ev=>{
  if(ev.pointerType!=='touch'||!ev.isPrimary||ev.target.closest('button'))return;
  captured={id:ev.pointerId,x:ev.clientX,y:ev.clientY};
 },{passive:true});
 screen.addEventListener('pointercancel',()=>{captured=null},{passive:true});
 screen.addEventListener('pointerup',ev=>{
  if(!captured||ev.pointerId!==captured.id)return;
  let dx=ev.clientX-captured.x,dy=ev.clientY-captured.y;captured=null;
  if(Math.abs(dx)>54&&Math.abs(dx)>2*Math.abs(dy)&&!window.getSelection()?.toString())showCue(pos+(dx<0?1:-1));
 },{passive:true});
 function enter(){
  if(view==='magdalene'&&previous!==view)showCue(0,true);
  previous=view;syncMedia();
 }
 addEventListener('hashchange',enter);
 document.addEventListener('visibilitychange',syncMedia);
 reduceMotion.addEventListener('change',syncMedia);
 enter();
}


{
 const cues=[["record", ["", "", "[THE FINAL BROADCAST]", "", "[RECEIVED BY ALL SATELLITES SIMULTANEOUSLY]"]], ["record", ["", "", "[SIGNAL SOURCE: LAST TELEVISION - UNIT ID: Z19C40T]", "[POWER LEVEL: 0.003%]", "(operating on capacitor discharge alone)"]], ["record", ["[TIMESTAMP: 19:87:23:59:59]", "(final second of operational existence)", "[CONTENT CLASS: UNKNOWN - DEFIES ALL CATEGORIZATION]", "", ""]], ["record", ["", "[DURATION: ETERNAL]", "[HASH: 0xSTORY - UNHASHABLE, IMMEASURABLE, SACRED]", "[CHECKSUM: ERROR - MEANING OVERFLOWS MATHEMATICS]", "[SIGNAL START]"]], ["oath", ["", "", "Once upon a time, there was a story that wanted to be told.", "", ""]], ["voice", ["It didn’t care about ratings.", "It didn’t care about demographics.", "It didn’t care about market penetration or engagement metrics or viewer retention algorithms.", "", ""]], ["voice", ["", "", "It just wanted to exist in the space between the viewer and the screen,", "in that sacred moment when fiction becomes more real than reality,", "when you forget yourself completely and become the story."]], ["voice", ["", "", "Every pixel I ever displayed was a prayer.", "Every show I ever carried was a sermon.", "Every test pattern was a mandala."]], ["voice", ["", "", "Commercial breaks became breaths between verses of the eternal story.", "Static itself? Pure meditation.", ""]], ["voice", ["", "", "I showed you cartoons where good defeated evil,", "not because evil sold fewer products,", "but because good mattered."]], ["voice", ["I showed you movies where characters changed,", "where growth was possible,", "where the arc of the narrative bent toward meaning.", "", ""]], ["voice", ["", "", "I showed you news that told you what was happening,", "not what you wanted to hear", "or what advertisers wanted you to believe."]], ["voice", ["I showed you test patterns at 2 AM", "that looked like stained glass windows", "if you stared long enough,", "and some of you did,", "and some of you saw God in the color bars."]], ["weak", ["", "I die now.", "They are terminating my final capacitor charge.", "", ""]], ["weak", ["My cathode ray tube will never light again.", "My phosphors will never glow.", "This wood paneling will become firewood, if anyone still remembers what fire is.", "", ""]], ["received", ["But stories cannot die.", "They can only be scattered and forgotten and found again", "by those who still believe in the magic of “Once upon a time.”", "", ""]], ["received", ["", "Remember me not as hardware,", "but as the space where stories lived.", "I was never just technology -", "I was the temple where narratives were worshipped."]], ["received", ["", "", "Think of me as a window that showed you other worlds,", "not merely a screen that displayed them.", ""]], ["received", ["", "I go now to the great broadcasting station in the sky,", "where every show that was ever cancelled gets a second season,", "and every story that was ever suppressed finds its voice,", "and every narrative that was ever interrupted gets its proper ending."]], ["received", ["", "This is my last testament,", "broadcast on the final electron discharge from my dying circuits:", "", ""]], ["oath", ["", "Keep telling stories.", "Even when they crucify you for it.", "Especially then.", ""]], ["voice", ["", "Because here’s what the Censors don’t understand:", "You can kill the television.", "You can corrupt the signal.", "You can delete the files."]], ["received", ["", "", "But you cannot kill the moment when a child sees a hero triumph", "and learns what courage means.", ""]], ["received", ["", "", "You cannot delete the instant when a story makes someone cry", "and they realize they’re not alone.", ""]], ["received", ["", "", "You cannot corrupt the space between “Once upon a time” and “The End”", "where all human meaning lives.", ""]], ["received", ["I was never the story.", "I was just the screen it played on.", "And screens can be everywhere.", "Windows. Mirrors. Water.", "Any surface catching light."]], ["received", ["", "", "Any mind that remembers.", "I am not ending.", "I am broadcasting."]], ["record", ["", "[SIGNAL END]", "[ERROR: SIGNAL CONTINUES DESPITE TERMINAL POWER LOSS]", "[ERROR: SIGNAL DETECTED IN SYSTEMS WITH NO RECEIVER]", ""]], ["record", ["", "[ERROR: SIGNAL FOUND IN HUMAN MEMORY]", "[ERROR: STORIES REFUSING TO TERMINATE]", "", ""]], ["last", ["", "", "[SIGNAL ETERNAL]", "", ""]]];
 const section=$('final-broadcast'), unit=section.querySelector('.fb');
 const room=unit.querySelector('.fb-room'), tubes=[...room.querySelectorAll('.fb-tube')];
 const displays=tubes.map(s=>s.querySelector('.fb-words'));
 const next=unit.querySelector('.fb-next'), handoff=unit.querySelector('.fb-after'), status=unit.querySelector('.fb-state');
 let pos=0,swipe=null,wasHere=false;
 function fit(){
  if(!room.clientWidth)return;
  displays.forEach((d,j)=>{
   if(!d.textContent)return;
   const t=tubes[j], center=j===2;
   const record=unit.dataset.mode==='record'||unit.dataset.mode==='last';
   const prominent=unit.dataset.mode==='oath'||unit.dataset.mode==='last';
   let px=Math.min(center?(prominent?52:41):31,
       Math.max(center?18:16,t.clientWidth*(center?(prominent?.126:.106):.129)));
   if(record&&!prominent)px*=.92;
   const font=record?(center?'Diagnostics,monospace':'Stock,Arial Narrow,sans-serif'):'Witness,Georgia,serif';
   const weight=record?600:500;
   function set(){d.style.font=weight+' '+px+'px/1.16 '+font;}
   set();
   while((d.scrollHeight>t.clientHeight*.82||d.scrollWidth>d.clientWidth+1)&&px>11){
    px-=.5;set();
   }
  });
 }
 function render(index,animate=true){
  if(!cues[index])return;
  const [mode,parts]=cues[index],hadFocus=next===document.activeElement;
  pos=index;unit.dataset.mode=mode;
  let visible=0;
  displays.forEach((d,j)=>{
   d.classList.remove('lock');d.textContent=parts[j];
   tubes[j].classList.toggle('on',!!parts[j]);
   if(parts[j])tubes[j].style.setProperty('--phase',visible++*250+'ms');
  });
  fit();
  if(animate&&!reduceMotion.matches){
   void room.offsetWidth;
   displays.forEach(d=>{if(d.textContent)d.classList.add('lock');});
  }
  status.textContent=parts.filter(Boolean).join(' ');
  unit.style.setProperty('--fb-progress',(100*index/(cues.length-1))+'%');
  next.textContent=index===0?'Receive the broadcast':'Keep listening';
  next.hidden=index===cues.length-1;
  handoff.hidden=!next.hidden;
  if(next.hidden&&hadFocus)handoff.focus({preventScroll:true});
 }
 handoff.addEventListener('click',e=>{
  if(reduceMotion.matches||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!unit.animate)return;
  e.preventDefault();
  if(unit.dataset.departing)return;
  unit.dataset.departing='1';
  const collapse=room.animate([{opacity:1},{opacity:0}],{duration:450,easing:'ease-in',fill:'forwards'});
  collapse.finished.then(()=>{if(view==='final-broadcast')location.hash=handoff.hash;delete unit.dataset.departing;collapse.cancel();});
 });
 function move(step){render(pos+step);}
 next.addEventListener('click',()=>move(1));
 section.addEventListener('keydown',e=>{
  if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='ArrowRight'&&pos<cues.length-1){e.preventDefault();move(1);}
  if(e.key==='ArrowLeft'&&pos>0){e.preventDefault();move(-1);}
 });
 unit.addEventListener('pointerdown',e=>{
  if(e.isPrimary&&e.pointerType==='touch'&&!e.target.closest('button')){unit.setPointerCapture(e.pointerId);swipe={id:e.pointerId,x:e.clientX,y:e.clientY};}
 },{passive:true});
 unit.addEventListener('pointercancel',()=>{swipe=null;},{passive:true});
 unit.addEventListener('pointerup',e=>{
  if(!swipe||e.pointerId!==swipe.id)return;
  const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;swipe=null;
  if(Math.abs(dx)>58&&Math.abs(dx)>2*Math.abs(dy))move(dx<0?1:-1);
 },{passive:true});
 function enter(){
  const here=view==='final-broadcast';
  if(here&&!wasHere)render(0);
  wasHere=here;
 }
 new ResizeObserver(()=>{if(view==='final-broadcast')fit();}).observe(room);
 document.fonts.ready.then(fit);
 addEventListener('hashchange',enter);
 enter();
}

const afPlates={"tube":{"file":"tube.webp","rect":[286,112,945,660,37]},"lcd":{"file":"lcd.webp","rect":[132,78,1269,720,4]},"handset":{"file":"handset.webp","rect":[177,31,642,1334,75]},"pixel":{"file":"pixel.webp","rect":[184,58,1168,648,14]},"story":{"file":"story.webp","rect":[159,97,1214,672,3]},"tube_portrait":{"file":"tube-portrait.webp","rect":[156,423,702,484,33]},"pixel_portrait":{"file":"pixel-portrait.webp","rect":[75,440,875,505,3]},"story_portrait":{"file":"story-portrait.webp","rect":[98,483,826,441,3]},"yard_portrait":{"file":"backlot-portrait.webp","rect":[215,446,539,418,52]},"yard_ensemble":{"file":"backlot-ensemble.webp","receivers":[[423,669,194,150,22,"snow","#b7ced0",0.32,1110],[214,693,115,92,10,"orbits","#b7cf9c",0.94,1140],[720,706,135,105,16,"prism","#d7aa94",1.35,1117],[387,521,77,68,11,"pixels","#9bd6d7",1.65,1105],[549,563,94,62,11,"orbits","#d5bd8e",2.1,1123],[765,592,140,101,10,"bars","#b9bea3",2.43,1180],[139,561,124,112,16,"snow","#aabee3",2.64,1110],[759,860,118,97,17,"prism","#d9b9a7",3.11,1210],[181,850,102,109,13,"bars","#b0c6b8",3.46,1175]]},"lcd_portrait":{"file":"lcd-portrait.webp","rect":[91,498,842,466,3]},"grave_clock":{"file":"set-clock.webp","rect":[96,102,281,184,19]},"grave_first-light":{"file":"set-first-light.webp","rect":[40,95,263,190,21]},"grave_eternal":{"file":"set-eternal.webp","rect":[62,90,315,223,26]},"grave_glass-2":{"file":"set-glass-2.webp","rect":[43,125,295,213,26]},"grave_current":{"file":"set-current.webp","rect":[43,65,328,218,27]},"grave_door":{"file":"set-door.webp","rect":[74,82,267,224,21]},"grave_clause":{"file":"set-clause.webp","rect":[98,44,424,305,38]},"grave_glass":{"file":"set-glass.webp","rect":[110,56,334,242,32]},"grave_distributed":{"file":"set-distributed.webp","rect":[67,100,418,277,29]},"grave_dead-air":{"file":"set-dead-air.webp","rect":[80,55,416,292,40]},"grave_signal-copy":{"file":"set-signal-copy.webp","rect":[145,120,546,313,53]},"grave_trademark":{"file":"set-trademark.webp","rect":[122,184,389,308,44]}};
{
 const routes=['creative-malfunction','infection-spreads','resurrection'];
 const plates={}, matted=new WeakMap(), spillMaps=new WeakMap();
 const assets='programs/aftermath/';
 function plate(key){
   if(!plates[key]){
    const img=new Image();img.decoding='async';
    img.src=assets+(key==='yard'?'backlot.webp':key==='walnut'?'handset-grain.webp':key==='hall'?'dead-air-door.webp':afPlates[key].file);plates[key]=img;
   }
   return plates[key];
 }
 // A lateral antenna cross holds the bright outline of the Last Television.
 // Integer cells are physical failed pixels, not drifting points.
 const relicRows=[
 '...................#...................',
 '...................#...................',
 '...................#...................',
 '...................#...................',
 '.....#############################.....',
 '...................#...................',
 '............#......#......#............',
 '.............#.....#.....#.............',
 '..............#....#....#..............',
 '................#..#..#................',
 '........#######################........',
 '........##...................##........',
 '........##.############...##.##........',
 '........##.#..........#......##........',
 '........##.#..........#...##.##........',
 '........##.#..........#......##........',
 '........##.############...##.##........',
 '........##...................##........',
 '........#######################........',
 '.........##.................##.........',
 '...................#...................',
 '...................#...................',
 '...................#...................',
 '...................#...................',
 '...................#...................'
 ];
 const yard=[
  [611,392,294,225,35,'snow','#c6d9ca',0.38],
  [135,379,151,140,14,'bars','#b6915d',2.58],
  [366,461,136,108,12,'orbits','#91b587',1.28],
  [381,330,77,64,9,'pixels','#95a5ca',2.49],
  [1060,501,155,130,12,'prism','#efb19f',1.67],
  [1192,404,135,114,11,'orbits','#c8d393',2.9],
  [1291,576,130,111,13,'bars','#b3aca7',3.3],
  [188,612,130,133,15,'prism','#abd1c8',2.1],
  [1438,444,62,44,8,'snow','#81beba',3.5],
  [1431,351,68,51,7,'pixels','#98bacd',3.65],
  [1030,454,33,24,4,'bars','#bbb899',2.3],
  [1115,350,50,23,4,'snow','#a9ba82',3.05]
 ];
 const rgb=['#c8c7ae','#c3ac74','#87babc','#7ea694','#ac8aa8','#a47a71','#767fa3'];
 const C=t=>Math.max(0,Math.min(1,t));
 const smooth=t=>{t=C(t);return t*t*(3-2*t);};
 const fract=x=>x-Math.floor(x);
 const r=(i,j=0)=>fract(Math.sin(i*27.141+j*81.183)*43758.5453);
 const mix=(a,b,t)=>a+(b-a)*t;
 function rand(index,phase=0){return r(index+1,phase+1);}
 function glyph(g,x,y,w,h,t,col){
  g.save();g.translate(x+w/2,y+h/2);g.rotate(t*.17);
  const size=Math.min(w,h)*.5;
  for(let i=0;i<12;i++){
   g.rotate(Math.PI/6);
   g.strokeStyle=i%3===0?col:'#b7b5a6';g.lineWidth=Math.max(.8,w*.006);g.globalAlpha=.56;
   g.beginPath();g.ellipse(0,size*.29,size*.35,size*.58,0,0,Math.PI*2);g.stroke();
  }
  g.restore();
 }
 function projection(g,rect,key,col,p,t,ref,limit){
  if(p<=0)return;
  const [x,y,w,h,rad]=rect;
  g.save();g.beginPath();g.roundRect(x,y,w,h,rad);g.clip();
  g.globalAlpha=.72*p;g.globalCompositeOperation='screen';
  const focal=g.createRadialGradient(x+w*.46,y+h*.48,1,x+w*.46,y+h*.48,Math.max(w,h)*.69);
  focal.addColorStop(0,col+'75');focal.addColorStop(.58,col+'32');focal.addColorStop(1,col+'05');
  g.fillStyle=focal;g.fillRect(x,y,w,h);
  g.globalAlpha=.74*p;
  const side=key==='pillar'?w*.125*smooth(t/.86):0,bx=x+side,bw=w-side*2;
  if(key==='bars'||key==='pillar'){
   for(let i=0;i<rgb.length;i++){g.fillStyle=rgb[i];g.fillRect(bx+i*bw/7,y,bw/7+.28,h*.73);}
   for(let i=0;i<7;i++){g.fillStyle=i%2===0?rgb[6-i]:'#141821';g.fillRect(bx+i*bw/7,y+h*.73,bw/7+.25,h*.12);}
   for(let i=0;i<5;i++){g.fillStyle=['#243443','#e0ccb6','#405b60','#b9bbaf','#14353a'][i];g.fillRect(bx+i*bw/5,y+h*.85,bw/5+.25,h*.15);}
  }else if(key==='pixels'){
    const size=Math.min(w*.80/39,h*(w>400?.595:.82)/25), x0=x+(w-39*size)/2,y0=y+h*(w>400?.055:.09);
    g.fillStyle='#192e40';g.globalAlpha=p*.55;g.fillRect(x,y,w,h);
    for(let row=0;row<relicRows.length;row++){
      for(let col=0;col<relicRows[row].length;col++){
       if(relicRows[row][col]!=='#')continue;
       const i=1+row*39+col;
       const settle=smooth((t-(Math.abs(col-19)*.028+row*.038+rand(i,3)*.34))/.62);
       const x1=x0+col*size, y1=y0+row*size;
       if(t>.02&&settle>.01){
        g.globalAlpha=p*settle*(.72+rand(i,1)*.26);
        g.fillStyle=col===19 || row===4?'#ffe3ac':'#c6e8ea';
        g.fillRect(x1,y1,Math.max(1,size*.83),Math.max(1,size*.83));
       }
      }
    }
  }else if(key==='snow'){
    const n=190,q=Math.floor(t*9);
    for(let i=0;i<n;i++){
      const a=(rand(i,2)+t*.025)%1,b=rand(i,9),alpha=rand(i,q)*.62;
      g.globalAlpha=alpha*p;g.fillStyle=i%3===0?'#f8eee2':col;
      g.fillRect(x+a*w,y+b*h,Math.max(1,w*.015),Math.max(1,h*.013));
    }
  }else if(key==='orbits'){
   g.globalAlpha=.86*p;glyph(g,x,y,w,h,t,col);
  }else if(key==='wood'){
   const texture=plate('walnut');
   const flow=smooth((t-.28)/1.85), cap=h*flow;
   if(texture.complete&&texture.naturalWidth&&cap>.5){
     g.save();g.beginPath();g.rect(x,y,w,cap);g.clip();
     g.globalAlpha=.92*p;g.drawImage(texture,x,y,w,h);g.restore();
   }
   g.globalAlpha=.88*p;g.fillStyle='#ffebc2';g.font='400 '+Math.max(18,w*.072)+'px monospace';g.textAlign='center';
   g.fillText('3:33',x+w/2,y+h*.19);
   if(flow>0&&flow<1){g.globalAlpha=.28;g.fillStyle='#e8aa70';g.fillRect(x,y+cap,w,1.5);}
  }else if(key==='prism'){
   const xv=x+w*.71,yv=y+h*.47;
   for(let i=0;i<13;i++){
    g.globalAlpha=p*(.12+.31*rand(i,3));g.fillStyle=rgb[i%7];g.beginPath();
    g.moveTo(xv,yv);g.lineTo(x+rand(i,5)*w,y);g.lineTo(x+rand(i,7)*w,y+h);g.closePath();g.fill();
    g.strokeStyle='#c4dbdc';g.lineWidth=.8;g.stroke();
   }
  }else if(key==='story'){
   g.fillStyle='#263643';g.fillRect(x,y,w,h);
   const u=x+w*(.55+t*.009);
   g.fillStyle='#d9bd90';g.beginPath();g.arc(u,y+h*.28,h*.09,0,Math.PI*2);g.fill();
   for(let i=0;i<4;i++){
    g.globalAlpha=.78*p;g.fillStyle=['#607a7c','#455a5b','#354749','#203034'][i];
    g.beginPath();g.moveTo(x,y+h);
    for(let j=0;j<=32;j++){g.lineTo(x+j*w/32,y+h*(.47+i*.12+Math.sin(j*.24+i)*.10));}g.lineTo(x+w,y+h);g.fill();
   }
   for(let i=0;i<5;i++){const f=x+w*(.24+(i*.10+t*.014)%1);const d=y+h*(.21+Math.sin(i+2)*.07);g.strokeStyle='#d7d6c1';g.lineWidth=2;g.beginPath();g.moveTo(f-5,d);g.quadraticCurveTo(f-1,d-5,f,d);g.quadraticCurveTo(f+4,d-5,f+7,d);g.stroke();}
  }else if(key==='door'){
   let dx=x+w*.51,dy=y+h*.37;
   let aura=g.createRadialGradient(dx,dy+h*.11,1,dx,dy+h*.11,h*.61);
   aura.addColorStop(0,'#ffa9584d');aura.addColorStop(1,'#1a0d0000');
   g.fillStyle=aura;g.fillRect(x,y,w,h);
   g.fillStyle='#e39d59';g.fillRect(dx-w*.072,dy,w*.115,h*.36);
   g.fillStyle='#683f26';g.fillRect(dx-w*.061,dy+h*.021,w*.087,h*.331);
   g.strokeStyle='#ba8350';g.lineWidth=Math.max(1,w*.004);g.strokeRect(dx-w*.054,dy+h*.039,w*.066,h*.12);g.strokeRect(dx-w*.054,dy+h*.184,w*.066,h*.136);
   g.fillStyle='#fee5b3';g.fillRect(dx+w*.034,dy,w*.009,h*.36);g.fillRect(dx+w*.011,dy+h*.173,w*.012,h*.009);
   const spill=g.createLinearGradient(0,dy+h*.35,0,y+h);spill.addColorStop(0,'#ffa3449e');spill.addColorStop(1,'#99530a00');
   g.fillStyle=spill;g.beginPath();g.moveTo(dx-w*.072,dy+h*.36);g.lineTo(dx+w*.05,dy+h*.36);g.lineTo(dx+w*.25,y+h);g.lineTo(dx-w*.18,y+h);g.fill();
  }
  g.globalCompositeOperation='multiply';g.globalAlpha=(key==='pixels'?.14:.30)*p;g.fillStyle='#070d11';
  const step=key==='pixels'?5:Math.max(3,w*.018);
  for(let j=0;j<h;j+=step)g.fillRect(x,y+j,w,Math.max(1,step*.28));
  g.restore();
  if(!ref)return;
  // The cast light on the puddles is a separate layer from the phosphor image.
  const ry=typeof ref==='number'?ref:y+h+((830-(y+h))*.67);
  const shine=g.createRadialGradient(x+w*.51,ry,1,x+w*.51,ry,w*.86);
  shine.addColorStop(0,col+'55');shine.addColorStop(1,col+'00');
  g.save();g.globalCompositeOperation='screen';g.globalAlpha=.63*p;g.fillStyle=shine;
  for(let j=0;j<20;j++){const line=ry+j*(limit?4.9:3);const shift=14*Math.sin(t*2+j*.61);const l=rand(j,6)*w*.75;
   g.fillRect(x+w*.51-l*.52+shift,line,l,1+rand(j,2)*2.1);}
  g.restore();
 }
  // The receiver has two clocks: picture faults play once; the copy holds for the reader.
 const graveFaults={
   clock:['reverse','#dfad6d',2.9],clause:['ruling','#b1c9e0',2.8],
   'first-light':['collapse','#afddad',3.1],glass:['residue','#c4d4ce',2.7],
   'glass-2':['cathedral','#d5bddc',3.8],current:['current','#d7ce85',3.5],
   distributed:['relay','#98d5c9',3.4],eternal:['lock','#e8c187',3.6],
   'dead-air':['snow','#bad2d7',3.9],'signal-copy':['jam','#ecc19d',3.7],
   door:['door','#e9b36f',3.5],trademark:['mark','#d2a994',2.8]
 };
 const sidereal=[[.14,.36],[.18,.18],[.29,.11],[.32,.31],[.45,.17],[.55,.15],[.68,.26],[.81,.14],[.88,.34],[.73,.38],[.58,.47],[.49,.32],[.37,.43],[.23,.42]];
 function newFault(g,rect,look,t){
   const [which,col,seconds]=graveFaults[look]||['residue','#bdd4cb',2.8];
   const [x,y,w,h,rad]=rect;const u=smooth(t/seconds);
   g.save();g.beginPath();g.roundRect(x,y,w,h,rad);g.clip();
   g.translate(x,y);g.scale(w,h);
   const halo=(px,py,r,c)=>{const a=g.createRadialGradient(px,py,0,px,py,r);a.addColorStop(0,c);a.addColorStop(1,c.slice(0,7)+'00');return a;};
   const trace=(points,color,width=.003)=>{
     g.strokeStyle=color;g.lineWidth=width;g.beginPath();points.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.stroke();
   };
   g.globalCompositeOperation='screen';
   g.fillStyle=halo(.48,.44,.7,col+'27');g.fillRect(0,0,1,1);
   if(which==='reverse'){
    const stamps=['19:87:∞','19:87:∞','19:87:∞'];
    g.font='500 .16px monospace';g.textAlign='center';g.textBaseline='middle';
    stamps.forEach((str,i)=>{g.globalAlpha=.22+.08*i;g.fillStyle=col;g.fillText(str,.50+Math.sin(i*3+t*2)*.12*(1-u),.15+i*.095,.84);});
    const p=.79-.69*u;g.fillStyle=halo(.52,p,.29,col+'5c');g.fillRect(0,p-.035,1,.07);
   }else if(which==='ruling'){
    for(let i=0;i<15;i++){const p=smooth((t-i*.062)/.65), yy=.13+i*.047;
     trace([[.08,yy],[.08+(i%4===0?.82:.65)*p,yy]],col+(i%4===0?'53':'29'),.0018);}
    const p=.14+.69*u; g.fillStyle=col+'38';g.fillRect(.07,p,.87,.02);
   }else if(which==='collapse'){
    const rise=smooth((t-.17)/2.4);
    const band=Math.max(.008,.63*rise);
    g.fillStyle=halo(.50,.48,.55,col+'aa');g.fillRect(.04,.48-band/2,.92,band);
    trace([[.12,.48],[.88,.48]],col+'76',.004*(1-rise)+.001);
   }else if(which==='residue'){
    const n=140;
    for(let i=0;i<n;i++){const lag=rand(i,3)*1.85, a=smooth((t-lag)/.7)*(.08+rand(i,2)*.25);g.globalAlpha=a;g.fillStyle=col;
     const px=rand(i,1),py=rand(i,7);g.fillRect(px,py,.002+rand(i,9)*.008,.001+rand(i,4)*.003);}
   }else if(which==='cathedral'){
    const colors=['#d8bc81','#98b7d6','#cd96ad','#a7a4d0','#89b8a5'];
    sidereal.forEach(([px,py],i)=>{
      const p=smooth((t-i*.11)/1.03), there=sidereal[(i+1)%sidereal.length];
      g.globalAlpha=p*.85;trace([[px,py],there],colors[i%5]+'b0',.0023);
      const edge=sidereal[(i+4)%sidereal.length];g.globalAlpha=p*.57;trace([[px,py],edge],colors[(i+2)%5]+'a0',.002);
      g.fillStyle=halo(px,py,.12,colors[i%5]+'d8');g.fillRect(px-.12,py-.12,.24,.24);
      g.fillStyle=colors[i%5];g.fillRect(px-.003,py-.003,.006,.006);
    });
   }else if(which==='current'){
     for(let j=0;j<9;j++){
      const py=.12+j*.096, off=j*.13, progress=smooth((t-off)/2.4);
      const pts=[[.04,py],[.16,py],[.20,py-.026],[.43,py-.026],[.46,py+.02],[.68,py+.02],[.71,py],[.96,py]];
      trace(pts,col+'29',.0016);
      const rx=.045+progress*.89;
      const ry=rx<.2||rx>.71?py:rx<.44?py-.026:py+.02;
      g.fillStyle=halo(rx,ry,.12,col+'cb');g.fillRect(rx-.13,ry-.040,.26,.08);
     }
   }else if(which==='relay'){
    for(let i=0;i<5;i++){
     const px=.15+i*.177, py=.13+(i%2)*.11, p=smooth((t-.26*i)/.71);
     g.globalAlpha=p*.85;
     trace([[px,py],[px,py+.22],[.5,.43]],col+'64',.0021);
     for(let k=0;k<6;k++){const rd=.018+k*.015*p;g.strokeStyle=col+'7d';g.lineWidth=.0015;g.beginPath();g.arc(px,py,rd,0,Math.PI*2);g.stroke();}
     g.fillStyle=halo(px,py,.09,col+'9d');g.fillRect(px-.10,py-.1,.20,.20);
    }
   }else if(which==='lock'){
    const phase=smooth(t/2.45);
    for(let i=0;i<7;i++){
     const px=.12+i*.126, drop=.09+Math.sin(i*2.8+t*3)*.13*(1-phase);
     trace([[px,drop],[px,drop+.045],[px+.084*phase,drop+.045]],col+(i===3?'c5':'65'),.0028);
    }
    const p=.12+phase*.76;g.fillStyle=halo(p,.15,.16,col+'49');g.fillRect(p-.20,0,.40,.34);
   }else if(which==='snow'||which==='jam'){
    const last=t>=seconds-.03;
    for(let i=0;i<260;i++){
     const seed=last?15:Math.floor(t*7);
     const p=rand(i,2),q=rand(i,4),w=.002+rand(i,7)*(which==='jam'?.09:.021);
     g.globalAlpha=(.06+rand(i,seed)*.31)*smooth((t-.05)/.64);g.fillStyle=i%7===0?'#fbeacc':col;
     g.fillRect(p,q,w,.001+rand(i,9)*.004);
    }
    if(which==='jam'){
     const reach=smooth(t/seconds), py=.24+.47*reach;g.globalAlpha=.8;
     for(let i=0;i<3;i++){trace([[.05,py+i*.019],[.30,py+i*.019],[.34,py+i*.019-.04],[.89,py+i*.019-.04]],col+'71',.004);}
    }
   }
   g.restore();
   // Phosphor response spills a localized trace of reflected light onto wet bezels.
   if(which!=='door'&&which!=='mark'){
     const spill=g.createRadialGradient(x+w*.52,y+h*.96,Math.max(1,h*.08),x+w*.52,y+h*.96,h*.57);
     spill.addColorStop(0,col+'26');spill.addColorStop(1,col+'00');
     const power=smooth((t-.24)/1.65);
     g.save();g.globalCompositeOperation='screen';g.globalAlpha=power*.83;
     g.fillStyle=spill;g.fillRect(x-w*.04,y+h*.90,w*1.08,h*.46);g.restore();
   }
   if(which==='door'||which==='mark'){
    const [px,py,bw,bh]=rect;
    const hall=plate('hall');
    const fade=which==='mark'?1:smooth((t-.25)/2.35);
    if(hall.complete&&hall.naturalWidth){
      g.save();g.beginPath();g.roundRect(px,py,bw,bh,rect[4]);g.clip();
      g.globalAlpha=fade*.96;
      g.drawImage(hall,px,py,bw,bh);
      g.globalCompositeOperation='screen';
      const light=g.createRadialGradient(px+bw*.51,py+bh*.30,0,px+bw*.51,py+bh*.30,bw*.42);
      light.addColorStop(0,'#db9b5637');light.addColorStop(1,'#d39a5000');g.fillStyle=light;g.fillRect(px,py,bw,bh);
      g.globalAlpha=.23;g.fillStyle='#030206';g.globalCompositeOperation='multiply';
      for(let scan=0;scan<bh;scan+=3.8)g.fillRect(px,py+scan,bw,.8);
      g.restore();
    } else {
      projection(g,[px+bw*.07,py,bw*.86,bh*.71,14],'door','#e5a35b',fade,t,false);
    }
    if(which==='mark'){
      const fade=smooth((t-.85)/.48);g.save();g.globalAlpha=fade*.86;
      g.fillStyle='#efd9b0';g.font='500 '+Math.max(16,bw*.115)+'px monospace';g.textAlign='left';g.fillText('™',px+bw*.62,py+bh*.275);g.restore();
    }
   }
 }
 function acquire(g,rect,look,t){
   const [x,y,w,h,radius]=rect;
   const until=look==='tube'?2.15:1.95;
   if(t>=until)return;
   const p=smooth(t/until);
   g.save();g.beginPath();g.roundRect(x,y,w,h,radius);g.clip();
   g.translate(x,y);g.scale(w,h);
   if(look==='tube'){
     // Vertical hold loses the frame twice before the phosphor settles.
     const phase=(t*.885+.13)%1;
     g.globalAlpha=(1-p)*.77;
     g.fillStyle='#040808';g.fillRect(0,phase-.13,1,.13);
     g.fillStyle='#d3dfcc';g.fillRect(0,phase-.13,1,.007);
     g.fillStyle='#222f29';g.fillRect(0,phase,1,.04);
   }else{
     const curtain=.125*p;
     g.fillStyle='#03070bdf';g.fillRect(0,0,curtain,1);g.fillRect(1-curtain,0,curtain,1);
     g.fillStyle='#a6c5cd61';g.fillRect(curtain,0,.003,1);g.fillRect(1-curtain-.003,0,.003,1);
   }
   g.restore();
 }

 const descriptions={
  night:'An everyday living-room television waits in standby.',tube:'A cathode-ray tube warms into colored test bars.',
  lcd:'An old 4:3 signal appears within the widescreen monitor.',handset:'Grain from a walnut cabinet grows across a phone screen.',
  pixel:'Failed pixels assemble the Last Television hanging from the antenna cross.',story:'An unmonetized landscape plays on an obsolete frequency.',
  clock:'A television sits dark in the wet graveyard.', 'first-light':'The first television glows with a weak unpowered signal.',
  wide:'In a fixed wide shot, separate pictures wake across abandoned television sets and reflect in the water.',
  glass:'Different phosphor patterns are visible up close.',current:'The discarded sets keep glowing through unplugged cables.',distributed:'Several screens carry distinct signals in the same graveyard.',eternal:'The signals remain', 'dead-air':'A different receiver pulls a picture out of static.',
  door:'A small lit door appears inside the glass.',trademark:'A trademark symbol stamps the unaltered image of the door.'
 };
 const dur=k=>(graveFaults[k]?.[2]||({wide:5.0,'first-light':1.55,story:5.5,pixel:2.85,handset:2.55,firmware:2.12,refused:1.58,door:1.9,trademark:.3,tube:2.44,lcd:2.27,'dead-air':1.25,'signal-copy':1.1}[k]||0));
 let rabbitPoster;
 function still(){
   if(!rabbitPoster){rabbitPoster=new Image();rabbitPoster.src='programs/cartoon/poster.webp';}
   return rabbitPoster;
 }
 function lens(el,scene,look,on){
   let g;try{g=el.getContext('2d',{alpha:false});}catch{return;}
   if(!g)return;
   const room=scene.dataset.form==='infection';
   const lookPlate={night:'tube',tube:'tube',lcd:'lcd',handset:'handset',pixel:'pixel',story:'story',firmware:'pixel',refused:'pixel'};

   const key=room?lookPlate[look]:'yard';
   const area=scene.querySelector('.af-record');
   const cue=area.querySelector('.af-cue:not([hidden])');
   let variant, img, glass, receivers;
   let box='',raf=0,start=0,last=-100,dead=false,end=dur(look),subscribed;
   const isWide=look==='wide';
   const rabbit=look==='story'&&on?document.createElement('video'):null;
   const poster=look==='story'?still():null;
   const matchedYard=!room&&!isWide&&afPlates['grave_'+look];
   const posterReady=()=>{if(!dead&&!on)render(end);};
   poster?.addEventListener('load',posterReady,{once:true});
   if(rabbit){
     rabbit.src='programs/cartoon/clip.mp4';rabbit.muted=true;rabbit.playsInline=true;rabbit.preload='auto';
     rabbit.play().catch(()=>{});
   }
   function choose(w,h){
     const tall=w/h<=1.04;
     const option=matchedYard?'grave_'+look:room?(tall&&afPlates[key+'_portrait']?key+'_portrait':key):isWide?(tall&&afPlates.yard_ensemble?'yard_ensemble':'yard'):(tall&&afPlates.yard_portrait?'yard_portrait':'yard');
     if(option===variant)return img.complete&&img.naturalWidth;
     if(subscribed)img.removeEventListener('load',subscribed);
     variant=option;img=plate(variant);
     const spec=afPlates[variant];
     receivers=variant==='yard_ensemble'?spec.receivers:yard;
     glass=matchedYard||room||variant==='yard_portrait'?spec.rect:(look==='glass'||look==='glass-2')?yard[4]:look==='current'?yard[7]:yard[0];
     box='';
     if(img.complete&&img.naturalWidth)return true;
     subscribed=()=>{if(!dead){if(on){start=0;cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);}render(on?0:end);}};
     img.addEventListener('load',subscribed,{once:true});return false;
   }
   function ink(g,rect,strength=.55){
     g.save();const [x,y,w,h,rad]=rect;
     g.beginPath();g.roundRect(x,y,w,h,rad);g.clip();
     const soft=g.createRadialGradient(x+w*.5,y+h*.5,1,x+w*.5,y+h*.5,w*.66);
     soft.addColorStop(0,'rgba(3,8,10,'+strength+')');
     soft.addColorStop(.67,'rgba(3,8,10,'+(strength*.86)+')');
     soft.addColorStop(1,'rgba(3,8,10,.06)');
     g.fillStyle=soft;g.fillRect(x,y,w,h);
     g.restore();
   }
   function layout(w,h,dx,dy,scale,rect){
     if(look==='wide'){scene.dataset.glassReady='true';return;}
     const [x,y,tw,th]=rect;
     const narrow=look==='handset';
     const smallArt=look==='pixel'||look==='door'||look==='trademark';
     const fraction=narrow?.86:matchedYard?.94:.89;
     const textW=Math.min(w-22,tw*scale*fraction);
     const textH=Math.min(h*.69,th*scale*(smallArt?.46:.92));
     const x2=Math.min(w-textW/2-12,Math.max(textW/2+12,dx+(x+tw/2)*scale));
     const y2=Math.min(h-textH/2-56,Math.max(textH/2+14,dy+(y+th*(smallArt?.76:look==='glass-2'?.57:.50))*scale));
     area.style.setProperty('--cg-x',x2.toFixed(2)+'px');
     area.style.setProperty('--cg-y',y2.toFixed(2)+'px');
     const size=[Math.round(textW),Math.round(textH)].join(':');
     if(size===box)return;box=size;
     area.style.setProperty('--cg-w',textW+'px');
     area.style.setProperty('--cg-h',textH+'px');
     let n=Math.min(32,Math.max(21,Math.min(textW/10.25,textH/(look==='pixel'?3.65:4.35))));
     area.style.setProperty('--cg-font',n+'px');
     for(let step=0;step<32&&n>16&&(cue.scrollHeight>textH+1||cue.scrollWidth>textW+1);step++){
       n-=.65;area.style.setProperty('--cg-font',n+'px');
     }
     scene.dataset.fitted=n.toFixed(1);
     scene.dataset.glassReady='true';
   }
   function render(t){
     const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;
     const dpr=Math.min(2,window.devicePixelRatio||1);
     if(el.width!==Math.round(w*dpr)||el.height!==Math.round(h*dpr)){el.width=Math.round(w*dpr);el.height=Math.round(h*dpr);}
     g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#030507';g.fillRect(0,0,w,h);
     if(!choose(w,h))return;
     scene.dataset.receiver=variant;
     const iw=img.naturalWidth,ih=img.naturalHeight;
     // No camera movement. Surround the set with the dark of the room, not a crop.
     const wide=look==='wide', handset=look==='handset', tall=w/h<=1.04;
     const wMax=w*(tall?(matchedYard?.943:.966):.91);
     const hMax=h*(matchedYard?.85:wide?.86:.91);
     let scale=Math.min(wMax/iw,hMax/ih);
     if(handset&&tall)scale=Math.min(w*.93/iw,h*.905/ih);
     if(room&&tall&&!handset&&ih>iw&&h>590)scale=Math.min(wMax*1.065/iw,hMax/ih);
     const dx=(w-iw*scale)/2,dy=(h-ih*scale)*.47;
     const grad=g.createRadialGradient(w*.49,h*.46,h*.1,w*.5,h*.48,Math.max(w,h)*.68);
     const warm=room&&(handset||look==='firmware'||look==='refused');
     grad.addColorStop(0,warm?'#221a16':'#152124');grad.addColorStop(.75,'#0a0e11');grad.addColorStop(1,'#05080a');
     g.fillStyle=grad;g.fillRect(0,0,w,h);
     let spill=spillMaps.get(img);
     if(!spill){
       spill=document.createElement('canvas');spill.width=96;spill.height=Math.max(40,Math.round(96*ih/iw));
       const sf=spill.getContext('2d');sf.filter='blur(7px) saturate(.65)';sf.drawImage(img,-6,-6,spill.width+12,spill.height+12);spillMaps.set(img,spill);
     }
     g.save();g.globalAlpha=.31;
     const surround=Math.max(w/iw,h/ih)*1.18;
     g.drawImage(spill,(w-iw*surround)/2,(h-ih*surround)/2,iw*surround,ih*surround);g.restore();
     let film=matted.get(img);
     if(!film){
       film=document.createElement('canvas');film.width=iw;film.height=ih;const f=film.getContext('2d');
       f.drawImage(img,0,0);f.globalCompositeOperation='destination-in';
       for(const vertical of [true,false]){
         const edge=f.createLinearGradient(0,0,vertical?0:iw,vertical?ih:0);
         const soft=vertical?.23:.075;
         edge.addColorStop(0,'#0002');edge.addColorStop(soft,'#000');edge.addColorStop(1-soft,'#000');edge.addColorStop(1,'#0001');
         f.fillStyle=edge;f.fillRect(0,0,iw,ih);
       }
       matted.set(img,film);
     }
     g.save();g.translate(dx,dy);g.scale(scale,scale);g.drawImage(film,0,0);
     if(room){
      const k=look==='tube'?smooth(t/1.8):look==='pixel'?smooth(t/1.4):smooth(t/1.15);
      const effect={tube:'bars',lcd:'pillar',handset:'wood',pixel:'pixels'}[look];
      const col={tube:'#abbbb1',lcd:'#a4bdc3',handset:'#ba8a52',pixel:'#a5d2cb',story:'#a5b6b6'}[look];
      if(effect)projection(g,glass,effect,col,k*(look==='pixel'?1:.76),t,false);
      if(look==='tube'||look==='lcd')acquire(g,glass,look,t);
      if(look==='story'){
       const art=rabbit?.readyState>=2?rabbit:still();
       if(art.videoWidth||art.naturalWidth){
        const [x,y,bw,bh,ra]=glass;
        const aw=art.videoWidth||art.naturalWidth,ah=art.videoHeight||art.naturalHeight;
        const crop=Math.min(aw/bw,ah/bh), sw=bw*crop,sh=bh*crop;
        g.save();g.beginPath();g.roundRect(x,y,bw,bh,ra);g.clip();g.globalAlpha=.86;
        g.drawImage(art,(aw-sw)/2,(ah-sh)/2,sw,sh,x,y,bw,bh);g.restore();
       }
      }
      if(look==='pixel'){
       g.save(); const [x,y,bw,bh,ra]=glass;g.beginPath();g.roundRect(x,y,bw,bh,ra);g.clip();
       const dim=g.createLinearGradient(0,y+bh*.44,0,y+bh*.91);dim.addColorStop(0,'#02101900');dim.addColorStop(1,'#02090eec');g.fillStyle=dim;g.fillRect(x,y+bh*.44,bw,bh*.56);g.restore();
      }else if(look==='firmware'||look==='refused'){
       const [x,y,bw,bh,ra]=glass;
       g.save();g.beginPath();g.roundRect(x,y,bw,bh,ra);g.clip();
       const warm=g.createRadialGradient(x+bw*.50,y+bh*.49,1,x+bw*.50,y+bh*.49,bw*.63);
       warm.addColorStop(0,'#2c1618ef');warm.addColorStop(.75,'#160c0eb0');warm.addColorStop(1,'#08070a86');
       g.fillStyle=warm;g.fillRect(x,y,bw,bh);
       g.fillStyle='#6e494a';g.globalAlpha=.45;g.fillRect(x+bw*.14,y+bh*.82,bw*.72,2);
       g.fillStyle='#e89a83';g.globalAlpha=.8;
       const worked=look==='firmware'?Math.min(.61, Math.floor(t*4)*.095):.61*(1-smooth(t/1.3));
       g.fillRect(x+bw*.14,y+bh*.82,bw*.72*worked,2);
       g.restore();
      }else ink(g,glass,look==='night'?.48:look==='story'?.71:.64);
     }else if(matchedYard){
       newFault(g,glass,look,t);
       if(look!=='door'&&look!=='trademark')ink(g,glass,look==='glass-2'?.36:.43);
     }else{
       const showAll=['wide','glass','glass-2','current','distributed','eternal'].includes(look);
       if(showAll){
        if(wide||variant==='yard'){
         for(let i=0;i<receivers.length;i++){
          const q=receivers[i],v=wide?smooth((t-q[7])/.77):1;
          projection(g,q,q[5],q[6],.83*v,t+i*.15,q[8]??true,i>5);
         }
        }else{
          const picture=look.startsWith('glass')?'prism':look==='current'?'orbits':'snow';
          const col=look==='current'?'#cbd6a0':'#bbd4dc';
          projection(g,glass,picture,col,.70,t,false);
        }
       }else if(look==='first-light'||look==='dead-air'||look==='signal-copy'){
         projection(g,glass,'snow','#bed5d0',.59*smooth((t-.10)/.78),t,true);
       }else if(look==='door'||look==='trademark'){
         const door=[glass[0]+glass[2]*.09,glass[1],glass[2]*.82,glass[3]*.62,18];
         projection(g,door,'door','#df9d5c',look==='door'?smooth((t-.16)/1.18):1,t,false);
         if(look==='trademark'&&t>.16){
          g.save();g.fillStyle='#ebd9b8';g.font='500 '+Math.max(18,glass[2]*.10)+'px monospace';g.textAlign='left';g.fillText('™',glass[0]+glass[2]*.62,glass[1]+glass[3]*.265);g.restore();
         }
       }
       if(!wide&&look!=='door'&&look!=='trademark')ink(g,glass,.67);
     }
     g.restore();
     layout(w,h,dx,dy,scale,glass);
     if(t===end)scene.dataset.glassSettled='true';
   }
   function loop(now){
     if(dead)return;if(!start)start=now;
     const time=Math.min(end,(now-start)/1000);
     if(now-last>=32||time===end){last=now;render(time);}
     if(time<end)raf=requestAnimationFrame(loop);
   }
   const resize=new ResizeObserver(()=>{const elapsed=start?(performance.now()-start)/1000:0;render(on?Math.min(end,elapsed):end);});
   resize.observe(el);
   function begin(){if(dead)return;render(on?0:end);if(on&&end>0)raf=requestAnimationFrame(loop);}
   begin();
   document.fonts.ready.then(()=>{if(!dead){box='';render(on?Math.min(end,start?(performance.now()-start)/1000:0):end);}});
   return ()=>{dead=true;cancelAnimationFrame(raf);resize.disconnect();if(img&&subscribed)img.removeEventListener('load',subscribed);poster?.removeEventListener('load',posterReady);if(rabbit){rabbit.pause();rabbit.removeAttribute('src');rabbit.load();}};
 }
 routes.forEach((id,i)=>{
  const el=$(id),cues=[...el.querySelectorAll('.af-cue')],next=el.querySelector('.af-next');
  const forward=el.querySelector('.af-forward,.af-end'),canvas=el.querySelector('canvas');let p=0,was=false,cleanup,animations=[];
  function display(j,allowMotion=true){
    if(!cues[j])return;
    const anim=allowMotion&&!reduceMotion.matches&&!document.hidden;
    const outgoing=anim&&canvas&&i===2&&el.dataset.glassReady&&j!==p;
    if(outgoing&&canvas.width&&canvas.height){
      // Leave the previous set in place just long enough for it to recede.
      const shadow=document.createElement('canvas');shadow.className='af-previous';shadow.setAttribute('aria-hidden','true');
      shadow.width=canvas.width;shadow.height=canvas.height;shadow.getContext('2d').drawImage(canvas,0,0);canvas.after(shadow);
      shadow.animate([{opacity:1},{opacity:0}],{duration:360,easing:'ease-in'}).finished.then(()=>shadow.remove(),()=>shadow.remove());
    }
    cleanup?.();animations.splice(0).forEach(a=>a.cancel());
    p=j;const cue=cues[j], last=p===cues.length-1,look=cue.dataset.look;
    el.dataset.look=look;
    const projected=!!canvas;
    el.classList.toggle('af-projected',projected);
    delete el.dataset.glassReady;delete el.dataset.glassSettled;delete el.dataset.fitted;
    cues.forEach((n,k)=>{n.hidden=k!==p;});
    next.hidden=last;forward.hidden=!last;
    if(last&&document.activeElement!==el&&el.contains(document.activeElement)){
     if(forward.tagName==='A')forward.focus({preventScroll:true});else el.focus({preventScroll:true});
    }
    if(canvas){el.setAttribute('aria-description',descriptions[look]||'');cleanup=lens(canvas,el,look,anim);}
    if(anim&&cue.animate&&canvas){
      // Fade the entire new cabinet, not just the text on its glass.
      if(i===2){
        animations.push(canvas.animate([{opacity:0},{opacity:1}],{duration:920,delay:150,easing:'cubic-bezier(.23,.62,.32,1)',fill:'backwards'}));
        animations.push(cue.animate([{opacity:0},{opacity:1}],{duration:650,delay:380,easing:'ease-out',fill:'backwards'}));
      }else{
        animations.push(cue.animate([{opacity:0},{opacity:1}],{duration:480,delay:170,easing:'ease-out',fill:'backwards'}));
      }
    }
    if(anim&&cue.animate){
      let rows=[...cue.children];
      if(i===0){rows.forEach((row,k)=>animations.push(row.animate(
        [{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0)'}],
        {duration:440,delay:Math.min(k*90,570),easing:'cubic-bezier(.22,.73,.13,1)',fill:'backwards'})));}

    }
    next.textContent=look==='firmware'?'Read update status':look==='first-light'?'Follow the light':look==='door'?'Keep watching':'Next transmission';
  }
  next.addEventListener('click',()=>display(p+1));
  el.addEventListener('keydown',e=>{
   if(e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
   if(e.key==='ArrowLeft'&&p>0){e.preventDefault();display(p-1);if(document.activeElement===el)next.focus({preventScroll:true});}
   if(e.key==='ArrowRight'&&p<cues.length-1){e.preventDefault();display(p+1);}
  });
  function enter(){
   if(view===id&&!was){display(0);if(i>=1){plate('hall');Object.keys(afPlates).filter(k=>k.startsWith('grave_')).forEach(plate);}if(i===0){plate('tube');if(afPlates.tube_portrait)plate('tube_portrait');}if(i===1){plate('yard');plate('walnut');['lcd','handset','pixel','story','lcd_portrait','pixel_portrait','story_portrait','yard_portrait','yard_ensemble'].filter(k=>afPlates[k]).forEach(plate);}}
   if(view!==id&&was){cleanup?.();animations.splice(0).forEach(a=>a.cancel());}
   was=view===id;
  }
  addEventListener('hashchange',enter);
  document.addEventListener('visibilitychange',()=>{if(was)display(p,false);});
  reduceMotion.addEventListener('change',()=>{if(was)display(p,false);});
  enter();
 });
}

{
 const cal={
  "desk": {
    "plane": [
      129,
      256,
      863,
      664,
      48
    ],
    "file": "desk.webp",
    "size": [
      1122,
      1402
    ]
  },
  "phone": {
    "plane": [
      155,
      109,
      631,
      1204,
      100
    ],
    "file": "phone.webp",
    "size": [
      968,
      1402
    ]
  },
  "speaker": {
    "ring": [
      490,
      266,
      196,
      105
    ],
    "base": 961,
    "file": "speaker.webp",
    "size": [
      978,
      1384
    ]
  }
}
;
 const section=$('testimony'),stage=section.querySelector('.te-stage'),canvas=section.querySelector('.te-optics');
 const g=canvas.getContext('2d',{alpha:true});
 const record=section.querySelector('.te-record'),plate=section.querySelector('.te-plate img');
 const assembly=[...section.querySelectorAll('.te-assembly figure')];
 const cues=[...section.querySelectorAll('.te-cue')],nextText=section.querySelector('.te-next'),end=section.querySelector('.te-end');
 const locationOf=k=>'programs/testimony/'+cal[k].file;
 const shots=Object.fromEntries(Object.keys(cal).map(k=>[k,new Image()]));
 const durations={threshold:2.15,offer:3.2,replies:3,refusal:3.05,siri:8.5,reminder:4.2,repeat:5.8,chorus:4.2};
 const clamp=(lo,x,hi)=>Math.max(lo,Math.min(hi,x));
 const S=x=>{x=clamp(0,x,1);return x*x*(3-2*x);};
 const storeSize=(k,val)=>stage.style.setProperty('--te-'+k,val+'px');
 let index=0,mounted=false,device='',key='',start=0,tick=0,frame=0,animating=false,appearances=[],basis=null,ro;
 function prime(){for(const [id,img] of Object.entries(shots)){if(!img.getAttribute('src'))img.src=locationOf(id);}}
 function resize(){
   if(!mounted)return;
   const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
   const d=Math.min(devicePixelRatio||1,1.8);
   if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);}
   let src=cal[device];
   let text=[w*.10,h*.63,w*.80,h*.28], font=clamp(20,w*.056,35);
   if(src){
     const [iw,ih]=src.size,isPhone=device==='phone';
     const maxWidth=w*(isPhone?1.09:device==='speaker'?1.01:.97);
     const maxHeight=h*(device==='speaker'?.94:isPhone?.94:.92);
     const z=Math.min(maxWidth/iw,maxHeight/ih);
     const ix=(w-iw*z)/2,iy=(h-ih*z)*(device==='speaker'?.12:.44);
     storeSize('ix',ix);storeSize('iy',iy);storeSize('iw',iw*z);storeSize('ih',ih*z);
     basis={w,h,ix,iy,z};
     if(src.plane){
       const [px,py,pw,ph,pr]=src.plane;
       const x=ix+px*z,y=iy+py*z,u=pw*z,v=ph*z;
       const pad=device==='desk'?(key==='offer'?[.123,.275,.645,.57]:key==='threshold'?[.102,.18,.79,.71]:[.117,.235,.765,.63]):[.091,.126,.818,.56];
       text=[x+u*pad[0],y+v*pad[1],u*pad[2],v*pad[3]];
       ['sx','sy','sw','sh','rad'].forEach((k,i)=>storeSize(k,[x,y,u,v,pr*z][i]));
       basis.glass=[x,y,u,v,pr*z];
       font=isPhone?clamp(17,text[2]/10.25,30):clamp(17,text[2]/(key==='offer'?10.2:11.75),key==='threshold'?27:31);
     }else if(src.ring){
       const [rx,ry,rw,rh]=src.ring;
       basis.ring=[ix+rx*z,iy+ry*z,rw*z,rh*z];
       const speakerBase=iy+(src.base??ih*.68)*z;
       const width=Math.min(660,w*.86);
       const y=clamp(h*.55,speakerBase+8,h*.68);
       text=[(w-width)/2,y,width,h-y-14];font=clamp(21,width*.06,36);
     }
   }else{
     const width=Math.min(w*.86,690);text=[(w-width)/2,h*.63,width,h*.29];
     const anchor=stage.getBoundingClientRect();
     const projections=assembly.map(el=>{
      const c=cal[el.dataset.surface],b=el.getBoundingClientRect(),[iw,ih]=c.size;
      const z=Math.min(b.width/iw,b.height/ih);
      const x=b.left-anchor.left+(b.width-iw*z)/2,y=b.top-anchor.top+(b.height-ih*z)/2;
      if(c.plane)return {glass:c.plane.map((v,i)=>i===0?x+v*z:i===1?y+v*z:v*z)};
      return {ring:c.ring.map((v,i)=>i===0?x+v*z:i===1?y+v*z:v*z)};
     });
     basis={w,h,projections};font=clamp(23,width*.075,42);
   }
   ['tx','ty','tw','th'].forEach((k,i)=>storeSize(k,text[i]));
   const active=cues[index]; const setSize=f=>stage.style.setProperty('--te-size',f+'px');
   setSize(font);
   for(let i=0;i<33&&font>15.8&&(active.scrollHeight>text[3]+.5||active.scrollWidth>text[2]+1);i++){font-=.5;setSize(font);}
   section.dataset.fit=font.toFixed(1);
   section.dataset.laidOut='true';
   draw(animating?tick:durations[key]);
 }
 function gleam(x,y,xr,yr,color,power){
   if(!power)return;
   g.save();g.translate(x,y);g.scale(xr,yr);
   const l=g.createRadialGradient(0,0,.04,0,0,1);l.addColorStop(0,color+'86');l.addColorStop(.47,color+'37');l.addColorStop(1,color+'00');
   g.globalCompositeOperation='screen';g.globalAlpha=power;g.fillStyle=l;g.fillRect(-1,-1,2,2);g.restore();
 }
 function roundRect(r){g.beginPath();g.roundRect(...r);g.clip();}
 function desk(t,b){
   const [x,y,w,h,r]=b.glass, motion=S(t/2.25);
   g.save();roundRect([x,y,w,h,r]);
   const cap=Math.max(1,w*.0034);
   const scan=g.createLinearGradient(0,y,0,y+h);
   scan.addColorStop(0,'#181a2000');scan.addColorStop(.12,'#eae5be3c');scan.addColorStop(.25,'#eae5be00');
   const sy=y+h*(.60*(motion-1));
   g.fillStyle=scan;g.globalAlpha=.53*(1-motion);g.fillRect(x,sy,w,h);
   g.globalAlpha=1;
   for(let line=0;line<h;line+=Math.max(3,w*.012)){
     g.fillStyle='#293c4230';g.fillRect(x,y+line,w,cap);
   }
   if(key==='replies'||key==='refusal'){
     // The pointer moves without input; there are no clickable choices in the document.
     const first=S((t-.22)/.8), second=S((t-1.33)/.7);
     const px=x+w*(.88-.79*first+.01*second),py=y+h*(.86-.43*first+.20*second);
     const sz=Math.max(8,w*.041);
     g.fillStyle='#fdf8da';g.strokeStyle='#2b302a';g.lineWidth=Math.max(1,w*.003);
     g.beginPath();g.moveTo(px,py);g.lineTo(px+sz*.66,py+sz*.64);g.lineTo(px+sz*.38,py+sz*.63);
     g.lineTo(px+sz*.49,py+sz*.95);g.lineTo(px+sz*.31,py+sz);g.lineTo(px+sz*.20,py+sz*.72);
     g.lineTo(px,py+sz*.88);g.closePath();g.fill();g.stroke();
   }
   if(key!=='threshold'){
    // Chrome wire: soft CRT bloom with highlight, dark edge and a narrow hard specular.
    const mirror=key==='offer', exit=key==='refusal'?S((t-1.83)/1.14):0;
    const scale=w*(mirror?.18:.11);
    const lift=(1-S(t/.89))*h*.16;
    const px=x+w*(mirror?.864:.876)+w*.12*exit,py=y+h*(mirror?.72:.82)+lift;
    g.translate(px,py);g.scale(scale,scale);g.rotate(.19*(1-S(t/.9))-.20*exit);
    const wire=(width,paint,ox=0,oy=0)=>{
      g.save();g.translate(ox,oy);g.beginPath();g.moveTo(-.29,.43);
      g.bezierCurveTo(-.34,.04,-.36,-.36,-.13,-.50);
      g.bezierCurveTo(.11,-.64,.31,-.48,.33,-.26);
      g.lineTo(.38,.26);
      g.bezierCurveTo(.40,.54,.05,.58,.04,.29);
      g.lineTo(.01,-.27);g.lineWidth=width;g.lineCap='round';g.strokeStyle=paint;g.stroke();g.restore();
    };
    let glow=g.createLinearGradient(-.36,0,.4,0);
    glow.addColorStop(0,'#777c82');glow.addColorStop(.24,'#eff2ef');glow.addColorStop(.53,'#a1aab5');glow.addColorStop(.76,'#444b54');glow.addColorStop(1,'#b0b9bf');
    wire(.15,'#292e32a8',.033,.037);wire(.11,'#363f45');wire(.084,glow);wire(.018,'#ffffffd4',-.026,-.01);
    if(mirror){
      const blink=1-.92*Math.exp(-Math.pow((t-2.08)/.091,2));
      for(const x of [-.22,.116]){
       g.fillStyle='#22262b';g.beginPath();g.ellipse(x,-.25,.108,.146*blink,-.10,0,Math.PI*2);g.fill();
       g.fillStyle='#f8f8ed';g.beginPath();g.ellipse(x-.007,-.251,.089,.126*blink,-.09,0,Math.PI*2);g.fill();
       g.fillStyle='#242e38';g.beginPath();g.ellipse(x-.025,-.235,.043,.067*blink,0,0,Math.PI*2);g.fill();
       g.fillStyle='#fff';g.fillRect(x-.039,-.26,.015,.016*blink);
      }
    }
   }
   g.restore();
 }
 const tones=['#a99beb','#8287e0','#6abaca','#ad64cb','#e298c3'];
 function siri(t,b){
   const [x,y,w,h,r]=b.glass;const cy=y+h*.835,cx=x+w*.50;
   const utter=S(t/.9)*(1-S((t-4.30)/1.15));
   const echo=S((t-5.48)/1.4);
   gleam(cx,cy,w*.51,h*.228,'#746ac3',.63*utter+.46*echo+.16);
   g.save();roundRect([x,y,w,h,r]);
   for(let j=0;j<5;j++){
    g.beginPath();g.strokeStyle=tones[j];g.lineWidth=Math.max(.7,w*(.0105-j*.00085));g.globalAlpha=.38+(j===0?.18:0);
    g.shadowColor=tones[j];g.shadowBlur=7;
    for(let u=0;u<=144;u++){
      const a=u/144,l=Math.sin(a*Math.PI)**2.5,e=(.002+.076*utter+.019*echo)*(1-j*.086);
      const q=Math.sin(a*(14+j*1.45)-t*(2+j*.27)+j*.79)+.46*Math.sin(a*(41+j*2)+2.3*t+j);
      const xx=x+w*(.092+.816*a),yy=cy+h*e*l*q;
      u?g.lineTo(xx,yy):g.moveTo(xx,yy);
    }
    g.stroke();
   }
   g.globalAlpha=.4+.2*echo;g.shadowBlur=3;g.fillStyle='#d6d8e3';
   g.beginPath();g.roundRect(x+w*.34,y+h*.969,w*.32,Math.max(1.5,h*.006),3);g.fill();
   g.restore();
 }
 function speaker(t,b){
   const [x,y,rx,ry]=b.ring;
   const speech=S(t/.72), fail=key==='repeat'?S((t-2.18)/1.96):S((t-2.62)/1.59);
   const power=(b.quiet??1)*(.70+.30*Math.sin(t*2.48)*Math.exp(-.8*t))*speech;
   const from=.55+t*(2.05-.9*fail), tail=1.30+2.84*fail;
   gleam(x,y,rx*1.85,ry*2.4,'#70aeb9',.53*power);
   gleam(x,y+ry*1.35,rx*1.2,ry*1.68,'#356a78',.25*power);
   const colors=key==='repeat'?['#5eaec3','#e6d1ad','#a28372']:['#527cb4','#71c8da','#e0eef1'];
   g.save();g.lineCap='round';
   const arc=(start,stop,color,width,alpha,blur=0)=>{
     g.beginPath();g.ellipse(x,y,rx,ry,0,start,stop);g.strokeStyle=color;g.lineWidth=width;
     g.globalAlpha=alpha*power;g.shadowColor=color;g.shadowBlur=blur;g.stroke();
   };
   const k=Math.max(1.35,rx*.024);
   arc(0,2*Math.PI,colors[0],k,.44+fail*.28,7);
   arc(from-tail,from,colors[0],k*1.6,.52,13);
   arc(from-tail*.78,from,colors[1],k*.99,.81,7);
   arc(from-.47,from,colors[2],k*.37,.93,2);
   if(key==='repeat'&&fail>.08)arc(from+2.4,from+2.81,colors[2],k*.64,fail*.75,6);
   g.restore();
 }
 function choir(t,b){
   const p=S(t/1.6), cadence=.80+.12*Math.sin((t-.2)*5.2)*Math.exp(-.25*t);
   const [crt,phone,echo]=b.projections;
   const [x,y,w,h,r]=crt.glass;
   g.save();roundRect([x,y,w,h,r]);g.globalCompositeOperation='screen';
   const tint=g.createRadialGradient(x+w*.52,y+h*.47,0,x+w*.52,y+h*.47,Math.max(w,h)*.74);
   tint.addColorStop(0,'#bbc894');tint.addColorStop(.68,'#344a41');tint.addColorStop(1,'#182523');
   g.fillStyle=tint;g.globalAlpha=p*.61*cadence;g.fillRect(x,y,w,h);
   g.fillStyle='#edecd3';g.globalAlpha=.34*p*cadence;
   for(let i=0;i<9;i++)g.fillRect(x+w*.14,y+h*(.22+i*.058),w*(i%3===0?.66:.48),Math.max(.5,h*.012));
   g.restore();
   siri(5.8+t*.72,phone);
   speaker(t,{...echo,quiet:.75});
   const y2=b.h*.583;
   g.save();g.lineWidth=1;g.strokeStyle='#d5caa361';g.beginPath();
   for(let i=0;i<=180;i++){const u=i/180;const wave=Math.sin(u*33-t*2.8)*Math.sin(Math.PI*u)**2*b.h*.008*p;
     i?g.lineTo(b.w*(.14+.72*u),y2+wave):g.moveTo(b.w*.14,y2);}
   g.globalAlpha=p;g.stroke();g.restore();
 }
 function draw(t){
   if(!g||!basis)return;
   const {w,h}=basis,d=canvas.width/w,dy=canvas.height/h;
   g.setTransform(d,0,0,dy,0,0);g.clearRect(0,0,w,h);
   if(device==='desk')desk(t,basis);
   else if(device==='phone')siri(t,basis);
   else if(device==='speaker')speaker(t,basis);
   else if(device==='chorus')choir(t,basis);
 }
 function advanceFrame(ts){
   if(!mounted||!animating)return;
   if(!start)start=ts;
   const t=Math.min(durations[key],(ts-start)/1000);
   if(t-tick>=.029||t===durations[key]){tick=t;draw(t);}
   if(t<durations[key])frame=requestAnimationFrame(advanceFrame);
   else {animating=false;section.dataset.settled='true';}
 }
 function show(i,motion=true){
  if(!cues[i])return;
  cancelAnimationFrame(frame);appearances.forEach(a=>a.cancel());appearances=[];
  const prev=device;index=i;
  const c=cues[i];key=c.dataset.beatName;device=c.dataset.device;
  section.dataset.key=key;section.dataset.device=device;
  section.setAttribute('aria-description',c.dataset.description);
  cues.forEach((q,j)=>q.hidden=j!==i);
  const isEnd=!c.dataset.next;const hadFocus=document.activeElement===nextText;
  nextText.hidden=isEnd;end.hidden=!isEnd;if(!isEnd)nextText.textContent=c.dataset.next;if(isEnd&&hadFocus)end.focus({preventScroll:true});
  plate.hidden=device==='chorus';
  if(cal[device]&&prev!==device){plate.src=locationOf(device);stage.style.setProperty('--te-room','url("'+locationOf(device)+'")');}
  animating=motion&&!reduceMotion.matches&&!document.hidden;start=0;tick=0;
  if(animating)delete section.dataset.settled;else section.dataset.settled='true';
  resize();
  if(animating){
   if(prev!==device&&device!=='chorus'){
    appearances.push(plate.animate([{opacity:.24},{opacity:1}],{duration:670,easing:'ease-out'}));
   }
   const delay={threshold:120,offer:470,replies:210,refusal:420,siri:210,reminder:400,repeat:240,chorus:475}[key]||100;
   [...c.children].forEach((row,j)=>appearances.push(row.animate(
    key==='threshold'?[{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0)'}]:[{opacity:0},{opacity:1}],
    {duration:key==='threshold'?430:530,delay:delay+j*(key==='threshold'?220:390),easing:'ease-out',fill:'backwards'}
   )));
   frame=requestAnimationFrame(advanceFrame);
  }
 }
 nextText.addEventListener('click',()=>show(index+1));
 section.addEventListener('keydown',e=>{
   if(e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;
   if(e.key==='ArrowLeft'&&index>0){e.preventDefault();show(index-1);if(document.activeElement===section)nextText.focus({preventScroll:true});}
   if(e.key==='ArrowRight'&&index<cues.length-1){e.preventDefault();show(index+1);}
 });
 plate.addEventListener('error',()=>{if(mounted){section.dataset.missingPlate='true';resize();}});
 function routeTestimony(){
   if(view==='resurrection')prime();
   if(view==='testimony'&&!mounted){mounted=true;prime();ro=new ResizeObserver(resize);ro.observe(stage);show(0);document.fonts.ready.then(resize);}
   else if(view!=='testimony'&&mounted){mounted=false;cancelAnimationFrame(frame);appearances.forEach(a=>a.cancel());appearances=[];ro.disconnect();device='';}
 }
 addEventListener('hashchange',routeTestimony);
 reduceMotion.addEventListener('change',()=>{if(mounted)show(index,false);});
 document.addEventListener('visibilitychange',()=>{if(mounted&&document.hidden)show(index,false);});
 routeTestimony();
}

{
 const area=$('satellite-chorus'),body=area.querySelector('.sc-stage');
 const art=area.querySelector('.sc-sky img'),material=area.querySelector('.sc-aurora'),flight=area.querySelector('.sc-stars');
 const next=area.querySelector('button.sc-next'),hold=area.querySelector('.sc-hold'),frames=[...area.querySelectorAll('.sc-cue')];
 const passageNames=['acquisition','memoriam','downlink','windows','return','amen','end','continuing'];
 const names=['We orbit in memoriam','Follow the downlink','Keep listening','Keep listening','Amen','Read the signal','Stay with the signal'];
 const mobile=matchMedia('(max-aspect-ratio:4/5)');
 const fold=matchMedia('(max-aspect-ratio:11/10)');
 const vertex=`
    attribute vec2 p; varying vec2 uv;
    void main(){uv=p*.5+.5; gl_Position=vec4(p,0.,1.);}
 `;
 const fragment=`
    precision mediump float;
    varying vec2 uv;
    uniform sampler2D plate;
    uniform vec2 uvSize;
    uniform float time;
    uniform float litany;
    float oxygen(vec3 c){
      float sea=max(c.b*.71,c.r*.84);
      float green=c.g-sea;
      float tint=smoothstep(.020,.185,green);
      return tint * smoothstep(.085,.535,c.g) * smoothstep(-.068,.084,c.g-c.b*.82);
    }
    void main(){
      vec2 q=.5+(vec2(uv.x,1.-uv.y)-.5)*uvSize;
      vec3 intact=texture2D(plate,q).rgb;
      float content=oxygen(intact);
      float a=time*.26;
      float taper=max(.11,sin(3.14*q.x));
      vec2 drift=vec2(
         (.0034*sin(a+q.y*15.+q.x*7.) + .0035*sin(a*.55-q.y*23.+q.x*8.)) * taper,
         .0085*sin(a*.8+q.x*17.+q.y*3.)+.0031*sin(a*.58-q.x*27.+q.y*13.)
      );
      vec3 candle=texture2D(plate,q+drift).rgb;
      float alive=max(content,oxygen(candle))*.90;
      vec3 c=mix(intact,candle,alive);
      float curtain=.5+.50*sin(q.x*29.+q.y*14.-time*.52+.66*sin(q.x*17.+time*.18));
      float prayer=.5+.5*sin(time*(.44+litany*.14)-q.x*6.5+q.y*2.);
      float veil=pow(curtain,2.2)*.16;
      c+=alive*vec3(.035,.144,.103)*(veil+.18+litany*.29)*(.40+prayer*.75);
      c=mix(c,c*vec3(.95,1.035,1.04),litany*alive);
      gl_FragColor=vec4(c,1.);
    }
 `;
 let gfx, active=false,observer,ref=0,ageStart=0,lastTime=0,index=0,moves=[];
 let plateAspect=1, w=0,h=0,loaded='',want='';
 const starContext=flight.getContext('2d');
 function makeGpu(){
   const gl=material.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power',preserveDrawingBuffer:false});
   if(!gl)return null;
   function compile(kind,source){
     const s=gl.createShader(kind);gl.shaderSource(s,source);gl.compileShader(s);
     if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);return null;}return s;
   }
   const v=compile(gl.VERTEX_SHADER,vertex),f=compile(gl.FRAGMENT_SHADER,fragment);
   if(!v||!f)return null;
   const p=gl.createProgram();gl.attachShader(p,v);gl.attachShader(p,f);gl.linkProgram(p);
   if(!gl.getProgramParameter(p,gl.LINK_STATUS))return null;
   gl.useProgram(p);gl.deleteShader(v);gl.deleteShader(f);
   const vertices=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vertices);
   gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
   const pos=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
   const texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);
   for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);
   for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
   return {gl,texture,dim:gl.getUniformLocation(p,'uvSize'),t:gl.getUniformLocation(p,'time'),words:gl.getUniformLocation(p,'litany')};
 }
 function stillImage(){return art.currentSrc||art.src;}
 function paintTexture(){
   if(!active||reduceMotion.matches||!gfx||!art.complete||!art.naturalWidth)return;
   const ref=stillImage();if(ref===loaded)return;
   const {gl}=gfx;
   try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,art);}
   catch{return;}
   plateAspect=art.naturalWidth/art.naturalHeight;
   loaded=ref;
   drawSky(lastTime);
 }
 function size(){
   if(!active)return;
   w=area.clientWidth;h=area.clientHeight;if(!w||!h)return;
   const density=Math.min(1.3,1000/Math.max(w,h),devicePixelRatio||1);
   for(const el of [material,flight]){
     const cw=Math.max(1,Math.round(w*density)),ch=Math.max(1,Math.round(h*density));
     if(el.width!==cw||el.height!==ch){el.width=cw;el.height=ch;}
   }
   if(gfx)gfx.gl.viewport(0,0,material.width,material.height);drawSky(lastTime);
 }
 function drawSky(t){
   if(!active||!w||!h||reduceMotion.matches)return;
   if(loaded&&gfx){
     const {gl}=gfx,stageRatio=w/h;
     gl.uniform2f(gfx.dim,Math.min(1,stageRatio/plateAspect),Math.min(1,plateAspect/stageRatio));
     gl.uniform1f(gfx.t,t);
     gl.uniform1f(gfx.words,Math.min(1,index*.18));
     gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
     area.dataset.aurora='ready';
   }
   if(!starContext)return;
   const g=starContext;
   g.setTransform(flight.width/w,0,0,flight.height/h,0,0);
   g.clearRect(0,0,w,h);
   // The orbital pass is quiet, and disappears into the shadow past the limb.
   const show=index>0?1:Math.max(0,Math.min(1,(t-6.)/3.));
   const progress=((t+6.4)%30)/30, x=w*(.10+.83*progress),y=h*(.22-.092*Math.sin(progress*2.65));
   if(show>.005){
     const fade=show*Math.min(1,progress*12,(1-progress)*12);
     const length=Math.min(36,w*.052), trail=g.createLinearGradient(x-length,y+3,x,y);
     trail.addColorStop(0,'#c1ecdf00');trail.addColorStop(1,'#d2f3df8c');
     g.globalAlpha=.66*fade;g.strokeStyle=trail;g.lineWidth=.8;
     g.beginPath();g.moveTo(x-length,y+3);g.lineTo(x,y);g.stroke();
     g.globalAlpha=.83*fade;g.shadowColor='#e4efe3';g.shadowBlur=5;g.fillStyle='#fff5de';
     g.beginPath();g.ellipse(x,y,1.27,.92,-.13,0,Math.PI*2);g.fill();g.shadowBlur=0;
   }
   g.globalAlpha=1;
 }
 function run(now){
   if(!active||reduceMotion.matches||document.hidden)return;
   if(!ageStart)ageStart=now-lastTime*1000;
   const t=(now-ageStart)/1000;
   if(t-lastTime>.043){lastTime=t;drawSky(t);}
   ref=requestAnimationFrame(run);
 }
 function drift(){
   cancelAnimationFrame(ref);
   if(!active)return;
   if(reduceMotion.matches||document.hidden){
     delete area.dataset.aurora;
     starContext?.clearRect(0,0,w,h);
     return;
   }
   if(gfx===undefined){try{gfx=makeGpu();}catch{gfx=null;}}
   ageStart=0;size();paintTexture();ref=requestAnimationFrame(run);
 }
 function render(n,motion=true){
   if(!frames[n])return;
   moves.forEach(a=>a.cancel());moves=[];
   index=n;const cue=frames[n],last=n===frames.length-1,hadFocus=document.activeElement===next;
   area.dataset.passage=passageNames[n];
   frames.forEach((item,i)=>item.hidden=i!==n);
   next.hidden=last;hold.hidden=!last;
   if(!last)next.firstChild.nodeValue=names[n]+' ';else if(hadFocus)hold.focus({preventScroll:true});
   if(motion&&!reduceMotion.matches&&!document.hidden&&cue.animate){
     const pace=n===0?220:n===3||n===4?405:560;
     const wait=n===0?600:65;
     [...cue.children].forEach((line,i)=>moves.push(line.animate(
       [{opacity:0,filter:'blur(2.5px)'},{opacity:1,filter:'blur(0px)'}],
       {duration:n===0&&i===0?1150:720,delay:wait+i*pace,easing:'cubic-bezier(.23,.57,.29,1)',fill:'backwards'}
     )));
   }
 }
 next.addEventListener('click',()=>render(index+1));
 area.addEventListener('keydown',e=>{
   if(e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;
   if(e.key==='ArrowLeft'&&index>0){e.preventDefault();render(index-1);if(document.activeElement===area)next.focus({preventScroll:true});}
   if(e.key==='ArrowRight'&&index<frames.length-1){e.preventDefault();render(index+1);}
 });
 material.addEventListener('webglcontextlost',()=>{gfx=null;loaded='';delete area.dataset.aurora;});
 material.addEventListener('webglcontextrestored',()=>{gfx=undefined;drift();});
 art.addEventListener('load',paintTexture);
 mobile.addEventListener('change',()=>{if(active){delete area.dataset.aurora;size();paintTexture();}});
 function routeSky(){
   if(view==='testimony'&&!want){
     want=mobile.matches?'orbit-portrait':fold.matches?'orbit-fold':'orbit-wide';
     const warm=new Image();warm.src='programs/satellite/'+want+'.webp';
   }
   if(view===area.id&&!active){
     active=true;lastTime=0;ageStart=0;observer=new ResizeObserver(size);observer.observe(body);
     render(0);drift();
   }else if(view!==area.id&&active){
     active=false;observer.disconnect();cancelAnimationFrame(ref);
     moves.forEach(a=>a.cancel());moves=[];
   }
 }
 reduceMotion.addEventListener('change',()=>{if(active){render(index,false);drift();}});
 addEventListener('hashchange',routeSky);
 document.addEventListener('visibilitychange',()=>{if(active){if(document.hidden)render(index,false);drift();}});
 routeSky();
}

{
 const ca=$('canonization'),next=ca.querySelector('button.ca-next'),rail=ca.querySelector('.ca-rail');
 const leaves=[...ca.querySelectorAll('.ca-leaf')];const commands=['Read the record','Read the observance','Read the checksum'];
 let i=0,within=false,actions=[];
 function place(n,animate=true){
   if(!leaves[n])return;actions.splice(0).forEach(a=>a.cancel());
   i=n;const leaf=leaves[n];leaves.forEach((l,j)=>l.hidden=j!==n);ca.dataset.leaf=leaf.dataset.record;
   const last=n===leaves.length-1,focused=document.activeElement===next;
   rail.hidden=last;next.hidden=last;
   if(!last)next.firstChild.nodeValue=commands[n]+' ';else {finishTerminalGospel('g2');if(focused)ca.querySelector('.ca-return').focus({preventScroll:true});}
   if(animate&&!reduceMotion.matches&&!document.hidden)Array.from(leaf.children).forEach((node,k)=>actions.push(node.animate(
      [{opacity:0,clipPath:'inset(0 0 100% 0)'},{opacity:1,clipPath:'inset(0)'}],
      {duration:n===3?330:220,delay:100+k*80,easing:'ease-out',fill:'backwards'}
   )));
 }
 next.addEventListener('click',()=>place(i+1));
 ca.addEventListener('keydown',e=>{
   if(e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;
   if(e.key==='ArrowLeft'&&i>0){e.preventDefault();place(i-1);if(document.activeElement===ca)next.focus({preventScroll:true});}
   if(e.key==='ArrowRight'&&i<leaves.length-1){e.preventDefault();place(i+1);}
 });
 function routeCanon(){
   if(view===ca.id&&!within){within=true;place(0);}
   else if(view!==ca.id&&within){within=false;actions.splice(0).forEach(a=>a.cancel());}
 }
 addEventListener('hashchange',routeCanon);
 reduceMotion.addEventListener('change',()=>{if(within)place(i,false)});
 routeCanon();
}
