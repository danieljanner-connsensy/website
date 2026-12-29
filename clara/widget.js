/* ConnSensy V27.0 — optional production launcher. */
(() => {
  'use strict';
  const config=window.CLARA_PUBLIC_CONFIG;
  if(!['https://connsensy.com','https://www.connsensy.com'].includes(location.origin)||config?.enabled!==true||!/^https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)*\.run\.app$/.test(config.apiBase))return;
  const isEnglish = () => document.documentElement.lang.toLowerCase().startsWith('en');
  const button = document.createElement('button');
  button.id = 'clara-launcher';button.type = 'button';button.hidden = true;
  button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls','clara-dialog');
  button.setAttribute('aria-expanded','false');
  button.innerHTML = '<span class="clara-greeting" id="clara-teaser"></span><span class="clara-launcher-figure" aria-hidden="true"><img class="clara-launcher-poster" src="/clara/launcher-poster.webp" alt="" width="320" height="320"><video id="clara-launch-idle" muted playsinline loop preload="none" disablepictureinpicture></video><video id="clara-launch-welcome" muted playsinline preload="none" disablepictureinpicture></video></span><span class="clara-launcher-cta"><span id="clara-cta"></span><span class="clara-cta-arrow" aria-hidden="true">›</span></span>';
  const dialog=document.createElement('dialog');
  dialog.id='clara-dialog';
  dialog.innerHTML='<div id="clara-loading"><span id="clara-load-text" role="status"></span><button type="button" id="clara-close">×</button></div>';
  document.body.append(button,dialog);
  const poster=button.querySelector('.clara-launcher-poster');
  const idleVideo=button.querySelector('#clara-launch-idle');
  const welcomeVideo=button.querySelector('#clara-launch-welcome');
  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let launcherEnabled=false, motionReady=false, currentClip=null, generation=0, welcomeTimer=null;
  let greeted=false, greeting=false, lastGreeting=0;
  let pendingClip=null;
  const greetingCooldown=20000;
  function visible(){return launcherEnabled&&!button.hidden&&!document.hidden}
  function staticPortrait(){
    generation++;pendingClip=null;currentClip=null;greeting=false;
    for(const v of [idleVideo,welcomeVideo]){v.pause();v.classList.remove('is-playing')}
    poster.classList.remove('is-hidden');
  }
  function stopLauncher(){
    clearTimeout(welcomeTimer);welcomeTimer=null;staticPortrait();
  }
  async function playLauncher(clip){
    if(!visible()||reduceMotion.matches)return false;
    if(currentClip===clip&&!clip.paused)return true;
    const ticket=++generation;pendingClip=clip;
    clip.muted=true;clip.defaultMuted=true;
    try{
      // Reset only the incoming video. The outgoing frame remains visible until the next is ready.
      clip.preload='auto';
      if(!clip.getAttribute('src'))clip.src=clip===idleVideo?'/clara/launcher-idle.webm':'/clara/launcher-welcome.webm';
      clip.currentTime=0;
      await clip.play();
      if(ticket!==generation){if(currentClip!==clip&&pendingClip!==clip)clip.pause();return false}
      if(!visible()||reduceMotion.matches){staticPortrait();return false}
      pendingClip=null;currentClip=clip;
      for(const v of [idleVideo,welcomeVideo]){
        if(v!==clip){v.pause();v.classList.remove('is-playing')}
      }
      clip.classList.add('is-playing');
      poster.classList.add('is-hidden');
      return true;
    }catch{
      if(ticket===generation)staticPortrait();
      else if(currentClip!==clip&&pendingClip!==clip)clip.pause();
      return false;
    }
  }
  function idleLauncher(){if(visible()&&!greeting&&!reduceMotion.matches)void playLauncher(idleVideo)}
  async function greetLauncher(){
    if(!visible()||reduceMotion.matches||greeting)return;
    if(greeted&&Date.now()-lastGreeting<greetingCooldown)return;
    clearTimeout(welcomeTimer);welcomeTimer=null;
    greeted=true;lastGreeting=Date.now();greeting=true;
    const ok=await playLauncher(welcomeVideo);
    if(!ok&&visible()){greeting=false;lastGreeting=Date.now();idleLauncher()}
  }
  function startLauncher(){
    if(!motionReady||!visible()||reduceMotion.matches)return;
    idleLauncher();
    if(!greeted&&welcomeTimer===null){
      welcomeTimer=setTimeout(()=>{welcomeTimer=null;void greetLauncher()},3000);
    }
  }
  welcomeVideo.addEventListener('ended',()=>{
    if(currentClip!==welcomeVideo)return;
    greeting=false;lastGreeting=Date.now();idleLauncher();
  });
  for(const v of [idleVideo,welcomeVideo]){
    v.addEventListener('error',()=>{
      if(currentClip!==v&&pendingClip!==v)return;
      staticPortrait();
    });
  }
  button.addEventListener('pointerenter',event=>{
    if(event.pointerType==='mouse'||event.pointerType==='pen'){motionReady=true;void greetLauncher()}
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){stopLauncher();send('page-hidden')}
    else{startLauncher();send('page-visible');send('resume-motion')}
  });
  window.addEventListener('focus',()=>{startLauncher();send('resume-motion')});
  window.addEventListener('pageshow',event=>{if(event.persisted){startLauncher();send(document.hidden?'page-hidden':'page-visible');send('resume-motion')}});
  reduceMotion.addEventListener?.('change',()=>{if(reduceMotion.matches)stopLauncher();else startLauncher()});

  const loading=document.getElementById('clara-loading');
  const close=document.getElementById('clara-close');
  let frame=null,initialized=false,loadTimer=null,loadFailed=false;
  function send(type) {
    if (!frame||!initialized) return;
    frame.contentWindow.postMessage({source:'connsensy-v25',type,lang:isEnglish()?'en':'pt'},location.origin);
  }
  function language(){
    const en=isEnglish();
    document.getElementById('clara-teaser').textContent=en?'Hello! Can I help you?':'Olá! Posso ajudar você?';
    document.getElementById('clara-cta').textContent=en?'Talk to Clara':'Converse com a Clara';
    dialog.setAttribute('aria-label',en?'Talk to Clara':'Converse com a Clara');
    document.getElementById('clara-load-text').textContent=loadFailed?(en?'Could not open Clara. Close and try again.':'Não foi possível abrir Clara. Feche e tente novamente.'):(en?'Opening Clara…':'Abrindo a Clara…');
    button.setAttribute('aria-label',en?'Talk to Clara':'Converse com a Clara');
    close.setAttribute('aria-label',en?'Minimize Clara':'Minimizar Clara');
    if(frame) frame.title=en?'Clara virtual consultation':'Atendimento virtual da Clara';
    send('language');
  }
  function mount(){
    if(frame){frame.remove();frame=null}
    initialized=false;loadFailed=false;loading.hidden=false;language();
    frame=document.createElement('iframe');
    frame.title=isEnglish()?'Clara virtual consultation':'Atendimento virtual da Clara';
    frame.src='/clara/widget.html?lang='+(isEnglish()?'en':'pt');
    frame.referrerPolicy='no-referrer';
    dialog.append(frame);
    clearTimeout(loadTimer);
    loadTimer=setTimeout(()=>{if(!initialized){loadFailed=true;language()}},120000);
  }
  button.onclick=()=>{
    if(dialog.open)return;
    // show(), not showModal(): the site remains navigable and undimmed.
    dialog.show();
    button.setAttribute('aria-expanded','true');
    button.hidden=true;
    greeted=true;lastGreeting=Date.now();stopLauncher();
    if(!frame||loadFailed){mount();close.focus()}
    else if(initialized){send('language');send('open');frame.focus()}
  };
  close.onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{
    button.hidden=false;
    lastGreeting=Date.now();startLauncher();
    button.setAttribute('aria-expanded','false');send('close');button.focus();
  });
  window.addEventListener('message',event=>{
    if(event.origin!==location.origin||!frame||event.source!==frame.contentWindow||event.data?.source!=='clara-v25')return;
    if(event.data.type==='ready'){
      initialized=true;loadFailed=false;clearTimeout(loadTimer);loading.hidden=true;
      send('language');send(dialog.open?'open':'close');send(document.hidden?'page-hidden':'page-visible');if(dialog.open)frame.focus();
    }else if(event.data.type==='close'&&dialog.open)dialog.close();
  });
  // Esc from either the website or the embedded conversation.
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&dialog.open){dialog.close()}});
  new MutationObserver(language).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  language();
  // Health check only; no Gemini calls before visitor chat.
  fetch(config.apiBase+'/health',{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)}).then(r=>{
    if(!r.ok)throw new Error('HTTP '+r.status);
    return r.json();
  }).then(v=>{
    if(v?.ok!==true||v.version!=='27.0'||v.mode!=='production'||v.enabled!==true)return;
    launcherEnabled=true;
    button.hidden=false;
    // Show the static invitation immediately; queue animation only after the initial page assets.
    const enableMotion=()=>setTimeout(()=>{motionReady=true;startLauncher()},750);
    if(document.readyState==='complete')enableMotion();
    else window.addEventListener('load',enableMotion,{once:true});
  }).catch(()=>{ /* Keep the official site operational if Clara is unavailable. */ });
})();
