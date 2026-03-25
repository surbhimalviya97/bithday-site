const music = document.getElementById("music");

/* 🌸 Flowers */
for(let i=0;i<20;i++){
  let flower=document.createElement("div");
  flower.innerHTML="🌸";
  flower.classList.add("flower");
  flower.style.left=Math.random()*100+"%";
  flower.style.animationDuration=(3+Math.random()*5)+"s";
  document.body.appendChild(flower);
}

/* 🎆 Fireworks */
function createFirework(){
  for(let i=0;i<20;i++){
    let f=document.createElement("div");
    f.classList.add("firework");

    let x=(Math.random()-0.5)*200+"px";
    let y=(Math.random()-0.5)*200+"px";

    f.style.setProperty("--x",x);
    f.style.setProperty("--y",y);

    f.style.left=Math.random()*100+"%";
    f.style.top=Math.random()*100+"%";

    document.body.appendChild(f);

    setTimeout(()=>f.remove(),1000);
  }
}

/* Button Click */
document.getElementById("openBtn").onclick=()=>{

  music.play();

  document.getElementById("page1").classList.add("hidden");

  setTimeout(()=>{
    document.getElementById("page2").classList.remove("hidden");
    setInterval(createFirework,800);
  },4000);

  setTimeout(()=>{
    document.getElementById("page2").classList.add("hidden");
    document.getElementById("page3").classList.remove("hidden");
  },9000);
}