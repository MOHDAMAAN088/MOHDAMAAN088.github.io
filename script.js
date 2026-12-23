const $=s=>document.querySelector(s);
// Add live URLs in "live" when available
const projects=[
{title:'Zendros – Kubernetes Deployment with Terraform & Monitoring',text:'Containerized a business website with Docker and Nginx and deployed it on Kubernetes, managed with Terraform and monitored with Prometheus and Grafana.',tags:['Docker','Kubernetes','Terraform','Nginx','Prometheus','Grafana','GitHub Actions'],imgs:['z1','z2'],git:'zendros-business-demo',live:'https://mohdamaan088.github.io/zendros-cloud/#top'},
{title:'CI/CD Pipeline for Portfolio Website using GitHub Actions',text:'Automated the build and deployment of a portfolio website with GitHub Actions workflows that run on every push.',tags:['GitHub Actions','CI/CD','Git','Automated Deployment'],imgs:['c1','c2'],git:'CI-CD-using-Github-Actions-Minor-project',live:'https://mohdamaan088.github.io/CI-CD-using-Github-Actions-Minor-project/'},
{title:'Docker-Based EC2 Compute Replica with Web Terminal',text:'An EC2-inspired compute platform using Docker containers, with instance lifecycle actions and a browser terminal over WebSockets.',tags:['Docker','Linux','WebSockets','AWS EC2 Concepts'],imgs:['e1','e2','e3'],git:'docker-ec2-replica',live:''}];
const skills={'Cloud & DevOps':'Amazon Web Services (AWS),Microsoft Azure,Docker,Kubernetes,Terraform,GitHub Actions,CI/CD Pipelines,Prometheus,Grafana','Languages & Systems':'Python,Bash,SQL,Linux,Windows','Core CS Concepts':'Computer Networks,Operating Systems,Object-Oriented Programming,Database Management Systems'};
const certs=[
{name:'Cloud Computing',issuer:'NPTEL – IIT Kharagpur',date:'January – April 2025 (12-week course)',imagePath:'img/nptel.webp',verifyLink:'https://nptel.ac.in/noc/E_Certificate/NPTEL25CS11S104260010204229082'},
{name:'Linux For DevOps Masterclass',issuer:'Train With Shubham',date:'February 2026',imagePath:'img/linux.webp',verifyLink:''}];
const tags=a=>a.map(t=>`<span class="tag">${t}</span>`).join('');
$('#sk').innerHTML=Object.entries(skills).map(([k,v])=>`<div><h4>${k}</h4><ul>${v.split(',').map(s=>`<span>${s}</span>`).join('')}</ul></div>`).join('');
$('#pr').innerHTML=projects.map(p=>`<article><div class="stack" tabindex="0" aria-label="Show next screenshot">${p.imgs.map(n=>`<img loading="lazy" src="img/${n}.webp" alt="${p.title} screenshot">`).join('')}</div><div><h3>${p.title}</h3><p>${p.text}</p>${tags(p.tags)}<br><a class="btn solid" target="_blank" rel="noopener" href="https://github.com/MOHDAMAAN088/${p.git}">GitHub</a>${p.live?`<a class="btn" target="_blank" rel="noopener" href="${p.live}">Live Site</a>`:'<span class="btn off" title="Not deployed right now">Live Site</span>'}</div></article>`).join('');
const box=$('#box');let set=[],at=0;
function view(k){at=(k+set.length)%set.length;const [src,cap]=set[at];box.querySelector('img').src=src;box.querySelector('img').alt=cap;$('#cap').textContent=cap;$('#prev').hidden=$('#next').hidden=set.length<2}
function open_(list,k){set=list;view(k);box.showModal()}
$('#prev').onclick=()=>view(at-1);$('#next').onclick=()=>view(at+1);
box.querySelector('.x').onclick=()=>box.close();box.onclick=e=>{if(e.target===box)box.close()};
box.onkeydown=e=>{if(e.key==='ArrowLeft')view(at-1);if(e.key==='ArrowRight')view(at+1)};
document.querySelectorAll('.stack').forEach((s,p)=>{const a=[...s.children];let n=0,t;s.setAttribute('aria-label','Enlarge screenshot');
const show=k=>{n=k%a.length;a.forEach((im,i)=>{const d=(i-n+a.length)%a.length;im.style.setProperty('--z',a.length-d);im.style.setProperty('--r',[-2,4,-6][d]+'deg')})};show(0);
const zoom=()=>{clearInterval(t);open_(projects[p].imgs.map(x=>[`img/${x}.webp`,projects[p].title]),n)};
s.onpointerenter=e=>{if(e.pointerType!=='mouse')return;clearInterval(t);show(1);t=setInterval(()=>show(n+1),1400)};
s.onpointerleave=e=>{if(e.pointerType==='mouse'){clearInterval(t);show(0)}};
s.onclick=zoom;s.onkeydown=e=>{if(e.key==='Enter')zoom()}});
let cur;
function pick(i){if(i===cur)return;cur=i;const c=certs[i],im=$('#cimg');im.src=c.imagePath;im.alt=c.name+' certificate';im.classList.remove('in');void im.offsetWidth;im.classList.add('in');
$('#meta').textContent=`${c.issuer}, ${c.date}`;$('#verify').hidden=!c.verifyLink;if(c.verifyLink)$('#verify').href=c.verifyLink;
[...$('#list').children].forEach((b,j)=>b.classList.toggle('on',i===j))}
certs.forEach((c,i)=>{const b=document.createElement('button');b.textContent=c.name;b.onclick=()=>pick(i);$('#list').append(b)});pick(0);
$('#view').onclick=$('#tilt').onclick=()=>open_([[certs[cur].imagePath,certs[cur].name]],0);
const tl=$('#tilt');if(matchMedia('(hover:hover) and (pointer:fine)').matches){tl.onmousemove=e=>{const r=tl.getBoundingClientRect();tl.style.setProperty('--x',e.clientX-r.left+'px');tl.style.setProperty('--y',e.clientY-r.top+'px');tl.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*7}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*7}deg)`};tl.onmouseleave=()=>tl.style.transform=''}
$('#menu').onclick=()=>$('#links').classList.toggle('open');$('#links').onclick=()=>$('#links').classList.remove('open');
const tick=()=>$('#clock').textContent=new Date().toLocaleTimeString('en-US',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true});tick();setInterval(tick,1000);

const root=document.documentElement,icon=()=>$('#theme').textContent=root.classList.contains('light')?'🌙':'☀️';
try{root.classList.toggle('light',localStorage.theme==='light')}catch(e){}icon();
$('#theme').onclick=()=>{root.classList.toggle('light');icon();try{localStorage.theme=root.classList.contains('light')?'light':'dark'}catch(e){}};
const cv=$('#net'),g=cv.getContext('2d'),m={x:-999,y:-999},still=matchMedia('(prefers-reduced-motion:reduce)').matches;let W,H,pts,tick_=0;
function size(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;pts=Array.from({length:Math.min(90,W*H/13000|0)},()=>({x:Math.random()*W,y:Math.random()*H,u:(Math.random()-.5)*.6,v:(Math.random()-.5)*.6}))}
function line(p,q,o){g.strokeStyle=`rgba(37,137,255,${o})`;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}
function dot(x,y,r){g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function draw(){g.clearRect(0,0,W,H);tick_+=.008;pts.forEach((p,i)=>{p.x+=p.u;p.y+=p.v;if(p.x<0||p.x>W)p.u*=-1;if(p.y<0||p.y>H)p.v*=-1;
for(let k=i+1;k<pts.length;k++){const q=pts[k],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<140){line(p,q,(1-d/140)*.5);if((i+k)%11===0){const f=(tick_+i*.13)%1;g.fillStyle='#8cc4ff';dot(p.x+(q.x-p.x)*f,p.y+(q.y-p.y)*f,2)}}}
const d=Math.hypot(p.x-m.x,p.y-m.y);if(d<190)line(p,m,1-d/190);g.fillStyle='#2589FF';dot(p.x,p.y,2.5)});if(!still)requestAnimationFrame(draw)}
$('#home').onpointermove=e=>{const r=cv.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top};$('#home').onpointerleave=()=>m.x=-999;
addEventListener('resize',()=>{size();if(still)draw()});size();draw();

// A button appears once its certificate image is in the img folder
document.querySelectorAll('.proof').forEach(b=>{const i=new Image();i.onload=()=>b.hidden=false;i.src=b.dataset.img;b.onclick=()=>open_([[b.dataset.img,b.dataset.name]],0)});
