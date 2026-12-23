(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var body=document.body,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SS;try{SS=window.sessionStorage}catch(e){SS={getItem:function(){return null},setItem:function(){}}}
  var i,an;
  function cl(v){return Math.max(0,Math.min(1,v))}

  /* intro */
  var cin=$('#cin'),seen=false,lang0='fa';
  try{seen=SS.getItem('ai2')==='1';lang0=SS.getItem('al')||'fa'}catch(e){}
  if(reduce||seen){
    cin.remove();body.classList.remove('lock');body.classList.add('go');
  }else{
    $('#cinTag').textContent=lang0==='en'?'ADOR — Beyond an industry':'آدُر فراتر از یک صنعت';
    for(i=0;i<22;i++){
      var sp0=document.createElement('i');sp0.className='sp';
      sp0.style.left=(Math.random()*100)+'%';
      sp0.style.animationDelay=(Math.random()*3)+'s';
      sp0.style.animationDuration=(2.4+Math.random()*2)+'s';
      sp0.style.setProperty('--dx',((Math.random()-.5)*80)+'px');
      cin.insertBefore(sp0,cin.firstChild);
    }
    setTimeout(function(){cin.classList.add('on')},40);
    var fin=false;
    var end=function(){
      if(fin)return;fin=true;
      cin.classList.add('out');
      setTimeout(function(){body.classList.remove('lock');body.classList.add('go')},500);
      setTimeout(function(){cin.remove()},1500);
      try{SS.setItem('ai2','1')}catch(e){}
    };
    $('#cinSkip').addEventListener('click',end);
    setTimeout(end,4300);
  }

  /* menu */
  var menu=$('#menu'),links=$('#links');
  menu.addEventListener('click',function(){var o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
  links.addEventListener('click',function(e){if(e.target.closest('a')){links.classList.remove('open');menu.setAttribute('aria-expanded','false')}});

  /* reveal */
  var items=$$('.rv,.brow');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});items.forEach(function(el){io.observe(el)})}
  else items.forEach(function(el){el.classList.add('in')});

  /* language */
  var lb=$('#lang');
  function setLang(l){
    var d=document.documentElement;d.lang=l;d.dir=l==='en'?'ltr':'rtl';
    $$('[data-en]').forEach(function(e){if(e.dataset.fa==null)e.dataset.fa=e.innerHTML;e.innerHTML=l==='en'?e.dataset.en:e.dataset.fa});
    lb.textContent=l==='en'?'FA':'EN';
    document.title=l==='en'?'ADOR PART | Beyond an industry':'آدُر پارت | آدُر فراتر از یک صنعت';
    try{SS.setItem('al',l)}catch(x){}
  }
  lb.addEventListener('click',function(){setLang(document.documentElement.lang==='en'?'fa':'en')});
  if(lang0==='en')setLang('en');

  /* forms */
  $$('.fm').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var en=document.documentElement.lang==='en',lines=[(en?f.dataset.te:f.dataset.t)+' - ADOR'];
      $$('label',f).forEach(function(lab){
        var inp=$('input,select,textarea',lab);if(!inp)return;
        var v=inp.tagName==='SELECT'?inp.options[inp.selectedIndex].text:inp.value.trim();
        if(v)lines.push($('span',lab).textContent+': '+v);
      });
      var txt=lines.join('\n'),o=$('.out',f);
      $('pre',o).textContent=txt;
      $('.sms',o).href='sms:09120579460?&body='+encodeURIComponent(txt);
      $('.tg',o).href='https://t.me/share/url?url='+encodeURIComponent('https://adorpart.ir')+'&text='+encodeURIComponent(txt);
      o.hidden=false;o.scrollIntoView({behavior:'smooth',block:'nearest'});
    });
    $('.cp',f).addEventListener('click',function(){
      var b=this,old=b.innerHTML,txt=$('pre',f).textContent;
      function fb(){var a=document.createElement('textarea');a.value=txt;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(x){}a.remove()}
      if(navigator.clipboard){navigator.clipboard.writeText(txt).catch(fb)}else fb();
      b.textContent=document.documentElement.lang==='en'?'Copied ✓':'کپی شد ✓';
      setTimeout(function(){b.innerHTML=old},1800);
    });
  });

  /* scenes */
  var NS='http://www.w3.org/2000/svg';
  function E(tag,a,p){var e=document.createElementNS(NS,tag);for(var k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e}
  var race=$('#race'),caps=$$('.cap'),scs=$$('.sc'),dots=$$('.dots i'),hud=$('#hud');
  var S={s:0,u:0,ang:0,disc:0,vis:false,init:false};

  var eng=$('#eng'),cy=[];
  [56,152,248,344].forEach(function(x,k){
    var c={x:x,off:[0,540,180,360][k]};
    E('rect',{x:x-27,y:84,width:54,height:130,fill:'none',stroke:'#2fb8b0','stroke-width':2},eng);
    c.ch=E('rect',{x:x-25,y:86,width:50,height:40,fill:'#0b4f58'},eng);
    c.fl=E('ellipse',{cx:x,cy:100,rx:21,ry:14,fill:'#f28b32',opacity:0,style:'filter:drop-shadow(0 0 10px #ffb26b)'},eng);
    E('rect',{x:x-31,y:52,width:62,height:32,fill:'#0a4a4a',stroke:'#2fb8b0','stroke-width':2},eng);
    E('rect',{x:x-31,y:83,width:62,height:3,fill:'#f28b32'},eng);
    E('line',{x1:x,y1:30,x2:x,y2:52,stroke:'#ddd','stroke-width':4},eng);
    c.sp=E('circle',{cx:x,cy:90,r:5,fill:'#fff',opacity:0},eng);
    E('circle',{cx:x,cy:252,r:30,fill:'none',stroke:'#2a7f7c','stroke-width':2},eng);
    c.rod=E('line',{stroke:'#bfe6e2','stroke-width':6,'stroke-linecap':'round'},eng);
    c.pi=E('rect',{x:x-25,width:50,height:26,rx:3,fill:'#d7efec'},eng);
    c.pin=E('circle',{r:7,fill:'#f28b32'},eng);
    cy.push(c);
  });
  E('line',{x1:20,y1:252,x2:380,y2:252,stroke:'#2a7f7c','stroke-width':2,opacity:.5},eng);
  function drawEng(a){
    cy.forEach(function(c){
      var ps=(a+c.off)%720,th=(ps%360)*Math.PI/180,r=30,l=92;
      var py=252-(r*Math.cos(th)+Math.sqrt(l*l-Math.pow(r*Math.sin(th),2)));
      var px=c.x+r*Math.sin(th),qy=252-r*Math.cos(th),top=py-13,h=top-86,I=ps<130?1-ps/130:0;
      c.pi.setAttribute('y',top);
      c.pin.setAttribute('cx',px);c.pin.setAttribute('cy',qy);
      c.rod.setAttribute('x1',c.x);c.rod.setAttribute('y1',py);c.rod.setAttribute('x2',px);c.rod.setAttribute('y2',qy);
      c.ch.setAttribute('height',h);
      c.ch.setAttribute('fill',ps<180?'#5a3414':ps<360?'#2f4545':ps<540?'#0f6a70':'#0b4f58');
      c.fl.setAttribute('opacity',I*.95);c.fl.setAttribute('cy',86+h/2);c.fl.setAttribute('ry',Math.max(3,h/2));
      c.sp.setAttribute('opacity',(ps>706||ps<6)?1:0);
    });
  }
  drawEng(0);

  var disc=$('#disc'),rim=$('#rim'),padg=$('#padg'),spk=$('#spk'),sparks=[];
  for(i=0;i<12;i++){an=i*Math.PI/6;E('circle',{cx:200+62*Math.cos(an),cy:150+62*Math.sin(an),r:8,fill:'#031f21'},disc)}
  for(i=0;i<5;i++){an=i*2*Math.PI/5;E('circle',{cx:200+20*Math.cos(an),cy:150+20*Math.sin(an),r:4,fill:'#2fb8b0'},disc)}
  for(i=0;i<6;i++)sparks.push(E('line',{x1:262,y1:150,x2:250,y2:150,opacity:0},spk));

  var P=['M150 130H90V60H62','M150 170H90V240H62','M250 130H310V60H338','M250 170H310V240H338','M200 110V48'],N=[[48,60],[48,240],[352,60],[352,240],[200,34]],cir=$('#cir'),nd=[];
  P.forEach(function(d){E('path',{d:d,class:'tr'},cir)});
  P.forEach(function(d,k){E('path',{d:d,class:'pu',pathLength:100,style:'animation-delay:'+(-k*.3)+'s'},cir)});
  N.forEach(function(q){nd.push(E('circle',{cx:q[0],cy:q[1],r:14,class:'nd'},cir))});

  var gk=$('#gk'),hd=$('#hd'),bl=$('#bl'),seal=$('#seal');
  for(i=0;i<5;i++){var bx=72+i*64;E('rect',{x:bx-5,y:76,width:10,height:100,fill:'#cfe8e6'},bl);E('rect',{x:bx-11,y:68,width:22,height:10,rx:2,fill:'#f28b32'},bl)}

  function frame(dt){
    if(!S.vis)return;
    var u=S.u,s=S.s;
    if(s===0){var sp=150+650*u;S.ang=(S.ang+sp*dt)%720;drawEng(S.ang);hud.textContent=Math.round(800+(sp-150)/650*5200)+' RPM'}
    else if(s===1){
      var b=cl((u-.25)/.6),v=520*(1-b);S.disc=(S.disc+v*dt)%360;
      disc.setAttribute('transform','rotate('+S.disc+' 200 150)');
      padg.setAttribute('opacity',b*.8);
      rim.setAttribute('stroke','rgb('+Math.round(47+195*b)+','+Math.round(184-45*b)+','+Math.round(176-126*b)+')');
      sparks.forEach(function(l){var on=b>.15&&v>25&&Math.random()>.35;l.setAttribute('opacity',on?1:0);if(on){l.setAttribute('x2',262-6-Math.random()*28);l.setAttribute('y2',150+(Math.random()-.5)*80)}});
    }
    else if(s===2){var n=Math.floor(u*6);nd.forEach(function(c,k){c.classList.toggle('lit',k<n)})}
    else{
      var a=cl(u/.55);a=1-Math.pow(1-a,3);
      hd.setAttribute('transform','translate(0,'+(-120*(1-a))+')');
      gk.setAttribute('transform','translate(0,'+(-60*(1-a))+')');
      var bt=1-Math.pow(1-cl((u-.55)/.25),3);
      bl.setAttribute('transform','translate(0,'+(-110*(1-bt))+')');
      seal.setAttribute('opacity',cl((u-.85)/.1));
    }
  }

  /* scroll */
  var up=$('#up'),spb=$('#sp'),tk=false;
  function upd(){
    tk=false;
    var vh=innerHeight,y=pageYOffset,dh=document.documentElement.scrollHeight-vh;
    spb.style.setProperty('--sp',dh>0?y/dh:0);
    up.classList.toggle('show',y>900);
    var r=race.getBoundingClientRect(),p=cl(-r.top/(r.height-vh)),sc=Math.min(3,Math.floor(p*4));
    S.u=p*4-sc;S.vis=r.bottom>0&&r.top<vh;
    if(sc!==S.s||!S.init){
      S.s=sc;S.init=true;
      scs.forEach(function(e,k){e.classList.toggle('on',k===sc)});
      caps.forEach(function(e,k){e.classList.toggle('on',k===sc)});
      dots.forEach(function(e,k){e.classList.toggle('on',k===sc)});
      hud.textContent='';
    }
    if(reduce)frame(.016);
  }
  addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});
  addEventListener('resize',upd);
  upd();
  up.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});

  var sk=$('#skipr'),hint=$('#hint');
  sk.addEventListener('click',function(){
    var n=race.nextElementSibling;
    if(n)scrollTo({top:n.getBoundingClientRect().top+pageYOffset,behavior:'smooth'});
  });
  function cue(){
    var r=race.getBoundingClientRect(),inside=r.top<innerHeight*.5&&r.bottom>innerHeight*.5;
    sk.classList.toggle('show',inside);
    hint.classList.toggle('show',inside&&S.s<3);
  }
  addEventListener('scroll',cue,{passive:true});
  cue();

  if(!reduce){var last=0;(function loop(ts){var dt=Math.min(.05,(ts-last)/1000||0);last=ts;frame(dt);requestAnimationFrame(loop)})(0)}
})();
/* END OF JS */
