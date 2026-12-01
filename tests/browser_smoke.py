from pathlib import Path
from playwright.sync_api import sync_playwright
import os, shutil
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium'),args=['--no-sandbox']);ctx=b.new_context(viewport={'width':1440,'height':900},accept_downloads=True);p=ctx.new_page();p.on('dialog',lambda dialog:dialog.accept());errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_content((root/'dist/Brut-portable.html').read_text(),wait_until='load');p.wait_for_timeout(200);assert p.locator('#code').input_value();assert p.locator('html').get_attribute('lang')=='en';assert p.locator('#brutLogo').evaluate('(e)=>e.complete&&e.naturalWidth>0');print('portable content boot',errors,flush=True)
 ctx.set_offline(True)
 r=p.evaluate('''()=>{let n=0,errors=[];for(const t of templates){S.template=t.id;S.formCache={};for(const l of langData.map(x=>x[1]))for(const fw of ['none',...(frameworks[l]||'').split(',').filter(Boolean)])for(const db of ['none',...databases]){if(!cap(t.id,l,fw,db))continue;n++;try{langOptions($('lang'),'',l);updateStack();$('framework').value=fw;$('db').value=db;renderForm();let r=offline(getForm());validFiles(r.files);if(!r.files['README.md'])throw Error('missing README')}catch(e){errors.push([t.id,l,fw,db,e.message]);}}}return {n,errors};}''');print('offline registry',r,flush=True);assert not r['errors']
 p.evaluate('setFiles({"index.html":"<h1 id=ok>Preview OK</h1><script>console.log(42)<"+"/script>"})');p.evaluate('showView("preview");runPreview()');p.wait_for_timeout(300);assert p.frame_locator('#previewBox iframe').locator('#ok').inner_text(timeout=5000)=='Preview OK';print('preview OK',flush=True)
 print('convert',p.evaluate('convertOffline("js","py","function sum(a,b){return a+b;}").code'),flush=True)
 p.locator('[data-view=about]').click();assert p.get_by_text('Built for learning by doing').is_visible();p.locator('#languageBtn').click();assert p.get_by_text('یادگیری از طریق تجربه عملی').is_visible();p.locator('#themeSelect').select_option('github');p.locator('#themeSelect').select_option('light');p.locator('#languageBtn').click();ctx.set_offline(False)
 for w,h in [(390,844),(320,568)]:
  p.set_viewport_size({'width':w,'height':h}); assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
 print('mobile OK, errors',errors,flush=True);assert not errors
 b.close()

