/* PRG -> Factorify: zaslani kodu Prusa sad jako ze ctecky (zalozka v prohlizeci / konzole) */
var prgScanRunner = function prgScanRunnerFn(PRESET){
if(window.__prgScan){window.__prgScan.show();return;}
var KC={'-':[189,'Minus'],'.':[190,'Period'],'/':[191,'Slash'],'_':[189,'Minus'],' ':[32,'Space']};
function info(ch){var u=ch.toUpperCase();if(/[A-Z]/.test(u))return[u.charCodeAt(0),'Key'+u];if(/[0-9]/.test(ch))return[ch.charCodeAt(0),'Digit'+ch];return KC[ch]||[ch.charCodeAt(0),''];}
function ev(t,type,key,kc,code){var e=new KeyboardEvent(type,{key:key,code:code,bubbles:true,cancelable:true,composed:true});
 try{Object.defineProperty(e,'keyCode',{get:function(){return kc;}});Object.defineProperty(e,'which',{get:function(){return kc;}});Object.defineProperty(e,'charCode',{get:function(){return type==='keypress'?key.length===1?key.charCodeAt(0):kc:0;}});}catch(x){}
 t.dispatchEvent(e);}
function tgt(){var a=document.activeElement;return(a&&a!==document.body&&!(typeof box!=='undefined'&&box.contains(a)))?a:document.body;}
function press(key,kc,code){var t=tgt();ev(t,'keydown',key,kc,code);ev(t,'keypress',key,kc,code);
 if(key.length===1&&t.tagName&&/INPUT|TEXTAREA/.test(t.tagName)){try{t.value+=key;t.dispatchEvent(new Event('input',{bubbles:true}));}catch(x){}}
 ev(t,'keyup',key,kc,code);}
function sleep(ms){return new Promise(function(r){setTimeout(r,ms);});}
var box=document.createElement('div');
box.style.cssText='position:fixed;right:16px;bottom:16px;z-index:2147483647;background:#fff;color:#1a1d27;border:2px solid #0a7c4e;border-radius:12px;padding:12px;width:330px;font:13px Arial,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.3)';
box.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b style="font-size:14px">🔫 PRG sken → tato stránka</b><span data-x style="cursor:pointer;font-size:18px">✕</span></div>'
+'<textarea data-t placeholder="Vlož kódy (Ctrl+V) – jeden na řádek. Prázdný řádek = další sada." style="width:100%;height:90px;box-sizing:border-box;font:12px monospace;border:1px solid #ccc;border-radius:6px;padding:5px"></textarea>'
+'<div style="display:flex;gap:6px;margin:6px 0;align-items:center;flex-wrap:wrap">Od sady <input data-o type="number" value="1" min="1" style="width:52px"> · Sad <input data-n type="number" value="0" min="0" title="0 = všechny" style="width:46px"> · Pauza ms <input data-p type="number" value="700" min="50" style="width:58px"></div>'
+'<div style="display:flex;gap:6px"><button data-v style="flex:1;padding:8px;border:none;border-radius:7px;background:#e6eef9;font-weight:700;cursor:pointer">📋 Vložit ze schránky</button><button data-s style="flex:1;padding:8px;border:none;border-radius:7px;background:#0a7c4e;color:#fff;font-weight:700;cursor:pointer">▶ Start</button></div>'
+'<div data-i style="margin-top:7px;color:#555;min-height:16px"></div>';
document.body.appendChild(box);
var $=function(a){return box.querySelector('['+a+']');},run=false,lastF=null;
document.addEventListener('focusin',function(e){if(!box.contains(e.target))lastF=e.target;},true);
if(PRESET)$('data-t').value=PRESET;
function sets(){var out=[],cur=[];String($('data-t').value).split(/\r?\n/).forEach(function(l){l=l.trim();if(!l||/^#/.test(l)){if(cur.length){out.push(cur);cur=[];}return;}cur.push(l);});if(cur.length)out.push(cur);return out;}
function upd(){var s=sets(),n=0;s.forEach(function(x){n+=x.length;});$('data-i').textContent=s.length+' sad · '+n+' kódů';}
$('data-t').addEventListener('input',upd);upd();
$('data-x').onclick=function(){run=false;box.style.display='none';};
$('data-v').onclick=function(){navigator.clipboard.readText().then(function(t){$('data-t').value=t;upd();}).catch(function(){$('data-i').textContent='Schránka nepovolena – vlož kódy ručně Ctrl+V do pole.';});};
$('data-s').onclick=async function(){
 if(run){run=false;return;}
 var s=sets(),from=Math.max(1,+$('data-o').value||1),cnt=+$('data-n').value||0,pz=Math.max(50,+$('data-p').value||700);
 var todo=s.slice(from-1);if(cnt>0)todo=todo.slice(0,cnt);
 if(!todo.length){$('data-i').textContent='Žádné kódy';return;}
 run=true;$('data-s').textContent='■ Stop';$('data-s').style.background='#c0392b';
 try{if(lastF&&document.contains(lastF))lastF.focus();else document.activeElement&&document.activeElement.blur();}catch(x){}
 for(var k=3;k>0&&run;k--){$('data-i').textContent='Start za '+k+' s – nesahej na klávesnici';await sleep(1000);}
 for(var i=0;i<todo.length&&run;i++){
  for(var j=0;j<todo[i].length&&run;j++){var c=todo[i][j];for(var q=0;q<c.length;q++){var f=info(c[q]);press(c[q],f[0],f[1]);await sleep(12);}press('Enter',13,'Enter');
   $('data-i').textContent='Sada '+(from+i)+' / '+(from+todo.length-1)+' · '+c;await sleep(pz);}
  await sleep(pz);
  if(run)$('data-o').value=from+i+1;
 }
 $('data-i').textContent=run?'✅ Hotovo – odesláno '+todo.length+' sad':'⏸ Zastaveno – pokračuj od sady '+$('data-o').value;
 run=false;$('data-s').textContent='▶ Start';$('data-s').style.background='#0a7c4e';
};
window.__prgScan={show:function(){box.style.display='block';}};
};
function prgScanBookmarklet(){ return 'javascript:' + encodeURIComponent('(' + prgScanRunner.toString() + ')("")'); }
function prgScanConsole(text){ return '(' + prgScanRunner.toString() + ')(' + JSON.stringify(text) + ')'; }
async function openFactorify(listId){
  var L=INV_BY_ID[listId]; if(!L)return;
  var rows=await fetchKitExportRows(L), cols=(KIT_COLS_DYN||[]).filter(function(c){return /^Kód \d+$/.test(c);});
  if(!cols.length)cols=['Printer','Flash','Doplněk'];
  var sets=rows.map(function(r){return cols.map(function(c){return String(r[c]||'').trim();}).filter(Boolean);}).filter(function(a){return a.length;});
  var incomplete=rows.filter(function(r){return r['Kompletní']==='NE';}).length;
  var n=0; sets.forEach(function(s){n+=s.length;});
  var text=sets.map(function(s,i){return '# sada '+(i+1)+'\n'+s.join('\n');}).join('\n\n');
  window.__prgFactSets=sets; window.__prgFactText=text;
  var m=document.getElementById('modal-fact');
  if(!m){m=document.createElement('div');m.id='modal-fact';m.className='modal-backdrop';document.body.appendChild(m);}
  m.innerHTML='<div class="modal-box" style="max-width:620px"><div class="modal-header"><h3>🏭 Do Factorify</h3><button class="modal-close" onclick="document.getElementById(\'modal-fact\').style.display=\'none\'">✕</button></div>'
   +'<div class="modal-body" style="font-size:14px;line-height:1.55">'
   +'<p><b>'+sets.length+' sad · '+n+' kódů</b> z inventury „'+String(L.name||'').replace(/</g,'&lt;')+'“'+(incomplete?' · <span style="color:var(--danger)">'+incomplete+' sad není kompletních</span>':'')+'</p>'
   +'<div style="margin:8px 0 12px;padding:10px;border:1px dashed var(--border,#ccc);border-radius:8px"><label style="font-size:12.5px;color:var(--muted)">Doplnit ke každé sadě kódy (za naskenované, oddělené čárkou nebo mezerou) – např. když se skenovalo jen S/N:</label>'
   +'<input id="fact-add" placeholder="MAT-28793, MAT-29062, MAT-1167" oninput="factBuild()" style="width:100%;box-sizing:border-box;margin-top:5px;padding:7px 9px;border:1.5px solid var(--border,#ccc);border-radius:7px;font-family:monospace">'
   +'<div id="fact-sum" style="font-size:12.5px;margin-top:5px;color:var(--muted)"></div></div>'
   +'<ol style="padding-left:20px;margin:10px 0">'
   +'<li style="margin-bottom:10px"><b>Jednou:</b> přetáhni tlačítko <a id="fact-bm" style="display:inline-block;padding:5px 12px;border-radius:7px;background:#0a7c4e;color:#fff;font-weight:700;text-decoration:none;cursor:grab">🔫 PRG sken</a> myší na lištu záložek (Ctrl+Shift+B ji zobrazí).</li>'
   +'<li style="margin-bottom:10px"><button class="btn btn-primary btn-sm" onclick="factCopy(0)">📋 Zkopírovat kódy</button> <span id="fact-msg" style="color:var(--muted);font-size:12px"></span></li>'
   +'<li style="margin-bottom:10px">Otevři Factorify na obrazovce, kde se skenuje, a klikni na záložku <b>🔫 PRG sken</b>. Vpravo dole se objeví okénko → <b>📋 Vložit ze schránky</b> (nebo Ctrl+V do pole) → nejdřív zkus <b>Sad: 1</b> → <b>▶ Start</b>.</li>'
   +'<li>Když první sada sedí, dej <b>Od sady 2</b>, <b>Sad 0</b> (= všechny) a Start. Zastavíš tlačítkem ■ Stop, pokračuješ od sady, kterou okénko ukáže.</li></ol>'
   +'<div style="background:var(--bg,#f4f6f8);border-radius:8px;padding:10px;font-size:12.5px;color:var(--muted)">Nejde přetáhnout záložku (firemní prohlížeč)? <button class="btn btn-secondary btn-sm" onclick="factCopy(1)">💻 Zkopírovat kód pro konzoli</button> → ve Factorify stiskni F12 → Console → Ctrl+V → Enter. Okénko se objeví s kódy už vloženými.<br>Pokud Factorify kódy z okénka nebere (některé aplikace poznají, že nejde o skutečnou klávesnici), použij PowerShell skript.</div>'
   +'</div></div>';
  document.getElementById('fact-bm').setAttribute('href', prgScanBookmarklet());
  document.getElementById('fact-bm').onclick=function(e){e.preventDefault();toast('Záložku přetáhni myší na lištu záložek, neklikej');};
  m.style.display='flex'; factBuild();
}
function factBuild(){
  var add=String((document.getElementById('fact-add')||{}).value||'').split(/[\s,;]+/).map(function(x){return x.trim();}).filter(Boolean);
  var sets=(window.__prgFactSets||[]).map(function(s){return s.concat(add);}), n=0; sets.forEach(function(s){n+=s.length;});
  window.__prgFactText=sets.map(function(s,i){return '# sada '+(i+1)+'\n'+s.join('\n');}).join('\n\n');
  var el=document.getElementById('fact-sum'); if(el)el.innerHTML='Odešle se <b>'+sets.length+' sad · '+n+' kódů</b>'+(sets[0]?' · 1. sada: '+sets[0].join(' → '):'');
}
async function factCopy(consoleMode){
  var t=consoleMode?prgScanConsole(window.__prgFactText||''):(window.__prgFactText||'');
  try{await navigator.clipboard.writeText(t);}catch(e){var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();}
  var el=document.getElementById('fact-msg'); if(el)el.textContent='✅ Zkopírováno'+(consoleMode?' (kód pro konzoli)':'');
  toast('✅ Zkopírováno');
}
