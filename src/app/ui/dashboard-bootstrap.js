function conversionSignature(){return JSON.stringify(['sourceLang','targetLang','source','targetFw','convertEngine','sourceDb','targetDb'].map(id=>$(id).value));}
function updateDraftStatus(){const e=$('draftStatus');if(!e)return;e.textContent=S.dirty?'ویرایش ذخیره‌نشده':'خروجی آماده';e.classList.toggle('dirty',!!S.dirty);}
function markPreviewDirty(){if(S.frame)$('previewStatus').textContent='کد تغییر کرده؛ برای مشاهده نسخه تازه، دوباره اجرا کن.';}

$('comments').value=uiLanguage==='en'?'en':'fa';
// Correct initial demo without recording an automatic history item.
try{const r=offline(getForm());setFiles(r.files,r.note);}catch(e){$('outputNote').textContent=e.message;}mobile('setup');

// Dashboard navigation is persistent across all workspace views.
const subtabs=document.querySelector('.mobiletabs');subtabs.className='build-sub';$('buildNav').after(subtabs);
for(const b of subtabs.querySelectorAll('button')){const icons={all:'box',setup:'gear',form:'code',output:'file'};b.innerHTML=icon(icons[b.dataset.mobile])+esc(b.textContent);}
$('sidebarToggle').setAttribute('aria-expanded','false');$('sidebarToggle').setAttribute('aria-controls','sidebar');
bind('sidebarToggle',()=>{if($('sidebar').classList.contains('open'))return closeSidebar();$('sidebar').classList.add('open');$('sidebarToggle').setAttribute('aria-expanded','true');const backdrop=document.createElement('div');backdrop.className='sidebar-backdrop';backdrop.id='sidebarBackdrop';backdrop.onclick=closeSidebar;document.body.append(backdrop);});
window.addEventListener('resize',()=>{if(innerWidth>650)closeSidebar();});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSidebar();});
bind('openPreview',()=>{showView('preview');if(S.active&&Array.from($('previewEntry').options).some(o=>o.value===S.active))$('previewEntry').value=S.active;});
bind('clearConsole',()=>{$('console').textContent=loc62('Console / پاک شد\n','Console / Cleared\n');});bind('toggleConsole',()=>{const c=$('console');c.hidden=!c.hidden;$('toggleConsole').setAttribute('aria-expanded',String(!c.hidden));});
$('previewEntry').addEventListener('change',()=>{stopPreview();$('previewStatus').textContent='فایل انتخاب شد؛ اجرا را بزن.';});
const originalSetFiles=setFiles;setFiles=function(...args){const result=originalSetFiles(...args);if(S.frame)stopPreview();refreshPreviewEntries();updateDraftStatus();return result;};
$('code').addEventListener('input',()=>{if(S.frame)$('previewStatus').textContent='کد تغییر کرده؛ برای مشاهده نسخه تازه، دوباره اجرا کن.';});
$('buildNav').addEventListener('click',()=>{if(!$('workspace').dataset.mobile)mobile(innerWidth>=1251?'all':'setup');});
mobile(innerWidth>=1251?'all':'setup');refreshPreviewEntries();

// v5 quality pass: persistent workspace state and guarded actions.
S.editHistory=S.editHistory||new Map();updateDraftStatus();
