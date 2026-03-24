window.addEventListener('scroll',function(){
  var nav=document.getElementById('nav');
  if(nav) nav.classList.toggle('scrolled',window.scrollY>80);
});

var photos=[
  {src:'portfolio/img_7130.jpeg',label:'BESS Site Visit',caption:'Grid-scale battery energy storage facility, site inspection with ORKA'},
  {src:'portfolio/photo-2026-03-22-22-16-34.jpg',label:'UC Berkeley',caption:'Graduation ceremony, Sutardja Center for Entrepreneurship and Technology'},
  {src:'portfolio/screenshot-2026-03-22-at-20.31.51.jpeg',label:'Solar Project',caption:'Large-scale distributed generation, 125 kWp'},
  {src:'portfolio/img_8655.jpg',label:'Solar Installation',caption:'Commercial rooftop installation, 100 kWp'},
  {src:'portfolio/img_2135.jpeg',label:'Solar Farm',caption:'Utility-scale solar farm site visit, Enel collaboration'},
  {src:'portfolio/img_7109.jpeg',label:'EMS Deployment',caption:'Installing our EMS across 32+ projects in Mexico'},
  {src:'portfolio/f417625b-7e4e-4a54-a776-d02a38193a7a.jpg',label:'RE+ Exhibition',caption:'Designed and presented at RE+, led the commercial showcase'},
  {src:'portfolio/img_0963.jpeg',label:'Biochar Plant',caption:'Deployment of biochar pyrolysis plant in a sustainable palm oil operation'},
  {src:'portfolio/photo-2024-09-27-14-20-52.jpg',label:'Field Visit',caption:'Led my class to this biochar facility in Mexico'},
  {src:'portfolio/whatsapp-bess.jpeg',label:'Residential Solar',caption:'Residential installation with integrated storage'},
  {src:'portfolio/photo-2026-03-22-22-14-11.jpg',label:'Wastewater Research',caption:'Urban wetland garden, wastewater treatment research, Tec de Monterrey'},
  {src:'portfolio/photo-2023-10-29-12-59-44.jpg',label:'Wastewater Project',caption:'My co-founder and I, wastewater treatment project, Lomas de Chapultepec'}
];

var CARD_W=300, GAP=28, cur=0;
var track=document.getElementById('track');
var scene=document.getElementById('scene');
var total=photos.length;

var cards=photos.map(function(p,i){
  var el=document.createElement('div');
  el.className='cf-card';
  el.innerHTML='<img src="'+p.src+'" alt="'+p.label+'"><div class="cf-caption"><small>'+p.label+'</small><p>'+p.caption+'</p></div>';
  el.addEventListener('click',function(){if(i!==cur)goTo(i);});
  track.appendChild(el);
  return el;
});

var sliderBg=document.getElementById('sliderBg');
var sliderFill=document.getElementById('sliderFill');
var sliderThumb=document.getElementById('sliderThumb');

function layout(){
  var W=scene.offsetWidth||window.innerWidth;
  var center=W/2;
  for(var i=0;i<cards.length;i++){
    var off=i-cur, abs=Math.abs(off);
    var x=center+off*(CARD_W+GAP)-CARD_W/2;
    var scale=abs===0?1:abs===1?0.85:0.72;
    var opacity=abs===0?1:abs===1?0.7:0.4;
    cards[i].style.left=x+'px';
    cards[i].style.top='50%';
    cards[i].style.transform='translateY(-50%) scale('+scale+')';
    cards[i].style.opacity=abs<=2?opacity:0;
    cards[i].style.zIndex=abs===0?10:abs===1?5:2;
    cards[i].style.pointerEvents=abs<=2?'auto':'none';
    cards[i].style.boxShadow=abs===0?'0 25px 60px rgba(0,0,0,0.6)':'0 8px 24px rgba(0,0,0,0.3)';
  }
  var pct=total<=1?0:cur/(total-1)*100;
  sliderFill.style.width=pct+'%';
  sliderThumb.style.left=pct+'%';
}

function goTo(i){cur=Math.max(0,Math.min(i,total-1));layout();}

document.getElementById('next').addEventListener('click',function(){goTo(cur+1);});
document.getElementById('prev').addEventListener('click',function(){goTo(cur-1);});
window.addEventListener('keydown',function(e){if(e.key==='ArrowRight')goTo(cur+1);if(e.key==='ArrowLeft')goTo(cur-1);});
window.addEventListener('resize',layout);

var sliderDown=false;
function sliderSeek(x){var r=sliderBg.getBoundingClientRect();goTo(Math.round(Math.max(0,Math.min(1,(x-r.left)/r.width))*(total-1)));}
sliderBg.addEventListener('mousedown',function(e){sliderDown=true;sliderSeek(e.clientX);});
window.addEventListener('mousemove',function(e){if(sliderDown)sliderSeek(e.clientX);});
window.addEventListener('mouseup',function(){sliderDown=false;});
sliderBg.addEventListener('touchstart',function(e){sliderSeek(e.touches[0].clientX);},{passive:true});

var dn=false,dx=0,sx=0;
scene.addEventListener('mousedown',function(e){dn=true;sx=e.clientX;dx=0;});
window.addEventListener('mousemove',function(e){if(dn)dx=e.clientX-sx;});
window.addEventListener('mouseup',function(){if(!dn)return;dn=false;if(dx<-50)goTo(cur+1);else if(dx>50)goTo(cur-1);dn=false;});

var tx0=0;
scene.addEventListener('touchstart',function(e){tx0=e.touches[0].clientX;},{passive:true});
scene.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-tx0;if(d<-50)goTo(cur+1);else if(d>50)goTo(cur-1);},{passive:true});

layout();
setTimeout(layout,200);
