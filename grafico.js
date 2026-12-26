function draw(){
const el=$('canvas'),w=el.clientWidth,h=el.clientHeight,d=Math.min(2,devicePixelRatio),m=w<=820
el.width=w*d;el.height=h*d
const g=el.getContext('2d'),s=m?w/800:Math.min(w/1460,h/650)
g.scale(d*s,d*s)
g.translate(m?0:w/s*.5-65,h/s*.5-320)
const tau=2*Math.PI
function glow(x,y,r,c){let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,'#08bc1000');g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r)}
function line(x,y,X,Y,c,l=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=c;g.lineWidth=l;g.stroke()}
glow(425,310,400,'#16462265');glow(510,250,250,'#1f912452')
for(let x=10;x<900;x+=50)line(x,30,x,580,'#239a5b18')
for(let y=55;y<590;y+=50)line(0,y,900,y,'#239a5b18')
let seed=72;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
for(let i=0;i<950;i++){let x=rand()*900,y=rand()*610;g.fillStyle='rgba(91,220,122,'+rand()*.82+')';g.fillRect(x,y,rand()*2,2)}
for(let j=0;j<2;j++)for(let i=0;i<47;i++){
g.beginPath()
for(let x=-850;x<1300;x+=4){let y=480+Math.sin(x/155+i*.021+j*1.9)*87+Math.sin(x/258+j)*65+i*2.3-x*.16+j*46
g.lineTo(x,y)}
g.lineWidth=i===0?2:.85;g.strokeStyle=i===0?'#42d8e8':'rgba(35,147,100,'+(.48-i*.009)+')';g.stroke()}
let x0=514,y0=163
for(let r of [42,70,103,134,168,202]){
g.beginPath();g.arc(x0,y0,r,0,tau);g.strokeStyle=r===103?'#42cde191':'#259eac50';g.setLineDash(r===134?[2,6]:[]);g.stroke()}
g.setLineDash([])
for(let i=0;i<120;i++){let a=tau*i/120,l=i%5?106:112;line(x0+Math.cos(a)*103,y0+Math.sin(a)*103,x0+Math.cos(a)*l,y0+Math.sin(a)*l,'#74d7ed88')}
line(65,y0,910,y0,'#37a9c666');line(x0,0,x0,560,'#37a9c666')
let ys=[488,467,482,451,428,445,407,353,370,330,291,331,348,315,337,288,230,248,205,163,214,229,205,257,278,251,226,238,188,160,173,123,88,99,54]
ys.slice(1).forEach((v,i)=>{
let x=10+i*28,u=ys[i],y=Math.min(u,v),b=Math.max(u,v),up=u>v,c=up?'#56ef28':'#fa3c2e'
g.shadowBlur=16;g.shadowColor=c;line(x,y-10-rand()*24,x,b+rand()*24+7,c,2)
let a=g.createLinearGradient(x-9,0,x+9,0);a.addColorStop(0,up?'#b7ff8b':'#ff877b');a.addColorStop(1,up?'#159d08':'#ba2117');g.fillStyle=a;g.fillRect(x-8,y,16,b-y);g.shadowBlur=0
})
glow(x0,y0,92,'#37e4efaa');glow(x0,y0,28,'#ffffff');g.fillStyle='white';g.beginPath();g.arc(x0,y0,6,0,tau);g.fill()
let fade=g.createLinearGradient(0,0,0,640);for(let [a,c] of [[0,'#080a09'],[.17,'#080a0900'],[.72,'#080a0900'],[1,'#080a09']])fade.addColorStop(a,c)
g.fillStyle=fade;g.fillRect(-1400,-200,3000,1200)
if(!m){let a=g.createLinearGradient(-420,0,200,0);a.addColorStop(0,'#080a09');a.addColorStop(.6,'#080a09ed');a.addColorStop(1,'#080a0900');g.fillStyle=a;g.fillRect(-2000,-200,2400,1200)}
}
draw();addEventListener('resize',draw)
