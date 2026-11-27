/* Mesin tampilan CyberPath v2: membaca data/kurikulum.js dan data/modul-NN.js
   Format data dan kunci progres (localStorage "cyberpath") sama seperti sebelumnya. */
var K="cyberpath",S={},cur=0,sec=0,RV={},QA={},BL={},flt=-1;
try{S=JSON.parse(localStorage.getItem(K)||"{}")}catch(e){}
const $=i=>document.getElementById(i),sv=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const items=(m,i)=>m[4][i][1].split(";"),cnt=(m,i)=>items(m,i).filter((_,j)=>S[`${m[0]}.${i}.${j}`]).length;
const tot=m=>m[4].reduce((a,s)=>a+s[1].split(";").length,0),dn=m=>m[4].reduce((a,_,i)=>a+cnt(m,i),0);
const all=()=>D.reduce((a,m)=>[a[0]+dn(m),a[1]+tot(m)],[0,0]);
const col=m=>LC[LV.indexOf(m[1])],reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
const rg=(p,s,id)=>`<svg class="rg" width="${s}" height="${s}" viewBox="0 0 36 36"><circle class="tr" cx="18" cy="18" r="15"/><circle class="fg" ${id?`id="${id}"`:""} cx="18" cy="18" r="15" style="stroke-dasharray:${(p*94.2).toFixed(1)} 94.2"/></svg>`;
function toast(t){const e=$("ts");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2400)}

/* ---------- Sidebar ---------- */
function tree(){const nv=document.querySelector("nav"),st=nv.scrollTop,q=$("q").value.toLowerCase();let h=`<button class="${cur?"":"on"}" onclick="go(0)"><b>Beranda</b></button>`,l="";
D.forEach(m=>{if(q&&JSON.stringify(m).toLowerCase().indexOf(q)<0)return;if(m[1]!=l){l=m[1];h+=`<div class="lv">${l}</div>`}
const on=m[0]==cur;h+=`<button class="${on?"on":""}" style="--c:${col(m)}" onclick="go(${m[0]})"><i class="dot"></i><span>${m[0]}. ${m[2]}</span><small>${dn(m)}/${tot(m)}</small></button>`;
if(on){m[4].forEach((s,i)=>{h+=`<button class="sc${sec===i?" on":""}" onclick="go(${m[0]},${i})">${m[0]}.${i+1} ${s[0]}<small>${cnt(m,i)}/${items(m,i).length}</small></button>`;
if(sec===i)items(m,i).forEach((t,j)=>{h+=`<button class="tp" onclick="jump(${j})"><i class="st${S[m[0]+"."+i+"."+j]?" ok":""}"></i>${t}</button>`})});
h+=`<button class="sc${sec==="q"?" on":""}" onclick="go(${m[0]},'q')">${m[0]}.${m[4].length+1} Kuis dan sumber belajar</button>`}});
$("list").innerHTML=h;nv.scrollTop=st;const a=all(),p=a[0]/a[1];$("hb").style.width=p*100+"%";$("ht").textContent=Math.round(p*100)+"%";spy()}

/* ---------- Blok materi (diperbarui di tempat, tanpa render ulang halaman) ---------- */
function bi(b,k){const t=b[0];if(t=="p")return`<p>${b[1]}</p>`;if(t=="h")return`<h3>${b[1]}</h3>`;
if(t=="call")return`<div class="cl"><b>${b[1]}</b><p>${b[2]}</p></div>`;
if(t=="hot"){const o=RV[k];let h=`<p class="hint">Pilih salah satu kartu untuk membaca lebih lanjut.</p><div class="hot">`;
b[1].forEach((x,i)=>{h+=`<button class="hb${o===i?" sel":""}${RV[k+"s"+i]?" seen":""}" onclick="hp('${k}',${i})"><span>${x[1]}</span>${x[0]}</button>`});
h+="</div>";if(o!=null)h+=`<div class="hd"><b>${b[1][o][0]}</b><p>${b[1][o][2]}</p></div>`;return h}
if(t=="chk"){const q=b[1],a=RV[k];let h=`<div class="q"><p>${q[0]}</p>`;q[1].forEach((o,y)=>{h+=`<button class="o${a!=null?(y==q[2]?" ok":y==a?" no":""):""}" ${a!=null?"disabled":""} onclick="hp('${k}',${y})">${o}</button>`});return h+(a!=null?`<div class="ex">${a==q[2]?"Benar. ":"Belum tepat. "}${q[3]}</div>`:"")+"</div>"}return""}
function blk(b,k){BL[k]=b;return`<div id="b${k}">${bi(b,k)}</div>`}
function band(m,i,j,t){const id=`${m[0]}.${i}.${j}`,tx=L[m[0]]&&L[m[0]][i]?L[m[0]][i].split("|")[j]:"Materi topik ini sedang disusun.";
const bl=RICH[id]||[["p",tx]];let h=`<section class="bd${j%2?" alt":""}" id="t${j}"><div class="in"><h2>${m[0]}.${i+1}.${j+1} ${t}</h2>`;
bl.forEach((b,x)=>h+=blk(b,`${id}.${x}`));return h+`<label class="dn"><input type="checkbox" onchange="ck('${id}')"${S[id]?" checked":""}> Tandai selesai</label></div></section>`}

/* ---------- Kuis ---------- */
function quiz(m){const qs=Q[m[0]]||[],ans=qs.filter((_,x)=>QA[m[0]+"."+x]!=null).length,sc=qs.filter((q,x)=>QA[m[0]+"."+x]==q[2]).length,best=S["qz."+m[0]];
let h=`<div class="sh"><div class="in"><div class="crumb"><i style="--c:${col(m)}"></i>${m[0]}. ${m[2]}</div><h1>${m[0]}.${m[4].length+1} Kuis dan sumber belajar</h1></div></div><section class="bd"><div class="in">`;
if(qs.length){h+=`<div class="score">${rg(sc/qs.length,52)}<div><b>${sc} / ${qs.length}</b><br><span>${ans<qs.length?`${ans} dari ${qs.length} soal dijawab`:sc==qs.length?"Sempurna. Lanjut ke modul berikutnya.":"Selesai. Ulangi untuk memperbaiki skor."}${best!=null?` Skor terbaik: ${best}/${qs.length}.`:""}</span></div>${ans?`<button class="btn" onclick="rq(${m[0]})">Ulangi kuis</button>`:""}</div>`;
qs.forEach((q,x)=>{const a=QA[m[0]+"."+x];h+=`<div class="q"><p>${x+1}. ${q[0]}</p>`;q[1].forEach((o,y)=>{h+=`<button class="o${a!=null?(y==q[2]?" ok":y==a?" no":""):""}" ${a!=null?"disabled":""} onclick="qa(${m[0]},${x},${y})">${o}</button>`});h+=(a!=null?`<div class="ex">${q[3]}</div>`:"")+"</div>"})}else h+="<p>Kuis modul ini sedang disusun.</p>";
return h+`<h3>Sumber belajar</h3><div class="res">`+(R[m[0]]||[]).concat(RD).map(r=>`<a target="_blank" rel="noopener" href="${r[1]}">${r[0]}</a>`).join("")+"</div></div></section>"}

/* ---------- Beranda ---------- */
function net(){const c=$("nw");if(!c||reduce)return;const x=c.getContext("2d");let w,h,P=[],mx=-9e3,my=-9e3;
const rs=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;P=Array.from({length:Math.min(70,w/18|0)},()=>({x:Math.random()*w,y:Math.random()*h,vx:Math.random()-.5,vy:Math.random()-.5}))};rs();addEventListener("resize",rs);
c.parentNode.onmousemove=e=>{const r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top};c.parentNode.onmouseleave=()=>{mx=my=-9e3};
(function f(){if(!c.isConnected)return;const k=getComputedStyle(c).color;x.clearRect(0,0,w,h);x.strokeStyle=x.fillStyle=k;
P.forEach((p,i)=>{p.x+=p.vx*.3;p.y+=p.vy*.3;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;x.globalAlpha=.6;x.beginPath();x.arc(p.x,p.y,1.8,0,7);x.fill();
for(let j=i+1;j<P.length;j++){const d=Math.hypot(p.x-P[j].x,p.y-P[j].y);if(d<120){x.globalAlpha=(1-d/120)*.35;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(P[j].x,P[j].y);x.stroke()}}
const d=Math.hypot(p.x-mx,p.y-my);if(d<160){x.globalAlpha=(1-d/160)*.9;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(mx,my);x.stroke()}});requestAnimationFrame(f)})()}
function start(n){document.body.classList.add("out");setTimeout(()=>go(n),reduce?0:550)}

function view(){$("al").style.display=$("ar").style.display=cur?"":"none";
if(!cur){const a=all(),nx=D.find(m=>dn(m)<tot(m))||D[0],p=a[0]/a[1],pc=Math.round(p*100);
$("main").innerHTML=`<section class="hero full"><canvas class="nw" id="nw"></canvas><div class="in"><div><h1>Belajar keamanan siber dari nol sampai mahir</h1><p>${D.length} modul berurutan dari fondasi sampai karier. Baca materi, buka kartu interaktif, jawab soal, dan tandai topik yang selesai.${a[0]?` Progres: ${a[0]} dari ${a[1]} topik.`:""}</p><p><button class="btn p" onclick="start(${nx[0]})">${a[0]?"Lanjutkan belajar":"Mulai belajar"}</button></p></div><div class="big">${rg(0,180,"hr")}<div><b>${pc}%</b>selesai</div></div></div></section>`;
net();setTimeout(()=>{const e=$("hr");if(e)e.style.strokeDasharray=`${(p*94.2).toFixed(1)} 94.2`},reduce?0:500);return}
const m=D[cur-1];let h="";if(sec==="q")h=quiz(m);else{const c=cnt(m,sec),n=items(m,sec).length;h=`<div class="sh"><div class="in"><div class="crumb"><i style="--c:${col(m)}"></i>${m[0]}. ${m[2]}</div><h1>${m[0]}.${sec+1} ${m[4][sec][0]}</h1><div class="mini"><i style="width:${c/n*100}%"></i></div></div></div>`;items(m,sec).forEach((t,j)=>h+=band(m,sec,j,t))}
$("main").innerHTML=h+`<div class="in nv"><button class="btn" onclick="step(-1)">Sebelumnya</button><button class="btn p" onclick="step(1)">Berikutnya</button></div>`}
function enter(){const e=$("main");e.classList.remove("enter");void e.offsetWidth;e.classList.add("enter")}
function draw(){view();tree();enter()}

/* ---------- Navigasi dan interaksi ---------- */
const pg=n=>n?`modul-${String(n).padStart(2,"0")}.html`:"index.html";
function go(n,s){if(n<0||n>D.length)return;document.body.classList.remove("nv-open");if(n!==cur){location.href=pg(n)+(n&&s!==undefined?"#s"+s:"");return}sec=s===undefined?0:s;location.hash=n?"s"+sec:"";draw();scrollTo(0,0)}
function step(d){if(!cur)return;const n=D[cur-1][4].length,t=(sec==="q"?n:sec)+d;if(t<0){if(cur>1)go(cur-1,"q");return}if(t>n){if(cur<D.length)go(cur+1,0);return}go(cur,t==n?"q":t)}
function jump(j){const e=$("t"+j);document.body.classList.remove("nv-open");if(e)e.scrollIntoView({behavior:reduce?"auto":"smooth"})}
function spy(){if(!cur||sec==="q")return;let a=0;document.querySelectorAll(".bd").forEach((b,i)=>{if(b.getBoundingClientRect().top<innerHeight*.4)a=i});document.querySelectorAll("nav .tp").forEach((t,i)=>t.classList.toggle("now",i==a))}
function hp(k,i){const b=BL[k];RV[k]=b[0]=="hot"&&RV[k]===i?null:i;RV[k+"s"+i]=1;$("b"+k).innerHTML=bi(b,k)}
function qa(m,x,y){QA[m+"."+x]=y;const qs=Q[m],sc=qs.filter((q,i)=>QA[m+"."+i]==q[2]).length;
if(qs.every((_,i)=>QA[m+"."+i]!=null)){if(!(S["qz."+m]>=sc)){S["qz."+m]=sc;sv()}toast(`Kuis selesai: ${sc} dari ${qs.length} benar`)}const y0=scrollY;view();scrollTo(0,y0)}
function rq(m){Q[m].forEach((_,i)=>delete QA[m+"."+i]);view();scrollTo(0,0)}
function ck(id){S[id]=!S[id];sv();tree();if(!S[id])return;const m=D[+id.split(".")[0]-1],d=dn(m),t=tot(m);toast(d==t?"Modul selesai. Lanjut ke kuis!":`Tersimpan: ${d} dari ${t} topik di modul ini`)}

/* ---------- Pemasangan ---------- */
const hd=document.querySelector("header");hd.insertAdjacentHTML("afterbegin",`<button class="btn mb" id="mb" aria-label="Buka menu">&#9776;</button>`);
hd.querySelector("b a").innerHTML=`<svg class="lg" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M24 4 7 10v12c0 11 7 18 17 22 10-4 17-11 17-22V10L24 4Z"/><path d="m16 24 6 6 11-12"/></svg>CyberPath`;
document.body.insertAdjacentHTML("beforeend",`<div id="rp"><i></i></div><div id="bk"></div><div id="ts" role="status"></div>`);
try{if(localStorage.getItem("cp_nv")=="off"&&innerWidth>800)document.body.classList.add("nv-off")}catch(e){}
$("mb").onclick=()=>{if(innerWidth>800){const f=document.body.classList.toggle("nv-off");try{localStorage.setItem("cp_nv",f?"off":"on")}catch(e){}}else document.body.classList.toggle("nv-open")};$("bk").onclick=()=>document.body.classList.remove("nv-open");
let tk;addEventListener("scroll",()=>{cancelAnimationFrame(tk);tk=requestAnimationFrame(()=>{const h=document.documentElement;$("rp").firstChild.style.transform=`scaleX(${scrollY/Math.max(1,h.scrollHeight-innerHeight)})`;spy()})},{passive:true});
addEventListener("keydown",e=>{const t=e.target.tagName;if(e.key=="/"&&t!="INPUT"){e.preventDefault();$("q").focus();document.body.classList.remove("nv-off");document.body.classList.add("nv-open");return}if(t=="INPUT"||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key=="ArrowRight")step(1);if(e.key=="ArrowLeft")step(-1)});
$("q").oninput=tree;
$("th").onclick=()=>{const r=document.documentElement,d=r.getAttribute("data-theme")=="dark"||(!r.getAttribute("data-theme")&&matchMedia("(prefers-color-scheme:dark)").matches);r.setAttribute("data-theme",d?"light":"dark")};
$("ex").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"}));a.download="progres-cyberpath.json";a.click()};
$("im").onclick=()=>$("fi").click();
$("fi").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{S=JSON.parse(r.result);sv();draw();toast("Progres berhasil diimpor")}catch(x){alert("File progres tidak valid.")}};r.readAsText(f)};
cur=window.MOD||0;const hm=/^#s(\d+|q)$/.exec(location.hash);if(hm)sec=hm[1]=="q"?"q":+hm[1];
draw();

/* ---------- Animasi Pembuka CyberPath (Boot & Shield Intro) ---------- */
(function initCyberIntro() {
  // Hanya tampil di halaman beranda (cur === 0) dan sekali per sesi browser
  if (cur !== 0 || sessionStorage.getItem("cp_intro_done") || reduce) return;

  document.documentElement.classList.add("lock");
  const wrap = document.createElement("div");
  wrap.id = "cp-intro";
  wrap.innerHTML = `
    <div class="intro-box">
      <svg class="intro-shield" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <path d="M24 4 7 10v12c0 11 7 18 17 22 10-4 17-11 17-22V10L24 4Z"/>
        <path d="m16 24 6 6 11-12"/>
      </svg>
      <h2 class="intro-title">CyberPath</h2>
      <div class="intro-sub" id="intro-msg">&gt; Memuat modul keamanan siber...</div>
      <div class="intro-bar"><i id="intro-fill"></i></div>
      <div class="intro-pct" id="intro-pct">0%</div>
    </div>
    <button class="intro-skip" id="intro-skip">Lewati &#8594;</button>
  `;
  document.body.appendChild(wrap);

  const steps = [
    [18, "> Memuat modul keamanan siber..."],
    [45, "> Menyiapkan 24 jalur kurikulum..."],
    [76, "> Mengaktifkan lab & simulasi interaktif..."],
    [100, "> Sistem siap. Selamat belajar!"]
  ];

  let p = 0, closed = false;
  const fill = $("intro-fill"), pct = $("intro-pct"), msg = $("intro-msg");

  const closeIntro = () => {
    if (closed) return;
    closed = true;
    sessionStorage.setItem("cp_intro_done", "1");
    wrap.classList.add("hide");
    document.documentElement.classList.remove("lock");
    setTimeout(() => wrap.remove(), 700);
  };

  $("intro-skip").onclick = closeIntro;

  const timer = setInterval(() => {
    p += 4;
    if (p > 100) p = 100;
    fill.style.width = p + "%";
    pct.textContent = p + "%";
    const st = steps.find(s => p <= s[0]);
    if (st) msg.textContent = st[1];
    if (p >= 100) {
      clearInterval(timer);
      setTimeout(closeIntro, 380);
    }
  }, 55);
})();