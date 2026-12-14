(function(){
"use strict";
var D=window.SC_DATA;

var KEYSTORE="hw5e_pi_sc1A_v1";
var LOGO=window.SC_LOGO;
try{document.querySelector(".brand img").src=LOGO;}catch(e){}
var UNIT=D.UNIT,TESTNAME=D.TESTNAME,SECS=D.SECS,GROUPS=D.GROUPS,GLAB=D.GLAB,ART=D.ART,VOPTS=D.VOPTS,TIPS=D.TIPS,TOP_ES=D.TOP_ES,KK=D.KK;
var KEY=JSON.parse(decodeURIComponent(escape(atob(KK.split("").reverse().join("")))));
function fmtU(s){return esc(s).replace(/__([^_]+)__/g,"<u>$1</u>").replace(/~([^~]+)~/g,"<s>$1</s>");}
var KEYN=null;


/* ---------- STATE ---------- */
var st={name:"",start:0,ans:{},ev:[],fin:false,finAt:0,leftAt:0};
function save(){try{localStorage.setItem(KEYSTORE,JSON.stringify(st));}catch(e){}}
function load(){try{var s=localStorage.getItem(KEYSTORE);if(s){var o=JSON.parse(s);if(o&&typeof o==="object")st=Object.assign(st,o);}}catch(e){}}
load();

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function norm(s){var x=String(s==null?"":s).toLowerCase().replace(/[’‘`´]/g,"'").replace(/[–—]/g,"-").replace(/[“”"]/g,"");if(x.trim()==="-")return "-";return x.replace(/([a-z])-([a-z])/g,"$1 $2").replace(/[,;:]/g,"").replace(/\s+/g," ").trim().replace(/[.!?]+$/,"").trim();}

/* ---------- RENDER ---------- */
var blanks=[]; /* {id,sec,item,ix} */
var secEl=document.getElementById("secs");
function selHTML(id,opts,labels){
  var h='<select data-id="'+id+'" class="ch"><option value="">…</option>';
  opts.forEach(function(o,i){h+='<option value="'+esc(o)+'">'+esc(labels?labels[i]:o)+'</option>';});
  return h+'</select>';
}
function renderText(si,ii,t,ctr){
  ctr=ctr||{k:0};var out="";
  var parts=t.split(/(\{\{[^}]+\}\}|\[[^\]]+\])/);
  parts.forEach(function(p){
    var m=p.match(/^\{\{([^}]+)\}\}$/);
    if(m){
      var spec=m[1],id="s"+si+"_"+ii+"_"+(ctr.k++);
      blanks.push({id:id,sec:si,item:ii});
      if(spec.indexOf("seg:")===0){
        var o=spec.slice(4).split("|");
        out+='<span class="seg" data-id="'+id+'">'+o.map(function(x){return '<button type="button" class="ch" data-v="'+esc(x)+'">'+esc(x)+'</button>';}).join("")+'</span>';
      }else if(spec.indexOf("sel:")===0){out+=selHTML(id,spec.slice(4).split("|"));}
      else if(spec==="W"){out+=selHTML(id,WORDS4);}
      else if(spec==="A"){out+=selHTML(id,["a","an","the","-"],ART);}
      else if(spec==="P"){out+=selHTML(id,PLACES);}
      else if(spec==="Q"){out+=selHTML(id,QTY);}
      else if(spec==="D"){out+=selHTML(id,DOPT,DOPT.map(function(x){return x+" – "+DTXT[x];}));}
      else if(spec==="S"){out+='<input type="text" class="wide" data-id="'+id+'" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" placeholder="Write here…">';}
      else if(spec==="G"){out+=selHTML(id,GROUPS,GLAB);}
      else if(spec==="M"){out+='<input type="text" class="w-m" data-id="'+id+'" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">';}
      else if(spec==="V"){out+=selHTML(id,VOPTS);}
      else if(spec==="T"){out+='<input type="text" class="w-s" data-id="'+id+'" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">';}
      else if(spec.indexOf("L:")===0){var q=spec.split(":");out+='<span class="lw"><span class="first">'+q[1]+'</span><input type="text" data-id="'+id+'" data-first="'+q[1]+'" maxlength="'+(+q[2]-1+3)+'" style="width:'+(+q[2]*0.75+1.5)+'em" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"><small>('+q[2]+')</small></span>';}
      return;
    }
    var e=p.match(/^\[([^\]]+)\]$/);
    if(e){out+='<span class="exans">'+esc(e[1])+'</span>';return;}
    out+=esc(p);
  });
  return out;
}
SECS.forEach(function(S,si){
  var h='<section class="card" id="sec'+si+'"><div class="sec-h"><div class="num '+S.col+'">'+(si+1)+'</div><div><h2>'+esc(S.title)+'</h2><div class="pts">'+S.pts+' points</div></div></div>';
  if(S.box){h+='<div class="box">'+S.box.map(function(b){return '<span>'+fmtU(b)+'</span>';}).join(" · ")+'</div>';}
  if(S.hint){h+='<p class="hint">'+esc(S.hint)+'</p>';}
  if(S.fix){h+='<p class="hint">Tap the wrong word. Then write the correct word, or tap <b>Delete word</b> if it isn’t necessary. If a word is missing, tap the word next to the gap and write it with the missing word (e.g. <i>little → a little</i>).</p>';}
  var n=0;
  S.items.forEach(function(it,ii){
    if(it.sub){h+='<div class="sub">'+esc(it.sub)+'</div>';return;}
    n++;
    var cls="item"+(it.ex?" ex":"");
    if(S.postcard){h+='<div class="postcard">'+renderText(si,ii,it.t).replace(/\n/g,"<br>")+'</div>';return;}
    h+='<div class="'+cls+'"><div class="n">'+n+'</div><div class="t">'+(it.h?'<div class="qh">'+fmtU(it.h)+'</div>':'');
    if(it.mc||it.mcx){
      h+=esc(it.t);
      if(it.mcx){h+='<div class="opts">'+it.mcx.map(function(o,oi){return '<button type="button" class="'+(oi===it.a?"on":"")+'" disabled><b>'+"abc"[oi]+'</b>'+esc(o)+'</button>';}).join("")+'</div>';}
      else{var id="s"+si+"_"+ii+"_0";blanks.push({id:id,sec:si,item:ii});
        h+='<div class="opts" data-id="'+id+'">'+it.mc.map(function(o,oi){return '<button type="button" class="ch" data-v="'+"abc"[oi]+'"><b>'+"abc"[oi]+'</b>'+esc(o)+'</button>';}).join("")+'</div>';}
    }else if(S.fix){
      if(it.ex){h+=esc(it.t)+' <span class="exans">'+esc(it.fx)+'</span>';}
      else{var fid="s"+si+"_"+ii+"_0";blanks.push({id:fid,sec:si,item:ii,fix:1});
        var toks=it.t.replace(/[.?!]$/,"").split(" ");var endp=it.t.slice(-1);
        h+='<div class="tok" data-id="'+fid+'">'+toks.map(function(w,wi){return '<button type="button" class="ch" data-w="'+wi+'">'+esc(w.replace(/~/g,' '))+(wi===toks.length-1?endp:"")+'</button>';}).join("")+'</div>';
        h+='<div class="fixbox" data-fb="'+fid+'"><label>Correct word:</label><input type="text" class="w-s" data-fixin="'+fid+'" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"><button type="button" class="ch" data-delw="'+fid+'">Delete word</button></div>';
      }
    }else if(S.dlg){
      var ctr={k:0};h+='<ul class="dlg">'+it.t.split("\n").map(function(line){var m=line.match(/^([AB]):\s*(.*)$/);return '<li><span class="sp">'+m[1]+'</span>'+renderText(si,ii,m[2],ctr)+'</li>';}).join("")+'</ul>';
    }else{h+=renderText(si,ii,it.t);}
    h+='</div></div>';
  });
  h+='<p class="hint" style="margin-top:12px">💡 '+TIPS[si].replace(/<[^>]+>/g,"")+'</p></section>';
  secEl.insertAdjacentHTML("beforeend",h);
});
document.getElementById("nav").innerHTML=SECS.map(function(S,si){return '<a href="#sec'+si+'" data-nav="'+si+'">'+(si+1)+'</a>';}).join("");

/* ---------- ANSWER IO ---------- */
function setAns(id,v){if(st.fin)return;st.ans[id]=v;save();paint(id);progress();}
function isFilled(b){var v=st.ans[b.id];if(b.fix)return v&&v.w!=null&&(v.del||(v.r&&v.r.trim()));return v!=null&&String(v).trim()!=="";}
function paint(id){
  var v=st.ans[id];
  var el=document.querySelector('[data-id="'+id+'"]');if(!el)return;
  if(el.tagName==="SELECT"){el.value=v||"";el.classList.toggle("filled",!!v);}
  else if(el.tagName==="INPUT"){if(document.activeElement!==el)el.value=v||"";el.classList.toggle("filled",!!(v&&v.trim()));}
  else if(el.classList.contains("tok")){
    var fb=document.querySelector('[data-fb="'+id+'"]'),inp=fb.querySelector("input"),db=fb.querySelector("[data-delw]");
    Array.prototype.forEach.call(el.children,function(b){var on=v&&v.w==b.getAttribute("data-w");b.classList.toggle("sel",!!on);b.classList.toggle("del",!!(on&&v.del));});
    fb.classList.toggle("show",!!(v&&v.w!=null));
    if(v){if(document.activeElement!==inp)inp.value=v.r||"";db.classList.toggle("on",!!v.del);inp.disabled=!!v.del;}
  }else{Array.prototype.forEach.call(el.querySelectorAll("button"),function(b){b.classList.toggle("on",b.getAttribute("data-v")===v);});}
}
document.addEventListener("change",function(e){var id=e.target.getAttribute("data-id");if(id&&e.target.tagName==="SELECT")setAns(id,e.target.value);});
document.addEventListener("input",function(e){
  var t=e.target,id=t.getAttribute("data-id");
  if(id&&t.tagName==="INPUT"){setAns(id,t.value);return;}
  var fx=t.getAttribute("data-fixin");if(fx){var v=st.ans[fx]||{};v.r=t.value;v.del=false;setAns(fx,v);}
});
document.addEventListener("click",function(e){
  var b=e.target.closest("button");if(!b||st.fin)return;
  var wrap=b.parentElement;
  if(wrap&&(wrap.classList.contains("seg")||wrap.classList.contains("opts"))&&wrap.getAttribute("data-id")){setAns(wrap.getAttribute("data-id"),b.getAttribute("data-v"));return;}
  if(wrap&&wrap.classList.contains("tok")){var id=wrap.getAttribute("data-id"),w=b.getAttribute("data-w"),cur=st.ans[id];
    if(cur&&cur.w==w){setAns(id,null);}else{setAns(id,{w:+w,r:"",del:false});var inp=document.querySelector('[data-fixin="'+id+'"]');setTimeout(function(){try{inp.focus({preventScroll:true});}catch(x){}},50);}return;}
  var dw=b.getAttribute("data-delw");if(dw){var v=st.ans[dw]||{};v.del=!v.del;if(v.del)v.r="";setAns(dw,v);}
});
function progress(){
  var tot=blanks.length,f=0,per={};
  blanks.forEach(function(b){per[b.sec]=per[b.sec]||[0,0];per[b.sec][1]++;if(isFilled(b)){f++;per[b.sec][0]++;}});
  document.getElementById("cnt").textContent=f+"/"+tot;
  document.getElementById("barI").style.width=(100*f/tot)+"%";
  Array.prototype.forEach.call(document.querySelectorAll("[data-nav]"),function(a){var p=per[a.getAttribute("data-nav")];a.classList.toggle("done",p&&p[0]===p[1]);});
  return {f:f,tot:tot};
}

/* ---------- INTEGRITY ---------- */
function rec(type,extra){if(st.fin||!st.start)return;var e={type:type,t:Date.now()};if(extra)Object.assign(e,extra);st.ev.push(e);save();}
["paste","copy","cut"].forEach(function(t){document.addEventListener(t,function(){rec(t);},true);});
document.addEventListener("drop",function(){rec("paste");},true);
document.addEventListener("visibilitychange",function(){
  if(st.fin||!st.start)return;
  if(document.hidden){st.leftAt=Date.now();save();}
  else if(st.leftAt){rec("left",{t:st.leftAt,d:Math.round((Date.now()-st.leftAt)/1000)});st.leftAt=0;save();}
});
var fine=window.matchMedia&&window.matchMedia("(pointer:fine)").matches;
if(fine){var bt=0;window.addEventListener("blur",function(){if(!document.hidden&&!st.fin&&st.start)bt=Date.now();});
  window.addEventListener("focus",function(){if(bt&&!document.hidden){rec("left",{t:bt,d:Math.round((Date.now()-bt)/1000)});}bt=0;});}
/* if page was closed while hidden, count it on return */
if(st.leftAt&&!st.fin){rec("left",{t:st.leftAt,d:Math.round((Date.now()-st.leftAt)/1000)});st.leftAt=0;save();}

/* ---------- TIMER ---------- */
function fmt(ms){var s=Math.max(0,Math.floor(ms/1000)),m=Math.floor(s/60);return (m<10?"0":"")+m+":"+(s%60<10?"0":"")+(s%60);}
setInterval(function(){if(st.start)document.getElementById("tm").textContent=fmt((st.fin?st.finAt:Date.now())-st.start);},1000);

/* ---------- SCORING ---------- */
function correct(b){
  if(!KEYN){KEYN={};Object.keys(KEY).forEach(function(id){var k=KEY[id];KEYN[id]=Array.isArray(k)?k.map(function(x){return Array.isArray(x)?x.map(norm):norm(x);}):{w:k.w,del:k.del,r:k.r.map(norm),alt:(k.alt||[]).map(function(a){return {w:a.w,r:a.r.map(norm)};})};});}
  var k=KEYN[b.id],v=st.ans[b.id];
  if(b.fix){if(!v||v.w==null)return false;if(v.w===k.w){if(k.del)return !!v.del||norm(v.r)==="";if(!v.del&&k.r.indexOf(norm(v.r))>=0)return true;}return (k.alt||[]).some(function(a){return v.w===a.w&&!v.del&&a.r.indexOf(norm(v.r))>=0;});}
  if(v==null)return false;
  var nv=norm(v);
  if(SECS[b.sec].pair){var gi=-1;k.forEach(function(g,i){if(g.indexOf(nv)>=0)gi=i;});if(gi<0)return false;
    var p=b.id.split("_");if(p[2]==="1"){var o0=st.ans[p[0]+"_"+p[1]+"_0"];var g0=-1;if(o0!=null)k.forEach(function(g,i){if(g.indexOf(norm(o0))>=0)g0=i;});if(g0===gi)return false;}return true;}
  if(document.querySelector('[data-id="'+b.id+'"]').getAttribute("data-first")){var f=document.querySelector('[data-id="'+b.id+'"]').getAttribute("data-first");return k.indexOf(norm(f+String(v).trim()))>=0||k.indexOf(nv)>=0;}
  return k.indexOf(nv)>=0;
}
function score(){
  var res=SECS.map(function(S){return {pts:S.pts,ok:0,n:0,items:[]};});
  blanks.forEach(function(b){var r=res[b.sec];r.n++;var c=correct(b);if(c)r.ok++;r.items.push({b:b,c:c});});
  res.forEach(function(r,si){if(!SECS[si].peritem)return;var g={};r.items.forEach(function(x){var k=x.b.item;if(!(k in g))g[k]=true;if(!x.c)g[k]=false;});var ks=Object.keys(g);r.n=ks.length;r.ok=ks.filter(function(k){return g[k];}).length;});
  var tot=0;res.forEach(function(r){r.score=Math.round(r.ok/r.n*r.pts*2)/2;tot+=r.score;});
  return {secs:res,total:Math.round(tot*2)/2};
}
function shown(b){
  var v=st.ans[b.id];
  if(b.fix){if(!v||v.w==null)return "(no answer)";var it=SECS[b.sec].items[b.item],toks=it.t.replace(/[.?!]$/,"").split(" ");return "“"+toks[v.w].replace(/~/g," ")+"” → "+(v.del?"(delete)":(v.r&&v.r.trim()?v.r.trim():"(no correction)"));}
  if(v==null||String(v).trim()==="")return "(no answer)";
  if(document.querySelector('[data-id="'+b.id+'"]').getAttribute("data-first")){var f=document.querySelector('[data-id="'+b.id+'"]').getAttribute("data-first");return f+String(v).trim();}
  if(SECS[b.sec].items[b.item].mc)return v+") "+SECS[b.sec].items[b.item].mc["abc".indexOf(v)];
  if(GROUPS.indexOf(v)>=0&&b.id.indexOf("s4_")===0)return "/"+v+"/";
  if(v==="-")return "–";
  return String(v);
}
function keyText(b){var k=KEY[b.id];
  if(b.fix){var it=SECS[b.sec].items[b.item],toks=it.t.replace(/[.?!]$/,"").split(" ");return "“"+toks[k.w].replace(/~/g," ")+"” → "+(k.del?"(delete)":k.r.join(" / "));}
  if(SECS[b.sec].items[b.item].mc)return k[0]+") "+SECS[b.sec].items[b.item].mc["abc".indexOf(k[0])];
  if(SECS[b.sec].pair)return k.map(function(g){return g[0];}).join("  OR  ");
  if(GROUPS.indexOf(k[0])>=0&&b.id.indexOf("s4_")===0)return "/"+k[0]+"/";
  return k.slice(0,2).map(function(x){return x==="-"?"– (nothing)":x;}).join(" / ");}
function qnum(b){var n=0;var S=SECS[b.sec];for(var i=0;i<=b.item;i++){if(!S.items[i].sub)n++;}
  if(S.postcard){var idx=+b.id.split("_")[2];return "("+(idx+2)+")";}
  var same=blanks.filter(function(x){return x.sec===b.sec&&x.item===b.item;});
  if(same.length>1){return n+"."+"abcdefgh"[same.indexOf(b)];}
  return String(n);}

/* ---------- FEEDBACK ---------- */
function secComment(r){var p=r.ok/r.n;
  if(p===1)return "Perfect! You really know this.";
  if(p>=0.8)return "Very good – only a small number of mistakes.";
  if(p>=0.6)return "Good, but check the mistakes below.";
  if(p>=0.4)return "You need more practice with this.";
  return "This is difficult for you now – revise it carefully.";}
function parentsES(sc,ev){
  var t=sc.total,lvl=t>=85?"excelente":t>=70?"muy bueno":t>=55?"aceptable, aunque todavía en proceso":"por debajo de lo esperado y necesita refuerzo";
  var strong=[],weak=[];sc.secs.forEach(function(r,i){var p=r.ok/r.n;if(p>=0.8)strong.push(TOP_ES[i]);else if(p<0.6)weak.push(TOP_ES[i]);});
  var s="Estimada familia: "+st.name+" obtuvo "+fmtN(t)+" de 100 puntos en el Stop and check 1A (unidades 1 a 4, Headway Pre-intermediate), un resultado "+lvl+". ";
  s+=strong.length?"Sus principales fortalezas son: "+uniq(strong).join("; ")+". ":"Todavía no se destaca con seguridad en ningún tema en particular. ";
  s+=weak.length?"Necesita reforzar: "+uniq(weak).join("; ")+". Les sugerimos repasar en casa los ejercicios de las unidades 1 a 4 del libro y del workbook, y practicar en Oxford Online Practice.":"No se observan debilidades importantes; le recomendamos seguir practicando con regularidad para mantener este nivel.";
  var p=ev.filter(function(e){return e.type!=="left";}).length,l=ev.filter(function(e){return e.type==="left";}).length;
  if(p||l)s+=" Durante el examen el sistema registró "+(l?l+" salida(s) de la ventana del examen":"")+(l&&p?" y ":"")+(p?p+" acción(es) de copiar/pegar":"")+"; lo conversaremos en clase.";
  return s;}
function uniq(a){return a.filter(function(x,i){return a.indexOf(x)===i;});}
function fmtN(x){return (Math.round(x*2)/2).toString().replace(".",",");}

/* ---------- PDF ---------- */
function pdfs(s){return String(s).replace(/→/g,"->").replace(/[^\x00-\xFF’‘“”–—…•€]/g,"");}
var lastUrl=null;
function makePDF(){
  var J=window.jspdf.jsPDF,doc=new J({unit:"mm",format:"a4"});
  var sc=score(),W=210,M=14,y=14;
  function need(h){if(y+h>284){doc.addPage();y=16;}}
  function txt(s,o){s=pdfs(s);o=o||{};doc.setFont("helvetica",o.b?"bold":"normal");doc.setFontSize(o.sz||10);var c=o.c||[28,35,64];doc.setTextColor(c[0],c[1],c[2]);
    var lines=doc.splitTextToSize(s,o.w||(W-2*M-(o.x||0)));var lh=(o.sz||10)*0.42+0.4;need(lines.length*lh+1);doc.text(lines,M+(o.x||0),y+lh*0.8);y+=lines.length*lh+(o.after==null?1.2:o.after);}
  try{doc.addImage(LOGO,"JPEG",M,y,32,13.6);}catch(e){}
  doc.setFont("helvetica","bold");doc.setFontSize(16);doc.setTextColor(29,59,143);doc.text(TESTNAME+" – Report",W-M,y+6,{align:"right"});
  doc.setFont("helvetica","normal");doc.setFontSize(10);doc.setTextColor(105,112,140);doc.text("Headway Pre-intermediate, 5th edition · Teacher: Richard Candia",W-M,y+12,{align:"right"});
  y+=20;doc.setDrawColor(223,227,242);doc.line(M,y,W-M,y);y+=4;
  var d=new Date(st.finAt||Date.now());
  txt("Student: "+st.name,{b:1,sz:12,after:0.5});
  txt("Date: "+d.toLocaleDateString("en-GB")+"  "+d.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})+"     Time taken: "+fmt((st.finAt||Date.now())-st.start)+" (mm:ss)",{sz:10});
  y+=2;doc.setFillColor(29,59,143);doc.roundedRect(M,y,W-2*M,16,3,3,"F");
  doc.setTextColor(255,255,255);doc.setFont("helvetica","bold");doc.setFontSize(20);doc.text("SCORE: "+fmtN(sc.total)+" / 100",M+6,y+10.5);
  var pr=progress();doc.setFontSize(10);doc.setFont("helvetica","normal");doc.text("Answered: "+pr.f+" / "+pr.tot+" gaps",W-M-6,y+10,{align:"right"});y+=21;
  /* integrity */
  var ev=st.ev||[],pastes=ev.filter(function(e){return e.type==="paste";}),copies=ev.filter(function(e){return e.type==="copy"||e.type==="cut";}),lefts=ev.filter(function(e){return e.type==="left";});
  txt("Integrity check",{b:1,sz:12,c:[29,59,143]});
  if(!ev.length){txt("No copy/paste and no leaving the test window were detected.",{c:[22,130,60]});}
  else{
    if(pastes.length)txt("PASTE detected: "+pastes.length+" time(s) – at "+pastes.map(function(e){return new Date(e.t).toLocaleTimeString("en-GB");}).join(", "),{b:1,c:[220,20,30]});
    if(copies.length)txt("COPY/CUT detected: "+copies.length+" time(s) – at "+copies.map(function(e){return new Date(e.t).toLocaleTimeString("en-GB");}).join(", "),{b:1,c:[220,20,30]});
    if(lefts.length){var tl=lefts.reduce(function(a,e){return a+(e.d||0);},0);
      txt("LEFT THE TEST WINDOW: "+lefts.length+" time(s), "+tl+" seconds in total – "+lefts.map(function(e){return new Date(e.t).toLocaleTimeString("en-GB")+" ("+(e.d||0)+"s)";}).join(", "),{b:1,c:[220,20,30]});}
  }
  y+=2;
  /* summary table */
  txt("Results by exercise",{b:1,sz:12,c:[29,59,143]});
  sc.secs.forEach(function(r,i){need(6);var p=r.ok/r.n;doc.setFont("helvetica","normal");doc.setFontSize(10);doc.setTextColor(28,35,64);
    doc.text((i+1)+". "+doc.splitTextToSize(pdfs(SECS[i].title),110)[0],M,y+4);
    doc.setFillColor(227,231,245);doc.roundedRect(M+122,y+1,40,3.6,1.5,1.5,"F");
    var col=p>=0.8?[22,163,74]:p>=0.6?[255,183,3]:[224,49,59];doc.setFillColor(col[0],col[1],col[2]);if(p>0)doc.roundedRect(M+122,y+1,Math.max(2,40*p),3.6,1.5,1.5,"F");
    doc.setFont("helvetica","bold");doc.text(fmtN(r.score)+" / "+r.pts,W-M,y+4,{align:"right"});y+=6;});
  y+=3;
  /* detailed feedback */
  doc.addPage();y=16;
  txt("Feedback by exercise",{b:1,sz:14,c:[29,59,143],after:3});
  sc.secs.forEach(function(r,i){
    need(22);
    doc.setFillColor(243,245,252);doc.rect(M,y,W-2*M,7,"F");
    doc.setFont("helvetica","bold");doc.setFontSize(11);doc.setTextColor(29,59,143);doc.text("Exercise "+(i+1)+": "+doc.splitTextToSize(pdfs(SECS[i].title),140)[0],M+2,y+5);
    doc.text(fmtN(r.score)+" / "+r.pts,W-M-2,y+5,{align:"right"});y+=9;
    var good=r.items.filter(function(x){return x.c;}),bad=r.items.filter(function(x){return !x.c;});
    txt(secComment(r)+"  ("+r.ok+" of "+r.n+" correct)",{b:1,sz:10,c:r.ok/r.n>=0.6?[22,130,60]:[200,40,40]});
    if(good.length)txt("What you did well: questions "+good.map(function(x){return qnum(x.b);}).join(", ")+" are correct.",{sz:9.5,c:[22,130,60]});
    if(bad.length){need(14);txt("Mistakes:",{b:1,sz:9.5,c:[200,40,40],after:0.5});
      bad.forEach(function(x){txt("Q"+qnum(x.b)+":  your answer: "+shown(x.b)+"    correct: "+keyText(x.b),{sz:9.5,x:3,after:0.6});});
      txt("Tip: "+TIPS[i].replace(/<[^>]+>/g,""),{sz:9.5,c:[105,112,140]});}
    y+=2.5;
  });
  /* parents */
  need(40);y+=2;
  doc.setDrawColor(29,59,143);doc.setLineWidth(0.6);doc.line(M,y,W-M,y);y+=4;
  txt("Comentario para la familia",{b:1,sz:13,c:[29,59,143],after:2});
  txt(parentsES(sc,ev),{sz:10.5,after:4});
  txt("Prof. Richard Candia",{b:1,sz:10,c:[105,112,140]});
  var n=doc.getNumberOfPages();for(var p=1;p<=n;p++){doc.setPage(p);doc.setFontSize(8);doc.setTextColor(150,150,170);doc.setFont("helvetica","normal");doc.text(pdfs(st.name)+" · "+TESTNAME+" · page "+p+"/"+n,W/2,292,{align:"center"});}
  return {doc:doc,sc:sc};
}
function fileName(){return "StopCheck1A_"+(st.name||"student").replace(/[^A-Za-z0-9À-ÿ]+/g,"_").replace(/^_|_$/g,"")+".pdf";}
function download(){
  var r;try{r=makePDF();}catch(e){alertBox("Sorry – the report could not be created. Please tell your teacher.");return;}
  try{var blob=r.doc.output("blob");if(lastUrl)URL.revokeObjectURL(lastUrl);lastUrl=URL.createObjectURL(blob);
    var a=document.getElementById("openLink");a.href=lastUrl;a.setAttribute("download",fileName());document.getElementById("openWrap").style.display="block";}catch(e){}
  try{r.doc.save(fileName());}catch(e){}
  return r.sc;
}
function alertBox(m){document.getElementById("mConfirmTxt").textContent=m;}

/* ---------- FLOW ---------- */
function showTest(){
  document.getElementById("start").style.display="none";document.getElementById("test").style.display="block";
  document.getElementById("who").textContent=st.name.split(" ")[0];
  blanks.forEach(function(b){paint(b.id);});progress();
  if(st.fin)finishedUI();else document.getElementById("fab").style.display="block";
}
function finishedUI(){
  document.getElementById("secs").classList.add("locked");
  Array.prototype.forEach.call(document.querySelectorAll("#secs select,#secs input,#secs button"),function(x){x.disabled=true;});
  document.getElementById("fab").style.display="none";
  var sc=score();document.getElementById("scoreTxt").textContent=fmtN(sc.total)+" / 100";
  document.getElementById("doneCard").style.display="block";
}
document.getElementById("startBtn").onclick=function(){
  var n=document.getElementById("nameIn").value.trim().replace(/\s+/g," ");
  if(n.length<3||n.indexOf(" ")<0){var i=document.getElementById("nameIn");i.style.borderColor="var(--red)";i.placeholder="Write your name AND surname";i.focus();return;}
  st.name=n;if(!st.start)st.start=Date.now();save();showTest();window.scrollTo(0,0);
};
document.getElementById("finishBtn").onclick=function(){
  var p=progress(),miss=p.tot-p.f;
  document.getElementById("mConfirmTxt").innerHTML=(miss?"You still have <b>"+miss+" empty gap"+(miss>1?"s":"")+"</b>. ":"All the gaps are complete. ")+"After you finish, you can’t change your answers.";
  document.getElementById("mConfirm").classList.add("show");
};
document.getElementById("mNo").onclick=function(){document.getElementById("mConfirm").classList.remove("show");};
document.getElementById("mYes").onclick=function(){
  document.getElementById("mConfirm").classList.remove("show");
  st.fin=true;st.finAt=Date.now();st.leftAt=0;save();
  finishedUI();download();
  document.getElementById("doneCard").scrollIntoView({behavior:"smooth"});
};
document.getElementById("againBtn").onclick=function(){download();};
document.getElementById("teacherBtn").onclick=function(){document.getElementById("pin").value="";document.getElementById("tMsg").textContent="";document.getElementById("mTeacher").classList.add("show");};
document.getElementById("tClose").onclick=function(){document.getElementById("mTeacher").classList.remove("show");};
document.getElementById("tReset").onclick=function(){
  if(document.getElementById("pin").value.trim()!=="2026"){document.getElementById("tMsg").textContent="Wrong PIN.";return;}
  try{localStorage.removeItem(KEYSTORE);}catch(e){}location.reload();
};
if(st.name&&st.start){showTest();}
window.__t={st:st,score:score,blanks:blanks,makePDF:makePDF,setAns:setAns,KEY:KEY};
})();
