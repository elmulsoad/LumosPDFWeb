(()=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 if(!ctx)return
 canvas.id='launchLumos';canvas.setAttribute('aria-hidden','true')
 document.body.append(canvas)
 function resize(){
 const ratio=Math.min(2,devicePixelRatio||1)
 canvas.width=Math.ceil(innerWidth*ratio);canvas.height=Math.ceil(innerHeight*ratio)
 }
 resize()
 window.addEventListener('resize',resize)
const ramp=(a,b,t)=>Math.max(0,Math.min(1,(t-a)/(b-a)))
const ease=(a,b,t)=>{const v=ramp(a,b,t);return v*v*(3-2*v)}
function layer(o,f){if(o<=0)return;ctx.save();ctx.globalAlpha*=o;f();ctx.restore()}

const wand=new Path2D('M713 418 Q715 414 720 419 L623 659 C618 672 598 667 604 652 Z')
const sparkle=new Path2D('M706 287 L737 357 L766 316 L749 363 L827 347 L755 379 L796 410 L749 392 L763 467 L732 397 L724 411 L715 407 L720 391 L643 407 L715 374 L673 345 L720 362 Z')
const letters=new Path2D([
 'M154 468H189V470Q182 471 182 479V597H245Q251 597 253 590H257V618H253Q252 613 245 613H154V610Q160 610 160 602V480Q160 471 154 471Z',
 'M277 468H311V471Q305 471 305 479V559C305 587 314 599 336 599C359 599 367 587 367 559V479Q367 471 361 471V468H394V471Q388 471 388 479V561C388 599 372 615 336 615C300 615 283 599 283 561V479Q283 471 277 471Z',
 'M433 468H475V471Q467 472 470 481L503 566L534 480Q537 471 529 471V468H573V471Q567 471 567 479V602Q567 610 574 610V613H540V610Q547 610 547 603V500L506 613H501L460 500V603Q460 610 466 610V613H433V610Q439 610 439 603V479Q439 471 433 471Z',
 'M867 476L853 503H849C849 489 834 482 817 482C797 482 785 491 785 506C785 535 870 516 870 571C870 600 848 615 817 615C797 615 783 610 770 604Q767 602 765 607L761 605L778 574H782C782 589 799 599 818 599C837 599 850 589 850 573C850 537 765 559 765 507C765 481 786 466 816 466C833 466 843 470 858 476Q861 477 863 474Z'
].join(' '))
const oval=new Path2D('M671 466C711 466 736 495 736 541C736 586 711 615 671 615C632 615 607 586 607 541C607 495 632 466 671 466Z M671 482C643 482 628 505 628 541C628 577 643 599 671 599C699 599 715 577 715 541C715 505 699 482 671 482Z')
const sparks=[[685,315,4.2],[793,326,4],[817,379,2.8],[731,461,3],[670,431,4]]
function light(x,y,r,stops){
 const g=ctx.createRadialGradient(x,y,0,x,y,r)
 for(const [k,a] of stops)g.addColorStop(k,'rgba(242,255,252,'+a+')')
 ctx.fillStyle=g;ctx.fillRect(-2500,-2000,6000,6000)
}
function draw(t){
 t*=1.75/2.05
 const unit=Math.min(canvas.width/900,canvas.height/1024)
 ctx.setTransform(unit,0,0,unit,canvas.width/2-unit*512,canvas.height/2-unit*512)
 const bg=ctx.createRadialGradient(612,458,0,612,458,825)
 bg.addColorStop(0,'#10483b');bg.addColorStop(.5,'#0a352c');bg.addColorStop(1,'#03201b')
 ctx.fillStyle=bg;ctx.fillRect(-2500,-2000,6000,6000)
 const x=735,y=377
 const wave=ramp(.32,1.04,t)
 if(wave>0&&wave<1){
  const radius=20+1280*(1-Math.pow(1-wave,1.32))
  layer(ease(0,.15,wave)*(1-ease(.47,1,wave)),()=>{
   light(x,y,radius,[[0,.012],[.38,.023],[.59,.041],[.745,.087],[.815,.125],[.86,.108],[.925,.045],[1,0]])
   light(x,y,radius*.71,[[0,0],[.52,.002],[.77,.026],[.86,.04],[1,0]])
  })
 }
 layer(ease(.21,.36,t)*(1-ease(.39,.92,t)),()=>light(x,y,140+wave*110,[[0,.52],[.12,.26],[.35,.102],[.66,.028],[1,0]]))
 const slide=Math.pow(1-ramp(.01,.29,t),3)
 layer(ease(0,.16,t),()=>{
  ctx.translate(-65*slide,150*slide)
  ctx.fillStyle='white';ctx.fill(wand)
 })
 layer(ease(.205,.33,t),()=>{
  ctx.translate(x,y)
  const scale=.55+.45*ease(.205,.36,t)
  ctx.scale(scale,scale);ctx.translate(-x,-y)
  ctx.fillStyle='white';ctx.fill(sparkle)
 })
 layer(ease(.28,.42,t),()=>{
  ctx.fillStyle='white'
  for(const dot of sparks){ctx.beginPath();ctx.arc(...dot,0,Math.PI*2);ctx.fill()}
 })
 layer(ease(.88,1.16,t),()=>{
  ctx.fillStyle='white';ctx.fill(letters)
  ctx.save();ctx.beginPath();ctx.rect(615,567,54,60);ctx.clip()
  ctx.strokeStyle=bg;ctx.lineWidth=11;ctx.stroke(oval);ctx.restore()
  ctx.save();ctx.beginPath();ctx.rect(590,457,160,170)
  ctx.moveTo(688,455);ctx.lineTo(712,455);ctx.lineTo(692,505);ctx.lineTo(666,505);ctx.closePath()
  ctx.clip('evenodd');ctx.fillStyle='white';ctx.fill(oval,'evenodd');ctx.restore()
 })
 canvas.style.opacity=String(1-ease(1.49,1.75,t))
}

 const start=performance.now()
 function tick(now){
 const t=Math.max(0,(now-start)/1000)
 if(t<2.05){draw(t);requestAnimationFrame(tick)}
 else{canvas.remove();window.removeEventListener('resize',resize)}
 }
 tick(start)
})()
