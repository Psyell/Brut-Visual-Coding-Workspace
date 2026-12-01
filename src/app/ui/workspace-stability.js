const v5Render=renderCode;renderCode=function(){v5Render();for(const id of ['copy','download','toConvert','explain','refactor','audit','clear','find'])$(id).disabled=!S.active||(!$(id).matches('#download')&&!$('code').value);$('zip').disabled=!Object.keys(S.files).length;};
const v5Cap=updateCap;updateCap=function(){v5Cap();if(S.abort)$('generate').disabled=true;const ai=$('engine').value==='ai';$('generate').disabled=!!S.abort||(ai&&!S.ai.endpoint);if(ai&&!S.ai.endpoint){$('cap').textContent='برای حالت AI ابتدا Proxy را تنظیم کن؛ حالت آفلاین همیشه در دسترس است.';$('cap').classList.add('warn');}for(const id of ['description','standard','complexity','runtime','validate','errors']){const el=$(id);el.disabled=!ai;el.title=ai?'':'این تنظیم فقط در حالت AI استفاده می‌شود.';}const desc=$('description').parentElement;desc.hidden=!ai;};
const v5ConvertCap=updateConvertCap;updateConvertCap=function(){v5ConvertCap();if(S.abort||($('convertEngine').value==='ai'&&!S.ai.endpoint))$('convert').disabled=true;if($('convertEngine').value==='ai'&&!S.ai.endpoint)$('convertCap').textContent='برای استفاده از AI ابتدا Proxy را تنظیم کن.';};
function syncConvertActions(){const ready=!!$('converted').value&&!S.abort;for(const id of ['copyConverted','downloadConverted','downloadConvertZip','useConverted'])$(id).disabled=!ready;}
const v5Reset=resetConversion;resetConversion=function(){v5Reset();syncConvertActions();};const v5Convert=convertNow;convertNow=async function(){syncConvertActions();try{await v5Convert();}finally{syncConvertActions();}};
// Existing listener captured the old function; wrapper observes completed value after each click/shortcut.
$('convert').addEventListener('click',()=>{syncConvertActions();});const v5Ask=askAI;askAI=async function(...args){try{return await v5Ask(...args);}finally{queueMicrotask(syncConvertActions);}};
$('converted').addEventListener('input',syncConvertActions);const cvObserver=new MutationObserver(syncConvertActions);cvObserver.observe($('convertNote'),{childList:true,subtree:true,characterData:true});
$('code').addEventListener('blur',()=>S.leaveEditor=false);$('code').addEventListener('keydown',e=>{if(e.key==='Tab'&&S.leaveEditor)S.leaveEditor=false;});
window.addEventListener('beforeunload',e=>{if(S.dirty){e.preventDefault();e.returnValue='';}});
// No focus can enter the closed mobile sidebar. Restore focus after Escape/backdrop.
const syncSide=()=>{const closed=innerWidth<=650&&!$('sidebar').classList.contains('open');$('sidebar').inert=closed;$('sidebar').setAttribute('aria-hidden',String(closed));};new MutationObserver(syncSide).observe($('sidebar'),{attributes:true,attributeFilter:['class']});window.addEventListener('resize',syncSide);syncSide();
$('sidebarToggle').addEventListener('click',()=>{if($('sidebar').classList.contains('open'))$('sidebar').querySelector('[aria-current=page]')?.focus();});
const v5Close=closeSidebar;closeSidebar=function(){const inside=$('sidebar').contains(document.activeElement);v5Close();syncSide();if(inside&&innerWidth<=650)$('sidebarToggle').focus();};
// Keep action labels unambiguous and explain the editor escape key.
$('code').title='Tab: تورفتگی · Shift+Tab یا Esc سپس Tab: خروج از ویرایشگر';$('wrap').setAttribute('aria-pressed','false');$('wrap').addEventListener('click',()=> $('wrap').setAttribute('aria-pressed',String($('editor').classList.contains('wrap'))));
$('outputNote').setAttribute('tabindex','0');$('console').setAttribute('tabindex','0');
updateCap();updateConvertCap();syncConvertActions();renderCode();


