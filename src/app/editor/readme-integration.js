// Add README to AI output and to converted code opened in editor; never overwrite existing project README on restore.
setFiles=function(f,note='',active){if(Object.keys(f).length&&!Object.hasOwn(f,'README.md'))f=withReadme(f,S.pendingMeta||currentMeta(note));S.pendingMeta=null;return previousSetFiles(f,note,active);};
