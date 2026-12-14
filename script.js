const nav=document.querySelector(".nav"),menuToggle=document.querySelector(".menu-toggle"),navLinks=document.querySelector(".nav-links"),glow=document.querySelector(".cursor-glow");
window.addEventListener("scroll",()=>nav.classList.toggle("scrolled",window.scrollY>20),{passive:true});
menuToggle.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));document.body.classList.toggle("menu-open",open)});
navLinks.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{navLinks.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");document.body.classList.remove("menu-open")}));
window.addEventListener("pointermove",event=>{glow.style.opacity="1";glow.style.left=event.clientX+"px";glow.style.top=event.clientY+"px"});
document.querySelectorAll(".project-card").forEach(card=>card.style.setProperty("--card-accent",card.dataset.accent));
document.getElementById("year").textContent=new Date().getFullYear();
const canvas=document.getElementById("particle-canvas"),ctx=canvas.getContext("2d");let points=[];
function resizeCanvas(){canvas.width=window.innerWidth;canvas.height=window.innerHeight;points=Array.from({length:Math.min(45,Math.floor(window.innerWidth/28))},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,vx:(Math.random()-.5)*.18,vy:(Math.random()-.5)*.18}))}
function drawParticles(){ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle="rgba(183,255,60,.28)";
points.forEach((point,i)=>{point.x+=point.vx;point.y+=point.vy;if(point.x<0||point.x>canvas.width)point.vx*=-1;if(point.y<0||point.y>canvas.height)point.vy*=-1;ctx.beginPath();ctx.arc(point.x,point.y,1,0,Math.PI*2);ctx.fill();for(let j=i+1;j<points.length;j++){const other=points[j],distance=Math.hypot(point.x-other.x,point.y-other.y);if(distance<110){ctx.strokeStyle=`rgba(183,255,60,${.08*(1-distance/110)})`;ctx.beginPath();ctx.moveTo(point.x,point.y);ctx.lineTo(other.x,other.y);ctx.stroke()}}});requestAnimationFrame(drawParticles)}
resizeCanvas();drawParticles();window.addEventListener("resize",resizeCanvas);
