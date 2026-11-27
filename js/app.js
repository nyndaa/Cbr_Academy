/* Mesin tampilan CyberPath: membaca data/kurikulum.js dan data/modul-NN.js */
var K="cyberpath",S={},cur=0,sec=0,RV={},QA={};
try{S=JSON.parse(localStorage.getItem(K)||"{}")}catch(e){}
const $=i=>document.getElementById(i),sv=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const items=(m,i)=>m[4][i][1].split(";"),cnt=(m,i)=>items(m,i).filter((_,j)=>S[`${m[0]}.${i}.${j}`]).length;
const tot=m=>m[4].reduce((a,s)=>a+s[1].split(";").length,0),dn=m=>m[4].reduce((a,_,i)=>a+cnt(m,i),0);
const all=()=>D.reduce((a,m)=>[a[0]+dn(m),a[1]+tot(m)],[0,0]);
function tree(){const q=$("q").value.toLowerCase();let h=`<button class="${cur?"":"on"}" onclick="go(0)"><b>Beranda</b></button>`,l="";
D.forEach(m=>{if(q&&JSON.stringify(m).toLowerCase().indexOf(q)<0)return;if(m[1]!=l){l=m[1];h+=`<div class="lv">${l}</div>`}
const on=m[0]==cur;h+=`<button class="${on?"on":""}" onclick="go(${m[0]})"><i class="dot" style="background:${LC[LV.indexOf(m[1])]}"></i>${m[0]}. ${m[2]}<small>${dn(m)}/${tot(m)}</small></button>`;
if(on){m[4].forEach((s,i)=>{h+=`<button class="sc${sec===i?" on":""}" onclick="go(${m[0]},${i})">${m[0]}.${i+1} ${s[0]}<small>${cnt(m,i)}/${items(m,i).length}</small></button>`;
if(sec===i)items(m,i).forEach((t,j)=>{h+=`<button class="tp" onclick="jump(${j})"><i class="st${S[m[0]+"."+i+"."+j]?" ok":""}"></i>${t}</button>`})});
h+=`<button class="sc${sec==="q"?" on":""}" onclick="go(${m[0]},'q')">${m[0]}.${m[4].length+1} Kuis dan sumber belajar</button>`}});
$("list").innerHTML=h;const a=all();$("hb").style.width=a[0]/a[1]*100+"%";$("ht").textContent=Math.round(a[0]/a[1]*100)+"%"}
function blk(b,k){const t=b[0];if(t=="p")return`<p>${b[1]}</p>`;if(t=="h")return`<h3>${b[1]}</h3>`;
if(t=="call")return`<div class="cl"><b>${b[1]}</b><p>${b[2]}</p></div>`;
if(t=="hot"){const o=RV[k];let h=`<p class="hint">Pilih ikon untuk membaca lebih lanjut.</p><div class="hot">`;
b[1].forEach((x,i)=>{h+=`<div class="hi"><button class="hb${o===i?" sel":""}${RV[k+"s"+i]?" seen":""}" onclick="hp('${k}',${i})" aria-label="${x[0]}">${x[1]}</button>${x[0]}</div>`});
h+="</div>";if(o!=null)h+=`<div class="hd"><b>${b[1][o][0]}</b><p>${b[1][o][2]}</p></div>`;return h}
if(t=="chk"){const q=b[1],a=RV[k];let h=`<div class="q"><p>${q[0]}</p>`;q[1].forEach((o,y)=>{h+=`<button class="o${a!=null?(y==q[2]?" ok":y==a?" no":""):""}" ${a!=null?"disabled":""} onclick="hp('${k}',${y})">${o}</button>`});return h+(a!=null?`<div class="ex">${q[3]}</div>`:"")+"</div>"}return""}
function band(m,i,j,t){const id=`${m[0]}.${i}.${j}`,tx=L[m[0]]&&L[m[0]][i]?L[m[0]][i].split("|")[j]:"Materi topik ini sedang disusun.";
const bl=RICH[id]||[["p",tx]];let h=`<section class="bd${j%2?" alt":""}" id="t${j}"><div class="in"><h2>${m[0]}.${i+1}.${j+1} ${t}</h2>`;
bl.forEach((b,x)=>h+=blk(b,`${id}.${x}`));return h+`<label class="dn"><input type="checkbox" onchange="ck('${id}')"${S[id]?" checked":""}> Tandai selesai</label></div></section>`}
function quiz(m){let h=`<div class="sh"><div class="in"><div class="crumb">${m[0]}. ${m[2]}</div><h1>${m[0]}.${m[4].length+1} Kuis dan sumber belajar</h1></div></div><section class="bd"><div class="in">`;const qs=Q[m[0]];
if(qs)qs.forEach((q,x)=>{const a=QA[m[0]+"."+x];h+=`<div class="q"><p>${q[0]}</p>`;q[1].forEach((o,y)=>{h+=`<button class="o${a!=null?(y==q[2]?" ok":y==a?" no":""):""}" ${a!=null?"disabled":""} onclick="qa(${m[0]},${x},${y})">${o}</button>`});h+=(a!=null?`<div class="ex">${q[3]}</div>`:"")+"</div>"});else h+="<p>Kuis modul ini sedang disusun.</p>";
return h+`<h3>Sumber belajar</h3><div class="res">`+(R[m[0]]||[]).concat(RD).map(r=>`<a target="_blank" rel="noopener" href="${r[1]}">${r[0]}</a>`).join("")+"</div></div></section>"}
function view(){$("al").style.display=$("ar").style.display=cur?"":"none";
if(!cur){const a=all(),nx=D.find(m=>dn(m)<tot(m))||D[0];let h=`<div class="in"><div class="hero"><h1>Belajar keamanan siber dari nol sampai mahir</h1><p>24 modul berurutan dari fondasi sampai karier. Baca materi, buka ikon interaktif, jawab soal, dan tandai topik yang selesai. Progres: ${a[0]} dari ${a[1]} topik.</p><p><button class="btn p" onclick="go(${nx[0]})">${a[0]?"Lanjutkan: ":"Mulai: "}${nx[2]}</button></p></div>`;
LV.forEach((n,i)=>{h+=`<h3 class="lh" style="border-color:${LC[i]}">${n}</h3><div class="grid">`;D.filter(m=>m[1]==n).forEach(m=>{h+=`<button class="card" onclick="go(${m[0]})"><b>${m[0]}. ${m[2]}</b><span>${dn(m)} dari ${tot(m)} topik</span><div class="mini"><i style="width:${dn(m)/tot(m)*100}%"></i></div></button>`});h+="</div>"});
$("main").innerHTML=h+"</div>";return}
const m=D[cur-1];let h="";if(sec==="q")h=quiz(m);else{h=`<div class="sh"><div class="in"><div class="crumb">${m[0]}. ${m[2]}</div><h1>${m[0]}.${sec+1} ${m[4][sec][0]}</h1></div></div>`;items(m,sec).forEach((t,j)=>h+=band(m,sec,j,t))}
$("main").innerHTML=h+`<div class="in nv"><button class="btn" onclick="step(-1)">Sebelumnya</button><button class="btn p" onclick="step(1)">Berikutnya</button></div>`}
function draw(){view();tree()}
const pg=n=>n?`modul-${String(n).padStart(2,"0")}.html`:"index.html";
function go(n,s){if(n<0||n>D.length)return;if(n!==cur){location.href=pg(n)+(n&&s!==undefined?"#s"+s:"");return}sec=s===undefined?0:s;location.hash=n?"s"+sec:"";draw();scrollTo(0,0)}
function step(d){if(!cur)return;const n=D[cur-1][4].length,t=(sec==="q"?n:sec)+d;if(t<0){if(cur>1)go(cur-1,"q");return}if(t>n){if(cur<D.length)go(cur+1,0);return}go(cur,t==n?"q":t)}
function jump(j){const e=$("t"+j);if(e)e.scrollIntoView({behavior:"smooth"})}
function keep(){const y=scrollY;view();scrollTo(0,y)}
function hp(k,i){RV[k]=i;RV[k+"s"+i]=1;keep()}
function qa(m,x,y){QA[m+"."+x]=y;keep()}
function ck(id){S[id]=!S[id];sv();tree()}
$("q").oninput=tree;
$("th").onclick=()=>{const r=document.documentElement,d=r.getAttribute("data-theme")=="dark"||(!r.getAttribute("data-theme")&&matchMedia("(prefers-color-scheme:dark)").matches);r.setAttribute("data-theme",d?"light":"dark")};
$("ex").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"}));a.download="progres-cyberpath.json";a.click()};
$("im").onclick=()=>$("fi").click();
$("fi").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{S=JSON.parse(r.result);sv();draw()}catch(x){alert("File progres tidak valid.")}};r.readAsText(f)};
cur=window.MOD||0;const hm=/^#s(\d+|q)$/.exec(location.hash);if(hm)sec=hm[1]=="q"?"q":+hm[1];
draw();
