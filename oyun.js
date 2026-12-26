{
const $=i=>document.getElementById(i),T=THREE,R=Math.random,PI=Math.PI,hyp=Math.hypot,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const SHP=[[-76,21],[76,-21],[-27,24],[27,24]];// tapınaklar: iki yol tapınağı, kalenin gerisinde eşit uzaklıkta iki orta tapınak
// haritanın doğusu kentin olduğu yerde 8 adım daha geniş
const dgx=(x,z)=>Math.abs(x)-(x>0?8*Math.max(0,Math.min(1,(-50-z)/16)):0);
const W=150,H=32,FX=138,WZ=-38,GW=11,GZ=-116,CX=46,CZ=-21,VX=-48,KX=56,TX=136,TZ=-126,KSR=38,EVK=[[-19,-10],[-20,1],[-18,11],[17,-10],[-14,23],[13,22],...[110,164,270,305].map(a=>[31.4*Math.cos(a*Math.PI/180),31.4*Math.sin(a*Math.PI/180)])],phone=matchMedia('(pointer:coarse)').matches;
// ---------- sahne
const ren=new T.WebGLRenderer({canvas:$('gl'),antialias:true,powerPreference:'high-performance'});let pr=Math.min(devicePixelRatio||1,phone?1.5:1.75);
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene();scene.fog=new T.Fog(0xf3b27a,60,150);scene.background=new T.Color(0xf3b27a);
const cam=new T.PerspectiveCamera(42,1,.5,480);
const hemi=new T.HemisphereLight(0xffe9cf,0x8a6472,.6),sun=new T.DirectionalLight(0xffe6c4,.78),rim=new T.DirectionalLight(0x9fc4ff,.2),flashL=new T.PointLight(0xffa040,0,26,2);rim.position.set(30,18,-40);scene.add(rim,flashL);
scene.add(hemi,sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(phone?1536:2048,phone?1536:2048);
Object.assign(sun.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:140});sun.shadow.bias=-.0012;sun.shadow.normalBias=.035;sun.shadow.radius=1.6;const uT={value:0},uK={value:0};
const mat=new T.MeshLambertMaterial({vertexColors:true}),imat=new T.MeshLambertMaterial({vertexColors:true});
// keşif: gidilmemiş yerler soluk çizilir (x -162..126, z -244..36, birim başına bir hücre)
const EW=308,EH=280,seen=new Uint8Array(EW*EH).fill(255),shown=new Uint8Array(EW*EH).fill(255),etex=new T.DataTexture(shown,EW,EH,T.LuminanceFormat);
etex.minFilter=etex.magFilter=T.LinearFilter;etex.needsUpdate=true;
const veil=m=>{m.onBeforeCompile=s=>{s.uniforms.uE={value:etex};s.uniforms.uV={value:scene.background};
 s.vertexShader='varying vec2 vWp;varying float vAo;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nwq=modelMatrix*wq;vWp=wq.xz;vAo=mix(1.,.62+.38*smoothstep(-.1,1.2,wq.y),1.-abs(normal.y));');
 s.fragmentShader='varying vec2 vWp;varying float vAo;uniform sampler2D uE;uniform vec3 uV;\n'+s.fragmentShader.replace('#include <fog_fragment>','gl_FragColor.rgb*=vAo;\nvec3 gc=clamp(gl_FragColor.rgb,0.,1.);gc=mix(gc,gc*gc*(3.-2.*gc),.2);gl_FragColor.rgb=mix(vec3(dot(gc,vec3(.3,.59,.11))),gc,.98);\nfloat ex=1.-texture2D(uE,vec2((vWp.x+154.)/308.,(vWp.y+244.)/280.)).r;\nfloat gy=dot(gl_FragColor.rgb,vec3(.3,.59,.11));\ngl_FragColor.rgb=mix(gl_FragColor.rgb,mix(vec3(gy),uV,.5),ex*.62);\n#include <fog_fragment>')};return m};
veil(mat);veil(imat);
const known=(x,z)=>seen[cl(Math.floor(z+244),0,EH-1)*EW+cl(Math.floor(x+154),0,EW-1)]>120;
function reveal(x,z,r){const X=x+154,Z=z+244;for(let j=Math.max(0,Math.floor(Z-r));j<=Math.min(EH-1,Z+r);j++)for(let i=Math.max(0,Math.floor(X-r));i<=Math.min(EW-1,X+r);i++){const v=cl((r-hyp(i+.5-X,j+.5-Z))/4,0,1)*255,k=j*EW+i;if(v>seen[k])seen[k]=v}}
let exT=0;
function explore(dt){exT-=dt;if(exT>0)return;exT=.12;nesLod();for(const u of U)if(!u.team&&u.hp>0&&!u.nt&&(u.ex==null||hyp(u.x-u.ex,u.z-u.ez)>1.2)){u.ex=u.x;u.ez=u.z;reveal(u.x,u.z,u.key?17:u.b?17:12)}
 let ch=false;for(let i=0;i<seen.length;i++)if(shown[i]<seen[i]){shown[i]=Math.min(seen[i],shown[i]+45);ch=true}if(ch)etex.needsUpdate=true}
function unseen(v,z0=-999){for(let j=0;j<EH;j++)for(let i=0;i<EW;i++)if(j-244>=z0)seen[j*EW+i]=shown[j*EW+i]=v;etex.needsUpdate=true}
const B=(w,h,d)=>new T.BoxGeometry(w,h,d),C=(a,b,h,n=8)=>new T.CylinderGeometry(a,b,h,n),S=(r,n=8)=>new T.SphereGeometry(r,n,Math.max(5,n-2));
function geo(parts){const P=[],N=[],K=[],m=new T.Matrix4(),q=new T.Quaternion(),c=new T.Color();
 for(const [g0,col,x=0,y=0,z=0,rx=0,ry=0,rz=0] of parts){const g=(g0.index?g0.toNonIndexed():g0.clone());
  m.compose(new T.Vector3(x,y,z),q.setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(1,1,1));g.applyMatrix4(m);c.set(col);
  const p=g.attributes.position.array,n=g.attributes.normal.array;for(let i=0;i<p.length;i++){P.push(p[i]);N.push(n[i])}
  for(let i=0;i<p.length/3;i++)K.push(c.r,c.g,c.b)}
 const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('normal',new T.Float32BufferAttribute(N,3));o.setAttribute('color',new T.Float32BufferAttribute(K,3));return o}
const mesh=(parts,sh=true)=>{const m=new T.Mesh(geo(parts),mat);m.castShadow=sh;m.receiveShadow=true;return m};
// VX köyün, KX büyük kalenin sağa sola kayması. Kuzeyin yolları: mezarlıktan köye ve kaleye çatallanır, köyden kaleye uzanır
const YL=[[0,-102,-68,-142],[-66,-146,56,-186],[0,-102,56,-186],[56,-186,56,-220],[56,-186,110,-160]],yolD=(x,z)=>{const a=x+2.5*Math.sin(z*.09),b=z+2.5*Math.sin(x*.07);let m=z<-8&&z>-106?Math.abs(x-3*Math.sin(z*.09)):99;for(const [p,q,r,s] of YL){const e=r-p,f=s-q,k=cl(((a-p)*e+(b-q)*f)/(e*e+f*f),0,1);m=Math.min(m,hyp(a-p-e*k,b-q-f*k))}return m};
// içinden geçilmeyen büyük yapılar: x, z, yarıçap
const ENG=[[-84,-218,12.5],[-24,-220,9.5],[44,-128,4.6],...EVK.map(([x,z])=>[TX+x,TZ+z,2.9]),[TX-31,TZ,4.6],[TX,TZ+30,4.6],...[-1,1].flatMap(s=>[-242,-238,-234,-230,-226,-222].map((z,i)=>[KX+s*39,z,i==5?3.4:2.4])),[143,-196,9],[-104,-96,8],[34,-98,6],[-114,-188,6.5]];
{const g=new T.PlaneGeometry(450,500,150,166);g.rotateX(-PI/2);g.translate(0,0,-136);const p=g.attributes.position,c=[],a=new T.Color(0xd2a06c),b=new T.Color(0xc08a5c),r=new T.Color(0xe6c79a),k=new T.Color();
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),o=Math.max(0,dgx(x,z)-W-4,z-H-3,-244-z);
  p.setY(i,o?Math.min(13,o*.32)*(1+.5*Math.sin(x*.13)*Math.cos(z*.17)):0);
  k.copy(a).lerp(b,.5+.5*Math.sin(x*.21+Math.sin(z*.3)*2));c.push(k.r,k.g,k.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();const gm=veil(new T.MeshLambertMaterial({vertexColors:true})),ob=gm.onBeforeCompile;
 // kum: dalgalar, çakıl, kuru ot lekeleri, tekerlek izli yol ve ağır ağır geçen bulut gölgeleri
 // rastgele sayılar 256'lık desen resminden okunur; derleme 8 saniyeden kısalır
 const nsz=new Uint8Array(262144),fr=v=>v-Math.floor(v),h1j=(x,y)=>{x=fr(x*123.34);y=fr(y*345.45);const d=x*(x+34.345)+y*(y+34.345);return fr((x+d)*(y+d))};for(let j=0;j<256;j++)for(let i=0;i<256;i++){const a=i<128?i:i-256,b=j<128?j:j-256,o=(j*256+i)*4;[0,5.3,1.7,9.2].forEach((q,e)=>nsz[o+e]=h1j(a+q,b+q)*255.99)}
 const nst=new T.DataTexture(nsz,256,256,T.RGBAFormat);nst.wrapS=nst.wrapT=T.RepeatWrapping;nst.magFilter=nst.minFilter=T.LinearFilter;nst.needsUpdate=true;
 gm.onBeforeCompile=s=>{ob(s);s.uniforms.uT=uT;s.uniforms.uK=uK;s.uniforms.tN={value:nst};s.fragmentShader=`uniform float uT,uK;uniform sampler2D tN;
vec4 rn4(vec2 i){return ${ren.capabilities.isWebGL2?'textureLod(tN,(i+.5)/256.,0.)':'texture2D(tN,(i+.5)/256.)'};}
float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return rn4(i+f).r;}
float sg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,e=b-a;return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.));}
float fb(vec2 p){return n1(p)*.53+n1(p*2.1+7.3)*.3+n1(p*4.3+3.1)*.17;}
vec3 vo(vec2 p){vec2 n=floor(p),f=fract(p),id=n;float a=9.,b=9.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 g=vec2(float(i),float(j)),o=g+rn4(n+g).rg*.76+.12-f;float d=dot(o,o);if(d<a){b=a;a=d;id=n+g;}else if(d<b)b=d;}return vec3(sqrt(b)-sqrt(a),rn4(id).b,sqrt(a));}
// döşeme taşı: k taş koordinatı; x derz (0) - taş (1), y taşın rengi, z kenar ışığı
vec3 dt(vec2 k,float bz){vec2 c=floor(k),f=fract(k)-.5;f+=bz*(vec2(h1(c+1.3),h1(c+4.1))-.5);float r=length(max(abs(f)-vec2(.36),0.));return vec3(smoothstep(.115,.055,r),h1(c+6.6),(f.y*-.5-f.x*.35)*smoothstep(.0,.07,r));}
`+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=kEm;').replace('#include <color_fragment>',`#include <color_fragment>
vec3 kEm=vec3(0.);{vec2 p=vWp;float far=clamp(1.-(1./gl_FragCoord.w-34.)/70.,0.,1.);
 float a=fb(p*.06),b=fb(p*.5),g=smoothstep(.52,.7,fb(p*.045+17.)+.12*(b-.5));
 vec3 c=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.82)*(.8+.4*a);c=mix(c,vec3(.72,.45,.3),.45*smoothstep(.5,.75,fb(p*.09+41.)));
 c=mix(c,vec3(.55,.56,.34)*(.8+.45*b),g*.6);
 float d=p.y<-8.?(p.y>-106.?abs(p.x-3.*sin(p.y*.09)):99.):abs(p.y-3.*sin(p.x*.07));
  if(p.y<-86.){vec2 y=p+2.5*vec2(sin(p.y*.09),sin(p.x*.07));d=min(d,min(min(sg(y,vec2(0,-102),vec2(-68,-142)),sg(y,vec2(-66,-146),vec2(56,-186))),min(sg(y,vec2(0,-102),vec2(56,-186)),min(sg(y,vec2(56,-186),vec2(56,-220)),sg(y,vec2(56,-186),vec2(110,-160))))));}
 float fk=smoothstep(130.,161.,abs(p.x)+(a-.5)*12.)*step(-60.,p.y);float rd=(1.-smoothstep(3.1-fk*1.6,4.2+fk*2.5,d+(b-.5)*(2.4+fk*4.)))*(1.-smoothstep(.45,1.,fk+(b-.5)*.5))*step(abs(p.x),170.)*step(-244.,p.y);
 float wv=sin(dot(p,vec2(1.7,3.1))+b*8.+a*10.);
 float hh=b+.09*wv*(1.-rd),h2=fb((p+vec2(-.32,.25))*.5)+.09*sin(dot(p+vec2(-.32,.25),vec2(1.7,3.1))+b*8.+a*10.)*(1.-rd);
 c=mix(c,vec3(.9,.77,.58)*(.88+.24*b),rd*.8);
   // gerçekçi yer: kuru toprakta çatlak, bastıkça ezilmiş yol, aşınmış arnavut kaldırımı, taş kırığı ve ot
  float tm=0.,ton=fb(p*.022+5.);c=mix(c,c*vec3(.86,.9,.94),smoothstep(.45,.65,ton)*.7);c=mix(c,vec3(.6,.45,.34)*(.8+.4*b),.35*smoothstep(.5,.66,fb(p*.13+77.))*(1.-rd));
  float ck=smoothstep(.53,.66,fb(p*.052+63.))*(1.-rd)*(1.-g);if(ck>.02){vec3 v=vo(p*.62+.5*vec2(b,fb(p*.5+9.)));c*=1.-ck*(.5*(1.-smoothstep(.0,.085,v.x))-.1*(v.y-.5))*mix(.45,1.,far);}
  if(rd>.02){float pm=smoothstep(.4,.52,fb(p*.13+9.))*rd;c*=1.-.1*rd*smoothstep(.4,.7,fb(p*vec2(1.7,.7)));vec3 v=vo(p*vec2(1.02,1.16));float st=smoothstep(.05,.17,v.x)*step(.16+fk*1.15,v.y);c=mix(c,vec3(.5,.38,.29)*(.8+.5*b),pm*(1.-st)*.75);c=mix(c,mix(vec3(.6,.51,.43),vec3(.83,.74,.62),v.y)*(.78+.44*b)*(1.12-.3*v.z),pm*st*.92);}
  // eski kent: önce kavrulmuş, lav damarlı taş; kurtulunca temiz kaldırım, halka sokaklar ve çinili meydan
  {vec2 k=p-vec2(136.,-126.);float kr=length(k),dis=kr+(a-.5)*16.+(b-.5)*4.;if(kr<64.){float yan=smoothstep(60.,39.,dis)*(1.-uK);c=mix(c,vec3(.2,.155,.15)*(.65+.7*b),yan*.86);
   if(kr<38.5){float an=atan(k.y,k.x),hr=floor(kr/1.45),n=max(6.,floor(6.2832*(hr+.5)*1.45/2.1)),u2=(an/6.2832+.5+.37*h1(vec2(hr,2.)))*n;u2=mod(u2,n);vec3 pl=dt(vec2(u2,kr/1.45),.05),kb=vo(p*1.05);float kbs=smoothstep(.05,.18,kb.x);
    float cad=max(smoothstep(20.,19.4,kr),max(smoothstep(4.4,4.,abs(k.x))*step(k.y,0.),smoothstep(3.1,2.6,abs(kr-26.2))));cad=max(cad,smoothstep(4.,3.4,min(abs(k.x-k.y),abs(k.x+k.y))*.707)*step(0.,k.y));
    float tas=mix(kbs,pl.x,cad),rn=mix(kb.y,pl.y,cad),is=mix(.5-kb.z,pl.z*1.5,cad)*.35;float kir=fb(p*.35+3.);
    vec3 yeni=mix(mix(vec3(.58,.5,.41),vec3(.74,.65,.53),rn),mix(vec3(.7,.6,.47),vec3(.87,.78,.63),rn),cad);
    if(kr<19.)  {float hal=smoothstep(.75,.6,abs(kr-18.1));yeni=mix(yeni,vec3(.55,.3,.2)*(.8+.4*rn),hal);float yl=abs(fract(an/6.2832*12.)-.5)*2.,uc=smoothstep(.06,-.04,yl-(12.6-kr)/5.6)*step(7.,kr);yeni=mix(yeni,mix(vec3(.13,.45,.42),vec3(.72,.33,.16),step(.5,fract(an/6.2832*6.)))*(.75+.5*rn),uc*.8);float h2=smoothstep(.55,.4,abs(kr-14.4));yeni=mix(yeni,mix(vec3(.14,.42,.44),vec3(.86,.74,.5),step(.5,fract(an/6.2832*36.)))*(.8+.35*rn),h2*.85);}
    vec3 derz=vec3(.4,.32,.25);yeni=mix(derz*(.8+.4*b),yeni*(.84+.3*kir)*(1.+is),tas);yeni=mix(yeni,vec3(.36,.43,.22)*(.7+.6*b),smoothstep(.56,.7,fb(p*.3+31.))*(1.-tas*.75)*.8);
    vec3 eski=mix(vec3(.075,.06,.065),mix(vec3(.2,.165,.17),vec3(.33,.28,.275),rn)*(.62+.75*kir)*(1.+is),tas*step(.13,rn));eski=mix(eski,vec3(.12,.1,.1)*(.7+.7*b),smoothstep(.48,.62,fb(p*.17+13.))*.7);
    float ic=smoothstep(38.4,36.8,kr);tm=ic;c=mix(c,mix(eski,yeni,uK),ic);
    if(uK<.5){vec3 v=vo(p*.135+.42*vec2(fb(p*.32),fb(p*.32+8.)));float gz=.55+.45*fb(p*.12+vec2(uT*.09,-uT*.06)),ya=smoothstep(.36,.56,fb(p*.075+22.))*ic,l=smoothstep(.055,.0,v.x),h=smoothstep(.24,.0,v.x);c*=1.-.6*l*ya;kEm=(vec3(1.5,.46,.07)*l*(.7+.8*n1(p*1.4+uT*.5))+vec3(.42,.06,.01)*h*h)*ya*gz*1.35;
     float gd=length((k-vec2(0.,22.))*vec2(.8,1.));kEm+=vec3(.5,.13,.03)*smoothstep(15.,2.,gd)*(.6+.4*sin(uT*2.3))*(.5+.6*b);}}}}
   // Meksika köyünün meydanı: basıla basıla sertleşmiş toprak, aşınmış taş döşeme, kiremit halka, derzlerde ot
   {vec2 k=p-vec2(-78.,-144.);float kr=length(k);if(kr<29.){float dv=kr+(a-.5)*9.+(b-.5)*4.;float tp=smoothstep(25.,17.5,dv),kn=fb(p*1.3+5.),lk=fb(p*.24+19.);
     vec3 tpr=mix(vec3(.56,.4,.275),vec3(.79,.62,.43),kn)*(.8+.42*lk);tpr=mix(tpr,vec3(.43,.31,.22),smoothstep(.57,.72,fb(p*.19+61.))*.5);c=mix(c,tpr,tp*.9);
     // tekerlek ve ayak izleri
     float iz=abs(abs(k.y-1.6-1.2*sin(p.x*.13))-1.);c*=1.-.22*smoothstep(.34,.05,iz)*tp*(.5+.7*b)*step(3.,k.x);
     float an=atan(k.y,k.x),hr=floor(kr/1.2),n=max(6.,floor(6.2832*(hr+.5)*1.2/1.65)),u2=mod((an/6.2832+.5+.37*h1(vec2(hr,2.)))*n,n);vec3 pl=dt(vec2(u2,kr/1.2),.14),kb=vo(p*1.42+.2*vec2(b,a));
     float hl=smoothstep(.75,.55,abs(kr-13.2)),kbs=smoothstep(.045,.17,kb.x),ts=mix(kbs,pl.x,hl),rn=mix(kb.y,pl.y,hl),is=mix(.5-kb.z,pl.z*1.5,hl)*.42;
     float ic=smoothstep(16.8,14.6,dv),as=smoothstep(.36,.49,fb(p*.17+9.)+.1*hl),dl=step(.09,rn);
     vec3 tas=mix(vec3(.52,.44,.36),vec3(.8,.7,.56),rn);tas=mix(tas,vec3(.62,.42,.31),step(.78,h1(vec2(rn*91.,3.)))*.65);tas=mix(tas,vec3(.55,.33,.23)*(.72+.5*rn),hl*.8);tas*=(.72+.5*kn)*(1.+is);
     float ort=ic*as*dl;c=mix(c,vec3(.36,.27,.19)*(.8+.5*b),ic*as*(1.-ts)*.85);c=mix(c,tas,ort*ts*.95);
     float ot=smoothstep(.55,.68,fb(p*.33+47.))*(1.-ts*.8);c=mix(c,vec3(.35,.4,.2)*(.65+.7*n1(p*5.)),ot*ic*.75);
     // ıslak lekeler
     c*=1.-.24*smoothstep(.62,.74,fb(p*.27+101.))*ic;tm=max(tm,ort*ts*.9);}}
   // büyük kalenin önü: geniş taş meydan, bordür ve ortada güneş madalyonu
  {vec2 k=p-vec2(56.,-213.);float kx=abs(k.x),ke=max(kx-25.,abs(k.y)-26.)+(b-.5)*1.6;if(ke<1.){vec3 pl=dt(vec2(p.x*.47+.5*mod(floor(p.y*.62),2.),p.y*.62),.05);float kir=fb(p*.3+3.),m=smoothstep(1.,-1.,ke);vec3 t=mix(vec3(.69,.57,.42),vec3(.88,.77,.59),pl.y)*(.82+.34*kir)*(1.+pl.z*.55);
    float bo=max(smoothstep(.9,.7,abs(kx-7.2)),smoothstep(.9,.7,abs(kx-23.)));t=mix(t,vec3(.6,.33,.2)*(.8+.45*pl.y),bo*.8);vec2 g2=p-vec2(56.,-202.);float gr=length(g2),ga=atan(g2.y,g2.x);if(gr<6.4){float is=abs(fract(ga/6.2832*16.)-.5)*2.;vec3 md=mix(vec3(.87,.75,.52),vec3(.72,.34,.17),smoothstep(.05,-.05,is-(5.4-gr)/3.4));md=mix(md,vec3(.15,.43,.43),smoothstep(.3,.18,abs(gr-5.9)));md=mix(md,vec3(.9,.66,.26),smoothstep(2.1,1.95,gr));t=mix(t,md*(.8+.3*kir),smoothstep(6.4,6.2,gr)*.88);}
    t=mix(vec3(.45,.35,.26)*(.8+.4*b),t,pl.x);t=mix(t,c,smoothstep(.55,.72,fb(p*.21+51.))*.75);c=mix(c,t,m*step(-242.,p.y));tm=max(tm,m*pl.x);}}
 c*=1.-.13*rd*(smoothstep(.45,.0,abs(d-1.25)))*(.6+.8*n1(p*vec2(.9,.9)));
 c*=1.+(hh-h2)*1.5*far;
 c*=1.+(n1(p*7.)-.5)*.13*far;
 vec2 q=p*1.15,ce=floor(q),o=vec2(h1(ce),h1(ce+9.7));float e=h1(ce+3.3),r=.05+.11*h1(ce+5.1);vec2 w=fract(q)-.25-.5*o;
 if(e>.62&&tm<.5){float s1=smoothstep(r*1.25,r*.8,length(w-vec2(.05,-.04)));c*=1.-.3*s1*far;float s2=smoothstep(r,r*.75,length(w));c=mix(c,mix(vec3(.62,.42,.3),vec3(.93,.84,.7),h1(ce+1.9))*(1.+.9*dot(w,vec2(-1.,1.))/max(r,.01)*.25),s2*far*.85);}
 c*=.86+.2*smoothstep(.35,.62,fb(p*.028+vec2(uT*.012,uT*.007)));
 diffuseColor.rgb=c;}`)};
 const m=new T.Mesh(g,gm);m.receiveShadow=true;scene.add(m)}
// süs
// ---------- süs parçaları: kaktüs, kaya, mezar, köy evi (rastgelelik yerden gelir, yerleşim değişmez)
const hs1=(x,z,k)=>{const q=Math.sin(x*12.99+z*78.23+k*37.7)*43758.5;return q-Math.floor(q)};
function kak(x,z,h){const r=.32+.12*hs1(x,z,1),g=['#3f8f5b','#4c9a55','#37805a','#5a9b4c'][hs1(x,z,2)*4|0],a='#7fbf6a',o=[[new T.CylinderGeometry(r*.95,r,h,8,1,true),g,x,h/2,z],[C(r*.4,r*.95,r*.75,8),g,x,h+r*.37,z]];for(let i=0;i<5;i++){const q=i/5*6.28+hs1(x,z,3);o.push([B(.05,h*.97,.05),a,x+Math.cos(q)*r,h/2,z+Math.sin(q)*r,0,-q,0])}
 const n=hs1(x,z,4)<.2?0:hs1(x,z,4)<.6?1:2,y=hs1(x,z,5)*3;for(let i=0;i<n;i++){const q=y+i*PI,c=Math.cos(q),s=Math.sin(q),k=h*(.38+.16*i),L=r+.42,b=h*(.32+.12*hs1(x,z,6+i));o.push([C(.15,.17,.6,6),g,x+c*(r+.2),k,z+s*(r+.2),0,-q,PI/2],[C(.15,.18,b,6),g,x+c*L,k+b/2-.1,z+s*L],[C(.05,.15,.14,6),a,x+c*L,k+b-.03,z+s*L])}
 if(hs1(x,z,9)<.6)o.push([new T.OctahedronGeometry(.19),'#e8397d',x,h+r*.8,z],[new T.OctahedronGeometry(.11),'#ffd05a',x,h+r*.8+.13,z]);return o}
function tas(x,z,r,rx=0,ry=0){const K=['#a9674a','#b87a56','#9b5f4a','#c08a63','#8f6257'],o=[],bir=(q,X,Y,Z,s,d)=>{const g=new T.IcosahedronGeometry(q,d).toNonIndexed(),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.round(p.getX(i)*50),b=Math.round(p.getY(i)*50),c=Math.round(p.getZ(i)*50),k=.8+.36*hs1(a+c*.7,b,s);p.setXYZ(i,p.getX(i)*k*1.18,p.getY(i)*k*.78,p.getZ(i)*k)}g.computeVertexNormals();o.push([g,K[hs1(x,z,s)*5|0],X,Y,Z,0,ry+s,0])};
 bir(r,x,r*.36,z,1,1);const q=ry*2;bir(r*.45,x+Math.cos(q)*r*1.15,r*.16,z+Math.sin(q)*r*1.05,2,0);if(hs1(x,z,8)<.6)bir(r*.3,x+Math.cos(q+1.3)*r*1.2,r*.1,z+Math.sin(q+1.3)*r*1.1,3,0);return o}
function mez(x,z,ry,rz=0,k=1){const c=['#b9a7a0','#a89aa0','#c4b4a6'][hs1(x,z,1)*3|0],d='#8f827f',C1=Math.cos(ry),S1=Math.sin(ry),at=(a,b)=>[x+a*C1+b*S1,z-a*S1+b*C1],o=[],P=(g,col,a,y,b,rx=0,w=0)=>{const q=at(a*k,b*k);o.push([g,col,q[0],y*k,q[1],rx,ry,w])};
 P(B(1.35*k,.24*k,.75*k),d,0,.12,0);if(hs1(x,z,2)<.34){P(B(.26*k,1.9*k,.24*k),c,0,1.1,0,0,rz);P(B(1.05*k,.26*k,.22*k),c,0,1.4,0,0,rz);P(C(.3*k,.3*k,.14*k,10),d,0,1.4,.06,PI/2)}
 else{P(B(1.02*k,1.1*k,.3*k),c,0,.75,0,0,rz);o.push([new T.CylinderGeometry(.51*k,.51*k,.3*k,14).rotateX(PI/2),c,...(q=>[q[0],1.3*k,q[1]])(at(0,0)),0,ry,rz]);P(B(.66*k,.5*k,.04*k),d,0,.85,.16,0,rz);P(S(.15*k,7),'#f3e6cc',0,1.42,.14)}
 P(new T.SphereGeometry(.75*k,8,4,0,PI*2,0,PI/2).scale(.75,.2,1.25),'#a57a55',0,0,1.15);for(let i=0;i<4;i++)P(new T.OctahedronGeometry(.13*k),i%2?'#ff8a00':'#ffb52e',-.45+i*.3,.3,.42);return o}
function koyEv(x,z,c){const k=new T.Color(c),a='#'+k.clone().multiplyScalar(.78).getHexString(),b='#'+k.clone().lerp(new T.Color('#fff'),.22).getHexString(),w='#1f7f86',t='#b5533c',o=[[B(4,2.7,3.4),c,x,1.35,z],[B(4.14,.42,3.54),a,x,.21,z],[B(3.7,.1,3),'#d8a878',x,2.73,z],[B(4.16,.3,.28),b,x,2.82,z+1.64],[B(4.16,.3,.28),b,x,2.82,z-1.64],[B(.28,.3,3.4),b,x-1.94,2.82,z],[B(.28,.3,3.4),b,x+1.94,2.82,z],[B(1.02,1.75,.12),'#5b3420',x,.88,z+1.72],[B(1.26,.16,.2),b,x,1.82,z+1.74],[B(1.9,.1,.95),t,x,2.12,z+2.05,.42]];
 for(let i=0;i<6;i++)o.push([C(.1,.1,.96,5),i%2?'#c9643f':'#a9492f',x-.8+i*.32,2.2,z+2.06,PI/2+.42]);for(let i=0;i<6;i++)o.push([C(.08,.08,.5,5),'#6b4022',x-1.6+i*.64,2.5,z+1.85,PI/2]);
 for(const s of [-1,1])o.push([B(.72,.76,.1),'#33113d',x+s*1.3,1.5,z+1.71],[B(.2,.84,.12),w,x+s*1.3-.46,1.5,z+1.73],[B(.2,.84,.12),w,x+s*1.3+.46,1.5,z+1.73],[B(1.1,.1,.24),b,x+s*1.3,1.06,z+1.76]);
 if(hs1(x,z,1)<.45)o.push([B(1.9,1.3,1.9),b,x-.8,3.4,z-.5],[B(2.1,.2,2.1),t,x-.8,4.12,z-.5],[B(.5,.6,.08),'#33113d',x-.8,3.45,z+.46]);else o.push([C(.16,.2,.8,6),'#b5533c',x+1.2,3.2,z-.9]);
 o.push([C(.24,.17,.42,8),'#c06a42',x+1.55,.21,z+2.15],[S(.26,6),'#4c9a55',x+1.55,.55,z+2.15],[C(.2,.26,.5,8),'#b5653f',x-1.55,.25,z+2.1]);return o}
const NES=[],nes=(k,x,z,ry=0,s=1,c='#ffffff',g=scene,y=0,rz=0)=>{NES.push([k,x,z,ry,s,c,g,y,rz])},kk=(x,z,h)=>nes('kaktus',x,z,hs1(x,z,1)*6.28,(h+.7)/1.73,['#ffffff','#e4f2d0','#f4ffe4'][hs1(x,z,2)*3|0]),ts=(x,z,r,ry,g)=>nes('kaya',x,z,ry*2,[r*1.45,r*(1.1+.5*hs1(x,z,4)),r*1.4],['#ffffff','#f2dccb','#e6c9b6','#ffe9d6'][hs1(x,z,3)*4|0],g),mzr=(x,z,ry,s=1,g)=>nes('mezar',x,z,ry,s*(1.1+.4*hs1(x,z,1)),['#ffffff','#e6dcd8','#f3ead8'][hs1(x,z,2)*3|0],g),hurma=(x,z,h,g)=>nes('palmiye',x,z,hs1(x,z,3)*6.28,(h+1.4)/1.82,hs1(x,z,5)<.5?'#cfd2b4':'#c2d0a8',g);
// tek duran bina: ortası yerde, önü +z
function tek(k,s,ry=0){const G=new T.Group(),y=yapGeo(k),m=golge(new T.Mesh(y.g,y.m));if(s.length)m.scale.set(...s);else m.scale.setScalar(s);m.rotation.y=ry;G.add(m);return G}
const glow=new T.MeshBasicMaterial({color:0xffb03a}),flames=[],fireP=[];
{const cact=[],fl=[],can=[],fire=[],tomb=[],far=[];
 const free=(x,z)=>hyp(x,z)>17&&hyp(Math.abs(x)-FX,z)>13&&Math.abs(z-3*Math.sin(x*.07))>5&&!SHP.some(q=>hyp(x-q[0],z-q[1])<7.5)&&hyp(Math.abs(x)-CX,z-CZ)>12&&z>-33&&!(x*x<150*150&&Math.abs(Math.abs(x)-FX)<11&&Math.abs(z)<17)&&!(z<-14&&Math.abs(x)<20);
 for(let i=0;i<150;i++){const x=(R()-.5)*W*2.1,z=(R()-.5)*H*2.1;if(!free(x,z))continue;const h=1.6+R()*2.2,g='#3f8f5b';
  if(i%3==0)i%9?kk(x,z,h):nes('agac',x,z,h*3,3+h*.45);
  else if(i%3==1){mzr(x,z,R()-.5);fireP.push([x+.8,z+.6])}
   else ts(x,z,.6+R()*.9,R()*3)}
  // kuzey: her yer dolu, ama yollar, köy, kale önü ve savaş alanları açık
  const bos=(x,z,r=0)=>z<-42-r&&z>-242&&Math.abs(x)<W&&yolD(x,z)>5.5+r&&!(z>-130&&Math.abs(x)<25+r)&&hyp(x+30-VX,z+144)>34+r&&hyp(x-TX,z-TZ)>KSR+4+r&&!(z<-156&&Math.abs(x-KX)<36+r)&&hyp(Math.abs(x-KX)-42,z+208)>16+r&&!ENG.some(e=>hyp(e[0]-x,e[1]-z)<e[2]+2+r);
  // piramit, vaha, değirmen, kaya kuleleri, yıkık kilise
  nes('piramit',-84,-217,0,12);for(const [x,z] of [[-98,-205],[-70,-205],[-98,-230],[-70,-230]])nes('sutun',x,z,x,2.4);
  can.push([C(8.6,8.6,.12,30),'#3fb3c4',-24,.07,-220],[C(9.4,9.8,.08,30),'#e8d3a0',-24,.04,-220],[C(5.2,5.2,.13,24),'#2b93ab',-24.6,.08,-220.4]);for(let i=0;i<11;i++){const a=i/11*6.28+R()*.3,q=10.4+R()*2.5,x=-24+Math.cos(a)*q,z=-220+Math.sin(a)*q,h=4.5+R()*2;hurma(x,z,h)}
  nes('degirmen',44,-128,0,7.2);
  for(const [x,z,s] of [[143,-196,1.05],[-104,-96,.92],[-114,-188,.72]])nes('kayakule',x,z,x,[9.3*s,10.4*s,9.3*s]);
  nes('kilise',34,-98,0,6.6);
  // tarlalar: mısır ve agav sıraları, çitli
  for(const [cx,cz,nx,nz,t] of [[-116,-158,4,8,0],[-62,-186,8,6,1],[-116,-128,4,6,1],[-104,-234,9,4,1],[2,-236,9,4,0],[132,-208,5,8,1],[-140,-226,4,7,0],[-140,-120,3,9,1],[-46,-234,7,4,0]]){for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const x=cx+(i-(nx-1)/2)*2.3,z=cz+(j-(nz-1)/2)*2.3;if(!bos(x,z,-1))continue;if(t)for(let k=0;k<5;k++){const a=k/5*6.28;cact.push([new T.ConeGeometry(.16,1.3,4),'#5f9f9a',x+Math.sin(a)*.3,.55,z+Math.cos(a)*.3,.6*Math.cos(a),0,-.6*Math.sin(a)])}else cact.push([C(.07,.1,2,5),'#5fa03f',x,1,z],[B(1.1,.07,.22),'#6fb548',x,1.1,z,0,R()*3,.5],[C(.12,.12,.45,6),'#ffd05a',x+.16,1.5,z])}
   const a=nx*1.15+.8,b=nz*1.15+.8;for(const s of [-1,1])tomb.push([B(a*2,.14,.14),'#8a5a32',cx,.8,cz+s*b],[B(.14,.14,b*2),'#8a5a32',cx+s*a,.8,cz],[C(.13,.15,1.3,5),'#6b4022',cx+s*a,.6,cz+b],[C(.13,.15,1.3,5),'#6b4022',cx+s*a,.6,cz-b])}
  // terk edilmiş evler, kırık sütunlar, mum yanan küçük mezarlıklar
  for(const [x,z,c] of [[98,-86,'#cbb08a'],[108,-94,'#b98f74'],[76,-90,'#c9a48a'],[114,-120,'#cbb08a'],[-70,-88,'#b98f74'],[44,-60,'#cbb08a'],[-62,-54,'#c9a48a'],[118,-56,'#b98f74'],[-84,-83,'#cbb08a'],[112,-160,'#c9a48a'],[16,-188,'#cbb08a'],[-2,-196,'#b98f74']])if(bos(x,z,-1))nes('yikikev',x,z,(hs1(x,z,1)-.5)*1.2,2.4+.4*hs1(x,z,2),['#ffffff','#f3dfca','#e9d3c0'][hs1(x,z,3)*3|0]);
  for(const [cx,cz] of [[62,-124],[-52,-208],[86,-128]])for(let i=0;i<8;i++){const x=cx+(i%4-1.5)*3.6,z=cz+(i>3?3:-3),h=1.2+R()*3.6;if(bos(x,z,-1))nes('sutun',x,z,h*5,[1.5,h*.42+.35,1.5])}
  for(const [cx,cz] of [[-46,-96],[60,-86],[-10,-186],[-122,-146],[118,-140],[-34,-62],[92,-60],[-96,-58]])for(let i=0;i<9;i++){const x=cx+(i%3-1)*3+R(),z=cz+((i/3|0)-1)*3.2+R();if(!bos(x,z,-1))continue;mzr(x,z,R()*.5-.25);if(i%2)fireP.push([x+.8,z+.6])}
  for(let i=0;i<(phone?230:700);i++){const x=(R()-.5)*W*2,z=-43-R()*198;if(!bos(x,z))continue;const h=1.5+R()*2;i%7==0?nes('agac',x,z,R()*6.28,3.3+R()*2,['#ffffff','#f2ffd8','#ffeccc','#dcefc4'][i%4]):i%2?kk(x,z,h):ts(x,z,.6+R(),R()*3)}
 for(let i=0;i<740;i++){let x,z;const w=(i>>1)%2?-1:1,o=w*(4.4+R()*1.5);if(i%6==0){z=-30-R()*72;x=3*Math.sin(z*.09)+o}else{const [p,q,r,s]=YL[i%4],k=R(),L=hyp(r-p,s-q),a=p+(r-p)*k-(s-q)/L*o,b=q+(s-q)*k+(r-p)/L*o;x=a-2.5*Math.sin(b*.09);z=b-2.5*Math.sin(x*.07)}if(Math.abs(z-WZ)<2||yolD(x,z)<3.6||hyp(x+30-VX,z+144)<21||hyp(x,z-GZ)<11||hyp(x-KX,z+230)<14)continue;fl.push([new T.ConeGeometry(.24,.3,5),i%5?'#ff8a00':'#e8397d',x,.18,z,PI,0,0])}
  // başlangıç mahallesi: yolun kaybolduğu yerde evler ve palmiyeler (iki uçta da)
  for(const s of [-1,1]){for(const [k,x,z,c,b] of [['turkevi',154,-7.5,'#f1d6a8',3.3],['koyevi',154.5,7.5,'#e86a5a',2.9],['koyevi',153.5,-16,'#5fb7b0',2.8],['turkevi',154,16.5,'#f2b84b',3.2],['koyevi',161.5,-3.5,'#f2b84b',2.8],['turkevi',162,5,'#dff6ff',3.2],['koyevi',161,-12.5,'#f1d6a8',2.7],['koyevi',161.5,13.5,'#5fb7b0',2.8],['turkevi',153.5,-24.5,'#e86a5a',3.1],['koyevi',154,25,'#f1d6a8',2.8]])nes(k,s*x,z,-s*(.5+.35*hs1(x,z,4))*(z<-1?.7:1.1),b,'#'+new T.Color(c).lerp(new T.Color('#fff'),.6).getHexString());for(const [x,z,h] of [[151.6,-11.6,5.2],[151.8,11.8,5.8],[158,-20,6],[158,20.5,5.4]])hurma(s*x,z,h)}
 const hs=[];for(const [x0,z,c] of [[-57,-130,'#f2b84b'],[-62,-143,'#e86a5a'],[-57,-159,'#5fb7b0'],[-47,-165,'#f1d6a8'],[-39,-165,'#f2b84b'],[-24,-165,'#e86a5a'],[-6,-164,'#5fb7b0'],[-50,-122,'#e86a5a'],[-5,-122,'#f2b84b'],[-43,-117,'#5fb7b0'],[-26,-228,'#f1d6a8'],[-31,-220,'#e86a5a'],[26,-228,'#5fb7b0'],[-17,-235,'#f2b84b'],[17,-235,'#e86a5a'],[27,-236,'#f1d6a8'],[-27,-237,'#5fb7b0']]){const x=x0+(z>-166?VX:KX);nes('koyevi',x,z,(hs1(x,z,4)-.5)*.5,2.6+hs1(x,z,5)*.45,'#'+new T.Color(c).lerp(new T.Color('#fff'),.55).getHexString())}
 for(let i=0;i<640;i++){const x=(R()-.5)*W*2,s=3*Math.sin(x*.07),z=i%2?s+(R()<.5?-1:1)*(4.3+R()*1.6):(R()-.5)*H*2;fl.push([new T.ConeGeometry(.24,.3,5),i%5?'#ff8a00':'#e8397d',x,.18,z,PI,0,0])}
 for(const [x,z,s] of [[-181,-148,1],[186,-164,1.3],[179,-80,.9],[-188,-218,1.3],[-60,-278,1.1],[125,-279,1],[-182,-36,1.2],[10,-283,1.4]])nes('kayakule',x,z,x,[15*s,17*s,15*s],'#ffffff',scene,-2);
 {const Q={};for(const p of [cact,fl,can,tomb])for(const a of p){const k=Math.floor((a[2]||0)/44)+'_'+Math.floor((a[4]||0)/44);(Q[k]=Q[k]||[]).push(a)}for(const k in Q)scene.add(mesh(Q[k]))}// karelere bölünür, ekranda olmayan çizilmez
 }
let tezG;// Meksika köyü: meydan, yol, tezgâhlar, renkli bayrak dizileri
{const o=[];
 for(let i=0;i<10;i++){const a=(i+.5)/10*PI*2,b=a+PI/5,r=18.8,p=[-30+Math.cos(a)*r,-144+Math.sin(a)*r],q=[-30+Math.cos(b)*r,-144+Math.sin(b)*r];o.push([C(.12,.15,4.6,6),'#7a4a26',p[0],2.3,p[1]],[S(.2,6),'#ffd05a',p[0],4.7,p[1]]);
  for(let j=1;j<11;j++){const k=j/11,y=4.4-1.1*Math.sin(k*PI);o.push([B(.62,.5,.05),['#ff5c9d','#17b5ae','#ffd05a','#ff7a1c','#7a52c9'][j%5],p[0]+(q[0]-p[0])*k,y,p[1]+(q[1]-p[1])*k,0,-Math.atan2(q[1]-p[1],q[0]-p[0]),0])}}
 tezG=new T.Group();tezG.position.x=VX;for(const [x,z,c] of [[-16,-135,'#ffffff'],[-44,-132,'#dff6ff']])nes('tezgah',x,z,0,2.2,c,tezG);
  const m=mesh(o);m.position.x=VX;scene.add(m);scene.add(tezG)}
// ahşap sur ve büyük mezar
{
 nes('anit',0,GZ-3.5,0,[10,10.4,7.6]);
 for(let i=0;i<10;i++){const x=(i%2?-1:1)*(20+R()*5),z=GZ-6+(i/2|0)*7.5+R()*3;mzr(x,z,R()-.5,1.15)}}
// ---------- modeller
const bone='#fff4dd',ash='#8d8399';
function skel(type,foe){const b=foe?ash:bone,cloth=foe?'#4a1d63':(type=='spear'?'#0f9a94':type=='archer'?'#e0317a':'#ff9a1c'),y=type=='cav'?1.05:0,o=[];
 if(!y)o.push([B(.14,.8,.14),b,-.18,.4,0],[B(.14,.8,.14),b,.18,.4,0]);
 o.push([B(.55,.2,.3),cloth,0,.88+y,0],[B(.12,.6,.12),b,0,1.2+y,0],[B(.62,.1,.32),b,0,1.12+y,0],[B(.66,.1,.34),b,0,1.3+y,0],[B(.7,.12,.34),cloth,0,1.5+y,0],
 [S(.3,8),b,0,1.92+y,0],[B(.3,.16,.26),b,0,1.7+y,.06],[B(.11,.12,.08),foe?'#ff3b3b':'#33113d',-.12,1.95+y,.27],[B(.11,.12,.08),foe?'#ff3b3b':'#33113d',.12,1.95+y,.27],
 [B(.12,.65,.12),b,-.42,1.2+y,.1,-.5],[B(.12,.65,.12),b,.42,1.2+y,.15,-.8]);
 if(foe)o.push([new T.ConeGeometry(.1,.45,5),'#2b1038',-.22,2.25+y,0,0,0,.4],[new T.ConeGeometry(.1,.45,5),'#2b1038',.22,2.25+y,0,0,0,-.4]);
 else o.push([C(.6,.66,.07,12),'#e9b44c',0,2.12+y,0],[C(.16,.32,.36,10),'#e9b44c',0,2.3+y,0],[C(.33,.34,.09,10),cloth,0,2.18+y,0]);
 if(type=='spear')o.push([C(.045,.045,2.9,5),'#7a4a26',.5,1.4,.4,.12],[new T.ConeGeometry(.12,.4,5),'#dfe6ea',.5,3,.6,.12],[C(.42,.42,.09,10),cloth,-.5,1.2,.35,PI/2]);
 if(type=='iskelet')o.push([B(.12,.14,.24),'#ffd05a',.45,1.08,.5],[B(.36,.09,.09),'#ffd05a',.45,1.1,.63],[B(.07,.2,1.05),'#e3eaee',.45,1.12,1.18],[new T.ConeGeometry(.11,.3,4),'#e3eaee',.45,1.12,1.84,PI/2],[C(.44,.44,.09,12),cloth,-.45,1.15,.4,PI/2],[S(.14,6),'#dfe6ea',-.45,1.15,.47]);
 if(type=='archer')o.push([new T.TorusGeometry(.6,.05,5,10,PI),'#7a4a26',-.45,1.3,.45,0,PI/2,-PI/2],[C(.14,.14,.7,6),'#7a4a26',.1,1.4,-.28,0,0,.4]);
 if(type=='cav')o.push([B(.5,.55,1.7),b,0,1.25,0],[B(.62,.12,.8),cloth,0,1.57,0],[B(.28,.9,.3),b,0,1.75,.95,.5],[B(.3,.32,.75),b,0,2.15,1.35,.25],
  ...[[-.2,.65],[.2,.65],[-.2,-.65],[.2,-.65]].map(p=>[B(.14,1.1,.14),b,p[0],.55,p[1]]),[B(.1,.6,.1),cloth,0,1.2,-.95,-.4],[C(.05,.05,2.6,5),'#7a4a26',.5,2.1,.9,PI/2.2]);
 return o}
function folk(type){const sk='#c98a5c',o=[],k=type=='koylu',a=type=='asci',ok=type=='turkok',yn=type.startsWith('yenice'),c=k?'#fff6e0':a?'#ffffff':ok?'#1f5c96':yn?'#d11f2a':type=='spear'||type=='turk'?'#2f7a45':type=='cav'?'#b5651d':'#c5202c',leg=k?'#fff6e0':a?'#28586b':yn?'#2f58b8':'#23385f';
 o.push([B(.2,.8,.22),leg,-.17,.4,0],[B(.2,.8,.22),leg,.17,.4,0],[B(.62,.75,.36),c,0,1.18,0],[B(.17,.6,.18),c,-.42,1.2,.12,-.5],[B(.17,.6,.18),c,.42,1.2,.15,-.8],[S(.27,8),sk,0,1.85,0],[B(.08,.09,.06),'#24130d',-.1,1.88,.25],[B(.08,.09,.06),'#24130d',.1,1.88,.25],[B(.3,.08,.08),'#24130d',0,1.74,.25]);
 if(k)o.push([B(.7,.5,.42),'#e8503a',0,1.32,0],[B(.72,.1,.44),'#17a08e',0,1.2,0],[C(.62,.68,.07,12),'#dba94a',0,2.03,0],[C(.15,.3,.34,10),'#dba94a',0,2.2,0],[B(.06,.16,1),'#e8eef0',.45,1.05,.85],[C(.4,.4,.09,10),'#17a08e',-.45,1.15,.4,PI/2]);
 if(a)o.push([B(.5,.7,.05),'#ff6f5e',0,1,.2],[C(.26,.22,.3,10),'#fff',0,2.15,0],[S(.3,8),'#fff',0,2.38,0],[B(.09,.1,.34),'#24130d',.45,1.08,.5],[B(.05,.26,.62),'#eef5f7',.45,1.02,.95],[B(.05,.15,.22),'#eef5f7',.45,1.07,1.34]);
 if(yn){o.push([B(.72,.5,.5),c,0,.72,0],[B(.74,.07,.52),'#ffd05a',0,.49,0],[B(.68,.14,.42),'#ffd05a',0,.98,0],[B(.1,.7,.03),'#ffd05a',0,1.25,.19],[B(.24,.16,.36),'#e8b02e',-.17,.07,.06],[B(.24,.16,.36),'#e8b02e',.17,.07,.06],[B(.42,.09,.09),'#24130d',0,1.75,.26],
   [C(.29,.28,.18,10),'#ffd05a',0,2.04,0],[C(.27,.27,.62,10),'#fffaf0',0,2.4,0],[B(.5,.12,.62),'#fffaf0',0,2.7,-.16,.25],[B(.46,.95,.1),'#fffaf0',0,2.2,-.42,.12],[B(.1,.42,.06),'#ffd05a',0,2.28,.28],[B(.05,.5,.05),'#c5202c',0,2.72,.27,-.15]);
  const gun=(x,y,z,rx,rz)=>{const m=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,0,rz)),q=(g,c,px,py,pz)=>{g=g.toNonIndexed();g.translate(px,py,pz);g.applyMatrix4(m);o.push([g,c,x,y,z])};q(B(.09,.12,1.25),'#6b3d1e',0,0,.1);q(B(.09,.24,.4),'#6b3d1e',0,-.08,-.62);q(B(.06,.06,1.7),'#59636d',0,.08,.45);q(B(.1,.1,.08),'#ffd05a',0,.05,.65);q(B(.1,.1,.16),'#ffd05a',0,.1,-.3)};
  if(type=='yenice'){gun(.3,1.42,.75,0,0);o.push([B(.06,.14,.85),'#d9e2e6',-.4,.92,-.1,.35],[B(.12,.12,.2),'#ffd05a',-.4,1.07,.34,.35])}
  else{gun(0,1.35,-.34,PI/2,.6);o.push([B(.12,.14,.24),'#ffd05a',.45,1.08,.5],[B(.06,.16,.7),'#eef5f7',.45,1.1,.9],[B(.06,.17,.45),'#eef5f7',.45,1.2,1.38,-.4])}}
 if(!k&&!a&&!yn)o.push([B(.66,.12,.4),'#ffd05a',0,.95,0],[C(.24,.26,.55,10),'#fff',0,2.25,0],[C(.28,.28,.14,10),'#ffd05a',0,2.02,0],[B(.32,.6,.1),'#fff',0,2.05,-.26,.2]);
 if(ok)o.push([new T.TorusGeometry(.62,.055,5,10,PI),'#8a4b22',-.45,1.3,.45,0,PI/2,-PI/2],[C(.15,.13,.75,6),'#c5202c',.12,1.4,-.3,0,0,.4],[B(.04,.3,.04),'#fff',.0,1.85,-.3,0,0,.4],[B(.04,.3,.04),'#fff',-.1,1.8,-.3,0,0,.4]);
 if(type=='spear')o.push([C(.05,.05,5,6),'#6b3d1e',.5,2.5,.51,.12],[new T.ConeGeometry(.14,.6,6),'#e3eaee',.5,5.25,.84,.12],[C(.1,.1,.08,8),'#ffd05a',.5,4.92,.8,.12],[B(.03,.34,.6),'#c5202c',.5,4.62,.45,.12],[C(.46,.46,.09,14),'#c5202c',-.5,1.2,.38,PI/2],[C(.3,.3,.1,14),'#fffaf0',-.5,1.2,.39,PI/2],[S(.13,7),'#ffd05a',-.5,1.2,.45]);
 if(type=='cav'){o.push([C(.045,.045,4,6),'#6b3d1e',.5,1.335,1.394,PI/2.2],[new T.ConeGeometry(.12,.5,6),'#e3eaee',.5,1.65,3.57,PI/2.2],[C(.4,.4,.09,14),'#23385f',-.5,1.15,.32,PI/2],[S(.12,7),'#ffd05a',-.5,1.15,.38]);for(const p of o){p[3]+=1.02;if(p[1]==leg)p[2]*=2.1}
  const h='#6b4022',d='#24130d';o.push([B(.56,.62,1.75),h,0,1.25,0],[B(.7,.1,.85),'#c5202c',0,1.58,0],[B(.72,.06,.12),'#ffd05a',0,1.6,.4],[B(.72,.06,.12),'#ffd05a',0,1.6,-.4],[B(.3,.95,.4),h,0,1.8,.95,.5],[B(.1,.9,.16),d,0,1.95,.76,.5],[B(.32,.34,.75),h,0,2.2,1.38,.3],[B(.26,.24,.14),d,0,2.1,1.75,.3],[B(.08,.2,.06),h,-.1,2.45,1.12],[B(.08,.2,.06),h,.1,2.45,1.12],[B(.05,.07,.07),d,-.17,2.27,1.38],[B(.05,.07,.07),d,.17,2.27,1.38],[B(.14,.75,.14),d,0,1.15,-.98,-.35]);
  for(const [x,z] of [[-.2,.68],[.2,.68],[-.2,-.68],[.2,-.68]])o.push([B(.17,1.05,.19),h,x,.55,z],[B(.19,.14,.23),d,x,.07,z])}
 if(type=='turk')o.push([B(.06,.18,.75),'#eef5f7',.45,1.1,.75],[B(.06,.18,.5),'#eef5f7',.45,1.25,1.25,-.5],[C(.45,.45,.09,12),'#23385f',-.45,1.15,.4,PI/2],[S(.14,6),'#ffd05a',-.45,1.15,.47]);
 return o}
const FK=['koylu','asci','turk','turkok','yenice','yenicek'],TY=['spear','archer','cav'],TN={gustavo:'Gustavo',spear:'Türk mızraklısı',archer:'Türk okçusu',cav:'Türk süvarisi',koylu:'Meksikalı savaşçı',asci:'Aşçı',turk:'Türk kılıç ustası',turkok:'Türk okçusu',yenice:'Yeniçeri'},inst=[{},{}],dum=new T.Object3D(),col=new T.Color();
// her asker 5 parça: gövde, silah kolu, sol kol, iki bacak (süvaride ön ve arka bacaklar)
const PV=t=>{const c=t=='cav',y=c?1.03:0;return[[0,0,0],[.42,1.45+y,0],[-.42,1.45+y,0],[0,c?1.05:.8,c?.67:0],[0,c?1.05:.8,c?-.67:0]]},PVT={};
for(const t of [...TY,...FK,'iskelet'])for(const e of [0,1]){if(e?FK.includes(t):t=='iskelet')continue;const c=t=='cav',yo=c?1.03:0,G=[[],[],[],[],[]],V=PVT[t]=PV(t),N=e?260:200;
 for(const p of e?skel(t,e):folk(t=='archer'?'turkok':t)){const [,,x=0,y=0,z=0]=p,h=y-yo,ax=Math.abs(x),k=x>=.3&&h>.6?1:x<=-.3&&h>=1.1?2:ax>.1&&ax<.26&&y<.6?(c?z>0:x<0)?3:4:0;G[k].push([p[0],p[1],x-V[k][0],y-V[k][1],z-V[k][2],...p.slice(5)])}
 inst[e][t]=G.map((g,k)=>{if(!g.length)return null;const m=new T.InstancedMesh(geo(g),imat,N);m.frustumCulled=false;m.castShadow=k<2;for(let i=0;i<N;i++)m.setColorAt(i,col.set('#fff'));m.count=0;scene.add(m);return m})}
dum.rotation.order='YXZ';
function limb(parts,x,y,z){const g=new T.Group();g.add(mesh(parts));g.position.set(x,y,z);return g}
// pelerin: arkayı saran yarım koni, iç ve dış yüzü ayrı
const cape=(a,b,h,c,y)=>[1,-1].map(s=>{const g=new T.CylinderGeometry(a,b,h,14,1,true,1.45,PI*2-2.9);if(s<0)g.scale(-1,1,1);return[g,c,0,y,-.06]});
function human(k){const g=new T.Group(),L=[];
 const skin='#e6ad84',leg=k=='efe'?'#26352e':'#1d2b63';
 for(const s of [-1,1])L.push(limb([[B(.26,.9,.28),leg,0,-.45,0],[B(.3,.2,.44),'#5b3420',0,-.85,.06]],s*.19,.95,0));
 if(k=='efe'){const u='#2f4a3c',st='#aeb8c0',sd='#7f8b95',hr='#8a6238',br='#5f4022',lt='#5b3420',cap=(r,a,b)=>new T.SphereGeometry(r,14,8,0,PI*2,a,b);
  g.add(mesh([[B(.82,.95,.48),u,0,1.45,0],[B(.8,.62,.56),st,0,1.56,.02],[B(.1,.6,.05),sd,0,1.56,.31],[B(.62,.16,.54),sd,0,1.2,.02],[B(.88,.16,.55),lt,0,1.02,0],[B(.2,.18,.06),'#ffd05a',0,1.02,.29],[B(.12,1.02,.04),lt,0,1.5,.32,0,0,.62],[B(.86,.2,.52),u,0,.86,0],
   [B(.24,.2,.24),skin,0,2,0],[S(.36,14),skin,0,2.3,0],[cap(.372,PI*.585,PI*.415),'#ab7a4a',0,2.3,.004],[B(.17,.035,.04),'#8f4f43',0,2.165,.35],[B(.08,.12,.1),'#dba078',0,2.31,.36],
   [B(.08,.09,.06),'#24130d',-.13,2.36,.33],[B(.08,.09,.06),'#24130d',.13,2.36,.33],[B(.15,.04,.06),br,-.14,2.445,.33,0,0,-.08],[B(.15,.04,.06),br,.14,2.445,.33,0,0,.08],
   [cap(.385,0,PI*.4),hr,0,2.325,0],[cap(.38,0,PI*.62),hr,0,2.32,-.06],...[-.2,-.1,0,.1,.2].map((x,i)=>[B(.1,.09,.2),i%2?'#9c7145':hr,x,2.655-Math.abs(x)*.35,.13,.35,0,-x]),...[-.13,0,.13].map((x,i)=>[B(.12,.07,.24),i%2?hr:'#9c7145',x,2.69-Math.abs(x)*.25,-.06,0,0,-x]),
   [B(.95,1.25,.07),'#c5202c',0,1.32,-.36,.12],[B(.7,.12,.14),'#c5202c',0,1.93,-.2]]));
  L.push(limb([[B(.22,.75,.24),u,0,-.35,0],[S(.25,10),st,-.03,-.02,0],[B(.26,.3,.28),sd,0,-.52,0],[B(.2,.2,.22),lt,0,-.75,0],[C(.55,.55,.1,14),sd,-.12,-.6,.2,0,0,PI/2],[C(.46,.46,.12,14),'#c5202c',-.13,-.6,.2,0,0,PI/2],[C(.16,.16,.16,8),'#ffd05a',-.17,-.6,.2,0,0,PI/2]],-.55,1.85,0),
   limb([[B(.22,.75,.24),u,0,-.35,0],[S(.25,10),st,.03,-.02,0],[B(.26,.3,.28),sd,0,-.52,0],[B(.2,.2,.22),lt,0,-.75,0],[B(.36,.1,.14),'#ffd05a',0,-.78,.2],[B(.07,.24,1.5),'#eef5f7',0,-.74,1],[B(.075,.34,.45),'#eef5f7',0,-.7,1.6]],.55,1.85,0))}
 else{g.add(mesh([[C(.36,.62,1,10),'#2b4296',0,1.1,0],[B(.7,.7,.44),'#2b4296',0,1.6,0],[C(.45,.47,.12,10),'#ffd05a',0,1.35,0],[B(.22,.2,.22),skin,0,2,0],[S(.35,10),skin,0,2.28,0],[B(.08,.09,.06),'#24130d',-.13,2.31,.32],[B(.08,.09,.06),'#24130d',.13,2.31,.32],
   [S(.4,10),'#5a3322',0,2.36,-.09],[B(.66,1,.2),'#5a3322',0,1.9,-.27,.08],...[-.28,-.1,.1,.28].map((x,i)=>[S(.13,6),i%2?'#3f9be8':'#7ff0e6',x,2.63-Math.abs(x)*.3,.14]),...cape(.5,.98,1.6,'#1a2968',1.14),...cape(.97,1,.1,'#ffd05a',.36),[B(1.12,.14,.5),'#1a2968',0,1.92,-.08],[B(.34,.12,.12),'#1a2968',-.36,1.88,.2,0,0,.5],[B(.34,.12,.12),'#1a2968',.36,1.88,.2,0,0,-.5],[S(.09,8),'#ffd05a',0,1.8,.25]]));
  L.push(limb([[B(.2,.7,.22),'#2b4296',0,-.33,0],[S(.13,6),skin,0,-.72,0]],-.48,1.85,0),limb([[B(.2,.7,.22),'#2b4296',0,-.33,0],[S(.13,6),skin,0,-.72,0],[C(.05,.06,2.5,6),'#7a4a26',0,-.4,.25],[new T.OctahedronGeometry(.27),'#7ff0ff',0,1.05,.25],[new T.TorusGeometry(.32,.05,5,12),'#ffd05a',0,1.05,.25]],.48,1.85,0))}
 g.add(...L);g.userData.L=L;g.scale.setScalar(1.15);return g}
function dog(k){const g=new T.Group(),L=[],big=k=='dobbie',c=big?'#232228':'#f3dfba',d=big?'#141318':'#d9b27c',s=big?'#1f5a3c':'#f25a9e',tr=big?'#ffd05a':'#ffdf2e',ey=big?'#5c3317':'#24130d',no=big?'#000':'#24130d';
 g.add(mesh([[B(.72,.72,1.5),c,0,1,0],[B(.78,.3,.8),s,0,1.32,-.1],[B(.8,big?.08:.16,.82),tr,0,1.18,-.1],...(big?[]:[[B(.2,.05,.83),tr,0,1.465,-.1]]),[B(.5,.6,.5),c,0,1.45,.75,.4],[B(.62,.58,.6),c,0,1.85,1.05],[B(.36,.3,.42),d,0,1.72,1.45],[B(.16,.12,.1),no,0,1.84,1.68],
  [B(.1,.12,.06),ey,-.17,1.98,1.37],[B(.1,.12,.06),ey,.17,1.98,1.37],[B(.12,.46,.3),d,-.36,1.88,.98,0,0,-.15],[B(.12,.46,.3),d,.36,1.88,.98,0,0,.15],[C(.36,.38,.14,10),s,0,1.52,.85,.5],[S(.1,6),tr,0,1.35,1.1]]));
 for(const [x,z] of [[-.24,.5],[.24,.5],[-.24,-.5],[.24,-.5]])L.push(limb([[B(.22,.75,.24),d,0,-.35,0]],x,.75,z));
 L.push(limb([[B(.15,.15,.7),d,0,.15,-.3,.6]],0,1.25,-.7));g.add(...L);g.userData.L=L;g.scale.setScalar(big?1.08:.85);return g}
const isB=u=>u.type=='vali'||u.type=='melek'||u.type=='lucifer';
// Ölüm Valisi: kafatası, kaburga ve kemikleri tek tek biçimlenen gerçekçi iskelet
const cloth2=veil(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
function valiMesh(){const g=new T.Group(),L=[],V=(x,y,z)=>new T.Vector3(x,y,z),BN='#d6cbae',
  noi=(x,y,z)=>.5+.25*Math.sin(x*23+Math.sin(y*17)*2)+.25*Math.sin(y*31+z*19),
  put=(q,m=mat)=>{const o=new T.Mesh(q,m);o.castShadow=true;o.receiveShadow=true;return o},
  aged=q=>{const p=q.attributes.position,n=q.attributes.normal,c=q.attributes.color;for(let i=0;i<p.count;i++){const k=(.74+.3*noi(p.getX(i)*1.7,p.getY(i)*1.7,p.getZ(i)*1.7))*(n.getY(i)<-.3?.8:1);c.setXYZ(i,Math.min(1,c.getX(i)*k),Math.min(1,c.getY(i)*k),Math.min(1,c.getZ(i)*k))}return q},
  bone=(l,r)=>new T.LatheGeometry([[0,.02],[r*1.3,.01],[r*1.75,-r*.8],[r*1.5,-r*1.9],[r*.95,-r*3.4],[r*.78,-l*.45],[r*.9,-l+r*3.4],[r*1.5,-l+r*1.9],[r*1.7,-l+r*.8],[r*1.2,-l],[0,-l]].map(q=>new T.Vector2(...q)).reverse(),12),
  tube=(a,r,n=18)=>new T.TubeGeometry(new T.CatmullRomCurve3(a.map(q=>V(...q))),n,r,7),
  ball=(r,x,y,z,n=12)=>{const q=S(r,n);q.scale(x,y,z);return q},
  skull=()=>{const q=new T.SphereGeometry(1,60,46),p=q.attributes.position,c=[],a=new T.Color(BN),k=new T.Color('#120a10'),m=new T.Color();
   for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),e=(u,v,w)=>z>0?Math.exp(-((x-u)**2+(y-v)**2)/(w*w)):0,E=(u,v,w)=>e(u,v,w)+e(-u,v,w),so=E(.37,.02,.2),no=e(0,-.33,.1)+.8*e(0,-.22,.07),t=cl((-y-.2)/.8,0,1),
     r=1-.36*so-.26*no+.11*E(.6,-.26,.15)+.08*E(.34,.28,.15)+.34*e(0,-.72,.36)-.1*Math.exp(-((Math.abs(x)-.93)**2+(y-.08)**2+(z-.3)**2)/.05)-(z<0?.28*t:0);
    p.setXYZ(i,x*r*.37*(1-.3*t),Math.max(-.4,y*r*.44),z*r*.44);m.copy(a).lerp(k,Math.min(1,so*1.25+no*1.4));const s=.88+.12*noi(x*.8,y*.8,z*.8)-.12*t-(Math.abs(Math.sin(x*6+y*9+Math.sin(z*7)))<.035&&y>.1?.3:0);c.push(m.r*s,m.g*s,m.b*s)}
   q.setAttribute('color',new T.Float32BufferAttribute(c,3));q.computeVertexNormals();return q},
  head=()=>{const h=new T.Group(),o=[];h.add(put(skull()));for(let i=0;i<12;i++){const a=(i-5.5)*.2;o.push([ball(.03,.8,1.55,.7,8),'#e4d9b4',Math.sin(a)*.2,-.4,.17+Math.cos(a)*.18],[ball(.028,.8,1.5,.7,8),'#d2c496',Math.sin(a)*.19,-.485,.16+Math.cos(a)*.17])}
   o.push([tube([[-.28,-.08,-.02],[-.27,-.3,.0],[-.2,-.5,.17],[0,-.555,.29],[.2,-.5,.17],[.27,-.3,.0],[.28,-.08,-.02]],.052,34),BN],[ball(.13,1.15,.62,.6),BN,0,-.55,.26],[ball(.2,.92,.7,.95),'#1c0f14',0,-.42,.13]);h.add(put(aged(geo(o))));
   for(const s of [-1,1]){const y=new T.Mesh(S(.024,10),new T.MeshBasicMaterial({color:0xff2d55}));y.position.set(s*.125,0,.29);h.add(y)}return h},
  surf=(nu,nv,fn)=>{const q=new T.PlaneGeometry(1,1,nu,nv),p=q.attributes.position,c=[],m=new T.Color();for(let i=0;i<p.count;i++){const u=p.getX(i)+.5,v=.5-p.getY(i),[x,y,z,h,k]=fn(u,v);p.setXYZ(i,x,y,z);m.set(h);c.push(m.r*k,m.g*k,m.b*k)}q.setAttribute('color',new T.Float32BufferAttribute(c,3));q.computeVertexNormals();return q};
 // gövde: omurga, kaburgalar, leğen
 const o=[];for(let i=0;i<17;i++)o.push([ball(.062,1,.62,1),BN,0,1.52+i*.07,-.1-.05*Math.sin(i/16*PI)],[ball(.04,.5,.5,1.6,8),BN,0,1.5+i*.07,-.2]);
 for(let i=0;i<10;i++){const w=.2+.16*Math.sin((i+1.6)/11*PI),y=2.5-i*.088,e=i<7?.93:.72-.08*(i-7);for(const s of [-1,1]){const a=[];for(let j=0;j<=9;j++){const h=j/9*e*PI;a.push([s*Math.sin(h)*w,y-.15*j/9+(j>7&&i>3?.05*(j-7):0),-.06-Math.cos(h)*w*.72])}o.push([tube(a,.023),BN])}}
 o.push([ball(.06,.8,4,.45),BN,0,2.17,.2]);for(const s of [-1,1])o.push([tube([[0,2.48,.18],[s*.2,2.55,.16],[s*.46,2.58,0]],.03),BN],[ball(.16,.75,1.2,.2),BN,s*.2,2.32,-.19,0,s*.3],[new T.TorusGeometry(.13,.052,9,20),BN,s*.13,1.52,0,.3,s*.6,0],[ball(.17,.75,.9,.35),BN,s*.17,1.63,-.06,0,s*.6]);
 // yıpranmış altın apoletler, kuşak
 for(const s of [-1,1]){o.push([ball(.2,1.05,.42,1),'#b98a32',s*.48,2.64,0]);for(let i=0;i<16;i++){const a=i/16*PI*2;o.push([C(.013,.018,.17+.05*noi(i,s,2),5),'#8f6a26',s*.48+Math.cos(a)*.2,2.54,Math.sin(a)*.19])}}
 o.push([new T.TorusGeometry(.25,.055,8,28),'#7c1240',0,1.72,-.02,PI/2],[ball(.09,1,1,.4),'#b98a32',0,1.72,.24]);g.add(put(aged(geo(o))));
 // pelerin, yaka, yırtık kuşak ucu
 g.add(put(surf(110,34,(u,v)=>{const a=(.2+1.6*u)*PI,f=Math.sin(a*12+Math.sin(v*4)*.8)+.4*Math.sin(a*29),w=.42+.42*v+f*(.012+.055*v),rag=v>.88?(noi(a*3,1,a)*.42+.16*Math.abs(Math.sin(a*37)))*(v-.88)/.12:0;return[Math.sin(a)*w,2.68-2.6*v+rag,Math.cos(a)*w*(.62+.3*v)-.05,v>.8?'#43323c':'#2c1438',(.72+.26*f)*(.8+.3*noi(u*4,v*3,1))]}),cloth2),
  put(surf(40,8,(u,v)=>{const a=(.42+1.16*u)*PI,w=.27+.23*(1-v);return[Math.sin(a)*w,2.62+.6*(1-v)*(.75+.25*Math.abs(Math.cos(a))),Math.cos(a)*w-.03,'#6d1038',.65+.35*noi(u*3,v*3,2)]}),cloth2),
  put(surf(14,16,(u,v)=>[(u-.5)*(.3-.06*v),1.7-(.95+.16*Math.sin(u*19))*v,.25+.05*v+.02*Math.sin(u*14+v*5),'#6d1038',(.6+.4*noi(u*2,v*3,1))*(1-.25*v)]),cloth2));
 // baş ve silindir şapka
 const h=head();h.scale.setScalar(.86);h.position.set(0,3.12,.04);g.add(h);
 {const q=new T.LatheGeometry([[.3,0],[.5,.0],[.62,.025],[.64,.05],[.6,.07],[.34,.075],[.315,.12],[.305,.34],[.325,.56],[.35,.66],[.34,.69],[0,.7]].map(a=>new T.Vector2(...a)),44),p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);p.setXYZ(i,x+.05*y*y,y+(y<.08?.28*x*x-.12*z*z:0)+.012*Math.sin(x*21+z*13),z-.06*y)}q.computeVertexNormals();
  const ht=new T.Group(),fl=[[new T.CylinderGeometry(.325,.33,.1,32),'#7c1240',0,.14,0]];for(const [x,z,k] of [[.2,.27,1],[.3,.14,.8],[.08,.33,.75]])for(let i=0;i<14;i++){const a=i*2.4,r=.012*Math.sqrt(i)*1.6*k;fl.push([ball(.03*k,1,1,.6,7),i<4?'#ffb52e':'#d9650a',x+Math.cos(a)*r*1.6,.17+Math.sin(a)*r*1.6,z+.03])}
  ht.add(put(aged(geo([[q,'#1d1622']])),cloth2),put(aged(geo(fl))));ht.position.set(0,3.36,.0);ht.rotation.set(-.1,0,-.09);g.add(ht)}
 // bacaklar ve kollar
 for(const s of [-1,1]){const l=new T.Group();l.add(put(aged(geo([[bone(.74,.052),BN],[ball(.07,1,1,.7),BN,0,-.75,.05],[bone(.7,.045),BN,0,-.77,0],[bone(.68,.022),BN,s*.06,-.78,-.02],[ball(.1,.75,.5,1.9),'#211519',0,-1.5,.1],[C(.085,.1,.32,14),'#211519',0,-1.36,0],[C(.1,.1,.05,14),'#4a2f22',0,-1.22,0]]))));l.position.set(s*.17,1.55,0);g.add(l);L.push(l)}
 for(const s of [-1,1]){const a=new T.Group(),f=new T.Group(),k=[[bone(.55,.026),BN,.03,0,0],[bone(.55,.022),BN,-.035,0,0],[ball(.075,.95,1.1,.5),BN,0,-.61,0]];
  for(let i=0;i<4;i++)k.push([tube([[(i-1.5)*.038,-.66,0],[(i-1.5)*.045,-.78,.03],[(i-1.5)*.043,-.85,.1],[(i-1.5)*.04,-.82,.17]],.015,10),BN]);k.push([tube([[s*-.06,-.6,.02],[s*-.12,-.68,.09],[s*-.08,-.76,.14]],.017,8),BN]);f.add(put(aged(geo(k))));f.position.y=-.6;f.rotation.x=-.75;
  if(s>0){const w=new T.Group();w.add(put(aged(geo([[tube([[0,-1.35,0],[.025,-.7,.01],[-.02,0,-.01],[.02,.6,.01],[0,1.28,0]],.034,40),'#3d2618'],[C(.055,.045,.1,12),'#b98a32',0,1.2,0],[C(.05,.05,.07,12),'#b98a32',0,-.9,0]]))));const m=head();m.scale.setScalar(.42);m.position.y=1.42;w.add(m);w.position.set(0,-.76,.09);w.rotation.x=.75;f.add(w)}
  a.add(put(aged(geo([[bone(.6,.042),BN]]))),put(surf(26,8,(u,v)=>{const q=u*PI*2,r=.1+.055*v+.014*Math.sin(q*6);return[Math.sin(q)*r,.03-(.42+.1*Math.abs(Math.sin(q*4)))*v,Math.cos(q)*r,'#2c1438',.7+.3*noi(u*4,v*2,s)]}),cloth2),f);a.position.set(s*.52,2.57,0);a.rotation.z=s*.1;g.add(a);L.push(a)}
 g.userData.L=L;return g}
const BD={barracks:['Kışla',120,'Mızraklı, kılıçlı ve yeniçeri eğitir',900],archery:['Okçuluk alanı',140,'Okçu eğitir',800],stable:['Ahır',180,'Süvari eğitir',900],tower:['Okçu kulesi',130,'Yaklaşana ok atar',1000],altar:['Şifa sunağı',150,'Çevresini iyileştirir',700],pazar:['Pazar yeri',150,'Saniyede 2 altın kazandırır, büyütülür',700],bigtower:['Büyük okçu kulesi',160,'Uzun menzil, güçlü ok',1900,1]};
// ---------- pazar yeri: 5 saniyede bir altın kazandırır. Seviye arttıkça tezgâh, kazanç ve büyütme bedeli artar
const PZ=[0,2,3.5,5],PZU=[0,200,300],yazi=[],vir=n=>String(n).replace('.',',');
function tezgah(o,x,z,ry,c1,c2,mal){const C1=Math.cos(ry),S1=Math.sin(ry),P=(g,c,a,y,b,rx=0,rz=0)=>o.push([g,c,x+a*C1+b*S1,y,z-a*S1+b*C1,rx,ry,rz]);
 P(B(2.1,.75,.85),'#8a5a32',0,.38,0);P(B(2.25,.1,1),'#b5804a',0,.8,0);for(const s of [-1,1])for(const t of [-1,1])P(C(.05,.06,t<0?2.5:2.15,5),'#6b4022',s*1.02,t<0?1.25:1.08,t*.62);
 for(let i=0;i<7;i++){P(B(.335,.08,1.6),i%2?c1:c2,-1+i*.334,2.34,.02,.27);P(B(.335,.24,.05),i%2?c1:c2,-1+i*.334,2.02,.83)}
 mal.forEach((c,i)=>{const a=-.78+i*.52;P(B(.46,.18,.6),'#a8743f',a,.93,.06,.18);for(let k=0;k<5;k++)P(new T.IcosahedronGeometry(.12,0),c,a-.12+(k%2)*.22,1.08,-.14+(k>>1)*.18)})}
function satici(o,x,z,c){o.push([C(.2,.36,.95,8),c,x,.85,z],[C(.25,.25,.1,8),'#ff8a00',x,1.05,z],[S(.2,8),'#b97a50',x,1.5,z],[C(.5,.54,.06,12),'#e9c46a',x,1.66,z],[C(.13,.22,.28,8),'#e9c46a',x,1.83,z],[C(.225,.225,.07,8),'#c5202c',x,1.72,z])}
function pazarM(lv){const s=[0,2.45,2.75,3.05][lv],o=[[C(2.5,2.6,.14,18),'#dba46c',0,.07,0]],h=s*1.55+1.5;o.push([C(.07,.09,h,6),'#6b4022',0,h/2,-s*.95],[C(.52,.52,.12,18),'#e0962e',0,h,-s*.95,PI/2],[C(.4,.4,.16,18),'#ffd05a',0,h,-s*.95,PI/2],[B(.09,.42,.2),'#c9781c',0,h,-s*.95],[B(.34,.08,.2),'#c9781c',0,h+.08,-s*.95]);
  if(lv>1)for(const t of [-1,1])o.push([C(.3,.36,.55,8),'#cfae7c',t*2.2,.4,2.1],[S(.27,7),'#ffd05a',t*2.2,.68,2.1]);
  if(lv>2)for(const t of [-1,1]){o.push([C(.07,.08,3.6,6),'#6b4022',t*2.7,1.8,2.2],[S(.13,6),'#ffd05a',t*2.7,3.65,2.2]);for(let j=1;j<9;j++){const k=j/9;o.push([B(.36,.3,.05),['#ff5c9d','#17b5ae','#ffd05a','#ff7a1c','#7a52c9'][j%5],t*2.7*k,h-.3-(h-3.9)*k-.4*Math.sin(k*PI),-s*.95+(2.2+s*.95)*k,0,t*-.96,0])}}
  const G=tek('pazar',s);G.add(mesh(o));return G}function pazarE(o){
 return mesh(o)}
// kasa doldukça gelir yavaşlar: 1000 altından sonra yarı, 2000 altından sonra çeyrek hız. Savaş ve görev ödülleri tam kalır
let frenK=0;const fren=()=>1;// altın birikse de gelir yavaşlamaz (Efe Mert, 26.12)
function frenDe(){return;const k=petals<1000?0:petals<2000?1:2;if(time<2)frenK=k;else if(k>frenK){frenK=k;say('Haberci',k>1?'Kasa taşıyor! Gelirimiz çeyreğe indi. Asker ve bina için altın harcayalım.':'Kasamız doldu, gelirimiz yarıya indi. Altını harcayınca yine hızlanır.')}}
const pazarS=()=>U.filter(u=>u.type=='pazar'&&!u.team&&u.hp>0);
function pazarlar(dt){let t=0;for(const b of pazarS()){t+=PZ[b.lv];b.pz=(b.pz==null?5:b.pz)-dt;if(b.pz<=0){b.pz+=5;const k=Math.round(PZ[b.lv]*50*fren())/10;petals+=k;yazi.push({x:b.x,z:b.z,s:'+'+vir(k)+' altın',t:performance.now()});burst(b.x,b.z,0xffd05a,4,1.5)}}return t*fren()}
function pazarBuyut(b){const c=PZU[b.lv];if(!c||!pay(c))return;b.lv++;scene.remove(b.m);b.m=pazarM(b.lv);b.m.position.set(b.x,0,b.z);scene.add(b.m);b.max+=250;b.hp=Math.min(b.max,b.hp+350);ring(b.x,b.z,4.5,0xffd05a,1);burst(b.x,b.z,0xffd05a,18,2);chord(523,659,784);say('Haberci','Pazar büyüdü: saniyede '+vir(PZ[b.lv])+' altın kazandırıyor.');openP(b.p)}const TR={barracks:['spear',100],archery:['archer',120],stable:['cav',160]};
const YDT={kale:{b:(VERI[0]),j:(VERI[1])},
buyuk:{b:(VERI[2]),j:(VERI[3])},
kisla:{b:(VERI[4]),j:(VERI[5])},
okculuk:{b:(VERI[6]),j:(VERI[7])},
ahir:{b:(VERI[8]),j:(VERI[9])},
kule:{b:(VERI[10]),j:(VERI[11])},
ev:{b:(VERI[12]),j:(VERI[13])},
bdk:{b:(VERI[14]),j:(VERI[15])},
magara:{b:(VERI[16]),j:(VERI[17])},
kapi:{b:(VERI[18]),j:(VERI[19])},
tapinak:{b:(VERI[20]),j:(VERI[21])},
};
// ---------- Higgsfield binaları: sıkıştırılmış ağ ve doku. s ölçek, ry dönüş (hepsinin önü +z)
const YTP={keep:['kale',12],fort:['kale',10],castle:['buyuk',19],barracks:['kisla',5.2],archery:['okculuk',5.2],stable:['ahir',5.2,PI/2],tower:['kule',8.5],bigtower:['kule',11.5],evi:['ev',6.4],bdk:['bdk',8],magara:['magara',10.5],tapinak:['tapinak',7.6]},YGE={};
function yapGeo(k){if(YGE[k])return YGE[k];const d=YDT[k],s=atob(d.b),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);const f=u.buffer,[n,m]=new Uint32Array(f,0,2);let o=12;const al=(A,c)=>{const r=new A(f,o,c);o+=r.byteLength;return r},p=Float32Array.from(al(Int16Array,n*3),v=>v/15000);let lo=9;for(let i=1;i<n*3;i+=3)lo=Math.min(lo,p[i]);for(let i=1;i<n*3;i+=3)p[i]-=lo;
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('uv',new T.BufferAttribute(al(Uint16Array,n*2),2,true));const ix=al(Uint16Array,m);g.setAttribute('normal',new T.BufferAttribute(al(Int8Array,n*3),3,true));g.setIndex(new T.BufferAttribute(ix,1));
 const tx=new T.TextureLoader().load(d.j,x=>ren.initTexture(x));tx.flipY=false;tx.anisotropy=8;return YGE[k]={g,p,ix,lo,m:veil(new T.MeshLambertMaterial({map:tx,side:2,color:new T.Color(1.12,1.09,1.05)}))}}
const golge=m=>{m.castShadow=m.receiveShadow=true;return m};
// kapı çizimi ikiye ayrılır: kanatlar iki kez yan yana dizilir, kuru kafalı direkler çitin ucunda hep durur
function kapiPar(){const y=yapGeo('kapi');if(!y.kn){const a=[],b=[];for(let i=0;i<y.ix.length;i+=3){const c=(y.p[y.ix[i]*3]+y.p[y.ix[i+1]*3]+y.p[y.ix[i+2]*3])/3;(Math.abs(c)<.382?a:c>0?b:[]).push(y.ix[i],y.ix[i+1],y.ix[i+2])}const al=L=>{const g=new T.BufferGeometry();for(const k of ['position','uv','normal'])g.setAttribute(k,y.g.attributes[k]);g.setIndex(L);return new T.Mesh(g,y.m)};y.kn=al(a);y.dr=al(b)}return y}
function yapi(k){const G=new T.Group();
 if(k=='kapi'){for(const m of kapiYap())G.add(m);return G}
 
 const [a,s,ry=0]=YTP[k],y=yapGeo(a),m=golge(new T.Mesh(y.g,y.m));m.scale.setScalar(s);m.rotation.y=ry;G.add(m);
 if(k=='fort')pole(G,0,5.6,0,1,4.6,.46);if(k=='keep')G.userData.bay=bayCift(G,0,6.7,0,5.6,.55);
 if(k=='evi')pole(G,-.4,4.6,-1.1,0,4.8,.5);
 if(k=='bdk'){const c=document.createElement('canvas');c.width=640;c.height=240;const x=c.getContext('2d');x.fillStyle='#ff6f5e';x.fillRect(0,0,640,240);x.fillStyle='#fff0dc';x.textAlign='center';x.font="800 104px 'Baloo 2',Impact,sans-serif";x.fillText('BURRITOS',320,112,600);x.font="800 92px 'Baloo 2',Impact,sans-serif";x.fillText('DE KADAS',320,204,560);const t=new T.Mesh(new T.PlaneGeometry(3.5,1.31),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}));t.position.set(0,.653*8,.386*8);G.add(t)}
 return G}
// ---------- Higgsfield nesneleri: aynı model yüzlerce yere tek çizimle konur; ekranda olmayan kareler çizilmez, uzaktakiler sade ağla çizilir
Object.assign(YDT,{agac:{b:(VERI[22]),j:(VERI[23]),l:(VERI[24])},
anit:{b:(VERI[25]),j:(VERI[26]),l:(VERI[27])},
araba:{b:(VERI[28]),j:(VERI[29]),l:(VERI[30])},
cehennem:{b:(VERI[31]),j:(VERI[32]),l:(VERI[33])},
cesme:{b:(VERI[34]),j:(VERI[35]),l:(VERI[36])},
cit:{b:(VERI[37]),j:(VERI[38]),l:(VERI[39])},
degirmen:{b:(VERI[40]),j:(VERI[41]),l:(VERI[42])},
direk:{b:(VERI[43]),j:(VERI[44]),l:(VERI[45])},
gozcu:{b:(VERI[46]),j:(VERI[47]),l:(VERI[48])},
kabir:{b:(VERI[49]),j:(VERI[50]),l:(VERI[51])},
kaktus:{b:(VERI[52]),j:(VERI[53]),l:(VERI[54])},
kanat:{b:(VERI[55]),j:(VERI[56]),l:(VERI[57])},
kaya:{b:(VERI[58]),j:(VERI[59]),l:(VERI[60])},
kayakule:{b:(VERI[61]),j:(VERI[62]),l:(VERI[63])},
kent:{b:(VERI[64]),j:(VERI[65]),l:(VERI[66])},
kilise:{b:(VERI[67]),j:(VERI[68]),l:(VERI[69])},
koyevi:{b:(VERI[70]),j:(VERI[71]),l:(VERI[72])},
mezar:{b:(VERI[73]),j:(VERI[74]),l:(VERI[75])},
palmiye:{b:(VERI[76]),j:(VERI[77]),l:(VERI[78])},
pazar:{b:(VERI[79]),j:(VERI[80]),l:(VERI[81])},
piramit:{b:(VERI[82]),j:(VERI[83]),l:(VERI[84])},
portakal:{b:(VERI[85]),j:(VERI[86]),l:(VERI[87])},
sunak:{b:(VERI[88]),j:(VERI[89]),l:(VERI[90])},
sur:{b:(VERI[91]),j:(VERI[92]),l:(VERI[93])},
surkapi:{b:(VERI[94]),j:(VERI[95]),l:(VERI[96])},
surkule:{b:(VERI[97]),j:(VERI[98]),l:(VERI[99])},
sutun:{b:(VERI[100]),j:(VERI[101]),l:(VERI[102])},
tezgah:{b:(VERI[103]),j:(VERI[104]),l:(VERI[105])},
turkevi:{b:(VERI[106]),j:(VERI[107]),l:(VERI[108])},
yanikev:{b:(VERI[109]),j:(VERI[110]),l:(VERI[111])},
yikikev:{b:(VERI[112]),j:(VERI[113]),l:(VERI[114])},
});
// kendinden parlayan yerler (mor ve turuncu ışık, kor, lav) gölgede de parlak kalır
for(const k of ['kabir','cehennem','surkapi','anit','yanikev','sunak'])if(YDT[k]){const m=yapGeo(k).m,ob=m.onBeforeCompile;m.onBeforeCompile=s=>{ob(s);s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','{float pr=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)),dk=pr-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));totalEmissiveRadiance+=diffuseColor.rgb*smoothstep(.5,.8,dk)*smoothstep(.55,.9,pr)*.95;}')}}
const NLM=veil(new T.MeshLambertMaterial({vertexColors:true,side:2,color:new T.Color(1.12,1.09,1.05)})),NLG={},NLD=[];
function sadeGeo(k){if(NLG[k])return NLG[k];const s=atob(YDT[k].l),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);const f=u.buffer,[n,m]=new Uint32Array(f,0,2),p=Float32Array.from(new Int16Array(f,8,n*3),v=>v/15000),lo=yapGeo(k).lo;for(let i=1;i<n*3;i+=3)p[i]-=lo;
 const g=new T.BufferGeometry(),o=8+n*6;g.setAttribute('position',new T.BufferAttribute(p,3));g.setIndex(new T.BufferAttribute(new Uint16Array(f,o,m),1));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(f,o+m*2,n*3),3,true));g.setAttribute('color',new T.BufferAttribute(new Uint8Array(f,o+m*2+n*3,n*3),3,true));return NLG[k]=g}
// karedeki eşyaları saran en küçük küre: ekrana değmeyen kareler hiç çizilmez
function nesKure(L,y,X,Z){const b=new T.Box3(),v=new T.Vector3();if(!y.g.boundingSphere)y.g.computeBoundingSphere();const q=y.g.boundingSphere;for(const n of L){const s=n[4].length?Math.max(...n[4]):n[4],r=(q.radius+Math.hypot(q.center.x,q.center.z))*s,cy=(n[7]||0)+q.center.y*(n[4].length?n[4][1]:s);for(const t of [-1,1])b.expandByPoint(v.set(n[1]-X+t*r,cy+t*r,n[2]-Z+t*r))}const k=b.getBoundingSphere(new T.Sphere());return k}
const NHU=80,NKU=new Set(['kaktus','kaya','mezar','sutun']);
// yamaçlar: haritanın dört yanındaki boş yükseltilere kaya öbekleri, kaya kuleleri, ağaç ve kaktüs
const yamac=(x,z)=>{const o=Math.max(0,dgx(x,z)-W-4,z-H-3,-244-z);return o?Math.min(13,o*.32)*(1+.5*Math.sin(x*.13)*Math.cos(z*.17)):0};
function dagKur(){const n0=NES.length;const RK=['#ffffff','#f2dccb','#e6c9b6','#ffe9d6','#e2b8a4'],kaya=(x,z,r,q)=>nes('kaya',x,z,q*7,[r*1.5,r*(1.1+.6*hs1(x,z,4)),r*1.4],RK[hs1(x,z,3)*5|0],scene,yamac(x,z)-r*.28),
 obek=(x,z,b)=>{kaya(x,z,b,hs1(x,z,1));const n=1+(hs1(x,z,5)*2.4|0);for(let i=0;i<n;i++){const a=hs1(x,z,6+i)*6.28,d=b*(1.5+.6*hs1(x,z,9+i));kaya(x+Math.cos(a)*d,z+Math.sin(a)*d,b*(.35+.3*hs1(x,z,12+i)),hs1(x,z,15+i))}},
 bos=(x,z)=>!(Math.abs(z-WZ)<7)&&!(x>0&&z<-76&&z>-178)&&!(Math.abs(z)<31&&Math.abs(x)<171);
 for(const s of [-1,1])for(let j=0;j<3;j++)for(let i=0;i<32;i++){const e=hs1(i,j,s+3),f=hs1(i,j,s+8),z=38-i*9.1-j*3+(f-.5)*7,x=s*([159.5,172,187][j]+(e-.5)*8)+(s>0&&z<-60?8:0);if(!bos(x,z))continue;const q=hs1(i,j,s+20);
  if(j&&q<.3){const k=5+4*f+j*1.6;nes('kayakule',x,z,q*30,[k,k*(1+.35*e),k],RK[i%5],scene,yamac(x,z)-1.2)}
  else if(q>.86)nes(j?'agac':'kaktus',x,z,q*40,j?4.2+f*1.4:1.7+f*.7,'#ffffff',scene,yamac(x,z)-.3);
  else obek(x,z,[1.8,3.3,4.6][j]+e*1.7)}
 for(let j=0;j<3;j++)for(let i=0;i<29;i++){const e=hs1(i,j,41),f=hs1(i,j,47),x=-152+i*10.8+(e-.5)*8,z=[-251,-264,-280][j]-f*6,q=hs1(i,j,53);if(j&&q<.24){const k=5+4*f+j;nes('kayakule',x,z,q*30,[k,k*(1+.35*e),k],RK[i%5],scene,yamac(x,z)-1.2)}else obek(x,z,[1.8,3,4.2][j]+e*1.4)}
 // güney yamacı kameranın altında kalır: alçak kayalar, giriş ekranının önü açık
 for(let j=0;j<2;j++)for(let i=0;i<24;i++){const e=hs1(i,j,61),x=-150+i*13+(e-.5)*8;if(Math.abs(x)>40)obek(x,[41,52][j]+e*5,1.1+e*.9)}
 for(let i=n0;i<NES.length;i++)NES[i][9]='d';
 for(const n of NES)if(n[6]==scene&&!n[7]){const y=yamac(n[1],n[2]);if(y>.05)n[7]=y-(/ev$/.test(n[0])?.45:.15)}}
function nesKur(){dagKur();const Q=new Map(),O=new T.Object3D(),K=new T.Color();O.rotation.order='YXZ';// malzeme arabasının yolu açık kalır
 const yolda=(x,z)=>KYOL.some((p,i)=>{if(!i)return false;const o=KYOL[i-1],e=p[0]-o[0],f=p[1]-o[1],k=cl(((x-o[0])*e+(z-o[1])*f)/(e*e+f*f||1),0,1);return hyp(x-o[0]-e*k,z-o[1]-f*k)<4});for(const n of NES){if(n[6]==scene&&['kaya','kaktus','agac','mezar','sutun'].includes(n[0])&&(n[2]<-40?yolda(n[1],n[2]):Math.abs(n[1])<(n[0]=='agac'?17:9)&&n[2]>3&&n[2]<30))continue;const H=n[9]?40:n[6]==scene?NHU:400,q=(n[9]||'')+n[0]+'_'+Math.floor(n[1]/H)+'_'+Math.floor(n[2]/H)+'_'+n[6].id;if(!Q.has(q))Q.set(q,[]);Q.get(q).push(n)}
 for(const L of Q.values()){const [k,x0,z0,,,,ust]=L[0],dg=L[0][9],y=yapGeo(k),H=dg?40:ust==scene?NHU:400,X=ust==scene?(Math.floor(x0/H)+.5)*H:0,Z=ust==scene?(Math.floor(z0/H)+.5)*H:0,kr=nesKure(L,y,X,Z),al=(q,r,at)=>{const g=new T.BufferGeometry();for(const n of at)g.setAttribute(n,q.attributes[n]);g.setIndex(q.index);g.boundingSphere=kr;const m=golge(new T.InstancedMesh(g,r,L.length));m.position.set(X,0,Z);m.frustumCulled=true;/* three.js kümeleri kendiliğinden hep çizer: ekranda olmayan elensin */return m},m=al(y.g,y.m,['position','uv','normal']);
  L.forEach(([,x,z,ry,s,c,,yy,rz],i)=>{O.position.set(x-X,yy,z-Z);O.rotation.set(0,ry,rz);if(s.length)O.scale.set(...s);else O.scale.setScalar(s);O.updateMatrix();m.setMatrixAt(i,O.matrix);m.setColorAt(i,K.set(c).multiplyScalar(k=='yanikev'?1.9:1))});ust.add(m);
  if(YDT[k].l){const l=al(sadeGeo(k),NLM,['position','normal','color']);l.instanceMatrix=m.instanceMatrix;l.instanceColor=m.instanceColor;l.visible=false;ust.add(l);NLD.push([m,l,new T.Vector3().copy(kr.center).add(m.position).add(ust.position),kr.radius*.86,dg?(k=='kayakule'?.7:.42):NKU.has(k)?.62:k=='kayakule'?2.2:k=='cit'||k=='direk'?1.35:1])}}NES.length=0}
// karenin en yakın ucu bu uzaklıktan ötedeyse sade ağ; küçük eşyada daha erken
let nesU=62;// ana ekranda uzak kısım hep sade; gölge üç karede bir yenilenir
let mnK=0;function menuNes(){if(mnK++%30==0){const e=nesU;nesU=30;nesLod();nesU=e}}
function nesLod(){for(const [m,l,p,r,s] of NLD){const f=cam.position.distanceTo(p)-r*.55>nesU*s;l.visible=f;m.visible=!f}}
// gölgeler hep sade ağdan düşer (ana görüntünün listesi o sırada hazırdır, değişmez)
{const g=ren.shadowMap,e=g.render;g.render=function(...a){if(!phase&&NLD.length&&mnK>40&&mnK%3)return;if(!g.autoUpdate&&!g.needsUpdate||window.nesG0)return e.apply(g,a);const d=[];for(const [m,l] of NLD)if(m.visible){m.visible=false;l.visible=true;d.push(m,l)}e.apply(g,a);for(let i=0;i<d.length;i+=2){d[i].visible=true;d[i+1].visible=false}}}
// dokular ekran kartına teker teker yollanır; hepsi aynı karede gidip görüntüyü dondurmasın
function dokuSira(){const q=Object.keys(YDT).map(k=>yapGeo(k).m).flatMap(m=>[m.map,m.emissiveMap]).filter((t,i,a)=>t&&a.indexOf(t)==i);const f=()=>{const i=q.findIndex(t=>t.image&&t.image.complete&&t.image.width);if(i>=0)ren.initTexture(q.splice(i,1)[0]);if(q.length)setTimeout(f,45)};f()}
// ilk açılış: ekran kartı programları arka planda hazırlanır, bu sırada menü donmaz; hazır olunca sahne belirir
let derD=0,derT=0,derY=null;ren.debug.checkShaderErrors=false;
function derBas(){derD=1;derT=performance.now();const c=ren.domElement;c.style.opacity=0;derY=document.createElement('div');derY.textContent='Harita hazırlanıyor…';derY.style.cssText='position:fixed;left:16px;bottom:14px;z-index:60;padding:7px 16px;border-radius:20px;background:#3b1645;color:#fff3dc;font:700 15px Nunito,sans-serif;pointer-events:none';document.body.append(derY);
 // three.js programı kurar kurmaz sonucu sorup bekler; bu turda sorular boş yanıtlanır, programlar arkada paralel hazırlanır. Hazır olunca malzemeler sıfırlanır, asıl kurulum önbellekten gelir
 const g=ren.getContext(),o={};if(!g.getExtension('KHR_parallel_shader_compile'))return;const M=new Set();scene.traverse(m=>{if(m.material)(m.material.length?m.material:[m.material]).forEach(q=>M.add(q))});for(const m of [pA,pB,pC2])M.add(m);
 for(const k of ['getProgramParameter','linkProgram'])o[k]=g[k];const gp=g.getProgramParameter.bind(g),lp=g.linkProgram.bind(g);
 g.getProgramParameter=(p,k)=>k==g.ACTIVE_UNIFORMS||k==g.ACTIVE_ATTRIBUTES?0:k==g.LINK_STATUS?true:gp(p,k);g.linkProgram=p=>{lp(p);derP.push(p)};
 for(const m of M)m.dispose();
 try{if(pR.s)ren.setRenderTarget(pR.s);ren.compile(scene,cam);ren.setRenderTarget(null);for(const m of [pA,pB,pC2]){pQ.material=m;ren.compile(pS2,pK)}}catch(e){ren.setRenderTarget(null)}
 for(const k in o)delete g[k];const dp=g.deleteProgram.bind(g);g.deleteProgram=()=>{};derS=()=>{for(const p of derP)gp(p,g.LINK_STATUS);for(const m of M)m.dispose();delete g.deleteProgram;setTimeout(()=>derP.forEach(dp),4000)}}
let derP=[],derS=null;function derH(){if(derD==2)return true;if(!derD)return false;const g=ren.getContext(),k=g.getExtension('KHR_parallel_shader_compile');if(derP.length&&performance.now()-derT<25000&&derP.some(p=>!g.getProgramParameter(p,k.COMPLETION_STATUS_KHR)))return false;if(derS)derS();
 derD=2;derY.remove();const c=ren.domElement;requestAnimationFrame(()=>requestAnimationFrame(()=>{c.style.transition='opacity .6s';c.style.opacity=1;setTimeout(()=>c.style.transition='',800)}));dokuSira();return true}
setTimeout(()=>setTimeout(()=>{nesKur();nesLod();derBas()}));
window.nesT={NLD,set u(v){nesU=v;nesLod()}};
for(const k in YDT)yapGeo(k);// hepsi açılışta hazırlanır, oyunda siyah görünmesin

function bld(k){if(k=='kabir')return kabirM();if(k=='ckapi')return ckapiM();if(k=='skapi')return sehKapiM();if(k=='kent')return kentM();if(YTP[k]||k=='kapi')return yapi(k);if(k=='koy')return tek('cesme',3.4);if(k=='altar')return tek('sunak',2.5);if(k=='pazar')return pazarM(1);const w='#f1d6a8',r='#c9423b',o=[];
 if(k=='keep'||k=='fort'){const s=k=='keep'?1:.8;for(let i=0;i<4;i++)o.push([B((9-i*1.7)*s,1.1*s,(9-i*1.7)*s),i%2?'#e2a45f':'#f1c98d',0,(.55+i*1.1)*s,0]);
  o.push([B(2.6*s,2.2*s,2.6*s),'#d3266f',0,5.4*s,0],[B(3.1*s,.4*s,3.1*s),'#0f9a94',0,6.6*s,0],[B(1*s,1.4*s,.2),'#33113d',0,5*s,1.35*s],[B(1.7*s,4.6*s,.6),'#fff0cf',0,2.2*s,3.9*s,-.72],[C(.08,.08,3.4*s,5),'#7a4a26',0,8.3*s,0],[B(1.8*s,1*s,.08),'#ff9a1c',.95*s,9.3*s,0]);
  for(const [x,z] of [[-1,-1],[1,-1],[-1,1],[1,1]])o.push([C(.7*s,.85*s,3.6*s,8),w,x*5*s,1.8*s,z*5*s],[new T.ConeGeometry(1*s,1.3*s,8),'#0f9a94',x*5*s,4.2*s,z*5*s])}
 if(k=='magara'||k=='yikik'){const v=k=='yikik';for(let i=0;i<(v?16:13);i++){const a=i/13*PI*1.5-PI*.25+PI,q=v?R()*3.6:3.7,y=v?.5+R()*.9:1.3+(i%3)*1.1;o.push([new T.DodecahedronGeometry(v?.8+R():1.7+R()*.5),i%2?'#7a5668':'#8d6572',Math.cos(a)*q,y,Math.sin(a)*q*.85-(v?0:.6),R()*3,R()*3,0])}
  if(!v)o.push([new T.DodecahedronGeometry(3.1),'#7a5668',0,3.3,-1.8],[C(2,2,.4,14),'#120418',0,2,1.5,PI/2],[B(4,2,.4),'#120418',0,1,1.5],[S(.7,8),'#fff4dd',0,4.9,1.2],[B(.2,.24,.15),'#c02bff',-.25,5,1.85],[B(.2,.24,.15),'#c02bff',.25,5,1.85],[B(.9,1.3,.3),'#b9a7a0',-4.6,.65,2.4,0,.3],[B(.9,1.3,.3),'#b9a7a0',4.6,.65,2.4,0,-.3]);else o.push([B(.9,1.3,.3),'#b9a7a0',1.5,.6,3.2,.6,.3,.5])}
 if(k=='kapi'){const N=Math.floor((GW*2-.4)/1.04);for(let i=0;i<N;i++){const x=(i-(N-1)/2)*1.04,h=5.6-1.1*Math.abs(x)/GW;o.push([C(.5,.56,h,6),i%2?'#9a6a3c':'#87592f',x,h/2,0],[new T.ConeGeometry(.5,.8,6),'#b8844c',x,h+.4,0])}for(const s of [-1,1])for(const y of [1.2,3.7])o.push([B(GW-.5,.5,.4),'#3d2414',s*GW/2,y,.55]);o.push([B(.4,4.8,.45),'#59636d',0,2.5,.6],[B(3.4,.5,.3),'#59636d',0,2.5,.85])}
 if(k=='barracks')o.push([B(3.6,2,2.8),w,0,1,0],[B(4,.4,3.2),r,0,2.2,0],[B(1,1.4,.1),'#5b3420',0,.7,1.42],[C(.42,.42,.1,10),'#0f9a94',1.2,1.3,1.45,PI/2],[C(.05,.05,3,5),'#7a4a26',-1.4,2.4,1.5]);
 if(k=='archery')o.push([B(3.4,1.6,1.4),w,0,.8,-.8],[B(3.8,.3,1.9),'#e0317a',0,1.8,-.8],...[-1,1].flatMap(x=>[[C(.65,.65,.14,12),'#fff',x,1.1,1,PI/2-.2],[C(.38,.38,.18,12),'#e0317a',x,1.1,1.02,PI/2-.2],[C(.14,.14,.22,8),'#ffb52e',x,1.1,1.03,PI/2-.2]]));
 if(k=='stable')o.push([B(4,1.8,2.6),'#a8643a',0,.9,0],[C(1.7,1.7,4.3,3),'#ff9a1c',0,2.4,0,0,0,PI/2],[B(1.4,1.4,.1),'#33113d',0,.7,1.32],[B(1,.6,1),'#f0c25a',1.8,.3,1.8]);
 if(k=='tower')o.push([C(1,1.35,4.4,8),w,0,2.2,0],[C(1.45,1.2,.8,8),'#d3266f',0,4.7,0],[new T.ConeGeometry(1.4,1.6,8),'#0f9a94',0,5.9,0]);
 if(k=='altar')o.push(...[0,1,2,3,4,5,6,7,8,9,10,11,12].flatMap(i=>{const a=i/12*PI;return[[S(.27,6),i%2?'#ff8a00':'#ffb52e',Math.cos(a)*1.45,1.5+Math.sin(a)*2,-.8]]}),...[-1,1].flatMap(x=>[[C(.11,.13,1.5,6),'#7a4a26',x*1.45,1.2,-.8],[new T.ConeGeometry(.11,.34,5),'#ffd05a',x*1.2,1.45,1.2],[B(.7,.05,.5),x<0?'#ff5c9d':'#17b5ae',x*.75,1.24,.8]]),[B(3,.6,3),w,0,.3,0],[B(2.1,.6,2.1),'#e2a45f',0,.9,0],[B(1.2,.7,1.2),'#d3266f',0,1.5,0],[S(.5,9),bone,0,2.3,0],[B(.12,.14,.1),'#33113d',-.17,2.35,.45],[B(.12,.14,.1),'#33113d',.17,2.35,.45],...[-1,1].map(x=>[C(.12,.14,.7,6),'#fff1d0',x*1.2,.95,1.2]),...[0,1,2,3,4,5].map(i=>[S(.2,6),'#ff8a00',Math.cos(i)*.9,1.3,Math.sin(i)*.9]));
 if(k=='bigtower')o.push([C(1.5,1.9,6.4,8),w,0,3.2,0],[C(2.1,1.7,1,8),'#c5202c',0,6.9,0],[C(1.2,1.2,1.4,8),w,0,8,0],[new T.ConeGeometry(1.7,2,8),'#0f9a94',0,9.6,0]);
 if(k=='koy'){o.push([C(2.9,3.1,.3,16),'#a89aa0',0,.15,0],[C(2.4,2.5,.8,16),'#17a08e',0,.6,0],[C(2.62,2.62,.2,16),'#d8c8b8',0,1.05,0],[C(2.15,2.15,.06,16),'#4fc3e0',0,1.14,0],[C(.34,.5,1.9,8),'#d8c8b8',0,1.9,0],[C(1.25,.55,.45,12),'#d8c8b8',0,2.9,0],[C(1.05,1.05,.06,12),'#7fdcf0',0,3.13,0],[C(.2,.28,.7,8),'#d8c8b8',0,3.4,0],[S(.42,10),'#fff4dd',0,4,0],[B(.36,.2,.3),'#fff4dd',0,3.72,.12],[B(.12,.14,.1),'#33113d',-.15,4.04,.38],[B(.12,.14,.1),'#33113d',.15,4.04,.38]);for(let i=0;i<16;i++){const a=i/16*6.283;o.push([B(.5,.34,.08),['#ff5c9d','#ffd05a','#ff7a1c','#fff0dc'][i%4],Math.sin(a)*2.47,.62,Math.cos(a)*2.47,0,a,0]);if(i%2)o.push([S(.24,6),i%4==1?'#ff8a00':'#ffb52e',Math.sin(a)*2.95,.4,Math.cos(a)*2.95])}for(let i=0;i<6;i++){const a=i/6*6.283;o.push([C(.05,.09,1.7,5),'#a8ecf8',Math.sin(a)*1.32,2.1,Math.cos(a)*1.32])}}
 if(k=='evi'){o.push([B(6,3.2,4.4),'#e8823a',0,1.6,0],[B(6.5,.35,4.9),'#b5533c',0,3.3,0],[B(3.4,1.5,3),'#f2b84b',0,4.2,-.3],[B(3.8,.3,3.4),'#b5533c',0,5.05,-.3],[B(1.5,2.2,.12),'#5b3420',0,1.1,2.24],[C(.1,.1,3.2,6),'#7a4a26',2.6,6,-1.6]);['#006847','#ffffff','#ce1126'].forEach((c,i)=>o.push([B(.62,1.2,.06),c,2.95+i*.62,6.9,-1.6]));
  for(const s of [-1,1])o.push([C(.62,.62,.12,14),'#17a08e',s*1.9,1.9,2.26,PI/2],[C(.3,.3,.16,10),'#ffd05a',s*1.9,1.9,2.28,PI/2],[B(.08,2.4,.05),'#dfe6ea',s*1.9,1.9,2.36,0,0,s*.7]);for(let i=0;i<4;i++)o.push([C(.04,.04,2.6,5),'#7a4a26',-3.4,1.3,-1+i*.6,0,0,.14],[new T.ConeGeometry(.1,.35,5),'#dfe6ea',-3.58,2.7,-1+i*.6])}
 if(k=='castle'){const half=z=>{const g=new T.CylinderGeometry(1.75,1.75,.22,26,1,false,0,PI);g.rotateX(PI/2);g.rotateZ(-PI/2);return[g,'#f2b63c',0,6.75,z]};o.push(half(5.05),half(4.35));
  for(let i=0;i<13;i++){const x=-1.5+i*.25;o.push([S(.26,7),['#5fae3c','#d8402f','#8a4a24','#ffe08a'][i%4],x,6.8+.14*Math.sin(i*2.1),4.7],[S(.2,6),['#d8402f','#5fae3c','#ffe08a'][i%3],x,6.45,4.7])}
  for(const s of [-1,1]){o.push([C(.62,.5,1.3,14),'#cfd6da',s*5.3,3.65,4.2,0,0,-s*.12],[C(.6,.62,1.2,14),'#f0d9a8',s*5.45,4.85,4.2,0,0,-s*.12]);for(let i=0;i<7;i++)o.push([S(.2,7),['#5fae3c','#d8402f','#8a4a24','#ffe08a'][i%4],s*5.52+Math.cos(i*.9)*.33*(i?1:0),5.48,4.2+Math.sin(i*.9)*.33*(i?1:0)])}}
 if(k=='castle'){o.push([B(13,3,11),'#f1d6a8',0,1.5,0],[B(9.5,3,8),'#e2a45f',0,4.5,0],[B(6,3,5),'#f1c98d',0,7.5,0],[C(1.4,2.6,2.6,4),'#c5202c',0,10.3,0,0,PI/4],[C(.1,.1,4,5),'#7a4a26',0,13,0],[B(3,3.4,.3),'#5b3420',0,1.7,5.6],[C(1.5,1.5,.3,14),'#5b3420',0,3.3,5.6,PI/2]);
  for(const [x,z] of [[-1,-1],[1,-1],[-1,1],[1,1]])o.push([C(1.5,1.8,7.5,8),w,x*7,3.7,z*6],[new T.ConeGeometry(2,2.4,8),'#0f9a94',x*7,8.6,z*6]);for(let i=-3;i<4;i++)o.push([B(1,.8,.6),w,i*1.8,3.3,5.2])}
 if(k=='bdk'){o.push([B(7,3.6,4.6),'#fff0dc',0,1.8,0],[B(7.6,.4,5.2),'#1d6d7c',0,3.8,0],[B(2,2.4,.12),'#1d6d7c',0,1.2,2.33],[B(1.6,1.3,.12),'#ffd9a0',-2.4,1.9,2.33],[B(1.6,1.3,.12),'#ffd9a0',2.4,1.9,2.33],[C(.4,.4,1.6,8),'#b5533c',2.4,4.7,-1]);for(let i=0;i<8;i++)o.push([B(.9,.14,1.5),i%2?'#fff0dc':'#ff6f5e',-3.15+i*.9,2.95,2.95,.4])}
 const m=mesh(o);
 if(k=='bdk'){const c=document.createElement('canvas');c.width=768;c.height=192;const x=c.getContext('2d');x.fillStyle='#ff6f5e';x.fillRect(0,0,768,192);x.strokeStyle='#fff0dc';x.lineWidth=12;x.strokeRect(12,12,744,168);x.fillStyle='#fff0dc';x.textAlign='center';x.font="800 78px 'Baloo 2',Impact,sans-serif";x.fillText('Burritos de Kadas',384,122,700);const s=new T.Mesh(new T.PlaneGeometry(7.6,1.9),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}));s.position.set(0,5,2.5);s.rotation.x=-.35;m.add(s)}
 return m}
// ---------- bayraklar: büyük kale alınınca bir kulede Meksika, diğerinde Türk bayrağı
let flags=[];const FMT={};
// aynı direkte iki bayrak: 0 siyah (düşman), 1 Türk. v 0..1 dolarken siyah iner, sonra Türk bayrağı çekilir
function bayCek(o,v){v=cl(v,0,1);o[0].visible=v<.5;o[1].visible=v>=.5;o[0].position.y=o.tp-o.q*Math.min(1,v*2);o[1].position.y=o.tp-o.q*(1-cl(v*2-1,0,1))}
function bayCift(m,x,y,z,h,k){const o=[pole(m,x,y,z,2,h,k),pole(m,x,y,z,1,h,k)];o.tp=h-.3-2*k;o.q=h*.5;bayCek(o,0);return o}
// siyah bayrakta Ölüm Valisi'nin portresi: silindir şapka, kadife çiçekleri, kuru kafa, yüksek yaka
function valiFlag(x){const el=(X,Y,a,b,f,r=0)=>{x.fillStyle=f;x.beginPath();x.ellipse(X,Y,a,b,r,0,PI*2);x.fill()},pl=(f,...p)=>{x.fillStyle=f;x.beginPath();p.forEach(q=>x.lineTo(...q));x.closePath();x.fill()};x.fillStyle='#0b090d';x.fillRect(0,0,384,256);x.strokeStyle='#8f1f3f';x.lineWidth=8;x.strokeRect(12,12,360,232);
 pl('#7c1240',[92,244],[120,150],[158,196],[192,244]);pl('#7c1240',[292,244],[264,150],[226,196],[192,244]);pl('#4d0a28',[128,244],[158,196],[192,244]);pl('#4d0a28',[256,244],[226,196],[192,244]);
 el(192,134,54,50,'#efe6cf');x.fillStyle='#efe6cf';x.beginPath();x.roundRect?x.roundRect(160,160,64,52,16):x.rect(160,160,64,52);x.fill();el(171,138,17,19,'#0b090d',.15);el(213,138,17,19,'#0b090d',-.15);el(171,139,6,6,'#ff2d55');el(213,139,6,6,'#ff2d55');pl('#0b090d',[192,154],[183,172],[201,172]);
 x.strokeStyle='#0b090d';x.lineWidth=4;x.beginPath();x.moveTo(162,188);x.lineTo(222,188);for(let i=0;i<6;i++){x.moveTo(167+i*10,179);x.lineTo(167+i*10,199)}x.stroke();
 el(192,96,92,13,'#3a3048');x.fillStyle='#3a3048';x.fillRect(142,26,100,70);x.fillStyle='#b32456';x.fillRect(142,72,100,18);for(const [X,Y,r] of [[232,82,15],[252,92,12],[214,90,10]]){for(let i=0;i<8;i++)el(X+Math.cos(i*.785)*r*.7,Y+Math.sin(i*.785)*r*.7,r*.45,r*.45,'#e8820f');el(X,Y,r*.5,r*.5,'#ffc02e')}}
function flagMap(tr){const c=document.createElement('canvas'),G=256,x=c.getContext('2d');c.width=G*1.5;c.height=G;if(tr==2){valiFlag(x);return new T.CanvasTexture(c)}const disc=(X,Y,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(X,Y,r,0,PI*2);x.fill()};
 if(tr){x.fillStyle='#e30a17';x.fillRect(0,0,384,G);disc(.5*G,.5*G,.25*G,'#fff');disc(.5625*G,.5*G,.2*G,'#e30a17');x.fillStyle='#fff';x.beginPath();for(let i=0;i<5;i++){const a=PI+i*PI*4/5;x.lineTo(.8208*G+Math.cos(a)*.125*G,.5*G+Math.sin(a)*.125*G)}x.fill()}
 else{['#006847','#ffffff','#ce1126'].forEach((f,i)=>{x.fillStyle=f;x.fillRect(i*128,0,128,G)});x.lineWidth=7;x.strokeStyle='#4f8a3a';x.beginPath();x.arc(192,130,42,.15*PI,.85*PI);x.stroke();
  x.fillStyle='#3f8f4a';x.fillRect(187,140,10,26);x.beginPath();x.ellipse(178,148,8,12,0,0,PI*2);x.ellipse(206,148,8,12,0,0,PI*2);x.fill();
  x.fillStyle='#7a4a22';x.beginPath();x.ellipse(192,118,13,24,.25,0,PI*2);x.fill();x.beginPath();x.moveTo(196,112);x.quadraticCurveTo(232,78,226,128);x.quadraticCurveTo(212,122,196,132);x.fill();x.beginPath();x.moveTo(188,112);x.quadraticCurveTo(160,84,162,124);x.quadraticCurveTo(174,120,186,130);x.fill();disc(184,92,10,'#8d5a2c');x.fillStyle='#e0a52e';x.beginPath();x.moveTo(176,88);x.lineTo(164,95);x.lineTo(177,97);x.fill();
  x.lineWidth=4;x.strokeStyle='#5fae3c';x.beginPath();x.moveTo(166,95);x.bezierCurveTo(152,108,176,116,158,132);x.stroke()}
 return new T.CanvasTexture(c)}
function pole(m,x,y,z,tr,h=8,k=1){const g=new T.Group(),f=new T.Mesh(new T.PlaneGeometry(6,4,14,4).translate(3.05,0,0),FMT[tr]=FMT[tr]||veil(new T.MeshLambertMaterial({map:flagMap(tr),side:T.DoubleSide})));g.add(mesh([[C(.12,.14,h,7),'#7a4a26',0,h/2,0],[S(.28,8),'#ffd05a',0,h+.1,0]]));f.position.y=h-.3-2*k;f.scale.setScalar(k);f.castShadow=true;g.add(f);g.position.set(x,y,z);m.add(g);flags.push(f);return f}
// büyük kale: düşmandayken iki direkte siyah bayrak, bizimken solda Meksika, sağda Türk bayrağı
function hoist(m,d){for(const f of m.userData.bk||[]){m.remove(f.parent);flags=flags.filter(a=>a!=f)}m.userData.bk=[-1,1].map(s=>pole(m,s*7.6,6.7,6.5,d?2:s<0?0:1,12.5,.72))}
function flutter(){const s=performance.now()/1000;for(const f of flags){if(!f.visible)continue;const p=f.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,Math.sin(x*1.5-s*5+f.id)*.09*x)}p.needsUpdate=true;f.geometry.computeVertexNormals()}}
// ---------- durum
const SH=SHP.map(([x,z])=>{const g=yapi('tapinak');
 const b=bayCift(g,3.4,.4,2.9,8,.5);g.position.set(x,-.45,z);scene.add(g);return{x,z,own:-1,p:0,b,f:{parent:g}}});
const PL=[[-FX-4,-11,0],[-FX-4,11,0],[FX+4,-11,0],[FX+4,11,0],[-11,-7,1],[-11,7,1],[11,-7,1],[11,7,1],[-4,-12,1],[4,12,1],[-26.5,-199,2],[-16,-197,2],[-5.5,-196,2],[5.5,-196,2],[16,-197,2],[26.5,-199,2],[-11.5,-211,2],[11.5,-211,2],[-52,-133.5,3],[-42.5,-123.5,3],[-26.5,-121.5,3],[-12.5,-126.5,3],[-7,-157.5,3],[-17.5,-164.5,3],[-32.5,-165,3],[-52,-154.5,3],[-7,-18,4],[7,-18,4],[-14,-4,4],[14,-4,4],[-12.5,8,4],[12.5,8,4],[0,18,4],[-27.2,-12.6,4],[-7.1,-29.1,4],[9,-27,4],[21,-19,4],[-FX+7,-14,0],[-FX+7,14,0],[FX-7,-14,0],[FX-7,14,0]].map(([x,z,c])=>{x+=c==4?TX:c==3?VX:c==2?KX:0;z+=c==4?TZ:0;const m=mesh([[C(2.3,2.4,.16,16),'#a8643a',0,.08,0],[C(1.9,1.9,.2,16),'#f0c88c',0,.09,0]],false);m.position.set(x,0,z);scene.add(m);return{x,z,c,m,b:null}});
// kuru ot öbekleri: yollardan, arsalardan ve binalardan uzakta
{const q=[];for(let i=0;i<5;i++){const a=i/5*6.28;q.push([new T.ConeGeometry(.07,.7+.3*(i%3),3),i%2?'#c9b458':'#9aa04a',Math.cos(a)*.16,.35,Math.sin(a)*.16,Math.sin(a)*.42,0,-Math.cos(a)*.42])}
 const n=phone?500:2650,m=new T.InstancedMesh(geo(q),imat,n),o=new T.Object3D(),c=new T.Color();let k=0;for(let i=0;i<n*3&&k<n;i++){const s=i%2,u=i%5<4,x=(R()-.5)*2*W,z=u?-34-R()*207:(R()-.5)*2*H;
  if((z<-8?yolD(x,z):Math.abs(z-3*Math.sin(x*.07)))<5||ENG.some(e=>hyp(e[0]-x,e[1]-z)<e[2])||hyp(x,z)<9||hyp(Math.abs(x)-FX,z)<8||hyp(x+30-VX,z+144)<21||hyp(x-KX,z+230)<13||hyp(x-TX,z-TZ)<KSR+2||hyp(x,z+116)<11||Math.abs(z-WZ)<1.5||PL.some(p=>hyp(p.x-x,p.z-z)<3.2)||Math.sin(x*.19+2)*Math.cos(z*.23)+R()*.9<.25)continue;
  o.position.set(x,0,z);o.rotation.set(0,R()*6,0);o.scale.setScalar(.7+R()*.9);o.updateMatrix();m.setMatrixAt(k,o.matrix);m.setColorAt(k++,c.setHSL(.12+R()*.06,.3,.62+R()*.3))}
 m.count=k;m.frustumCulled=false;scene.add(m)}
for(const x of [-FX,FX]){const f=bld('fort');f.position.set(x,0,0);scene.add(f)}
const openPl=p=>p.c==0&&(phase>1||p.x*sd>0)||(p.c==1?phase>1:p.c==3?met&&phase>1:p.c==4?phase>7:phase>4),SP=[];let food=0,fin=0,holdT=0,field=0,met=false,foodT=0,nag=0;
const keepM=bld('keep');scene.add(keepM);const SABIT=flags.slice();let kaleV=0;// kale, tapınak ve başlangıç kalesi bayrakları hep durur
setTimeout(citYap);
// seçilen kahraman, yol aşamaları
let me='efe',sd=-1,stg=0,cp=[0,0],cave=null,gate=null,caveT=0,caveS=0,ct=0,pulse=0,joined=false,st2='',gn=0,gt=0;
const OTH={efe:'yagmur',yagmur:'efe'},DOG={efe:'dobbie',yagmur:'sofie'},rub=[-1,1].map(s=>{const m=bld('yikik');m.position.set(s*CX,0,CZ);scene.add(m);return m}),gateUp=()=>gate&&gate.hp>0;
let U=[],fx=[],arrows=[],kills=[],SQ=0,phase=0,petals=0,lvl=1,wave=0,wt=0,diff=1,time=0,speedCd=1,queue=[],boss=null,sel=new Set(),focus='efe',autoDog=true,keep,night=0,nightT=0,over=false,stat={k:0,l:0},sound=true,hero={},cds={},qt=0,pan=null,bossDone=false;
let ders=null,dayan=0,dayanIst=0,skG=1,skSus=0,sesV=1,muzV=1;// ek-kod.txt: seviyeler, dayanma modu, ses düzeyi
const ST={iskelet:[100,13,2,4.8,1],spear:[90,11,1.9,4.6,1],archer:[60,10,11,4.6,1.4],cav:[130,17,2.3,8,1.1],efe:[1700,42,2.5,6.5,.8],dobbie:[850,26,2.4,7.5,.8],yagmur:[1200,36,12,6.2,1.1],sofie:[560,22,2.2,8,.7],vali:[3600,75,4,3.6,1.5],trol:[1150,62,3.3,3.3,1.9],gustavo:[1900,42,2.5,5.4,.9],melek:[44000,70,3.6,4.4,1.3],lucifer:[60000,80,4.6,4.6,1.5],koylu:[105,13,2,4.8,1],asci:[70,5,1.8,4.7,1.2],turk:[150,19,2.1,4.8,1],turkok:[85,14,12.5,4.7,1.3],yenice:[140,30,12.5,4.8,2.4]};
const NM={efe:'Efe Mert',dobbie:'Dobbie',yagmur:'Yağmur',sofie:'Sofie'},HK=Object.keys(NM),OWN={dobbie:'efe',sofie:'yagmur'};
const CLS={gustavo:'Gustavo',spear:'Mızrakçılar',cav:'Süvariler',koylu:'Kılıçlılar',turk:'Kılıçlılar',asci:'Aşçılar',archer:'Okçular',turkok:'Okçular',yenice:'Yeniçeriler'},RK={gustavo:-1,spear:0,cav:1,koylu:2,turk:2,yenice:3,asci:4,archer:5,turkok:5},M=1.25,VH=1.6,HR=.7;// HR: herkesin yürüme hızı çarpanı; M: oyunda 1 metre; VH: vuruşlar arası süre çarpanı (büyüdükçe savaş yavaşlar)
function unit(team,type,x,z,o={}){const s=ST[type],u={team,type,x,z,gx:x,gz:z,hp:s[0],max:s[0],dmg:s[1],rng:s[2],sp:s[3],rate:s[4],r:type=='cav'?.8:type=='trol'?1.35:type=='vali'?1.5:.72,cd:R(),th:R()*.3,a:team?PI:0,tg:null,slow:0,frz:0,fear:0,buff:0,sh:0,shT:0,ph:R()*9,ani:0,mv:0,...o};
 if(!team&&type=='archer')u.rng=10*M;// bizim okçular da 10 m
 if(team){u.hp=u.max*=diff*(isB(u)?1:1.2);u.dmg*=diff*(isB(u)?1:1.2);if(phase==7&&!isB(u)){const k=type=='trol'?1:diff<1?1.6:2.1,q=type=='trol'?1:diff<1?1.4:1.7;u.hp=u.max*=k*2;u.dmg*=q*2}/* eski kenttekiler büyük kaledekilerden 2 kat güçlü */else if(phase==4&&!isB(u)&&type!='trol'){u.hp=u.max*=diff<1?1.6:2.1;u.dmg*=diff<1?1.4:1.7}}U.push(u);return u}// büyük kaledeki iskeletler daha güçlü
function squad(team,type,x,z,n=6,o={}){const id=++SQ,a=[];for(let i=0;i<n;i++)a.push(unit(team,type,x+(i%3-1)*1.5,z+(i/3|0)*1.5,{sq:id,...o}));if(!team){form(a,x,z,phase>1?0:x<0?PI/2:-PI/2);if(type!='asci')spot(a);for(const u of a){u.x=u.gx;u.z=u.gz;u.a=u.fa;u.set=u.post=1}}return id}
// saf düzeni: 3'erli iki sıra, hepsi aynı yöne bakar
const ex=z=>z<-62?W+8:W;
function form(a,cx,cz,fa){const s=a[0].type=='cav'?2.1:1.5,c=Math.cos(fa),n=Math.sin(fa),two=a.length>3;a.forEach((u,j)=>{const row=j/3|0,cnt=Math.min(3,a.length-row*3),l=(j%3-(cnt-1)/2)*s,b=two?(row-.5)*s:0;
 u.gz=cl(cz-n*l-c*b,zmin(),H);u.gx=cl(cx+c*l-n*b,-W,ex(u.gz));if(surT){const r=hyp(u.gx-TX,u.gz-TZ)||1;if((r<KSR?1:2)!=surT||Math.abs(r-KSR)<3){const k=(surT==1?Math.min(KSR-3,2*KSR-r):Math.max(KSR+3.4,2*KSR-r))/r;u.gx=cl(TX+(u.gx-TX)*k,-W,ex(TZ));u.gz=cl(TZ+(u.gz-TZ)*k,zmin(),H)}}u.cx=cx;u.cz=cz;u.fa=fa;u.fn=a.length})}
// birlikler yalnız emirle yer değiştirir: boş yer aramak ve eksik birlikleri birleştirmek emir anında (ya da birlik doğarken) olur
function spot(a){const {cx,cz,fa}=a[0],id=a[0].sq,O=[],seen=new Set([id]);if(cx==null)return;for(const u of U)if(!u.team&&u.sq&&u.hp>0&&u.cx!=null&&u.type!='asci'&&!seen.has(u.sq)){seen.add(u.sq);O.push(u)}
 const ok=(x,z)=>x>2-W&&x<ex(z)-2&&z>zmin()+2&&z<H-2&&!ENG.some(e=>hyp(e[0]-x,e[1]-z)<e[2]+3)&&hyp(x-FX,z)>8.5&&hyp(x+FX,z)>8.5&&Math.abs(z-WZ)>3.4&&!U.some(b=>b.b&&b.hp>0&&hyp(b.x-x,b.z-z)<b.r+2.6)&&Math.abs(hyp(x-TX,z-TZ)-KSR)>3&&!O.some(o=>hyp(o.cx-x,o.cz-z)<4.4);
 if(ok(cx,cz))return;for(let r=1;r<9;r++)for(let k=0;k<r*6;k++){const q=k/(r*6)*2*PI+fa,x=cx-Math.sin(q)*r*2.6,z=cz-Math.cos(q)*r*2.6;if(field==1&&cz<-190&&z>-192)continue;if(ok(x,z))return form(a,x,z,fa)}}
function merge(L){for(const t of [...TY,...FK]){if(t=='asci')continue;const p=L.filter(a=>a.length&&a[0].type==t&&a.length<6).sort((a,b)=>b.length-a.length);while(p.length>1){const big=p[0],sm=p[p.length-1];while(big.length<6&&sm.length){const u=sm.pop();u.sq=big[0].sq;big.push(u)}if(!sm.length)p.pop();if(big.length>5)p.shift()}}return L.filter(a=>a.length)}
// dükkânın tepesinde, burritonun yanında Gustavo'nun şapkası
function sapkaKoy(m){const s=gusM.userData.sapka.clone();s.visible=true;s.scale.setScalar(6);s.position.set(SAPK[0],SAPK[1],SAPK[2]);s.rotation.set(.1,0,SAPK[3]);s.traverse(q=>{q.visible=true});m.add(s)}const SAPK=[-1.7,6.1,-.3,.14];
function building(k,x,z,hp,p,o={}){const m=k=='keep'?keepM:bld(k);if(k!='keep'){m.position.set(x,0,z);scene.add(m)}if(k=='bdk')sapkaKoy(m);const b={team:0,type:k,b:1,x,z,hp,max:hp,r:k=='keep'?5.5:k=='castle'?8:k=='bdk'?3.8:k=='magara'?4:k=='kapi'?3:2.2,cd:0,m,p,sh:0,shT:0,q:0,...o};U.push(b);return b}
const MDL={};
MDL.efe={b:(VERI[115]),j:(VERI[116])};
MDL.yagmur={b:(VERI[117]),j:(VERI[118])};
MDL.dobbie={b:(VERI[119]),j:(VERI[120])};
MDL.sofie={b:(VERI[121]),j:(VERI[122])};
MDL.gustavo={b:(VERI[123]),j:(VERI[124])};
MDL.vali={b:(VERI[125]),j:(VERI[126])};
MDL.melek={b:(VERI[127]),j:(VERI[128])};
// Higgsfield karakterleri: sıkıştırılmış ağ, doku ve eklemler. Kemiklerin duruşu dönüşsüz tutulur; böylece x ekseninde dönmek hep öne arkaya sallamaktır
const KEM=[-1,0,1,2,3,4,5,5,3,8,9,10,3,12,13,14,0,16,17,18,0,20,21,22,3,3];// 0 kalça, 1-3 omurga, 4 boyun, 5 baş, 8-11 sol kol, 12-15 sağ kol, 16-19 sol bacak, 20-23 sağ bacak, 24-25 kanat
const KOP=[-1,0,0,0,0,0,0,3,4,5,6];// köpek: 0 gövde, 1 baş, 2 kuyruk, 3-6 bacaklar (sağ ön, sol ön, sağ arka, sol arka), 7-10 alt bacaklar
let mdlN=20;
function rigModel(d,boy,renk,kem,kur,uz=1.7){const s=atob(d.b),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);const f=u.buffer,[n,m,k]=new Uint32Array(f,0,3),J=new Float32Array(f,12,k*3);let o=12+k*12;const al=(A,c)=>{const r=new A(f,o,c);o+=r.byteLength;return r};
 const p=Float32Array.from(al(Int16Array,n*3),v=>v/15000),uv=al(Uint16Array,n*2),ix=al(Uint16Array,m),nr=al(Int8Array,n*3),ji=al(Uint8Array,n*4),jw=al(Uint8Array,n*4),g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('uv',new T.BufferAttribute(uv,2,true));g.setAttribute('normal',new T.BufferAttribute(nr,3,true));g.setAttribute('skinIndex',new T.BufferAttribute(ji,4));g.setAttribute('skinWeight',new T.BufferAttribute(jw,4,true));g.setIndex(new T.BufferAttribute(ix,1));
 const tx=new T.TextureLoader().load(d.j,()=>{if(!--mdlN&&pics.efe){snapWho();if(!phase)drawWho()}});tx.flipY=false;tx.anisotropy=4;
 const M3=new T.SkinnedMesh(g,veil(new T.MeshLambertMaterial({map:tx,skinning:true,side:2,color:new T.Color(renk,renk*.975,renk*.95)}))),K=[];for(let i=0;i<k;i++){const b=new T.Bone(),q=kem[i];b.position.set(J[i*3]-(q<0?0:J[q*3]),J[i*3+1]-(q<0?0:J[q*3+1]),J[i*3+2]-(q<0?0:J[q*3+2]));K.push(b);if(q>=0)K[q].add(b)}
 M3.add(K[0]);M3.updateMatrixWorld(true);M3.bind(new T.Skeleton(K));M3.frustumCulled=false;M3.castShadow=M3.receiveShadow=true;
 const G=new T.Group();G.add(M3);G.scale.setScalar(boy/uz);G.userData.boy=boy;G.userData.L=[0,1,2,3,4].map(()=>new T.Object3D());G.userData.rig=kur(K,J,G,{p,ix,g,tx,renk});return G}
// insan: L 0 sağ bacak, 1 sol bacak, 2 sol kol, 3 silah kolu. asa: hep dik duran silah
const insan=(o,sus)=>(K,J,G,D)=>{const L=G.userData.L,asa=sus(K,G,D),{kol=.36,adim=.85,kalkan=1}=o;return(t,w,v,on)=>{const c=Math.cos(t),ha=Math.max(0,-v),vur=Math.max(0,v),b=adim/.85;
 K[20].rotation.x=L[0].rotation.x*adim-(on&&!w?.22*b:0);K[16].rotation.x=L[1].rotation.x*adim+(on&&!w?.3*b:0);K[21].rotation.x=b*(w*(.12+.85*Math.max(0,-c))+(on&&!w?.28:0));K[17].rotation.x=b*(w*(.12+.85*Math.max(0,c))+(on&&!w?.22:0));
 K[0].position.y=J[1]-(on&&!w?.035*b:0);K[1].rotation.x=w*.1+(on?.06:0)+vur*.22-ha*.12;K[2].rotation.y=-v*.38+w*Math.sin(t)*.1;K[3].rotation.x=Math.sin(t*.22)*.018;K[5].rotation.x=-K[1].rotation.x*.7;K[5].rotation.y=v*.25;
 K[13].rotation.set(L[3].rotation.x*(asa?.75:1)-(on?.25:0),0,kol+ha*.25);K[14].rotation.x=-(asa?.85:.55)-ha*.75+vur*.4;K[9].rotation.set(L[2].rotation.x*.8-(on?.15+.4*kalkan:.1),0,-kol);K[10].rotation.x=-(on?.45+.5*kalkan:.45);
 if(asa){asa.rotation.x=-(K[13].rotation.x+K[14].rotation.x)*(1-.6*Math.min(1,Math.abs(v)));asa.rotation.z=-kol*.9}}};
const elde=(K,g,x=-.02,y=-.075,z=.03)=>{g.position.set(x,y,z);K[15].add(g);return g},grup=(...m)=>{const g=new T.Group();g.add(...m);return g};
const kalk=(K,r,a,b,c)=>{const ks=grup(mesh([[C(r,r,.035,22),a,0,0,0,0,0,PI/2],[C(r*.85,r*.85,.05,22),b,.004,0,0,0,0,PI/2],[C(r*.33,r*.33,.065,16),c,.006,0,0,0,0,PI/2],[S(r*.17,10),'#fff3c4',.03,0,0]]));ks.position.set(.215,-.1,.035);ks.rotation.z=PI/4;K[10].add(ks)};
const efeSus=(K,G)=>{(G.userData.pala=elde(K,grup(mesh([[C(.016,.016,.17,8),'#5b3420',0,0,0,PI/2],[S(.026,8),'#ffd05a',0,0,-.1],[B(.05,.2,.035),'#ffd05a',0,0,.095],[B(.02,.082,.62),'#e9f0f4',0,0,.42],[B(.026,.02,.6),'#b9c6cf',0,0,.41],[new T.ConeGeometry(.058,.15,4),'#e9f0f4',0,0,.8,PI/2,PI/4]])))).rotation.x=.25;kalk(K,.3,'#aeb8c0','#c5202c','#ffd05a')};
// Yağmur'un asası: kristal, halka, sarmal
const yagSus=K=>{const g=elde(K,grup(mesh([[C(.015,.019,1.6,8),'#7a4a26',0,.0,0],[C(.026,.026,.05,10),'#ffd05a',0,.72,0],[C(.026,.02,.05,10),'#ffd05a',0,-.78,0],[C(.021,.021,.16,10),'#2b4296',0,0,0],[new T.TorusGeometry(.13,.016,8,26),'#ffd05a',0,.93,0],[S(.026,8),'#7ff0e6',0,1.07,0]]),new T.Mesh(new T.OctahedronGeometry(.095),new T.MeshBasicMaterial({color:0x8ff4ff}))));g.children[1].position.y=.93;return g};
// Gustavo: pala, kalkan ve fırlatılan şapka (şapka üçgenleri ağın sonuna dizilir, fırlayınca çizilmez)
const gusSus=(K,G,{p,ix,g,tx,renk})=>{elde(K,grup(mesh([[C(.018,.018,.17,8),'#5b3420',0,0,0,PI/2],[B(.05,.12,.03),'#ffd05a',0,0,.09],[B(.018,.085,.4),'#e4ebee',0,.01,.3],[B(.018,.13,.24),'#e4ebee',0,.02,.58],[B(.02,.02,.6),'#b9c6cf',0,.055,.4]]))).rotation.x=.25;kalk(K,.24,'#ffd05a','#17a08e','#ff6f5e');
 const ust=i=>{const x=Math.abs(p[i*3]),y=p[i*3+1],z=p[i*3+2];return y>1.3&&y>(x>.1&&z>-.05||z>.15&&y>1.5?1.42:z<-.05||hyp(x,z)>.17?1.44:1.485)+.5*z},a=[],h=[];for(let i=0;i<ix.length;i+=3){const s=ust(ix[i])+ust(ix[i+1])+ust(ix[i+2])>1;(s?h:a).push(ix[i],ix[i+1],ix[i+2])}ix.set([...a,...h]);
 const sac=mesh([[S(.125,14),'#17100e',0,.13,-.03]]);sac.visible=false;K[5].add(sac);
 const q=new T.BufferGeometry();q.setAttribute('position',g.attributes.position);q.setAttribute('uv',g.attributes.uv);q.setAttribute('normal',g.attributes.normal);q.setIndex(h);const m=new T.Mesh(q,veil(new T.MeshLambertMaterial({map:tx,side:2,color:new T.Color(renk,renk,renk)})));m.position.set(0,-1.535,0);const e=grup(m);e.rotation.x=.47;G.userData.sapka=grup(e);m.castShadow=true;
 G.userData.sap={set visible(v){g.setDrawRange(0,v?ix.length:a.length);sac.visible=!v}}};
const valSus=K=>{const f=valiMesh().userData.L[3].children[2],w=f.children[1];w.rotation.set(0,0,0);w.scale.setScalar(.56);w.traverse(o=>{if(o.isMesh)o.castShadow=true});return elde(K,w,-.02,-.09,.04)};
const melSus=(K,G)=>{const G1='#b98a32',a=[[C(.04,.045,3.3,7),'#4a2f22',0,-.35,0],[S(.09,7),G1,0,1.3,0]];for(let i=0;i<14;i++){const h=i/13*1.8;a.push([B(.05,.36-.022*i,.2),i%2?'#dfe6ea':'#d3dbe1',0,1.25+.42*Math.sin(h)-.3*h*h*.35,.1+i*.125,h*.5])}const w=grup(mesh(a));w.scale.setScalar(.5);K[24].userData.s=1;K[25].userData.s=-1;G.userData.W=[K[24],K[25]];return elde(K,w,-.02,-.09,.04)};
// köpek yürüyüşü: çapraz ayaklar birlikte gider, ısırırken baş ileri atılır
const kopek=o=>(K,J,G)=>{const L=G.userData.L;return(t,w,ani)=>{const y=ani>0?Math.sin(Math.min(1,ani/.3)*PI):0;for(let i=0;i<4;i++){const a=L[i].rotation.x,f=Math.cos(t)*(i==0||i==3?1:-1);K[3+i].rotation.x=a*o.adim-(i<2?y*.35:-y*.3);K[7+i].rotation.x=w*Math.max(0,-f)*(i<2?.75:.6)}
 K[0].position.y=J[1]+w*Math.abs(Math.sin(t))*.012;K[0].rotation.x=w*Math.sin(t*2)*.03-y*.06;K[1].rotation.set(w*Math.sin(t*2+1)*.07+y*.3+Math.sin(t*.13)*.03*(1-w),(1-w)*Math.sin(t*.09)*.18,0);K[2].rotation.y=Math.sin(t*(w?1.4:.9))*o.kuyruk}};
const KUR={efe:()=>rigModel(MDL.efe,3.45,1.4,KEM,insan({},efeSus)),yagmur:()=>rigModel(MDL.yagmur,3.35,1.35,KEM,insan({adim:.6,kalkan:0},yagSus)),dobbie:()=>rigModel(MDL.dobbie,2.75,1.6,KOP,kopek({adim:.62,kuyruk:.25}),1),sofie:()=>rigModel(MDL.sofie,1.85,1.08,KOP,kopek({adim:.62,kuyruk:.5}),1),gustavo:()=>rigModel(MDL.gustavo,3.6,1.15,KEM,insan({kol:.3},gusSus)),vali:()=>rigModel(MDL.vali,1.7,1.35,KEM,insan({adim:.6,kalkan:0},valSus)),melek:()=>rigModel(MDL.melek,1.7,1.5,KEM,insan({adim:.25,kalkan:0,kol:.2},melSus))};
const hsh={};for(const k of HK){hsh[k]=KUR[k]();scene.add(hsh[k])}
// Gustavo: köyün lideri. Hasır şapkalı, bıyıklı, pançolu, palalı
// Gustavo'nun sombrerosu: Burritos de Kadas harf deseni
const SAP=(VERI[129]);
let sapMat=null;
function hatMesh(){if(!sapMat){const x=new T.TextureLoader().load(SAP);x.wrapS=x.wrapT=T.RepeatWrapping;x.anisotropy=4;sapMat=veil(new T.MeshLambertMaterial({map:x,side:2}))}
 const q=new T.LatheGeometry([[.001,.78],[.13,.76],[.22,.66],[.29,.4],[.36,.12],[.46,.03],[.8,0],[1.08,.1],[1.2,.26]].map(a=>new T.Vector2(a[0],a[1])),36),v=q.attributes.position,w=q.attributes.uv;
 for(let i=0;i<v.count;i++){const x=v.getX(i),y=v.getY(i),z=v.getZ(i);if(hyp(x,z)>.41||y>.7)w.setXY(i,.5+x*.42,.5+z*.42);else w.setXY(i,w.getX(i)*2,y*1.1)}
 const g=new T.Group(),m=new T.Mesh(q,sapMat);m.castShadow=true;m.receiveShadow=true;g.add(m,mesh([[new T.TorusGeometry(1.2,.055,6,32),'#17a08e',0,.27,0,PI/2],[C(.345,.375,.12,18),'#f6e3c2',0,.15,0],[C(.35,.38,.04,18),'#d8635a',0,.15,0]]));return g}
function gusMesh(){const g=new T.Group(),L=[],sk='#b9784a',hr='#1d1412',W='#efe2c4';for(const s of [-1,1])L.push(limb([[B(.3,.9,.32),W,0,-.45,0],[B(.32,.2,.46),'#5b3420',0,-.85,.06]],s*.21,.95,0));
 const o=[[B(.86,.95,.5),W,0,1.45,0],[B(.9,.18,.56),'#c5202c',0,1,0],[B(.3,.5,.08),'#c5202c',.34,.72,.24],[B(.24,.2,.24),sk,0,2,0],[S(.36,14),sk,0,2.3,0],[B(.08,.09,.06),'#24130d',-.13,2.36,.33],[B(.08,.09,.06),'#24130d',.13,2.36,.33],[B(.17,.05,.06),hr,-.14,2.45,.33,0,0,-.1],[B(.17,.05,.06),hr,.14,2.45,.33,0,0,.1],[B(.09,.12,.1),'#a5673c',0,2.3,.37],
  [B(.24,.09,.1),hr,-.12,2.19,.37,0,0,.28],[B(.24,.09,.1),hr,.12,2.19,.37,0,0,-.28],[B(.07,.16,.08),hr,-.24,2.1,.34],[B(.07,.16,.08),hr,.24,2.1,.34],[S(.37,10),hr,0,2.33,-.07]];
 ['#17a08e','#ffd05a','#ff6f5e','#ffd05a','#17a08e'].forEach((c,i)=>{for(const s of [-1,1])o.push([B(1.12-.03*i,.17,.07),c,0,1.86-i*.165,s*(.31+.02*i),-s*.08])});for(const s of [-1,1])o.push([B(.5,.1,.62),'#17a08e',s*.4,1.95,0,0,0,-s*.25]);g.add(mesh(o));
 L.push(limb([[B(.23,.75,.25),W,0,-.35,0],[S(.13,7),sk,0,-.76,0],[C(.5,.5,.1,14),'#17a08e',-.14,-.6,.2,0,0,PI/2],[C(.28,.28,.13,12),'#ffd05a',-.15,-.6,.2,0,0,PI/2]],-.58,1.85,0),limb([[B(.23,.75,.25),W,0,-.35,0],[S(.13,7),sk,0,-.76,0],[B(.1,.1,.4),'#5b3420',0,-.76,.2],[B(.05,.2,1.2),'#e4ebee',0,-.72,.95],[B(.055,.3,.5),'#e4ebee',0,-.68,1.5]],.58,1.85,0));
 g.add(...L);g.userData.L=L;const sp=g.userData.sap=hatMesh();sp.position.set(0,2.5,-.02);g.add(sp);g.scale.setScalar(1.22);return g}
MDL.turk={b:(VERI[130]),j:(VERI[131]),s:(VERI[132])};
MDL.mizrak={b:(VERI[133]),j:(VERI[134]),s:(VERI[135])};
MDL.okcu={b:(VERI[136]),j:(VERI[137]),s:(VERI[138])};
MDL.yenice={b:(VERI[139]),j:(VERI[140]),s:(VERI[141])};
MDL.koylu={b:(VERI[142]),j:(VERI[143]),s:(VERI[144])};
MDL.asci={b:(VERI[145]),j:(VERI[146]),s:(VERI[147])};
MDL.suvari={b:(VERI[148]),j:(VERI[149]),s:(VERI[150])};
MDL.iskilic={b:(VERI[151]),j:(VERI[152]),s:(VERI[153])};
MDL.ismizrak={b:(VERI[154]),j:(VERI[155]),s:(VERI[156])};
MDL.isokcu={b:(VERI[157]),j:(VERI[158]),s:(VERI[159])};
MDL.isksuvari={b:(VERI[160]),j:(VERI[161]),s:(VERI[162])};
// Kalabalık askerler: eklemli model tek InstancedMesh olur. Duruşlar bir kez hesaplanıp dokuya yazılır (0-31 yürüyüş, 32-63 vuruş, 64 bekleyiş, 65-72 devrilme, 73-80 bekleyişten savaş duruşuna geçiş), her asker kendi satırını okur
const SR=81,ORDU=[],GK=new T.Frustum(),gm4=new T.Matrix4(),gk=new T.Sphere(new T.Vector3(),5);
// ekranda görünmeyen asker çizilmez (gölgesi için pay bırakılır)
const disari=(x,z)=>{gk.center.set(x,1,z);return !GK.intersectsSphere(gk)};
// uzaktan bakınca kullanılan sade ağ: kısa ve düz kenarlar kapatılır, nokta verisi ortak kalır; desen dikişleri ancak iki yanda da karşılığı varsa kapanır
function sade(P,X,hedef){const n=P.length/3,id=new Map(),g=new Int32Array(n);for(let i=0;i<n;i++){const q=P.slice(i*3,i*3+3).map(v=>Math.round(v*2e3)).join();if(!id.has(q))id.set(q,i);g[i]=id.get(q)}
 let F=[];for(let i=0;i<X.length;i+=3)F.push([X[i],X[i+1],X[i+2]]);
 const nr=(a,b,c)=>{const ux=P[b*3]-P[a*3],uy=P[b*3+1]-P[a*3+1],uz=P[b*3+2]-P[a*3+2],vx=P[c*3]-P[a*3],vy=P[c*3+1]-P[a*3+1],vz=P[c*3+2]-P[a*3+2];return[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx]};
 for(let tur=0;tur<40&&F.length>hedef;tur++){const A=new Map(),E=new Map();F.forEach((f,i)=>{for(let j=0;j<3;j++){const a=g[f[j]],b=g[f[(j+1)%3]];if(!A.has(a))A.set(a,[]);A.get(a).push(i);const k=a<b?a+','+b:b+','+a;E.set(k,(E.get(k)||0)+1)}});
  const acik=new Set();for(const [k,c] of E)if(c==1)for(const v of k.split(','))acik.add(+v);
  const aday=[];for(const k of E.keys()){const [p,q]=k.split(',').map(Number);for(const [u,v] of [[p,q],[q,p]]){if(acik.has(u))continue;const dx=P[v*3]-P[u*3],dy=P[v*3+1]-P[u*3+1],dz=P[v*3+2]-P[u*3+2];let c=0;for(const i of A.get(u)){const N=nr(...F[i]),l=Math.hypot(...N)||1e-9;c=Math.max(c,Math.abs(N[0]*dx+N[1]*dy+N[2]*dz)/l)}aday.push([c+.06*Math.hypot(dx,dy,dz),u,v])}}
  aday.sort((a,b)=>a[0]-b[0]);const don=new Set(),M=new Map();let kalan=F.length,s=0;
  for(const [,u,v] of aday){if(kalan<=hedef||s>aday.length*.06)break;const T0=A.get(u);if(don.has(u)||don.has(v)||T0.some(i=>F[i].some(w=>don.has(g[w]))))continue;
   const es=new Map();for(const i of T0){const f=F[i],a=f.find(w=>g[w]==u),b=f.find(w=>g[w]==v);if(b!=null)es.set(a,b)}
   let ok=true;for(const i of T0){const f=F[i],a=f.find(w=>g[w]==u);if(!es.has(a)){ok=false;break}if(f.some(w=>g[w]==v))continue;const N=nr(...f),Y=nr(...f.map(w=>w==a?es.get(a):w));if(N[0]*Y[0]+N[1]*Y[1]+N[2]*Y[2]<.3*Math.hypot(...N)*Math.hypot(...Y)){ok=false;break}}
   if(!ok)continue;for(const [a,b] of es)M.set(a,b);for(const i of T0){for(const w of F[i])don.add(g[w]);if(F[i].some(w=>g[w]==v))kalan--}s++}
  if(!s)break;F=F.map(f=>f.map(w=>M.has(w)?M.get(w):w)).filter(f=>g[f[0]]!=g[f[1]]&&g[f[1]]!=g[f[2]]&&g[f[0]]!=g[f[2]])}
 return F.flat()}
function kalabalik(d,boy,renk,o,sus,N,kem0=KEM,kur=insan(o,(K,...a)=>{o.K=K;return sus(K,...a)})){const G=rigModel(d,boy,1,kem0,kur),sk=G.children[0],B0=sk.skeleton.bones,L=G.userData.L,g=sk.geometry,n=g.attributes.position.count;let k=B0.length;
 // silahlar, bağlı oldukları kemiğe tam ağırlıkla ağa katılır; uv.x=2 dokusuz demek
 const P=[...g.attributes.position.array],Nr=[...g.attributes.normal.array].map(v=>v/127),V=[...g.attributes.uv.array].map(v=>v/65535),I=[...g.attributes.skinIndex.array],Wt=[...g.attributes.skinWeight.array].map(v=>v/255),X=[...g.index.array],R0=Array(n*3).fill(renk),s0=G.scale.x,v3=new T.Vector3(),nm=new T.Matrix3();
 for(let i=0;i<n;i++){const o=[0,1,2,3].map(j=>[Wt[i*4+j],I[i*4+j]]).sort((x,y)=>y[0]-x[0]);o.forEach(([w,b],j)=>{Wt[i*4+j]=w;I[i*4+j]=b})}
 const X1=[...new Uint16Array(Uint8Array.from(atob(d.s),c=>c.charCodeAt(0)).buffer)],nx=X.length;
 G.scale.setScalar(1);G.updateMatrixWorld(true);const BB=[...B0],inv=[...sk.skeleton.boneInverses];// kendi başına dönen silahlar (userData.don) ek eklem sayılır
 B0.forEach((b,bi0)=>{for(const c of b.children)if(!c.isBone){let bi=bi0;if(c.userData.don){bi=BB.length;BB.push(c);inv.push(new T.Matrix4().copy(c.matrixWorld).invert())}c.traverse(m=>{if(!m.isMesh)return;const q=m.geometry,p=q.attributes.position,qn=q.attributes.normal,qc=q.attributes.color;nm.getNormalMatrix(m.matrixWorld);for(let i=0;i<p.count;i++){X.push(P.length/3);v3.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);P.push(v3.x,v3.y,v3.z);v3.fromBufferAttribute(qn,i).applyMatrix3(nm).normalize();Nr.push(v3.x,v3.y,v3.z);V.push(2,0);I.push(bi,0,0,0);Wt.push(1,0,0,0);R0.push(qc.getX(i),qc.getY(i),qc.getZ(i))}})}});k=BB.length;
  if(o.sap){const bi=BB.indexOf(o.K.sap),D=new Map(),us=i=>(I[i*4]==5||I[i*4]==4)&&o.sap(P[i*3],P[i*3+1],P[i*3+2])?1:0,kop=i=>{if(!D.has(i)){D.set(i,P.length/3);for(let j=0;j<3;j++){P.push(P[i*3+j]);Nr.push(Nr[i*3+j]);R0.push(R0[i*3+j])}V.push(V[i*2],V[i*2+1]);I.push(bi,0,0,0);Wt.push(1,0,0,0)}return D.get(i)};for(const [A,m] of [[X,nx],[X1,X1.length]])for(let i=0;i<m;i+=3)if(us(A[i])+us(A[i+1])+us(A[i+2])>(A==X?1:0))for(let j=0;j<3;j++)A[i+j]=kop(A[i+j])}
 const tb=new Float32Array(k*3*SR*4),m4=new T.Matrix4(),olcu=boy/1.7,al=()=>BB.map(b=>[b.position.clone(),b.quaternion.clone(),b.scale.clone()]);let D0,D1;
 const poz=r=>{if(o.dans)return o.dans(o.K,r);const w=r<32?1:0,t=w?r/32*PI*2:0,at=r>=32&&r<64,v=at?(r-32)/31*2-1:0,f=r>64&&r<73?(r-65)/7:0,q=Math.sin(t)*.7*w;L[0].rotation.x=q;L[1].rotation.x=-q;L[2].rotation.x=-q*.7;L[3].rotation.x=q*.7+(v<0?v*2.1:v*.35);G.userData.rig(t,w,v,at);if(o.poz){G.updateMatrixWorld(true);o.poz(o.K,w,v,at&&!f,t,G)}
  if(f&&kem0==KEM){B0[13].rotation.set(-1.3*f,0,.36-1.2*f);B0[9].rotation.set(-.7*f,0,-.36+1.1*f);B0[10].rotation.x=-.5*f;B0[20].rotation.x=.5*f;B0[21].rotation.x=.7*f;B0[16].rotation.x=-.3*f;B0[5].rotation.x=-.4*f}};
 for(let r=0;r<SR;r++){if(r<73||o.dans)poz(r);else{if(!D0){poz(64);D0=al();poz(48);D1=al()}const q=(r-73)/7;BB.forEach((b,i)=>{b.position.lerpVectors(D0[i][0],D1[i][0],q);b.quaternion.copy(D0[i][1]).slerp(D1[i][1],q);b.scale.lerpVectors(D0[i][2],D1[i][2],q)})}
  G.updateMatrixWorld(true);for(let b=0;b<k;b++){const e=m4.multiplyMatrices(BB[b].matrixWorld,inv[b]).elements,z=(r*k+b)*12;for(let y=0;y<3;y++)for(let x=0;x<4;x++)tb[z+y*4+x]=e[x*4+y]*olcu}}
 const bt=new T.DataTexture(tb,k*3,SR,T.RGBAFormat,T.FloatType);bt.minFilter=bt.magFilter=T.NearestFilter;bt.generateMipmaps=false;bt.needsUpdate=true;
 const a=new T.BufferGeometry(),F=(x,c)=>new T.Float32BufferAttribute(x,c);a.setAttribute('position',F(P,3));a.setAttribute('normal',F(Nr,3));a.setAttribute('uv',F(V,2));a.setAttribute('color',F(R0,3));a.setAttribute('bI',F(I,4));a.setAttribute('bW',F(Wt,4));for(const v of sade(P,X.slice(nx),110))X1.push(v);a.setIndex(X);const az=new T.BufferGeometry();const sat=new T.InstancedBufferAttribute(new Float32Array(N),1);sat.setUsage(T.DynamicDrawUsage);a.setAttribute('sat',sat);for(const q in a.attributes)az.setAttribute(q,a.attributes[q]);{const b=new Float32Array(Wt.length);for(let i=0;i<b.length;i+=4)b[i]=1;az.setAttribute('bW',new T.BufferAttribute(b,4))}az.setIndex(X1);
 const kem=(s,yer)=>{s.uniforms.uB={value:bt};s.uniforms.uK={value:k*3};s.vertexShader='uniform sampler2D uB;uniform float uK;attribute vec4 bI;attribute vec4 bW;attribute float sat;\nvec4 kT(float b,float c){return texture2D(uB,vec2((b*3.+c+.5)/uK,(sat+.5)/'+SR+'.));}\nvec4 kR(float c){vec4 a=kT(bI.x,c);if(bW.y>0.)a=(a*bW.x+kT(bI.y,c)*bW.y)/(bW.x+bW.y);return a;}\n'+s.vertexShader.replace(yer,'vec4 k0=kR(0.),k1=kR(1.),k2=kR(2.);\n'+yer).replace('#include <begin_vertex>','vec4 kp=vec4(position,1.);vec3 transformed=vec3(dot(k0,kp),dot(k1,kp),dot(k2,kp));')};
 const mt=veil(new T.MeshLambertMaterial({map:sk.material.map,vertexColors:true,side:2})),ob=mt.onBeforeCompile;mt.onBeforeCompile=s=>{ob(s);kem(s,'#include <beginnormal_vertex>');s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nobjectNormal=normalize(vec3(dot(k0.xyz,normal),dot(k1.xyz,normal),dot(k2.xyz,normal)));');s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','vec4 kt=vUv.x>1.5?vec4(1.):texture2D(map,vUv);diffuseColor*=mapTexelToLinear(kt);')};
 const m=new T.InstancedMesh(a,mt,N),dm=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:2});dm.onBeforeCompile=s=>kem(s,'#include <begin_vertex>');m.customDepthMaterial=dm;m.frustumCulled=false;m.castShadow=m.receiveShadow=true;for(let i=0;i<N;i++)m.setColorAt(i,col.set('#fff'));m.count=0;m.userData.sat=sat;m.userData.ag=[a,az];ORDU.push(m);scene.add(m);return[m,null,null,null,null]}
// hangi satır: vuruyorsa ya da düşman karşısındaysa vuruş, yürüyorsa adım, yoksa bekleyiş
const satir=(M,i,r)=>{const s=M[0].userData.sat;if(s){s.array[i]=r;s.needsUpdate=true}};
// el yerleştirme: omuz s (13 sağ, 9 sol), bilek (x,y,z) noktasına gelir, dirsek aşağı ve dışa bükülür
const wp=o=>new T.Vector3().setFromMatrixPosition(o.matrixWorld),uv3=(x,y,z)=>new T.Vector3(x,y,z);
function nisan(b,cocuk,yon){const pq=new T.Quaternion();b.parent.getWorldQuaternion(pq);b.quaternion.copy(pq.invert()).multiply(new T.Quaternion().setFromUnitVectors(cocuk.position.clone().normalize(),yon.normalize()));b.updateMatrixWorld(true)}
function elKoy(K,s,x,y,z){const o=wp(K[s]),h=uv3(x,y,z).sub(o),a=K[s+1].position.length(),b=K[s+2].position.length(),d=Math.min(h.length(),(a+b)*.995);h.normalize();const u=cl((a*a-b*b+d*d)/(2*d),-a,a),p=uv3(s==13?-.7:.7,-1,-.25);p.addScaledVector(h,-p.dot(h)).normalize();const e=h.clone().multiplyScalar(u).addScaledVector(p,Math.sqrt(Math.max(0,a*a-u*u)));nisan(K[s],K[s+1],e.clone());nisan(K[s+1],K[s+2],h.multiplyScalar(d).sub(e))}
const yon=(g,x,y=0,z=0)=>{const pq=new T.Quaternion();g.parent.getWorldQuaternion(pq);g.quaternion.copy(pq.invert()).multiply(new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ')))};
const DM='#e4ebee',AL='#ffd05a',KH='#6b3d1e';
// kısa kalkan ve kılıçlar
const kalkan=(K,r,a,b,c)=>{const ks=grup(mesh([[C(r,r,.03,14),a,0,0,0,0,0,PI/2],[C(r*.86,r*.86,.045,14),b,.004,0,0,0,0,PI/2],[S(r*.25,6),c,.02,0,0]]));ks.position.set(.215,-.1,.035);ks.rotation.z=PI/4;K[10].add(ks)};
const kilic=(K,p)=>{elde(K,grup(mesh(p))).rotation.x=.25};
const PALA=[[C(.018,.018,.17,6),'#4a2a18',0,0,0,PI/2],[B(.05,.17,.035),AL,0,0,.095],[B(.02,.075,.34),'#eef5f7',0,.0,.28],[B(.02,.085,.3),'#eef5f7',0,.045,.56,-.3],[new T.ConeGeometry(.045,.14,4),'#eef5f7',0,.115,.75,PI/2-.45]];
const don=(b,g,x=-.02,y=-.075,z=.03)=>{g.position.set(x,y,z);g.userData.don=1;b.add(g);return g};
const tufek=()=>grup(mesh([[B(.05,.065,.62),KH,0,0,.12],[B(.05,.13,.22),KH,0,-.045,-.27],[B(.032,.032,.95),'#59636d',0,.045,.36],[B(.056,.05,.04),AL,0,.03,.42],[B(.056,.05,.08),AL,0,.05,-.1]]));
const turkSus=K=>{kilic(K,PALA);kalkan(K,.27,AL,'#23385f',AL)},
 koyluSus=K=>{kilic(K,[[C(.018,.018,.17,6),'#4a2a18',0,0,0,PI/2],[B(.022,.085,.4),DM,0,.01,.3],[B(.022,.12,.2),DM,0,.02,.56]]);kalkan(K,.24,AL,'#17a08e','#e8503a')},
 asciSus=K=>kilic(K,[[C(.022,.022,.2,6),'#24130d',0,0,0,PI/2],[B(.022,.2,.36),'#eef5f7',0,-.03,.29]]),
 iskSus=K=>{kilic(K,[[C(.018,.018,.17,6),'#2b1038',0,0,0,PI/2],[B(.05,.2,.04),'#8a7a4a',0,0,.095],[B(.02,.09,.58),'#cfd8dd',0,0,.4],[new T.ConeGeometry(.062,.16,4),'#cfd8dd',0,0,.76,PI/2]]);kalkan(K,.26,'#59536a','#4a1d63','#cfd8dd')};
// mızrak: beklerken dik, savaşta ileri uzanıp dürter
const mizrakSus=(uz,geri,flama,kal)=>K=>{K.sil=don(K[15],grup(mesh([[C(.02,.02,uz+geri,6),KH,0,0,(uz-geri)/2,PI/2],[new T.ConeGeometry(.055,.26,6),DM,0,0,uz+.12,PI/2],...(flama?[[C(.04,.04,.05,8),AL,0,0,uz-.04,PI/2],[B(.02,.2,.28),flama,0,-.1,uz-.24]]:[])])));kalkan(K,...kal)};
const mizrakPoz=(K,w,v,on,t)=>{if(on){elKoy(K,13,-.2,.98+.05*Math.max(0,-v),.02+(v<0?.16*v:.4*v)+.08);K[15].rotation.set(0,0,0);K[15].updateMatrixWorld(true);yon(K.sil,.02)}else{elKoy(K,13,-.33,1.0+w*Math.sin(t*2)*.012,.2+w*Math.sin(t)*.03);yon(K.sil,-PI/2+.06+w*.06)}};
// yay: sol elde; savaşta sağ el kirişi çeker, ok bırakılınca kaybolur
const yaySus=(renk,uc)=>K=>{const a=[];for(let i=0;i<8;i++){const h=(i-3.5)/3.5,y=h*.46,z=-.2*h*h;a.push([B(.042,.17,.045),Math.abs(h)<.2?AL:renk,0,y,z,-h*.75])}a.push([B(.012,.96,.012),'#f4ead2',0,0,-.21]);K.yay=don(K[11],grup(mesh(a)),.02,-.075,.03);K.ok=don(K[15],grup(mesh([[C(.009,.009,.62,5),KH,0,0,.3,PI/2],[new T.ConeGeometry(.025,.07,5),DM,0,0,.64,PI/2],[B(.004,.05,.09),uc,0,0,.04]])))};
const yayPoz=(K,w,v,on,t)=>{const cek=v<0?-v:v>0?Math.max(0,1-(1-v)*1.6):0;if(on){K[2].rotation.y=-.35;K[5].rotation.y=.3;K[2].updateMatrixWorld(true);elKoy(K,9,.05,1.24,.5);elKoy(K,13,-.05-.05*cek,1.25,.3-.24*cek);yon(K.yay,0,0,.55);yon(K.ok,0,.06)}else yon(K.yay,.75+w*Math.sin(t)*.12,.2,0);K.ok.scale.setScalar(on&&v<=0?1:.001)};
// tüfek: yürürken göğüste çapraz, savaşta omuzda nişan; ateş edince geri teper
const tufSus=K=>{K.tuf=don(K[15],tufek())};
const tufPoz=(K,w,v,on,t)=>{const g=Math.max(0,v);if(on){K[2].rotation.y=-.25;K[5].rotation.y=.2;K[2].updateMatrixWorld(true);elKoy(K,13,-.1,1.17+.02*g,.14-.07*g);elKoy(K,9,.0,1.2+.05*g,.42-.07*g);yon(K.tuf,-.02-.16*g)}else{const s=w*Math.sin(t*2)*.012;elKoy(K,13,-.16,.93+s,.2);elKoy(K,9,.13,1.08+s,.25);yon(K.tuf,-.62,1.2)}};
const cekSus=K=>{kilic(K,PALA);const g=tufek();g.position.set(0,.06,-.2);g.rotation.set(-PI/2+.0,.0,0);const q=grup(g);q.rotation.z=.55;K[2].add(q)};
// atlı: 0 gövde, 1 binici, 2 silah kolu, 3 boyun, 4 kuyruk, 5-8 üst bacak, 9-12 alt bacak
const KAT=[-1,0,1,0,0,0,0,0,0,5,6,7,8];
const atli=(kargi,uc,flama)=>(K,J,G)=>{K.sil=don(K[2],grup(mesh([[C(.02,.02,1.75,6),kargi,0,0,.5,PI/2],[new T.ConeGeometry(.05,.24,6),uc,0,0,1.48,PI/2],...(flama?[[B(.018,.13,.24),flama,0,-.08,1.18]]:[])])),-.04,-.26,.14);
 return(t,w,v,on)=>{const g=Math.max(0,v);for(let i=0;i<4;i++){const f=t+[0,.7,PI+.2,PI+.9][i];K[5+i].rotation.x=w*Math.sin(f)*(i<2?.6:.5);K[9+i].rotation.x=w*Math.max(0,-Math.cos(f))*(i<2?1:.6)}
  K[0].rotation.x=w*Math.sin(t+.6)*.06-(v<0?-v*-.04:g*-.03);K[3].rotation.x=w*Math.sin(t+1.5)*.1+(on?.08:0)+g*.1;K[4].rotation.set(w*.5,0,Math.sin(t*.5)*.1);K[1].rotation.x=w*.12+(on?.08:0)+v*.16;K[1].rotation.y=v*.15;K[2].rotation.x=v<0?-v*.35:-g*.35;K[2].updateMatrixWorld(true);K[0].updateMatrixWorld(true);yon(K.sil,on?.06:-.32)}};
{const yeni=(e,t,ad,boy,renk,o,sus,N,...z)=>{for(const m of inst[e][t])if(m)scene.remove(m);inst[e][t]=kalabalik(MDL[ad],boy,renk,o,sus,N,...z)};
 yeni(0,'turk','turk',2.85,1.35,{},turkSus,230);
 yeni(0,'spear','mizrak',3,1.4,{poz:mizrakPoz},mizrakSus(2.05,.85,'#c5202c',[.27,'#c5202c','#fffaf0',AL]),230);
 yeni(0,'turkok','okcu',2.75,1.35,{poz:yayPoz},yaySus('#8a4b22','#ffffff'),230);
 yeni(0,'yenice','yenice',3,1.35,{poz:tufPoz},tufSus,230);yeni(0,'yenicek','yenice',3,1.35,{kalkan:0},cekSus,230);
 yeni(0,'koylu','koylu',2.8,1.3,{},koyluSus,230);yeni(0,'asci','asci',2.85,1.25,{kalkan:0},asciSus,200);
 yeni(1,'iskelet','iskilic',2.85,1.3,{},iskSus,260);yeni(1,'spear','ismizrak',3.1,1.3,{poz:mizrakPoz},mizrakSus(1.15,.6,0,[.26,'#59536a','#4a1d63','#cfd8dd']),260);yeni(1,'archer','isokcu',2.8,1.3,{poz:yayPoz},yaySus('#4a2f22','#7a3fa0'),260);
 yeni(0,'cav','suvari',3.8,1.35,{hedef:800},0,230,KAT,atli(KH,DM,'#c5202c'));yeni(1,'cav','isksuvari',3.8,1.25,{hedef:800},0,260,KAT,atli('#3a2622','#cfd8dd'));
 // iskelet trol: insanın iki katı boyunda, çivili topuz taşır
 inst[1].trol=[];PVT.trol=PV('turk');yeni(1,'trol','iskilic',6,1.12,{kalkan:0},K=>{const a=[[C(.03,.045,.62,7),'#4a2f22',0,0,.22,PI/2],[C(.13,.07,.42,8),'#59536a',0,0,.66,PI/2],[S(.13,8),'#59536a',0,0,.87]];for(let i=0;i<10;i++){const h=i*1.26,z=.55+(i%3)*.13;a.push([new T.ConeGeometry(.032,.13,5),'#e6dcc4',Math.cos(h)*.15,Math.sin(h)*.15,z,0,0,h-PI/2])}kilic(K,a);const om=mesh([[S(.13,8),'#59536a',0,.02,0],[new T.ConeGeometry(.04,.2,5),'#e6dcc4',0,.17,0]]);K[13].add(om);const o2=om.clone();K[9].add(o2);const bz=[];for(const s of [-1,1])bz.push([new T.ConeGeometry(.045,.24,6),'#e6dcc4',s*.13,.2,.02,0,0,-s*.7]);K[5].add(mesh(bz))},24);}
const gusM=KUR.gustavo();gusM.visible=false;scene.add(gusM);hsh.gustavo=gusM;NM.gustavo='Gustavo';let gus=null,gusT=0,hatT=null;const hatM=gusM.userData.sapka;hatM.scale.setScalar(2.7);hatM.visible=false;scene.add(hatM);
// Şahin Pala: pala 15 adım gider, eline döner; giderken ve dönerken birer kez vurur, büyük düşmana iki kat
const PALS=1.3;let palaT=null;const palaM=new T.Group();{const m=hsh.efe.userData.pala.children[0].clone();m.position.z=-.38;palaM.add(m)}palaM.scale.setScalar(4);palaM.visible=false;scene.add(palaM);
function palaTick(dt){const h=palaT;if(!h)return;const u=h.u;h.t+=dt;if(u.hp<=0){palaT=null;return}if(h.t<0){h.x=h.ox=u.x;h.z=h.oz=u.z;return}if(h.t>=PALS){palaT=null;eDalga(u.x,u.z,.2,.4);flash(u.x,u.z,1,0xffd070);snd(1300,.12,.05,'triangle',1900);return}if(h.t>PALS/2&&!h.b){h.b=1;h.s.clear()}
 const d=15*Math.sin(PI*h.t/PALS),c=h.b?Math.min(1,dt*7):1;h.ox+=(u.x-h.ox)*c;h.oz+=(u.z-h.oz)*c;h.x=h.ox+h.dx*d;h.z=h.oz+h.dz*d;const w=time*24;for(let i=0;i<2;i++)pt(h.x+Math.sin(w+i*PI)*1.6,1.95,h.z+Math.cos(w+i*PI)*1.6,(R()-.5)*.6,.2,(R()-.5)*.6,.34,.8,.1,i?0xffb030:0xffdc80,.6,.9);
 for(const f of hedef(h.x,h.z,2.4))if(!h.s.has(f)){h.s.add(f);const g=isB(f);hurt(f,60*pw()*h.sg*(u.buff>0?1.5:1)*(g?2:1),u);eKiv(f.x,1.5,f.z,g?16:7,0xffd070,g?9:6);if(g)flash(f.x,f.z,1.6,0xffc050)}}
function hatTick(dt){const h=hatT;if(!h)return;h.t+=dt;if(h.t>=1.5||!gus){hatT=null;return}if(h.t>.75&&!h.b){h.b=1;h.s.clear()}const d=16*Math.sin(PI*h.t/1.5);if(!h.b){h.ox=gus.x;h.oz=gus.z}else{h.ox+=(gus.x-h.ox)*Math.min(1,dt*6);h.oz+=(gus.z-h.oz)*Math.min(1,dt*6)}h.x=h.ox+h.dx*d;h.z=h.oz+h.dz*d;if(R()<dt*40)pt(h.x,2,h.z,R()-.5,.6,R()-.5,.5,.9,.1,[0xd8635a,0x17a08e,0xf6e3c2][R()*3|0],.9,.5);for(const f of hedef(h.x,h.z,3.2))if(!h.s.has(f)){h.s.add(f);hurt(f,(f.b?60:150)*pw()*(h.sg||1),gus);if(!f.b&&!isB(f)&&f.hp>0)frz(f,.8)}}
function gusSpawn(x,z){squad(0,'gustavo',x,z,1);gus=U[U.length-1];gusT=0;gus.key='gustavo';gus.sq=0;gus.fa=null;gus.r=.7;gus.gx=gus.x;gus.gz=gus.z;hero.gustavo=gus;ring(gus.x,gus.z,4,0xffb52e)}
const valiM=KUR.vali();valiM.visible=false;scene.add(valiM);
// Korku Meleği: kukuletalı, yırtık kanatlı, tırpanlı
function melekMesh(){const g=new T.Group(),L=[],W=[],D='#24123a',P='#3d2258',G='#b98a32',BN='#e6dcc4',o=[];
 o.push([new T.LatheGeometry([[.98,.12],[.86,.4],[.6,1],[.4,1.6],[.46,1.98],[.34,2.2],[.1,2.3]].map(a=>new T.Vector2(...a)),18),D,0,0,0],[new T.LatheGeometry([[.47,1.62],[.49,1.7],[.47,1.78]].map(a=>new T.Vector2(...a)),18),G,0,0,0]);
 for(let i=0;i<18;i++){const a=i/18*PI*2;o.push([new T.ConeGeometry(.17,.5+.3*(i%3),4),i%2?D:P,Math.sin(a)*.9,.02-.06*(i%3),Math.cos(a)*.9,PI,0,0])}
 for(let i=0;i<4;i++)for(const s of [-1,1])o.push([B(.27-.03*i,.05,.06),BN,s*.17,2.1-i*.11,.4-.02*i,0,s*.35,-s*.2]);o.push([B(.07,.5,.07),BN,0,1.95,.43],[B(.24,1.2,.05),P,0,1.05,.66,-.24],[S(.11,8),'#a35bff',0,1.7,.47]);
 for(const s of [-1,1])o.push([S(.24,9),P,s*.46,2.16,0],[new T.ConeGeometry(.1,.42,6),G,s*.56,2.4,0,0,0,-s*.5]);
 o.push([S(.27,12),BN,0,2.6,.06],[B(.26,.16,.2),BN,0,2.42,.16],[B(.1,.12,.06),'#120716',-.1,2.63,.31],[B(.1,.12,.06),'#120716',.1,2.63,.31],[B(.05,.07,.05),'#120716',0,2.53,.33],...[-.08,0,.08].map(x=>[B(.02,.1,.03),'#5a4a4a',x,2.41,.265]),
  [new T.SphereGeometry(.41,16,10,0,PI*2,0,PI*.56),D,0,2.62,-.05,-.45],[new T.ConeGeometry(.3,.6,10),D,0,2.86,-.3,-1.1],[new T.TorusGeometry(.33,.06,7,20),P,0,2.62,.13,-.12]);
 o.push([new T.TorusGeometry(.5,.035,6,28,PI*1.75),G,0,3.32,-.12,PI/2-.25,0,.4]);for(let i=0;i<7;i++){const a=.5+i*.85;o.push([new T.ConeGeometry(.045,.26,5),G,Math.sin(a)*.5,3.42,-.12+Math.cos(a)*.5])}
 g.add(mesh(o));for(const s of [-1,1]){const e=new T.Mesh(S(.045,8),new T.MeshBasicMaterial({color:0xc77dff}));e.position.set(s*.1,2.63,.34);g.add(e)}
 for(const s of [-1,1]){const w=new T.Group(),q=[],at=k=>[s*(.1+2.1*k),.15+1.15*Math.sin(k*2.3),-.15*k];for(let i=0;i<7;i++){const a=at(i/7),b=at((i+1)/7),d=hyp(b[0]-a[0],b[1]-a[1]);q.push([C(.05,.06,d+.05,6),BN,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,0,0,-Math.atan2(b[0]-a[0],b[1]-a[1])])}
  for(let r=0;r<2;r++)for(let i=0;i<11;i++){const k=.06+i/10*.94,a=at(k),l=(r?.75:1.25+.75*Math.sin(k*2.6))*(i%4==2?.72:1),z=s*(.1+.75*k*k),c=r?(i%2?'#5b3380':P):(i%2?D:'#2f1948');q.push([B(.23,l,.035),c,a[0]+Math.sin(z)*l/2,a[1]-Math.cos(z)*l/2,a[2]-.03+r*.05,0,0,z],[new T.ConeGeometry(.115,.3,4),c,a[0]+Math.sin(z)*(l+.12),a[1]-Math.cos(z)*(l+.12),a[2]-.03+r*.05,0,0,z+PI])}
  w.add(mesh(q));w.position.set(s*.2,2,-.34);w.userData.s=s;g.add(w);W.push(w)}
 for(const s of [-1,1]){const l=new T.Group();g.add(l);L.push(l)}
 for(const s of [-1,1]){const a=[[C(.1,.19,.75,9),D,0,-.36,.04,-.12],[S(.09,7),BN,0,-.8,.1],[B(.04,.2,.04),BN,-.05,-.9,.13],[B(.04,.2,.04),BN,.05,-.9,.13]];if(s>0){a.push([C(.04,.045,3.3,7),'#4a2f22',0,-.35,.22],[S(.09,7),G,0,1.3,.22]);for(let i=0;i<9;i++){const h=i/8*1.7;a.push([B(.05,.34-.032*i,.3),i%2?'#dfe6ea':'#c6d0d8',0,1.25+.42*Math.sin(h)-.3*h*h*.35,.35+i*.19,h*.55])}}L.push(limb(a,s*.52,2.1,.04))}
 g.userData.L=L;g.userData.W=W;return g}
const melekM=KUR.melek();melekM.visible=false;scene.add(melekM);
// Vali'nin boyu kahraman boyunun katıdır, en fazla 3
const tall=m=>{if(m.userData.boy)return m.userData.boy;m.updateMatrixWorld(true);const b=new T.Box3().setFromObject(m);return b.max.y-b.min.y},HERO=Math.min(tall(hsh.efe),tall(hsh.yagmur)),VALI=tall(valiM);let valiK=2;
const MELEK=1.75;melekM.scale.setScalar(HERO*MELEK/1.7);
function valiSize(k){valiK=Math.min(3,k);valiM.scale.setScalar(HERO*valiK/VALI)}valiSize(2);
// ---------- ses
let ac=null;const snd=(f,d=.12,v=.05,t='triangle',to=f*.6)=>{if(!ac||!sound||skSus)return;
 if(t=='sawtooth'||t=='square'){if(f<=170){sfx('guc',null,0,Math.min(.75,v*5));if(d>=1.3)sfx('boru',null,0,.3);return}sfx('esinti',null,0,Math.min(.5,v*5));v*=.35;t='triangle'}
 const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;o.type=t;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(Math.max(30,to),n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(AU?AU.fxG:ac.destination);o.start();o.stop(n+d)};
// ---------- ses: hepsi burada üretilir, dışarıdan kayıt yok
let music=true,AU=null,vox=0;
function mkAudio(c){const sr=c.sampleRate,out=c.createDynamicsCompressor(),fxG=c.createGain(),muG=c.createGain(),wet=c.createGain(),cv=c.createConvolver();
 out.threshold.value=-14;out.ratio.value=5;out.connect(c.destination);fxG.gain.value=.8;muG.gain.value=.6;wet.gain.value=.3;fxG.connect(out);muG.connect(out);const vozG=c.createGain();vozG.gain.value=sesV;vozG.connect(c.destination);
 const buf=(s,f)=>{const n=Math.floor(s*sr),b=c.createBuffer(1,n,sr),d=b.getChannelData(0);f(d,n);let m=0;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(d[i]));if(m>0)for(let i=0;i<n;i++)d[i]*=.9/m*Math.min(1,(n-i)/200);return b},W=()=>Math.random()*2-1;
 {const n=Math.floor(1.3*sr),b=c.createBuffer(2,n,sr);for(let h=0;h<2;h++){const d=b.getChannelData(h);let y=0;for(let i=0;i<n;i++){y+=(W()-y)*.35;d[i]=y*Math.pow(1-i/n,3.2)}}cv.buffer=b;cv.connect(wet);wet.connect(out);muG.connect(cv)}
 // yardımcılar: süzülmüş gürültü ve çınlama
 const nz=(d,at,len,f0,f1,a,q=0)=>{let l=0,h=0;const s=at*sr|0,n=len*sr|0;for(let i=0;i<n&&s+i<d.length;i++){const k=i/n,g=Math.min(.95,2*Math.PI*(f0+(f1-f0)*k)/sr);l+=(W()-l)*g;h+=(l-h)*g*q;d[s+i]+=(l-h)*a*Math.pow(1-k,2)*Math.min(1,i/60)}},
  rg=(d,at,fs,dc,a)=>{const s=at*sr|0;fs.forEach((f,j)=>{const p=Math.random()*6.3;for(let i=0;s+i<d.length;i++){const e=Math.exp(-i/sr*dc*(1+j*.35));if(e<.001)break;d[s+i]+=Math.sin(6.2832*f*i/sr+p)*e*a/(1+j*.45)}})},
  kick=(d,at,f0,f1,dc,a)=>{const s=at*sr|0;let p=0;for(let i=0;s+i<d.length;i++){const k=i/sr;p+=6.2832*(f1+(f0-f1)*Math.exp(-k*28))/sr;d[s+i]+=Math.sin(p)*Math.exp(-k*dc)*a}};
 const MK={
  kilic:()=>buf(.75,d=>{const f=1500+R()*900;nz(d,0,.02,9000,5000,1.1);rg(d,0,[f,f*1.48,f*2.09,f*2.76,f*3.51],9,.42);nz(d,.008,.12,7000,3000,.2,.4)}),
  savur:()=>buf(.26,d=>{const n=d.length;let l=0,h=0;for(let i=0;i<n;i++){const k=i/n,e=Math.sin(k*PI)**2,g=.05+.17*e;l+=(W()-l)*g;h+=(l-h)*g*.5;d[i]=(l-h)*e}}),
  et:()=>buf(.24,d=>{kick(d,0,150+R()*30,58,24,.9);nz(d,0,.07,1500,400,1.3)}),
  kemik:()=>buf(.2,d=>{const f=620+R()*420;rg(d,0,[f,f*1.72,f*2.63],48,.7);rg(d,.02+R()*.02,[f*1.3,f*2.2],60,.4);nz(d,0,.025,5000,2000,.6)}),
  dokul:()=>buf(.75,d=>{let at=0;for(let i=0;i<9;i++){const f=480+R()*900;rg(d,at,[f,f*1.7,f*2.5],50,.7*(1-i*.08));nz(d,at,.015,4500,2000,.35);at+=.03+R()*.075}kick(d,.05,110,50,20,.5)}),
  yay:()=>buf(.34,d=>{const f=135+R()*30;rg(d,0,[f,f*2.02,f*3.1],22,.5);nz(d,0,.02,4000,1500,.5);nz(d,.03,.24,5200,2200,.45,.6)}),
  ok:()=>buf(.2,d=>{kick(d,0,240,95,34,.8);nz(d,0,.03,3200,900,1);rg(d,.004,[410,690],55,.3)}),
  tufek:()=>buf(1.1,d=>{nz(d,0,.05,16000,6000,2.2);nz(d,.004,.32,4200,300,1.7);kick(d,0,170,42,11,1.1);nz(d,.12,.95,900,180,.75)}),
  tahta:()=>buf(.42,d=>{const f=170+R()*50;rg(d,0,[f,f*1.9,f*3.2],20,.7);kick(d,0,130,65,20,.7);nz(d,0,.07,2600,700,1);nz(d,.05,.2,1800,700,.3,.5)}),
  yikil:()=>buf(1.9,d=>{kick(d,0,110,34,4,1);nz(d,0,1.6,1300,140,1.5);for(let i=0;i<13;i++){const f=150+R()*420,a=R()*.95;rg(d,a,[f,f*1.8,f*2.9],22,.45);nz(d,a,.05,3000,900,.6)}}),
  guc:()=>buf(1.5,d=>{kick(d,0,125,33,4.5,1.1);nz(d,0,1.2,1100,90,1.25)}),
  esinti:()=>buf(.8,d=>{const n=d.length;let l=0,h=0;for(let i=0;i<n;i++){const k=i/n,e=Math.sin(Math.sqrt(k)*PI)**2,g=.03+.12*e;l+=(W()-l)*g;h+=(l-h)*g*.6;d[i]=(l-h)*e}}),
  boru:()=>buf(2,d=>{const n=d.length;let p=0;for(let i=0;i<n;i++){const s=i/sr,k=i/n;p+=6.2832*(98+3*Math.sin(s*31)*k-6*Math.exp(-s*9))/sr;let v=0;for(let j=1;j<9;j++)v+=Math.sin(p*j)/j*Math.min(1,s*(9-j*.8));d[i]=v*Math.min(1,s*7)*Math.min(1,(1-k)*4)}}),
  ciglik:()=>buf(1.5,d=>{const n=d.length;let p=0,q=0,l=0;for(let i=0;i<n;i++){const k=i/n,s=i/sr,f=640+560*Math.sin(Math.min(1,k*2.4)*1.57)-420*k*k+26*Math.sin(s*46);p+=6.2832*f/sr;q+=6.2832*f*1.031/sr;l+=(W()-l)*.4;d[i]=(Math.sin(p+1.6*Math.sin(p*2))+.8*Math.sin(q+1.3*Math.sin(q*3))+l*1.1)*Math.min(1,k*14)*Math.pow(1-k,1.2)}})};
 const B={};for(const k in MK){B[k]=[];for(let i=0;i<(/guc|yikil|boru|ciglik|esinti/.test(k)?1:4);i++)B[k].push(MK[k]())}
 // gitar teli (Karplus-Strong)
 const N={};const tel=m=>N[m]||(N[m]=buf(m<52?2.6:2,(d,n)=>{const T0=sr/(440*Math.pow(2,(m-69)/12)),P=Math.floor(T0-.5),fr=T0-.5-P,r=new Float32Array(P+2),x=[];let y=0;for(let i=0;i<P;i++){y+=(W()-y)*.55;x.push(y)}for(let i=0;i<P;i++)r[i]=x[i]-.7*x[(i+P-Math.floor(P*.18))%P];
   const g=Math.pow(.001,T0/sr/(m<52?3.4:2.3));const L=P+2;let w=P;for(let i=0;i<n;i++){const a=r[(w-P+L)%L],b=r[(w-P-1+L)%L],e=r[(w-P-2+2*L)%L],v=((a*(1-fr)+b*fr)+(b*(1-fr)+e*fr))*.5*g;d[i]=a;r[w%L]=v;w=(w+1)%L}
   rg(d,0,[104,212],16,.05)}));
 const src=(b,at,g,to,rt=1,pn=0)=>{const s=c.createBufferSource(),v=c.createGain();s.buffer=b;s.playbackRate.value=rt;v.gain.value=g;s.connect(v);let e=v;if(c.createStereoPanner&&pn){e=c.createStereoPanner();e.pan.value=pn;v.connect(e)}e.connect(to);s.start(at);return s};
 // müzik: özgün beste, Endülüs kadansı (la minör, sol, fa, mi), gitar + hafif kahon ve kastanyet
 const CH={Am:[45,57,60,64],G:[43,55,59,62],F:[41,57,60,65],E:[40,56,59,64],Dm:[50,57,62,65],C:[48,55,60,64]},S=o=>o.split('|').map(b=>{const [k,...m]=b.trim().split(/\s+/);return{k,m:m.map(Number)}}),
  A=S('Am 76 0 0 77 76 0 74 72|G 74 0 0 0 71 0 72 74|F 72 0 0 74 72 0 71 69|E 68 0 0 0 0 0 0 0|Am 0 0 69 71 72 0 74 76|G 77 0 76 0 74 0 71 0|F 72 0 71 69 68 69 71 72|E 71 0 0 68 64 0 0 0'),
  Bb=S('Dm 77 0 0 76 77 0 81 0|Am 76 0 0 74 72 0 0 0|E 74 0 72 71 68 0 71 0|Am 69 0 0 0 0 0 72 74|Dm 77 0 76 77 79 0 77 0|Am 76 0 72 0 69 0 0 0|F 69 0 72 0 77 0 76 0|E 76 77 76 74 71 0 68 0'),
  D=S('C 79 0 0 76 72 0 76 0|G 74 0 0 71 74 0 0 0|Am 72 0 74 76 81 0 79 0|E 80 0 0 0 76 0 0 0|F 77 0 76 77 81 0 77 0|G 79 0 77 0 74 0 71 0|F 72 0 74 72 71 0 69 0|E 68 0 0 71 76 0 0 0'),
  SONG=[...A.map(b=>({k:b.k,m:[]})),...A,...Bb,...A.map(b=>({k:b.k,m:[]})).slice(0,4),...D,...Bb,...A],E8=60/92/2;
 const cas=buf(.05,d=>rg(d,0,[2300,3900],110,.8)),kah=buf(.25,d=>{kick(d,0,120,62,22,1);nz(d,0,.03,1500,500,.5)});
 let nx=0,st=0;
 function step(at){const bar=SONG[(st>>3)%SONG.length],e=st%8,c4=CH[bar.k],h=()=>R()*.012,last=(st>>3)%4==3;
  if(e==0)src(tel(c4[0]),at,.62,muG,1,-.15);if(e==5)src(tel(c4[0]+(bar.k=='Dm'?0:12)),at+h(),.3,muG,1,-.15);
  if(last&&(e==4||e==6||e==7))c4.slice(1).forEach((m,i)=>src(tel(m),at+i*.016,.24,muG,1,.2));else if(e)src(tel(c4[[0,1,2,3,2,1,3,2][e]]),at+h(),.26+(e==3?.06:0),muG,1,.2);
  const m=bar.m[e];if(m){src(tel(m),at+h(),.55,muG,1,.02);if(e==0&&last){src(tel(m+1),at+E8*.5,.3,muG);src(tel(m),at+E8*.75,.34,muG)}}
  if(e==0||e==3)src(kah,at,.17,muG);if(e==2||e==6||(last&&e>4))src(cas,at+h(),.05,muG,1+R()*.05,.35);st++}
 return{c,muG,fxG,vozG,yapSes:k=>B[k]||(B[k]=[ekSes(k,{buf,nz,rg,kick,W,sr})]),tel,B,SONG,E8,src,step,fx(k,g=.5,pn=0,rt=1){const b0=B[k]||(B[k]=[ekSes(k,{buf,nz,rg,kick,W,sr})]),b=b0[R()*b0.length|0];return src(b,c.currentTime,g,fxG,rt*(.93+R()*.14),pn)},
  tick(){if(nx<c.currentTime)nx=c.currentTime+.08;while(nx<c.currentTime+.5){step(nx);nx+=E8}},mute(){muG.gain.setTargetAtTime(sound&&music?(paused?.35:.6)*muzV:0,c.currentTime,.15);fxG.gain.setTargetAtTime(sound?.8*sesV:0,c.currentTime,.05);vozG.gain.setTargetAtTime(sesV,c.currentTime,.05)}}}
function aud(){try{if(!ac){ac=new(window.AudioContext||webkitAudioContext)();AU=mkAudio(ac);ekSesHazir();setInterval(()=>{if(ac.state=='running'&&sound&&music&&!document.hidden)AU.tick()},120)}ac.resume();AU.mute()}catch(e){}}
addEventListener('pointerdown',()=>{if(!ac)aud()});document.addEventListener('visibilitychange',()=>{if(ac)document.hidden||cikti?ac.suspend():ac.resume()});
// savaş sesleri: kameraya uzaklığa göre kısılır, sağdan ya da soldan gelir, aynı anda çok çalmaz
// karakter sesleri: seçilince konuşurlar (Efe Mert: Knox, Yağmur: Vera)
const VOZ={asker:(VERI[163]),gustavo:(VERI[164]),efe:(VERI[165]),yagmur:(VERI[166]),cvp1efe:(VERI[167]),cvp1yagmur:(VERI[168]),cvp2efe:(VERI[169]),cvp2yagmur:(VERI[170]),gus1:(VERI[171]),gus2:(VERI[172]),gus3:(VERI[173]),gus4:(VERI[174])},vozB={},vozT={};let vozS=null,vozN=0;
const vozLoad=(c,k)=>c.decodeAudioData(Uint8Array.from(atob(VOZ[k]),x=>x.charCodeAt(0)).buffer).then(b=>{const a=b.getChannelData(0);let f=-1,p=.1;let l=0;for(let i=0;i<a.length;i++){const v=Math.abs(a[i]);if(v>p)p=v;if(v>.02){l=i;if(f<0)f=i}}b.son=l/b.sampleRate;b.bas=Math.max(0,f/b.sampleRate-.05);b.kat=.75/p;return vozB[k]=b});
let vozSira=0;
// toplu seçimde kahramanlar sırayla konuşur; tek seçim sırayı keser
function speakAll(ks){const n=performance.now();if(!sound||n-(vozT.hep||-1e5)<12000)return;ks=ks.filter(k=>VOZ[k]&&hero[k]&&hero[k].hp>0&&!hero[k].away).sort((a,b)=>(b==me)-(a==me));if(!ks.length)return;vozT.hep=n;const id=++vozSira,next=()=>{if(id==vozSira&&ks.length)speak(ks.shift(),next)};next()}
function speak(k,next){if(!VOZ[k]||!sound)return;const n=performance.now();const nara=k=='asker';if(!next){if(!nara)vozSira++;if(n-(vozT[k]||-1e4)<(nara?8000:2500))return}vozT[k]=n;aud();if(!ac)return;
 (vozB[k]?Promise.resolve(vozB[k]):vozLoad(ac,k)).then(b=>{if(!sound||performance.now()-n>1500)return;if(vozS&&!nara)try{vozS.stop()}catch(e){}const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=b.kat;s.connect(g);g.connect(AU?AU.vozG:ac.destination);s.start(0,b.bas);if(!nara)vozS=s;vozN++;if(next)setTimeout(next,(b.son-b.bas+.25)*1000)}).catch(()=>{})}
const sfT={};function sfx(k,x,z,g=.5){if(!AU||!sound||ac.state!='running'||vox>22)return;const n=ac.currentTime;if(n-(sfT[k]||-1)<(k=='tufek'?.07:k=='savur'||k=='kemik'?.06:.05))return;let pn=0;if(x!=null){const d=hyp(x-cm.x,z-cm.z),far=cl(1.35-cm.d/70,.35,1);g*=far/(1+(d/16)**2);pn=cl((x-cm.x)/26,-.8,.8);if(g<.015)return}sfT[k]=n;vox++;AU.fx(k,g,pn).onended=()=>vox--}
const chord=(...f)=>f.forEach((q,i)=>setTimeout(()=>snd(q,.7,.05,'triangle',q),i*110));
// ---------- efekt
const selG=new T.RingGeometry(.84,1,36);selG.rotateX(-PI/2);const rg=new T.PlaneGeometry(2,2);rg.rotateX(-PI/2);const rgT=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),g=x.createRadialGradient(128,128,0,128,128,127);[[0,0],[.45,.03],[.74,.16],[.86,.5],[.92,1],[.95,.85],[1,0]].forEach(([a,b])=>g.addColorStop(a,`rgba(255,255,255,${b})`));x.fillStyle=g;x.fillRect(0,0,256,256);return new T.CanvasTexture(c)})();
// parçacıklar: duman, ateş, kıvılcım ve toz tek çizimde
const PN=phone?500:3400,pP=new Float32Array(PN*3),pC=new Float32Array(PN*4),pS=new Float32Array(PN*2),pD=[],ptG=new T.BufferGeometry();
for(const [n,a,k] of [['position',pP,3],['aC',pC,4],['aS',pS,2]])ptG.setAttribute(n,new T.BufferAttribute(a,k).setUsage(T.DynamicDrawUsage));
const ptU={uS:{value:900}},ptM=new T.ShaderMaterial({uniforms:ptU,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
 vertexShader:'attribute vec4 aC;attribute vec2 aS;varying vec4 vC;varying float vA;uniform float uS;void main(){vC=aC;vA=aS.y;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(aS.x*uS/-m.z,420.);}',
 fragmentShader:'varying vec4 vC;varying float vA;void main(){vec2 p=gl_PointCoord-.5;float d=length(p)*2.;float s=smoothstep(1.,vA>.5?.0:.25,d);if(vA<.5)s*=.8+.2*sin(p.x*13.+vC.a*9.)*sin(p.y*11.+vC.a*5.);float a=vC.a*s;if(a<.004)discard;gl_FragColor=vec4(vC.rgb*a*(1.+vA*.75),a*(1.-vA*.5));}'}),ptO=new T.Points(ptG,ptM);
ptO.frustumCulled=false;ptO.renderOrder=5;scene.add(ptO);const pcl=new T.Color();
// konum, hız, ömür, ilk/son boy, renk, saydamlık, parlak mı, yerçekimi, sürtünme
function pt(x,y,z,vx,vy,vz,l,s0,s1,c,a=1,add=0,g=0,dr=0,dl=0){if(pD.length>=PN)return;pcl.set(c);pD.push({x,y,z,vx,vy,vz,l,s0,s1,r:pcl.r,g:pcl.g,b:pcl.b,a,add,gr:g,dr,t:-dl})}
let shk=0,flT=0,flM=1;
function flash(x,z,k=1,c=0xffa040,y=3){if(flT>0&&k<flM*flT*3)return;flashL.color.set(c);flashL.position.set(x,y,z);flM=k;flT=.35}
function shake(x,z,k){shk=Math.min(1.3,Math.max(shk,k*cl(1.5-hyp(x-cm.x,z-cm.z)/40,0,1)))}
function dust(x,z,r,n,c=0xd9b083,a=.4){for(let i=0;i<n;i++){const q=i/n*6.283+R()*.4,s=r*(.8+R()*.5);pt(x+Math.cos(q)*.6,.35,z+Math.sin(q)*.6,Math.cos(q)*s*1.7,.5+R()*.9,Math.sin(q)*s*1.7,.8+R()*.7,.8,2.2+R()*1.6,c,a,0,0,2.2)}}
function boom(x,z,k=1,y=1.5){const n=k*(low?.5:1);
 for(let i=0;i<16*n;i++){const q=R()*6.3,s=R()*4*k;pt(x+Math.cos(q)*k,y+R()*k,z+Math.sin(q)*k,Math.cos(q)*s,1.5+R()*4,Math.sin(q)*s,.3+R()*.45,1*k,2.6*k,R()<.35?0xffd070:0xff5a14,.6,1,0,2)}
 for(let i=0;i<15*n;i++){const q=R()*6.3,s=R()*2.4*k;pt(x+Math.cos(q)*k*1.3,y+R()*2*k,z+Math.sin(q)*k*1.3,Math.cos(q)*s,1.6+R()*2.4,Math.sin(q)*s,1.6+R()*1.5,1.4*k,4.6*k,R()<.4?0x7a6660:0xb39b86,.36,0,0,1,.12+R()*.3)}
 for(let i=0;i<24*n;i++){const q=R()*6.3,s=4+R()*9;pt(x,y+.5,z,Math.cos(q)*s,5+R()*9,Math.sin(q)*s,.7+R()*.6,.3,.08,0xffc14a,1,1,-20,.4)}
 eIz(x,z,3.2*k,'yan',0x1c0d06,9,{a:.85});eDalga(x,z,.8*k,k);dust(x,z,6*k,18*n|0);flash(x,z,2.6*k);shake(x,z,.5*k)}
function ember(dt){for(const [x,z] of fireP)if(R()<dt*(1+3*night)&&hyp(x-cm.x,z-cm.z)<38)pt(x,.75,z,(R()-.5)*.3,.7+R()*.5,(R()-.5)*.3,.7+R()*.5,.5+.8*night,.1,0xff9a3a,.5+.4*night,1);
 if(phase&&R()<dt*7){const n=night>.5,x=cm.x+(R()-.5)*50,z=cm.z+(R()-.5)*36;n?pt(x,.6+R()*2,z,(R()-.5),.3,(R()-.5),3,.28,.2,0xc8ff8a,.8,1):pt(x,.5+R()*3,z,1.2+R(),.1,.4,4,.9,1.8,0xffe6bd,.13)}
 if(boss&&boss.hp>0)for(let i=0;i<2;i++)if(R()<dt*16){const q=R()*6.3;pt(boss.x+Math.cos(q)*1.6,.3,boss.z+Math.sin(q)*1.6,0,2+R()*2,0,1.1,.9,.2,boss.type=='melek'?0xff4b8b:0xa04bff,.6,1)}}
function partic(dt){ember(dt);let n=0;for(let i=pD.length;i--;){const p=pD[i];p.t+=dt;if(p.t<0)continue;if(p.t>=p.l){pD[i]=pD[pD.length-1];pD.pop();continue}const f=Math.max(0,1-p.dr*dt);p.vx*=f;p.vz*=f;p.vy=p.vy*f+p.gr*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<.08){p.y=.08;p.vy*=-.3}}
 for(const pas of [0,1])for(const p of pD){if(p.t<0||(p.add>0)!=pas)continue;const k=p.t/p.l,o=Math.min(1,k*9)*(1-k)*(p.add?1:1.15);pP[n*3]=p.x;pP[n*3+1]=p.y;pP[n*3+2]=p.z;const nk=p.add?1:1-.52*night;pC[n*4]=p.r*nk;pC[n*4+1]=p.g*nk*(p.add?1:1-.08*night);pC[n*4+2]=p.b*(p.add?1:1-.2*night);pC[n*4+3]=Math.min(1,p.a*o);pS[n*2]=p.s0+(p.s1-p.s0)*Math.sqrt(k);pS[n*2+1]=p.add;n++}
 ptG.setDrawRange(0,n);for(const k of ['position','aC','aS'])ptG.attributes[k].needsUpdate=true;flT=Math.max(0,flT-dt);flashL.intensity=Math.min(1,flM*.38)*flT/.35;shk=Math.max(0,shk-dt*1.6)}
function ring(x,z,r,c,life=.6){if(r>=7){dust(x,z,r*.55,Math.min(16,r*1.2|0),0xe0bb8d,.3);for(let i=0;i<r*1.6;i++){const q=R()*6.3,s=r*(.6+R());pt(x,.6,z,Math.cos(q)*s,1+R()*4,Math.sin(q)*s,.5+R()*.5,.55,.1,c,.9,1,-6,1.4)}flash(x,z,Math.min(2,r*.13),c)}const m=new T.Mesh(rg,new T.MeshBasicMaterial({map:rgT,color:eC(c,1.15),transparent:true,side:2,depthWrite:false}));m.position.set(x,.3,z);scene.add(m);fx.push({m,t:0,life,up(k){m.scale.setScalar(.3+r*k);m.material.opacity=1-k}})}
const pg=new T.OctahedronGeometry(.16);
function burst(x,z,c,n=8,y=1){for(let i=0;i<n;i++){const q=R()*6.3,s=2+R()*5;pt(x,y,z,Math.cos(q)*s,2+R()*5,Math.sin(q)*s,.4+R()*.4,.42,.08,c,.95,.6,-13,.6);if(i%4==0)pt(x,y*.6,z,Math.cos(q)*s*.4,.8+R(),Math.sin(q)*s*.4,.8+R()*.4,.8,2.1,0xd8b48c,.34,0,0,1.5)}n=Math.ceil(n*.4);for(let i=0;i<n&&fx.length<260;i++){const m=new T.Mesh(pg,new T.MeshBasicMaterial({color:c,transparent:true}));const a=R()*6.3,s=2+R()*4,v=3+R()*4;scene.add(m);fx.push({m,t:0,life:.7,up(k){m.position.set(x+Math.cos(a)*s*k,Math.max(.1,y+v*k-7*k*k),z+Math.sin(a)*s*k);m.material.opacity=1-k}})}}
const zones=[];
function zone(o){zones.push({t:0,n:0,sg:skG,...o})}
// ---------- savaş
// kapı geniş: herkes kapının ortasına değil, kendine en yakın yerine yürür ve vurur
const kx=(t,u)=>t.type=='kapi'?cl(u.x,1.2-GW,GW-1.2):t.type=='skapi'?GTX+kapL(u)*GKC:t.x,kz=(t,u)=>t.type=='skapi'?GTZ-kapL(u)*GKS:t.z,kapL=u=>cl((u.x-GTX)*GKC-(u.z-GTZ)*GKS,-7.4,7.4),dist=(a,b)=>hyp(kx(a,b)-kx(b,a),kz(a,b)-kz(b,a));
const foes=(x,z,r)=>U.filter(u=>u.team&&u.hp>0&&hyp(u.x-x,u.z-z)<r+u.r&&!ayri(x,z,u));
const ally=(x,z,r)=>U.filter(u=>!u.team&&!u.b&&u.hp>0&&hyp(u.x-x,u.z-z)<r);
const kl=u=>u.type=='turkok'?'archer':u.type;
const beats={spear:'cav',cav:'archer',archer:'spear'};
function hurt(t,d,s){/* kuşatma düzenindeki asker daha dayanıklıdır */if(!t.team&&(t.onY||t.ark&&t.ark.dx!=null))d*=.65;if(t.hp<=0||over||t.dok>0||(t.nt&&!(t==gate&&phase==2&&!(s&&s.team))))return;if(t.hold==2){if(st2=='hazir')charge()}else if(t.hold)fight(false);if(s&&beats[kl(s)]==kl(t))d*=1.6;else if(s&&beats[kl(t)]==kl(s))d*=.75;if(t==gate&&!(s&&s.team))d*=1.5;else if(t.b&&s&&kl(s)=='archer')d*=.5;
 if(t.son){if(!(t.acik>0)){d*=.07;if(time>nag){nag=time+16;ring(t.x,t.z,5,0xc02bff,.8);say('Ölüm Valisi','Kalkanım yüzünden beni zor yaralarsınız! (Dört kahraman yan yana Aile Bağı\'nı kullanırsa kalkan kırılır)')}}else d=Math.min(d,t.hp-t.taban);if(!t.yari&&t.hp-d<=t.max*.5){t.hp=t.max*.5;return valiYari(t)}if(t.acik>0&&t.taban>0&&t.hp-d<=t.taban){t.acik=0;ring(t.x,t.z,7,0xc02bff,1);say('Haberci','Kalkanını yeniden kurdu. Aile Bağı dolunca bir daha kullanın!')}}
 if(t==ckapi&&t.hp-d<=1)return lusCik();if(t.sh>0){const q=Math.min(t.sh,d);t.sh-=q;d-=q;if(t.storm>0&&s&&s.team&&s.hp>0&&dist(s,t)<9){bolt(s.x,s.z,t.x,2,t.z);hurt(s,30)}}
 t.hp-=d;if(s&&R()<.45){const a=R()*6.3,h=t.b?1+R()*2.5:1.5,ex=t.b?t.x+(s.x-t.x)*.6:t.x,ez=t.b?t.z+(s.z-t.z)*.6:t.z;for(let i=0;i<3;i++)pt(ex,h,ez,Math.cos(a+i)*4,2+R()*3,Math.sin(a+i)*4,.22+R()*.14,.3,.05,t.b?0xd9a066:0xffe9a8,1,t.b?0:1,-12);if(!t.b&&R()<.4)pt(ex,h,ez,0,0,0,.13,1.5,.6,0xfff2c8,.7,1)}if(s){const q=t.b?'tahta':t.team&&!isB(t)?'kemik':'et';if(t.b||R()<.6)sfx(q,t.x,t.z,t.b?.4:.38)}if(s&&t.sur&&!s.b)t.vur=s;if(s&&t.sq&&!t.team)t.mad=5;if(!t.b&&!(t.hit>.08)){const q=s?dist(s,t)||1:0;t.hit=.28;t.hx=q?(t.x-s.x)/q:0;t.hz=q?(t.z-s.z)/q:0}if(s&&!t.b&&!t.tg&&s.hp>0&&!t.force){t.tg=s;t.th=1.2;if(t.sq&&!t.team)for(const a of U)if(a.sq==t.sq&&a.hp>0&&!a.tg&&!a.force){a.tg=s;a.th=1.2}}
 if(t.hp<=0){if(t.team&&!t.b&&d<9e3)xpVer(t,s);die(t)}}
const dead=[];
function die(t){if(t==castle&&t.team)return castleFall();t.hp=0;if(!t.b&&!t.key&&!isB(t)){dead.push({u:t,t:0,s:R()<.3?1:-1,r:(R()-.5)*.7,b:R()});if(dead.length>(low?60:110))dead.shift()}if(t.b)boom(t.x,t.z,Math.min(2.2,.7+t.r*.35));burst(t.x,t.z,t.team?(t.risen?0x9dffb0:0xb9a7d0):t.b?0xc97b4b:0xffe9c0,t.b||isB(t)?26:5);
 if(t.type=='magara'){scene.remove(t.m);rub[sd<0?0:1].visible=true;for(const f of foes(t.x,t.z,15))hurt(f,9999);for(let i=0;i<5;i++)burst(t.x+R()*6-3,t.z+R()*6-3,0x8d6572,9,2);ring(t.x,t.z,15,0xffd05a,1.2);petals+=120;banner('Mağara yıkıldı',2.5);sfx('yikil',null,0,.85)}
 else if(t.type=='kapi'){scene.remove(t.m);for(const i of [-1,0,1])boom(i*GW*.6,WZ,1.2);for(let i=-4;i<5;i++)burst(i*GW*.22,WZ,0x8a5a32,9,2);sfx('yikil',null,0,.8);breach()}
 else if(t.team&&t.b){scene.remove(t.m);petals+=40;sfx('yikil',t.x,t.z,.7);if(t==sehK)surYik();else if(t==kabir)kabirYik();}
 else if(t.team){stat.k++;petals+=t.risen?1:4;if(t.son){boss=null;bossDone=true;valiM.visible=false;for(let i=0;i<4;i++)ring(t.x,t.z,8+i*5,0xffd05a,1.5);burst(t.x,t.z,0xff9a1c,60,2);chord(523,659,784,1047,1319);banner('Ölüm Valisi yenildi!',4);say('Efe Mert','Ailemizin bağı ölümden güçlüymüş! Kalanları temizleyelim.')}else if(t.type=='melek')tamed(t);else if(t.type=='lucifer')lusOldu(t);else if(t.type=='vali')lordDown(t);else if(!t.risen)kills.push(t.type);if(!isB(t))sfx('dokul',t.x,t.z,.42)}
 else if(t.key){t.down=dayan?45:phase>6?240:phase==3?7:16;hsh[t.key].visible=false;sel.delete(t);say(NM[t.key],dayan?'Düştüm! 45 saniye sonra dönerim.':phase>6?'Düştüm! 4 dakika sonra büyük kaleden dönerim.':'Düştüm! Birazdan dönerim.');if(phase==7&&!Object.values(hero).some(h=>h.hp>0)){banner('Geri çekilin!',3);setTimeout(()=>phase==7&&!over&&say('Haberci','Bütün kahramanlar düştü. Büyük kaleden dönene kadar orduyu yeniden kur, sonra bir daha dene.'),1500)}snd(200,.6,.08,'sawtooth',60)}
 else if(t.b){if(t.p)t.p.b=null;if(t.type=='keep'||t.type=='castle'||t.type=='koy'||t.type=='kent')finish(false);else{scene.remove(t.m);say('Haberci',BD[t.type][0]+' yıkıldı.')}}
 else{if(!t.nob)stat.l++;sel.delete(t);sfx('et',t.x,t.z,.6)}}
const ag=new T.CylinderGeometry(.05,.05,1.1,4);ag.rotateX(PI/2);const am=new T.MeshBasicMaterial({color:0x5b2b12}),bm=new T.MeshBasicMaterial({color:0x9ff6ff}),bg=new T.OctahedronGeometry(.28);
const gg=new T.SphereGeometry(.13,6,5),gm=new T.MeshBasicMaterial({color:0x2b2b30});
// ---------- büyü görüntüleri: şimşek, fırtına, hortum, buz, ışık sütunu, savrulma
const eC=(c,k=1)=>new T.Color(c).multiplyScalar(k),eTx=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);const t=new T.CanvasTexture(c);t.anisotropy=4;return t};
const eT={
 yan:eTx(256,(x,n)=>{for(let i=0;i<150;i++){const a=R()*6.3,q=Math.pow(R(),.8)*92,r=12+R()*26,X=n/2+Math.cos(a)*q,Y=n/2+Math.sin(a)*q,g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'rgba(255,255,255,'+(.2*(1-q/105))+')');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,n,n)}}),
 cat:eTx(512,(x,n)=>{x.lineCap='round';x.shadowColor='#fff';x.shadowBlur=9;const dal=(X,Y,a,l,w)=>{for(let i=0;i<l;i++){const b=a+(R()-.5)*1.1,q=13+R()*13,U1=X+Math.cos(b)*q,V1=Y+Math.sin(b)*q;x.strokeStyle='rgba(255,255,255,'+Math.min(1,.25+.75*(1-i/l))+')';x.lineWidth=w*(1-i/l)+1;x.beginPath();x.moveTo(X,Y);x.lineTo(U1,V1);x.stroke();X=U1;Y=V1;if(w>3&&R()<.34)dal(X,Y,b+(R()<.5?-.8:.8),l-i>>1,w*.5)}};for(let i=0;i<9;i++)dal(n/2,n/2,i/9*6.283+R()*.4,11,7)}),
 run:eTx(512,(x,n)=>{x.translate(n/2,n/2);x.strokeStyle=x.fillStyle='#fff';x.shadowColor='#fff';x.shadowBlur=8;for(const [r,w] of [[246,3],[226,7],[168,3],[92,4]]){x.lineWidth=w;x.beginPath();x.arc(0,0,r,0,7);x.stroke()}for(let i=0;i<24;i++){x.save();x.rotate(i/24*PI*2);if(i%3){x.fillRect(-2,-216,4,16)}else{x.beginPath();x.moveTo(0,-216);x.lineTo(11,-197);x.lineTo(0,-178);x.lineTo(-11,-197);x.fill()}x.restore()}x.lineWidth=4;for(let i=0;i<8;i++){x.save();x.rotate(i/8*PI*2);x.beginPath();x.moveTo(0,-92);x.quadraticCurveTo(42,-130,0,-166);x.quadraticCurveTo(-42,-130,0,-92);x.stroke();x.restore()}for(let i=0;i<12;i++){x.save();x.rotate(i/12*PI*2);x.beginPath();x.ellipse(0,-52,11,30,0,0,7);x.stroke();x.restore()}}),
 buz:eTx(512,(x,n)=>{const g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);[[0,.62],[.55,.45],[.85,.2],[1,0]].forEach(([a,b])=>g.addColorStop(a,'rgba(225,248,255,'+b+')'));x.fillStyle=g;x.fillRect(0,0,n,n);x.strokeStyle='rgba(255,255,255,.85)';x.lineCap='round';const d=(X,Y,a,l,w)=>{const U1=X+Math.cos(a)*l,V1=Y+Math.sin(a)*l;x.lineWidth=w;x.beginPath();x.moveTo(X,Y);x.lineTo(U1,V1);x.stroke();if(l>16)for(const k of [.35,.6,.85])for(const s of [-1,1])d(X+Math.cos(a)*l*k,Y+Math.sin(a)*l*k,a+s*1.05,l*.36*(1.1-k*.6),w*.55)};for(let i=0;i<11;i++)d(n/2,n/2,i/11*6.283+R()*.3,150+R()*75,4)}),
 hil:eTx(512,(x,n)=>{const N=150;for(let i=0;i<N;i++){const k=i/N,a=k*4.1;x.strokeStyle='rgba(255,255,255,'+Math.pow(1-k,1.7)+')';for(const [r,w,o] of [[196,74*(1-k)+3,.34],[212,34*(1-k)+2,.6],[226,11*(1-k)+1,1]]){x.globalAlpha=o;x.lineWidth=w;x.beginPath();x.arc(n/2,n/2,r,a,a+4.1/N+.004);x.stroke()}}}),
 ser:eTx(64,(x,n)=>{const g=x.createLinearGradient(0,0,n,0);[[0,0],[.3,.1],[.42,.42],[.47,1],[.53,1],[.58,.42],[.7,.1],[1,0]].forEach(([a,b])=>g.addColorStop(a,'rgba(255,255,255,'+b+')'));x.fillStyle=g;x.fillRect(0,0,n,n)}),
 sut:eTx(128,(x,n)=>{const g=x.createLinearGradient(0,0,0,n);[[0,0],[.45,.16],[.85,.6],[1,1]].forEach(([a,b])=>g.addColorStop(a,'rgba(255,255,255,'+b+')'));x.fillStyle=g;x.fillRect(0,0,n,n);x.globalCompositeOperation='destination-out';for(let i=0;i<26;i++){x.fillStyle='rgba(0,0,0,'+R()*.6+')';x.fillRect(R()*n,0,2+R()*7,n)}})};
const eM=(map,c,k,add=1)=>new T.MeshBasicMaterial({map,color:eC(c,k),transparent:true,depthWrite:false,side:2,fog:false,blending:add?T.AdditiveBlending:T.NormalBlending});
const eKoy=(m,life,up,own)=>{scene.add(m);fx.push({m,t:0,life,own,up})};
let eKar=0,eKarT=0,eFl=0;const eW=[];
const eDalga=(x,z,k=1,r=1)=>{if(eW.length>2)eW.shift();eW.push({x,z,k,r,t:0})},eParla=k=>{eFl=Math.max(eFl,k)},eKaranlik=k=>{eKarT=Math.max(eKarT,k)};
// yerdeki iz: yanık, çatlak, buz, tılsım
function eIz(x,z,r,t,c,life,o={}){const m=new T.Mesh(rg,eM(eT[t],c,o.k||1,0)),a=(o.a||1)*(t=='run'?.5:1),sp=o.don||0;m.position.set(x,.05+R()*.05,z);m.rotation.y=R()*6.3;m.renderOrder=1;const s=o.yay==null?.12:o.yay;eKoy(m,life,(k,dt)=>{const q=Math.min(1,k*life/s);m.scale.setScalar(Math.max(.01,r*(1-(1-q)*(1-q))));m.rotation.y+=sp*dt;m.material.opacity=a*Math.min(1,(1-k)*(o.son||2.2))})}
// ışık sütunu
const eSg=new T.CylinderGeometry(1,1,1,26,1,true);eSg.translate(0,.5,0);
function eSutun(x,z,r,h,c,life,k0=1.4){for(const [q,o] of [[1,.55],[.5,1]]){const m=new T.Mesh(eSg,eM(eT.sut,c,k0*1.05,0));m.position.set(x,0,z);m.renderOrder=4;eKoy(m,life,(k,dt)=>{const s=k<.12?k/.12:1-(k-.12)*.5;m.scale.set(r*q*s,h,r*q*s);m.rotation.y+=dt*(q<1?2.4:-1.3);m.material.opacity=o*.8*(1-k)*(1-k)})}}
// dallı şimşek: iki nokta arası, titreyerek yeniden çizilir
function eSimsek(a,b,w=.8,dal=4,life=.34,c=0x6fb8ff,k0=2.4){const S=[32];for(let i=0;i<dal;i++)S.push(8);let nv=0;const ix=[];for(const n of S){for(let i=0;i<n;i++){const q=nv+i*2;ix.push(q,q+1,q+2,q+1,q+3,q+2)}nv+=(n+1)*2}
 const p=new Float32Array(nv*3),uv=new Float32Array(nv*2);for(let i=0;i<nv;i++){uv[i*2]=i&1;uv[i*2+1]=.5}
 const yol=(A,B,n,j)=>{const P=[];P[0]=A;P[n]=B;for(let s=n;s>1;s/=2){const h=s/2;for(let i=h;i<n;i+=s){const u=P[i-h],v=P[i+h];P[i]=[0,1,2].map(q=>(u[q]+v[q])/2+(R()-.5)*j)}j*=.56}return P};
 const L=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])||1,d=new T.Vector3(),e=new T.Vector3(),g=new T.BufferGeometry();
 const ciz=()=>{let o=0;const ser=(P,w0,w1)=>{const n=P.length-1;for(let i=0;i<=n;i++){const u=P[Math.max(0,i-1)],v=P[Math.min(n,i+1)],q=P[i],k=(w0+(w1-w0)*i/n)*.5;d.set(v[0]-u[0],v[1]-u[1],v[2]-u[2]);e.set(cam.position.x-q[0],cam.position.y-q[1],cam.position.z-q[2]);d.cross(e).normalize().multiplyScalar(k);for(const s of [-1,1]){p[o++]=q[0]+d.x*s;p[o++]=q[1]+d.y*s;p[o++]=q[2]+d.z*s}}};
  const A=yol(a,b,32,L*.24);ser(A,w*.75,w);for(let i=0;i<dal;i++){const s=A[4+(R()*22|0)],q=L*(.14+R()*.2),t=[s[0]+(b[0]-a[0])/L*q+(R()-.5)*q*1.5,Math.max(.15,s[1]+(b[1]-a[1])/L*q*.8),s[2]+(b[2]-a[2])/L*q+(R()-.5)*q*1.5];ser(yol(s,t,8,q*.4),w*.5,.02)}};
 ciz();const pa=new T.BufferAttribute(p,3);g.setAttribute('position',pa);g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(ix);const m=new T.Mesh(g,eM(eT.ser,c,k0));m.frustumCulled=false;m.renderOrder=6;let sf=0;
 eKoy(m,life,(k,dt)=>{const q=k*life/.07|0;if(dt&&q>sf){sf=q;ciz();pa.needsUpdate=true}m.material.opacity=(k<.2?1:1-(k-.2)/.8)*(.65+.35*R())},1)}
const eKiv=(x,y,z,n,c,h=6,l=.5)=>{for(let i=0;i<n;i++){const q=R()*6.3,s=h*(.4+R());pt(x,y,z,Math.cos(q)*s,2+R()*h,Math.sin(q)*s,l*(.6+R()*.8),.34,.05,c,1,1,-15,.5)}};
// gökten düşen yıldırım
function eGok(x,z,k=1,c=0x6fb8ff){const X=x+(R()-.5)*7,Z=z-3-R()*4;eSimsek([X,23,Z],[x,.1,z],1.9*k,6,.44,c,2.6);eSimsek([X,23,Z],[x+(R()-.5)*2.4*k,.1,z+(R()-.5)*2.4*k],.9*k,3,.3,c,2);
 pt(x,1.2,z,0,0,0,.2,5*k,2*k,c,.8,1);pt(x,.7,z,0,0,0,.34,3*k,4*k,c,.4,1);eKiv(x,.7,z,low?6:16*k|0,0xaee0ff,8);
 for(let i=0;i<5*k;i++)pt(x+(R()-.5)*k*2,.6,z+(R()-.5)*k*2,(R()-.5)*1.4,1.4+R()*1.4,(R()-.5)*1.4,1.3+R(),1.1*k,3.4*k,0x5c5a66,.34,0,0,.8,.08);
 for(let i=0;i<3;i++){const q=R()*6.3,r=(1.6+R()*2.2)*k;eSimsek([x,.25,z],[x+Math.cos(q)*r,.2,z+Math.sin(q)*r],.42,1,.36,c,1.9)}
 eIz(x,z,2.9*k,'yan',0x140d10,7,{a:.85});eIz(x,z,3*k,'cat',c,1.3,{k:2.2,add:1});dust(x,z,3.4*k,7,0xcdb79c,.3);flash(x,z,2.7*k,0x8fc4ff,5);shake(x,z,.34*k);eDalga(x,z,.7*k,.8*k);eParla(.34*k);eKaranlik(.5)}
function bolt(x,z,x2=x+2,y1=16,z2=z-2,c=0x6fb8ff){if(y1>9)return eGok(x,z,.8);eSimsek([x2,y1,z2],[x,1.2,z],.85,3,.32,c);pt(x,1.2,z,0,0,0,.2,3.4,1.4,c,.9,1);eKiv(x,1.2,z,low?3:7,c,5,.4);flash(x,z,1.7,0x8fc4ff,4)}
// yağmur çizgileri: tek ağ, ekran kartında akar
function rain(x,z,r,c,life,o={}){const n=low?160:o.n||420,H1=o.h||13,p=new Float32Array(n*12),q=new Float32Array(n*8),ix=[];for(let i=0;i<n;i++){const a=R()*6.3,d=Math.sqrt(R())*r,X=Math.cos(a)*d,Y=R()*H1,Z=Math.sin(a)*d;for(let j=0;j<4;j++){p.set([X,Y,Z],(i*4+j)*3);q.set([j&1?1:-1,j>1?1:0],(i*4+j)*2)}const b=i*4;ix.push(b,b+1,b+2,b+1,b+3,b+2)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('q',new T.BufferAttribute(q,2));g.setIndex(ix);const u={uZ:{value:0},uA:{value:0},uC:{value:eC(c,o.k||1.15)},uP:{value:new T.Vector4(H1,o.hiz||30,o.boy||1.5,o.en||.035)}};
 const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,side:2,blending:T.AdditiveBlending,vertexShader:'attribute vec2 q;uniform float uZ;uniform vec4 uP;varying float vK;void main(){float s=uP.y*(.8+.4*fract(position.x*7.3));vec3 w=position;w.y=mod(position.y-uZ*s,uP.x);w.x+=w.y*.09+(uP.y<9.?sin(uZ*2.+position.z*3.)*.5:0.);vK=q.y;vec4 a=modelViewMatrix*vec4(w,1.);vec4 b=modelViewMatrix*vec4(w+vec3(.09,1.,0.)*uP.z,1.);vec4 e=mix(a,b,q.y);vec2 d=normalize(b.xy-a.xy+1e-4);e.xy+=vec2(-d.y,d.x)*q.x*uP.w;gl_Position=projectionMatrix*e;}',fragmentShader:'uniform vec3 uC;uniform float uA;varying float vK;void main(){gl_FragColor=vec4(uC,uA*(1.-vK*.85));}'}));
 m.position.set(x,0,z);m.frustumCulled=false;m.renderOrder=6;eKoy(m,life,(k,dt)=>{u.uZ.value+=dt;u.uA.value=(o.a||.6)*Math.min(1,k*8)*Math.min(1,(1-k)*5);if(!o.kuru)for(let i=0;i<2;i++)if(R()<dt*r*4){const a=R()*6.3,d=Math.sqrt(R())*r;pt(x+Math.cos(a)*d,.15,z+Math.sin(a)*d,0,1.4,0,.24,.18,.62,c,.55,1,-6)}},1)}
// gözü açık fırtına bulutu
const eGu=`float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n1(p)*.5+n1(p*2.1+7.3)*.28+n1(p*4.3+3.1)*.15+n1(p*8.7+1.7)*.07;}
`;
function eGirdap(x,z,r,life,c1,c2,o={}){const u={uZ:{value:R()*9},uA:{value:0},uF:{value:0},c1:{value:eC(c1)},c2:{value:eC(c2)}};
 for(const [y,s,q] of [[o.y||7.5,1,1],[(o.y||7.5)-1.6,.86,.7]]){const m=new T.Mesh(rg,new T.ShaderMaterial({uniforms:{...u,uK:{value:q}},transparent:true,depthWrite:false,side:2,vertexShader:'varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:eGu+`varying vec2 vU;uniform float uZ,uA,uF,uK;uniform vec3 c1,c2;void main(){float r=length(vU);if(r>1.)discard;float a=uZ*(.75+.3*uK)+3.6*(1.-r);vec2 p=mat2(cos(a),-sin(a),sin(a),cos(a))*vU;float n=fb(p*3.1+uK*5.),e=fb(p*5.5-uZ*.2);float m=smoothstep(.36,.64,r+n*.16)*smoothstep(1.,.68,r+e*.14);float d=smoothstep(.3,.68,n);vec3 c=mix(c1,c2,d*.9+.25*(e-.5));c+=uF*vec3(.13,.27,.6)*smoothstep(.35,.75,fb(p*2.+uZ*3.));gl_FragColor=vec4(c,m*(.35+.6*d)*uA*uK);}`}));
  m.position.set(x,y,z+y*.5);m.scale.setScalar(r*s);m.renderOrder=7;eKoy(m,life,(k,dt)=>{if(q==1){u.uZ.value+=dt*(o.hiz||1);u.uF.value=Math.max(0,u.uF.value-dt*4);if(o.cak&&R()<dt*2.6)u.uF.value=.6+R()*.7}u.uA.value=(o.a||.6)*Math.min(1,k*7)*Math.min(1,(1-k)*5);if(o.kar)eKaranlik(o.kar)})}}
// hortum: kıvrılarak yükselen katmanlar
const eHg=new T.CylinderGeometry(1,1,1,34,22,true);
function eHortum(x,z,life){const ur={value:0},ua={value:0};for(const [q,c,a,s] of [[1,0x8b7760,.8,1],[.74,0x6f8896,.75,1.5],[.42,0xbfe6f6,.6,2.2]]){
  const m=new T.Mesh(eHg,new T.ShaderMaterial({uniforms:{uZ:ur,uA:ua,uC:{value:eC(c,q<.5?1.05:1)},uP:{value:new T.Vector3(q,a,s)}},transparent:true,depthWrite:false,side:2,vertexShader:'uniform float uZ;uniform vec3 uP;varying vec2 vU;varying float vE;void main(){vU=uv;float h=uv.y,a=uv.x*6.28318,r=(1.+4.6*pow(h,1.3)+.16*sin(a*3.+uZ*9.+h*9.))*uP.x;vec3 w=vec3(cos(a)*r+sin(uZ*2.1+h*3.4)*h*1.1,h*11.,sin(a)*r+cos(uZ*1.7+h*3.)*h*1.1);vec4 v=modelViewMatrix*vec4(w,1.);vec3 n=normalize(normalMatrix*vec3(cos(a),-.35,sin(a)));vE=abs(dot(n,normalize(-v.xyz)));gl_Position=projectionMatrix*v;}',fragmentShader:eGu+'uniform float uZ,uA;uniform vec3 uC,uP;varying vec2 vU;varying float vE;void main(){float h=vU.y,a=vU.x*6.28318+h*7.-uZ*5.*uP.z;vec2 p=vec2(cos(a),sin(a));float n=fb(p*1.7+vec2(h*7.-uZ*1.6,h*2.)),s=smoothstep(.34,.6,n);vec3 c=uC*(.35+1.1*n);gl_FragColor=vec4(c,(.3+.7*s)*uA*min(1.,uP.y*1.45)*smoothstep(0.,.06,h)*smoothstep(1.,.8,h)*(.45+.55*vE));}'}));
  m.position.set(x,0,z);m.frustumCulled=false;m.renderOrder=6;eKoy(m,life,(k,dt)=>{if(q==1){ur.value+=dt;ua.value=Math.min(1,k*9)*Math.min(1,(1-k)*7);eKaranlik(.45);const n=low?1:3;for(let i=0;i<n;i++)if(R()<dt*34){const a=R()*6.3,r=1.6+R()*3,s=9;pt(x+Math.cos(a)*r,.3,z+Math.sin(a)*r,-Math.sin(a)*s,1.5+R()*5,Math.cos(a)*s,.8+R()*.6,R()<.35?.35:1.1,R()<.35?.3:2.6,R()<.35?0x6b4a30:0xc9ab86,.45,0,0,.6)}
   if(R()<dt*3.2){const h=2+R()*6,a=R()*6.3;eSimsek([x+Math.cos(a)*2.6,h+2.5,z+Math.sin(a)*2.6],[x-Math.cos(a)*1.8,Math.max(.2,h-2.5),z-Math.sin(a)*1.8],.7,2,.26);flash(x,z,1.6,0x8fc4ff,5)}
   if(dt)for(const f of U)if(f.team&&f.hp>0&&!f.b&&!isB(f)&&f.type!='trol'){const d=hyp(f.x-x,f.z-z);if(d<4.5){f.hv=Math.min(3.4,(f.hv||0)+dt*(11-d));f.hd=(f.hd||0)+dt*11}}}})}}
// yerden fışkıran buz kristalleri
function eBuz(x,z,r,n,life){const P=[];for(let i=0;i<n;i++){const a=R()*6.3,d=Math.pow(R(),.6)*r,h=.8+R()*1.9*(1.25-d/r),w=.13+R()*.24;P.push([new T.ConeGeometry(w,h,5),R()<.5?'#c9f4ff':'#8fd6f5',Math.cos(a)*d,h*.42,Math.sin(a)*d,Math.sin(a)*.4*R(),R()*3,-Math.cos(a)*.4*R()])}
 const m=new T.Mesh(geo(P),new T.MeshPhongMaterial({vertexColors:true,emissive:0x1f5f86,specular:0xffffff,shininess:90,transparent:true,opacity:.88,flatShading:true}));m.position.set(x,0,z);eKoy(m,life,k=>{const t=k*life,q=Math.min(1,t/.16);m.scale.set(1,Math.max(.01,q*(1+.25*Math.sin(q*PI))),1);m.position.y=-Math.max(0,k-.8)*9;m.material.opacity=.88*Math.min(1,(1-k)*5)},1)}
// kılıcın havada bıraktığı parlak yay
function eYay(u,r,c,life,o={}){const m=new T.Mesh(rg,eM(eT.hil,c,o.k||1.7,0));m.renderOrder=6;const a0=o.a0||0;eKoy(m,life,(k,dt)=>{m.position.set(u.x,(o.y||1.5)+(o.dal?Math.sin(k*22+a0)*.35:0),u.z);m.rotation.set(o.dal?.1*Math.sin(k*17+a0):0,o.don?hsh[u.key].rotation.y+a0:u.a+PI/2-1.3+k*3.4+a0,0);m.scale.setScalar(r*(o.don?.96+.06*Math.sin(k*40):.75+.3*k));m.material.opacity=o.don?Math.min(1,k*12)*Math.min(1,(1-k)*8)*(o.o||1):(1-k*k)*(o.o||1)})}
// darbe: yakındakileri havaya savurur (yalnız görüntü ve bir adımlık itme)
function eSavur(x,z,r,k=1){const f=(u,g)=>{const a=Math.atan2(u.z-z,u.x-x)+(R()-.5)*.5,m=(1+R()*1.6)*k*g,X=Math.cos(a)*m,Z=Math.sin(a)*m;if((u.z-WZ)*(u.z+Z-WZ)<=0)return null;u.x=cl(u.x+X,-W,ex(u.z));u.z+=Z;return{t:0,l:(.5+R()*.25)*Math.sqrt(k*g),x:X,z:Z,h:(1.1+R()*1.3)*k*g}};
 for(const u of U)if(u.team&&u.hp>0&&!u.b&&!u.hold&&!u.sur&&!isB(u)&&u.type!='trol'&&!u.nt&&hyp(u.x-x,u.z-z)<r)u.uc=f(u,1);for(const d of dead)if(d.t==0&&!d.uc&&d.u.team&&hyp(d.u.x-x,d.u.z-z)<r+1.5)d.uc=f(d.u,1.7)}
function eUcus(u,dt){if(u.hv>0){u.hv=Math.max(0,u.hv-dt*4.5);dum.position.y+=u.hv;dum.rotation.y+=u.hd||0;dum.rotation.x-=Math.min(1.1,u.hv*.5)}const c=u.uc;if(!c)return;c.t+=dt;const k=c.t/c.l;if(k>=1){u.uc=null;pt(u.x,.3,u.z,0,.7,0,.6,.7,2,0xdcb68a,.35);return}dum.position.x-=c.x*(1-k);dum.position.z-=c.z*(1-k);dum.position.y+=4*c.h*k*(1-k);dum.rotation.x-=1.5*Math.sin(k*PI)}
function eCeset(d){const c=d.uc,k=d.t/c.l;if(k>=1){if(!c.d){c.d=1;dust(d.u.x,d.u.z,1.2,3)}return}dum.position.x-=c.x*(1-k);dum.position.z-=c.z*(1-k);dum.position.y+=4*c.h*k*(1-k);dum.rotation.x-=(1-k)*5*d.s;dum.rotation.y+=(1-k)*3}
// yere saplanan oklar
const eOk=new T.InstancedMesh(ag,new T.MeshLambertMaterial({color:0x6b3a1c}),220);eOk.frustumCulled=false;eOk.count=0;scene.add(eOk);let eOn=0;const eOd=new T.Object3D();
function eSapla(x,z,a){eOd.position.set(x+(R()-.5)*1.8,.3,z+(R()-.5)*1.8);eOd.rotation.set(.75+R()*.4,a+(R()-.5)*.4,0,'YXZ');eOd.updateMatrix();eOk.setMatrixAt(eOn%220,eOd.matrix);eOn++;eOk.count=Math.min(220,eOn);eOk.instanceMatrix.needsUpdate=true}
// kahramanların üstünde kalan güçler
function eAura(dt){for(const k of HK){const u=hero[k];if(!u||u.hp<=0)continue;if((u.elec>0||u.storm>0)&&R()<dt*9){const a=R()*6.3,b=a+1+R()*2;eSimsek([u.x+Math.cos(a)*1.1,.4+R()*2.6,u.z+Math.sin(a)*1.1],[u.x+Math.cos(b)*1.5,.3+R()*2.4,u.z+Math.sin(b)*1.5],.5,1,.18)}if(u.icy>0&&R()<dt*16)pt(u.x+(R()-.5)*2,.5+R()*2,u.z+(R()-.5)*2,0,.4,0,.7,.45,.1,0xaeeaff,.9,1);if(u.buff>0&&!OWN[k]&&R()<dt*12)pt(u.x+(R()-.5)*1.6,.2,u.z+(R()-.5)*1.6,0,2+R(),0,.6,.4,.08,0xff9a2a,.9,1)}}
// ---------- ekran katmanı: parlama, renk, darbe dalgası, fırtına karanlığı
const pK=new T.OrthographicCamera(-1,1,1,-1,0,1),pS2=new T.Scene(),pQ=new T.Mesh(new T.PlaneGeometry(2,2));pQ.frustumCulled=false;pS2.add(pQ);const pV='varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',pMk=(u,f)=>new T.ShaderMaterial({uniforms:u,vertexShader:pV,fragmentShader:'varying vec2 vU;'+f,depthTest:false,depthWrite:false});
const pOn=ren.capabilities.isWebGL2&&!phone&&!!ren.extensions.get('EXT_color_buffer_float'),pR={};
const pA=pMk({t:{value:null},p:{value:new T.Vector2()}},'uniform sampler2D t;uniform vec2 p;void main(){vec3 c=min(texture2D(t,vU+p).rgb,vec3(5.))+min(texture2D(t,vU-p).rgb,vec3(5.))+min(texture2D(t,vU+vec2(p.x,-p.y)).rgb,vec3(5.))+min(texture2D(t,vU+vec2(-p.x,p.y)).rgb,vec3(5.));c*=.25;float m=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.98,1.5,m),1.);}'),
 pB=pMk({t:{value:null},p:{value:new T.Vector2()}},'uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,vU).rgb*.227;c+=(texture2D(t,vU+p*1.385).rgb+texture2D(t,vU-p*1.385).rgb)*.316;c+=(texture2D(t,vU+p*3.231).rgb+texture2D(t,vU-p*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}'),
 pC2=pMk({t:{value:null},a:{value:null},b:{value:null},px:{value:new T.Vector2()},uF:{value:0},uD:{value:0},uN:{value:0},uO:{value:1},uW:{value:[0,1,2].map(()=>new T.Vector4())}},`uniform sampler2D t,a,b;uniform vec2 px;uniform float uF,uD,uN,uO;uniform vec4 uW[3];
void main(){vec2 u=vU;for(int i=0;i<3;i++){vec2 d=(vU-uW[i].xy)*vec2(uO,1.);float l=length(d);u-=d/max(l,.001)/vec2(uO,1.)*smoothstep(.05,0.,abs(l-uW[i].z))*uW[i].w;}
 vec3 c=texture2D(t,u).rgb,n=(texture2D(t,u+vec2(px.x,0.)).rgb+texture2D(t,u-vec2(px.x,0.)).rgb+texture2D(t,u+vec2(0.,px.y)).rgb+texture2D(t,u-vec2(0.,px.y)).rgb)*.25;
 c=max(c+clamp(c-n,-.1,.1)*.28,0.);float L=dot(c,vec3(.3,.59,.11));
 c*=mix(vec3(1.),vec3(.46,.55,.74),uD*(1.-smoothstep(.95,1.4,L)));c+=texture2D(a,u).rgb*.5+texture2D(b,u).rgb*.55;
 vec3 h=max(c-.82,0.);c=min(c,.82)+.18*(1.-exp(-h/.3));L=dot(c,vec3(.3,.59,.11));
 c=mix(vec3(L),c,1.1);c*=mix(vec3(.9,.96,1.09),vec3(1.02,.99,.97),smoothstep(.12,.62,L));c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.16);
 vec2 v=(vU-.5)*vec2(1.05,1.);c*=1.-.36*smoothstep(.36,.82,length(v));c+=uF*vec3(.5,.68,1.)*.42;c+=(fract(sin(dot(vU+uN,vec2(12.9898,78.233)))*43758.5453)-.5)*.012;gl_FragColor=vec4(c,1.);}`);
let pOl=.85;function pBoy(){if(!pOn)return;for(const k in pR)pR[k].dispose();const v=ren.getDrawingBufferSize(new T.Vector2()),o={type:T.HalfFloatType,format:T.RGBAFormat,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false};pR.s=new T.WebGLMultisampleRenderTarget(v.x*pOl|0,v.y*pOl|0,{...o,depthBuffer:true});pR.s.samples=4;
 for(const [k,q] of [['a',4],['a2',4],['b',10],['b2',10]])pR[k]=new T.WebGLRenderTarget(Math.max(2,v.x/q|0),Math.max(2,v.y/q|0),o);pC2.uniforms.px.value.set(1/(v.x*pOl),1/(v.y*pOl));pC2.uniforms.uO.value=v.x/v.y}
const pGec=(m,h)=>{pQ.material=m;ren.setRenderTarget(h);ren.render(pS2,pK)},eV=new T.Vector3();
function eCiz(dt){eKar+=(eKarT-eKar)*Math.min(1,dt*(eKarT>eKar?9:2.2));eKarT=0;eFl=Math.max(0,eFl-dt*2.6);if(phase&&!partG)eAura(dt);for(let i=eW.length;i--;)if((eW[i].t+=dt*2.1)>=1)eW.splice(i,1);
 if(!pOn||low>1||!pR.s){ren.render(scene,cam);return}
 ren.setRenderTarget(pR.s);ren.render(scene,cam);const A=pA.uniforms,B2=pB.uniforms,C2=pC2.uniforms,bl=(g,h,x,y)=>{B2.t.value=pR[g].texture;B2.p.value.set(x/pR[g].width,y/pR[g].height);pGec(pB,pR[h])};
 A.t.value=pR.s.texture;A.p.value.set(1/pR.s.width,1/pR.s.height);const sh=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;pGec(pA,pR.a);bl('a','a2',1,0);bl('a2','a',0,1);bl('a','b',0,0);for(let i=0;i<2;i++){bl('b','b2',1+i,0);bl('b2','b',0,1+i)}
 C2.t.value=pR.s.texture;C2.a.value=pR.a.texture;C2.b.value=pR.b.texture;C2.uF.value=eFl;C2.uD.value=eKar;C2.uN.value=R();for(let i=0;i<3;i++){const w=eW[i],q=C2.uW.value[i];if(!w){q.set(0,0,9,0);continue}eV.set(w.x,.6,w.z).project(cam);const s=eV.x;q.set(s*.5+.5,eV.y*.5+.5,Math.sqrt(w.t)*.3*w.r*(26/Math.max(12,cm.d)),.022*w.k*(1-w.t))}
 pGec(pC2,null);ren.shadowMap.autoUpdate=sh}
function shoot(s,t,d,mag,gun){if(!gun)sfx(mag?'esinti':'yay',s.x,s.z,mag?.22:.36);const m=new T.Mesh(gun?gg:mag?bg:ag,gun?gm:mag?bm:am);scene.add(m);arrows.push({m,s,t,d,gun,q:t.b?kx(t,s):null,x:s.x,z:s.z,y0:s.b?5:1.6+(s.y||0),k:0,l:Math.max(gun?.06:.12,dist(s,t)/(gun?48:mag?26:22))})}
function strike(u,t){let d=u.dmg*(u.buff>0?1.5:1);u.ani=.3;if(u.miss>0&&R()<.6)return;
 if(u.type=='yenice'){if(dist(u,t)-t.r<=2*M+.05){u.mel=1.6*VH;u.cd=VH;sfx(R()<.5?'kilic':'savur',t.x,t.z,.4);return hurt(t,d*.75,u)}sfx('tufek',u.x,u.z,.55);{const sx=Math.sin(u.a),sz=Math.cos(u.a);pt(u.x+sx*1.9,1.6,u.z+sz*1.9,0,0,0,.12,1.9,.8,0xffc85a,1,1);for(let i=0;i<4;i++)pt(u.x+sx*(1.9+i*.35),1.6,u.z+sz*(1.9+i*.35),sx*2.5+(R()-.5),.5+R()*.5,sz*2.5+(R()-.5),1+R()*.8,.5,1.9,0xefe9e0,.5,0,0,1.6)}return shoot(u,t,d,0,1)}
 if(u.rng>6)return shoot(u,t,d,u.type=='yagmur');
 if(!t.b&&R()<.4){burst((u.x+t.x)/2,(u.z+t.z)/2,0xfff2c0,1,1.5);sfx(isB(t)||R()<.7?'kilic':'savur',t.x,t.z,.42)}else if(!t.b)sfx('savur',u.x,u.z,.35);hurt(t,d,u);
 if(u.key=='efe'){for(const f of foes(t.x,t.z,2.2))if(f!=t)hurt(f,d*.4,u);if(u.elec>0){let n=0;for(const f of foes(t.x,t.z,7)){if(n++>3)break;bolt(f.x,f.z,u.x,2.2,u.z);hurt(f,28)}}if(u.icy>0)for(const f of foes(t.x,t.z,2.5))frz(f,1.1);sfx('savur',u.x,u.z,.5)}
 if(u.type=='trol'){for(const f of ally(t.x,t.z,2.6))if(f!=t)hurt(f,d*.45,u);dust(t.x,t.z,1.8,5);shake(t.x,t.z,.12)}
 if(isB(u)){for(const f of ally(t.x,t.z,3.5))if(f!=t)hurt(f,d*.5,u);ring(t.x,t.z,4,0xff3b8a)}}
const frz=(f,t)=>f.frz=Math.max(f.frz,isB(f)?t*.3:t);
function target(u){if(u.taunt>0&&u.tb&&u.tb.hp>0)return u.tb;
  if(u.ark){let b=null,m=12;for(const t of U)if(t.team&&t.hp>0&&t!=u.ark.t&&!t.b&&!t.sur&&!t.nt&&!t.hold&&!ayri(u.x,u.z,t)){const d=dist(u,t)-t.r;if(d<m&&(u.ark.dx==null||d<(cvKal(u.ark.t)?12:!u.ark.h?7:hyp(t.x-u.ark.t.x,t.z-u.ark.t.z)>hyp(u.ark.dx,u.ark.dz)-3?12:4.5))){m=d;b=t}}return b||u.ark.t}
  // yeniçeri: düşman dibine gelince tüfeği bırakıp kılıç çeker
  if(u.type=='yenice'&&!u.force){let b=null,m=2*M;for(const t of U)if(t.team!=u.team&&t.hp>0&&!t.sur&&!t.b&&!t.hold){const d=dist(u,t)-t.r;if(d<=m){m=d;b=t}}if(b){if(!(u.mel>0))u.cd=Math.min(u.cd,.4);return b}}
  if(u.ord&&u.ord.sur&&u.rng<6)u.ord=null;if(u.ord&&u.ord.hp>0){if(akin&&!u.key&&u.ord.b){let b=null,m=surR(u)>KSR-7?2.2:u.rng>6?10:6;for(const t of U)if(t.team!=u.team&&t.hp>0&&!t.b&&!t.sur&&!t.nt){const d=dist(u,t)-t.r;if(d<m){m=d;b=t}}if(b)return b}/* bina emri almış asker, dibine düşman gelince önce onunla dövüşür */if(u.key||u.rng>6||u.ord.b)return u.ord;if(!(u.ara&&u.ara.hp>0&&dist(u,u.ara)<11)){u.ara=null;if(u.bek&&!((u.bt=(u.bt||R()*20|0)-1)>0)){u.bt=20+R()*15|0;u.ara=bosta(u)}}return u.ara||u.ord}u.ord=u.ara=null;if(u.force)return null;if(OWN[u.key]&&!u.own&&kapiVar()&&hero[OWN[u.key]].ord==gate)return gate;// köpek, sahibiyle birlikte kapıya vururif(OWN[u.key]&&!u.own&&kapiVar()&&hero[OWN[u.key]].ord==gate)return gate;// köpek, sahibiyle birlikte kapıya vurur
 // askerler: kılıçlı 4 m; okçu ve yeniçeri menziline giren düşmana yerinden ateş eder; Efe Mert ya da Yağmur 5 m (okçu 8 m) yakında savaşıyorsa katılırlar. Saldırı emrinde (asl) geniş bakarlar
 const sold=!u.team&&!u.key,far=u.rng>6,full=!sold||u.asl||u.cem&&!far||['efe','yagmur'].some(k=>{const h=hero[k];return h.hp>0&&h.tg&&h.tg.hp>0&&dist(h,u)-1<M*(far?8:5)});
 const A=u.key?8.5:u.team?(u.wave?10:11):full?9.5:M*(far?6:4)+u.r,R0=Math.max(A,far?u.rng+(full?1:0):0);let best=null,bd=1e9;const tie=sold&&u.post&&!u.asl&&!(u.mad>0),lost=t=>tie&&hyp(t.x-u.gx,t.z-u.gz)>u.rng+6;
 for(const t of U){if(t.team==u.team||t.hp<=0||t.nt||t.sur&&u.rng<6||ayri(u.x,u.z,t)||(t.hold&&u.gz<-190))continue;const d=dist(u,t)-t.r;if(d>(t.b?Math.min(7,R0):R0)||lost(t))continue;const s=d+(t.b?3:far||u.key||!t.nS?0:Math.max(0,t.nS-(u.tg==t?1:0)-kap(t)+1)*1.7);if(s<bd){bd=s;best=t}}
 if(!best&&sold){if(u.tg&&u.tg.hp>0&&dist(u,u.tg)<(far&&tie?u.rng:14)&&!lost(u.tg))return u.tg;if(u.asl&&hyp(u.gx-u.x,u.gz-u.z)<3)u.asl=false}return best}
function go(u,x,z,dt,m=1){
 if((u.z-WZ)*(z-WZ)<0){const s=Math.sign(u.z-WZ),k=(WZ-u.z)/(z-u.z);if(Math.abs(u.x+(x-u.x)*k)>GW-1){if(Math.abs(u.x)<=GW-1)z=WZ-s*3;else z=WZ+s*2;x=cl(u.x,-GW+1.6,GW-1.6)}}// surdan yalnız kapıdan geçilir
   if(phase>3&&u.z<-80&&(Math.abs(u.x-TX)<60||Math.abs(x-TX)<60))[x,z]=surYol(u,x,z);
  let dx=x-u.x,dz=z-u.z,d=hyp(dx,dz);if(d<.05)return;const s=Math.min(d,u.sp*HR*dt*m*(u.slow>0?.45:1)*(u.haste>0?1.4:1));if(!u.team&&!u.sur&&!u.bek){const a0=Math.atan2(dx,dz),y=yonu(u,a0,d);if(y){u.yy=(u.yy||0)+(y-(u.yy||0))*Math.min(1,dt*9);dx=Math.sin(a0+u.yy)*d;dz=Math.cos(a0+u.yy)*d}else u.yy=0}if(!u.team&&!u.key&&!u.b&&!u.sur&&!u.force&&u.tg&&Math.abs(u.z-WZ)>6){/* yolu tıkanan asker yerinde koşmaz: durur, biraz bekleyip yeniden dener */if(!(time-u.tS<.25)){u.tX=u.x;u.tZ=u.z;u.tT=0}u.tS=time;if((u.tT+=dt)>.5){if(hyp(u.x-u.tX,u.z-u.tZ)<u.sp*HR*u.tT*(u.slow>0?.13:.34)&&hyp(x-u.x,z-u.z)>1.2){u.dnK=Math.min(6,(u.dnK||1)*1.6);u.dn=(u.dbk||u.ark||u.rng>6?u.dnK:Math.min(u.dnK,1.1))*(.8+R()*.5)}else u.dnK=1;u.tX=u.x;u.tZ=u.z;u.tT=0}}u.x+=dx/d*s;u.z+=dz/d*s;const a=Math.atan2(dx,dz);u.a+=Math.atan2(Math.sin(a-u.a),Math.cos(a-u.a))*Math.min(1,dt*10);u.mv=.15;if(R()<dt*(u.type=='cav'?5:u.key?3:.7))pt(u.x-dx/d*.5,.25,u.z-dz/d*.5,-dx/d*.6,.5+R()*.5,-dz/d*.6,.7+R()*.4,.5,1.5,0xdcb68a,.33,0,0,1)}
const TM=['hit','mad','slow','frz','fear','buff','elec','icy','miss','haste','taunt','storm','shT','ani','mv','cd','giant','mel','acik','dok','gok','zp'];
const zmin=()=>phase>3?-238:phase==3||(phase==2&&!gateUp())?(st2=='akin'||st2=='bayrak'?-124:-169):phase==2?WZ+1.1:-H;
function sim(dt){surT=0;if(partG||secG)return;time+=dt;if((sirT-=dt)<=0){sirT=.18;sira()}if(phase>6)ckU.value+=dt;if(sahG)sahTik(dt);srbTick(dt);hatTick(dt);palaTick(dt);patron(dt);if(north)watch(dt);
 for(const u of U){for(const k of TM)if(u[k]>0)u[k]-=dt;if(u.shT<=0)u.sh=0;
  if(u.hp<=0){if(u.key){u.down-=dt;if(u.down<=0)revive(u)}continue}
  if(u.b){bldStep(u,dt);continue}
  if(u.key){u.hp=Math.min(u.max,u.hp+dt*(u.tg?3:14));if(OWN[u.key]&&!u.own){const o=hero[OWN[u.key]];if(o.hp>0){u.gx=o.x+(u.key=='dobbie'?1.8:-1.8);u.gz=o.z+1.6;u.force=dist(u,o)>15}}}
  if(u.sur){nobet(u,dt);continue}
   if(u.cik>0){cikTik(u,dt);continue}if(sahG&&u.team)continue;
   if(u.hold){u.a=u.hold==2?0:PI;continue}
  if(u.frz>0)continue;
  if(u.fear>0){go(u,u.x+(u.x-u.fx)*3+.01,u.z+(u.z-u.fz)*3,dt,.8);continue}
  u.th-=dt;if(u.th<=0||(u.tg&&u.tg.hp<=0)){u.th=.25+R()*.15;u.tg=target(u)}
  const t=u.tg;
  // Ölüm Valisi durup savaşır: menzilinde kimse yoksa bekler, sonra en çok 1,3 saniye yürüyüp yine durur; yerinden 16 birimden fazla uzaklaşmaz
   if(u.son&&yariA&&!u.yur){u.tg=null;u.a+=Math.atan2(Math.sin(PI-u.a),Math.cos(PI-u.a))*Math.min(1,dt*4);continue}if(u.yur){const q=u.yur;if(hyp(q[0]-u.x,q[1]-u.z)<1){u.yur=null;u.yx=q[0];u.yz=q[1];u.a=PI}else{go(u,q[0],q[1],dt,1.7);continue}}
       // Korku Meleği yerinden ayrılmaz: yanındakine tırpan, uzaktakine şimşek
    if(u.type=='melek'){if(u.yx==null){u.yx=u.x;u.yz=u.z}u.x=u.gx=u.yx;u.z=u.gz=u.yz;if(u.gok>0||!t||t.hp<=0)continue;if(dist(u,t)-t.r>u.rng){const a=Math.atan2(t.x-u.x,t.z-u.z)-u.a;u.a+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*5);if(u.cd<=0&&dist(u,t)<=13){u.cd=VH*u.rate*1.2;u.ani=.3;eSimsek([u.x,5.2,u.z],[t.x,1.3,t.z],.9,3,.36,0xc46bff,2.2);burst(t.x,t.z,0xa35bff,6,1.4);hurt(t,u.dmg*.7,u)}continue}}
else if(u.type=='lucifer'&&u.gok>0)continue;else if(u.agir){if(u.yx==null){u.yx=u.lord?u.gx:u.x;u.yz=u.lord?u.gz:u.z;u.dur=1.5;u.adm=0}u.gx=u.yx;u.gz=u.yz;if(t&&t.hp>0){if(dist(u,t)-t.r<=u.rng){u.dur=2;u.adm=0}else{if(u.adm>0){u.adm-=dt;go(u,t.x,t.z,dt);if(u.adm<=0)u.dur=3}else{u.dur-=dt;const a=Math.atan2(t.x-u.x,t.z-u.z)-u.a;u.a+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*5);if(u.dur<=0&&hyp(t.x-u.yx,t.z-u.yz)<(u.type=='melek'?10:u.type=='lucifer'?20:16))u.adm=1.3}continue}}}
  if(t&&t.hp>0){u.set=0;const d=dist(u,t)-t.r;
   // sırası gelmeyen, iki adım geride yüzü düşmana dönük bekler
   if(u.dn>0&&!u.force&&d>erim(u,t)){u.dn-=dt;const a=Math.atan2(t.x-u.x,t.z-u.z);u.a+=Math.atan2(Math.sin(a-u.a),Math.cos(a-u.a))*Math.min(1,dt*5)}
   else if(u.ark&&t==u.ark.t){const q=u.ark,l=hyp(q.x-u.x,q.z-u.z);if(l>(u.arY?.35:1.4)&&!((u.arT=(u.arT||0)+dt)>40)){u.arY=1;q.dx!=null?dolan(u,t,q,dt,1):go(u,q.x,q.z,dt,.95)}else{u.arY=0;if(l<1)u.arT=0;u.a+=Math.atan2(Math.sin(q.a-u.a),Math.cos(q.a-u.a))*Math.min(1,dt*4)}}
    else if(u.okY&&u.okY.t==t&&!u.okY.v){const q=u.okY;if(hyp(q.x-u.x,q.z-u.z)<.4||(q.s+=dt)>(q.dx!=null?34:16)){q.v=1;u.uz=t}else if(q.dx!=null){if(u.cd<=0&&d<=u.rng+4){u.cd=VH*u.rate*(1+R()*.3);strike(u,t)}dolan(u,t,q,dt,1)}else go(u,q.x,q.z,dt)}
     else if(u.onY&&u.onY.t==t&&!u.onY.v&&hyp(u.onY.x-u.x,u.onY.z-u.z)>(u.onY.y?2:.5)){const q=u.onY;q.y=0;if((q.s+=dt)>30)q.v=1;if(d<=erim(u,t)&&u.cd<=0){u.cd=VH*u.rate*(.9+R()*.2);strike(u,t)}dolan(u,t,q,dt,1)}
    else if(u.dbk){const a=Math.atan2(t.x-u.x,t.z-u.z);if(d>u.dbk+(u.dY?0:1.8)&&!(u.sk>.05)){u.dY=1;go(u,kx(t,u),kz(t,u),dt,.85)}else{u.dY=0;u.a+=Math.atan2(Math.sin(a-u.a),Math.cos(a-u.a))*Math.min(1,dt*6)}if(u.cd<.3)u.cd=.3}
   else if(u.bek&&!t.b&&!(u.onY&&u.onY.t==t)){const a=Math.atan2(t.x-u.x,t.z-u.z);if(d>u.rng+2.8)go(u,t.x,t.z,dt,(u.team?.8:1)*ilr(u));else u.a+=Math.atan2(Math.sin(a-u.a),Math.cos(a-u.a))*Math.min(1,dt*7);if(u.cd<.4)u.cd=.4}
   else if(d<=erim(u,t)){if(u.onY){u.onY.y=1;u.onY.s=0}if(u.rng>6)u.uz=t;const a=Math.atan2(kx(t,u)-u.x,kz(t,u)-u.z);u.a=a;const dus=u.team&&!isB(u);if(dus&&u.ilk!=t){u.ilk=t;u.cd=Math.max(u.cd,.4+R()*.8)}/* yanına gelen düşman önce durur, sonra vurur */if(u.cd<=0){u.cd=VH*u.rate*(dus?1.35+R()*.45:.9+R()*.2);strike(u,t)}}else go(u,kx(t,u),kz(t,u),dt,(u.team&&!u.agir&&!t.b&&d<8?.76:1)*ilr(u))}
  else{const d=hyp(u.gx-u.x,u.gz-u.z);const so=!u.team&&!u.key;u.st=d<.7?(u.st||0)+dt:0;const ko=u.key&&OWN[u.key]&&!u.own&&hero[OWN[u.key]].hp>0?hero[OWN[u.key]]:null;if(d>(ko&&ko.mv>0?.12:!so?.5:u.set||u.st>1?.95:.12)){u.set=0;go(u,u.gx,u.gz,dt,ko?cl(ko.sp/u.sp*d/.9,.12,1):1)}/* köpek yaklaşınca sahibinin hızına uyar: dur kalk yapmadan akar */else if(so&&!u.set)u.set=u.post=1;else if(u.fa!=null&&!(u.key&&OWN[u.key]))u.a+=Math.atan2(Math.sin(u.fa-u.a),Math.cos(u.fa-u.a))*Math.min(1,dt*6);if(d<(u.key?.7:2)||(u.fT>0&&(u.fT-=dt)<=0))u.force=false;if(u.wave&&u.shr&&d<4&&u.shr.own==1){u.shr=null;u.gx=R()*4-2;u.gz=R()*4-2}}}
 // itişme
 const n=U.length;for(let i=0;i<n;i++){U[i].er=yer1(U[i]);U[i].sk=0}for(let i=0;i<n;i++){const a=U[i];if(a.hp<=0)continue;for(let j=i+1;j<n;j++){const b=U[j];if(b.hp<=0||a.sur||b.sur||a.cik>0||b.cik>0||(a.b&&b.b))continue;if((a.set||b.set)&&a.team==b.team&&!a.b&&!b.b){/* dururken üst üste binen askerler yan yana açılır ve yeni yerinde kalır */if(a.team||a.mv>0||b.mv>0||a.cem||b.cem||a.nob||b.nob)continue;const X=b.x-a.x,Z=b.z-a.z,l=hyp(X,Z),en=1.12;if(l>=en)continue;const w=(i*2.4+j)%6.28,ex=l>.05?X/l:Math.cos(w),ez=l>.05?Z/l:Math.sin(w),m=(en-l)*.5*Math.min(1,dt*6);if(!a.key){a.x-=ex*m;a.z-=ez*m;a.gx-=ex*m;a.gz-=ez*m}if(!b.key){b.x+=ex*m;b.z+=ez*m;b.gx+=ex*m;b.gz+=ez*m}continue}const dx=b.x-a.x,q=a.er+b.er;if(dx>q||dx<-q)continue;const dz=b.z-a.z;if(dz>q||dz<-q)continue;const d=hyp(dx,dz)||.01;if(d<q){const A=a.b||a.agir&&!b.b,B1=b.b||b.agir&&!a.b,sa=a.team==b.team&&!a.b&&!b.b?(q-d)/q:0;if(sa){if(Math.sin(a.a)*dx+Math.cos(a.a)*dz>0)a.sk+=sa;if(Math.sin(b.a)*dx+Math.cos(b.a)*dz<0)b.sk+=sa}const kA=a.key&&!b.key?.4:b.key&&!a.key?1.6:1,sz=!A&&!B1&&(suz(a)||suz(b))?a.team==b.team?.12:.4:1,p=sz*(q-d)/d*(A||B1?1:.5)*Math.min(1,dt*22);if(!A){const w=B1?1:.5*kA;a.x-=(dx||.01)*p*w;a.z-=dz*p*w}if(!B1){const w=A?1:.5*(2-kA);b.x+=(dx||.01)*p*w;b.z+=dz*p*w}}}}
 for(const u of U)if(!u.b&&!u.sur){if(phase>3)surIt(u);for(const x of [-FX,FX]){const dx=u.x-x,d=hyp(dx,u.z)||.01;if(d<5){u.x=x+dx/d*5;u.z=u.z/d*5}}if(u.z<-H)for(const e of ENG){const dx=u.x-e[0],dz=u.z-e[1],d=hyp(dx,dz)||.01;if(d<e[2]){u.x=e[0]+dx/d*e[2]-dz/d*.05;u.z=e[1]+dz/d*e[2]+dx/d*.05}}u.x=cl(u.x,-W,ex(u.z));if(!u.grave)u.z=cl(u.z,zmin(),H);else if(gateUp())u.z=Math.min(u.z,WZ-1.4);if(Math.abs(u.z-WZ)<1.1&&(Math.abs(u.x)>GW-.4||gateUp()))u.z=WZ+(u.z>WZ?1.1:-1.1)}
 for(let i=arrows.length;i--;){const a=arrows[i];a.k+=dt/a.l;if(a.k>=1){scene.remove(a.m);arrows.splice(i,1);if(a.m.material==am&&R()<.5)eSapla(a.t.x,a.t.z,a.m.rotation.y);if(a.t.hp>0){hurt(a.t,a.d,a.s);if(a.s.type=='yagmur')burst(a.t.x,a.t.z,0x9ff6ff,3)}continue}
  const k=a.k,y=a.y0+(1.2+(a.t.y||0)-a.y0)*k+(a.gun?0:Math.sin(k*PI)*1.6);const tx=a.q==null?a.t.x:a.q;a.m.position.set(a.x+(tx-a.x)*k,y,a.z+(a.t.z-a.z)*k);a.m.rotation.y=Math.atan2(tx-a.x,a.t.z-a.z);if(a.m.material==bm)pt(a.m.position.x,y,a.m.position.z,(R()-.5),(R()-.5),(R()-.5),.35,.9,.15,0x7fe6ff,.8,1)}
 for(let i=zones.length;i--;){const z=zones[i];if(!z)continue;z.t+=dt;if(z.t>z.n*.5){z.n++;skG=z.sg||1;z.tick(z);skG=1}if(z.t>z.life&&zones[i]==z)zones.splice(i,1)}
 for(let i=U.length;i--;)if(U[i].hp<=0&&!U[i].key)U.splice(i,1);
 skSay(dt);const cr=rate();for(const k in cds)if(cds[k]>0)cds[k]-=dt*cr;
 // tapınaklar
 let inc=2;for(const s of SH){let a=0,b=0;for(const u of U)if(!u.b&&u.hp>0&&hyp(u.x-s.x,u.z-s.z)<6.5)u.team?b++:a++;
   // bayrağı yalnız kahraman çeker: yanına gelir, tuşa basılır. Asker tek başına alamaz, bizim olanı korur
   if(s.cek){const h=s.cek;if(hero[h.key]!=h)s.cek=0;else if(h.hp<=0||h.away||hyp(h.x-s.x,h.z-s.z)>9){s.cek=0;say('Haberci','Bayrak yarım kaldı. Kahramanı yeniden tapınağa getir.')}else if(!b)s.p=Math.min(1,Math.max(0,s.p)+dt/3)}
   else if(b&&!a)s.p=Math.max(-1,s.p-dt/5);
   else if(s.own==0){if(a&&!b)s.p=Math.min(1,s.p+dt/4)}
   else{if(s.p>0)s.p=Math.max(0,s.p-dt/4);else if(s.own==1&&s.p>-1&&!a)s.p=Math.max(-1,s.p-dt/5);
    if(a&&!b&&sayT<=0&&!(time<cekU)&&!cekKim(s)){cekU=time+16;say('Haberci',Object.values(hero).some(h=>h&&cekY(h,s))?'Kahramanını seç, sonra "Bayrağı göndere çek" tuşuna bas.':'Bu tapınağın bayrağını ancak bir kahraman indirebilir. Bir kahramanı buraya getir.')}}
  if(s.p>=1&&s.own!=0){s.own=0;s.cek=0;ring(s.x,s.z,8,0xff3b3b,1);chord(523,784);say('Haberci','Tapınak bizim. Altın gelirin arttı.')}if(s.p<=-1&&s.own!=1){if(s.own==0)say('Haberci','Bir tapınağı kaybettik!');s.own=1}
  if(s.own==0)inc+=2;bayCek(s.b,s.p)}if(phase>1&&kaleV<1)bayCek(keepM.userData.bay,kaleV=Math.min(1,kaleV+dt/3));
 if(north)inc+=3;halkTik(dt);karTik(dt);if(phase>4){const n=bdk?bdk.staff:0;inc+=1+n*.55;food+=n*.35*dt}inc*=fren();petals+=inc*dt;income=inc+pazarlar(dt);frenDe();
 explore(dt);gusTik(dt);pending(dt);dogs(dt);story(dt)}
let income=2,dt5=0,bdk=null,castle=null;
function revive(u){const o=OWN[u.key]&&hero[OWN[u.key]];u.hp=u.max;u.tg=null;u.own=false;const c=dayan?[TX+(o?3:0)*(u.key=='sofie'?1:-1),TZ+9]:phase>4?[KX+(o?3:0)*(u.key=='sofie'?1:-1),-206]:phase==4||met?[-28+VX,-140]:phase>1?[0,8]:cp.slice();if(phase<7&&o&&o.hp>0)c[0]=o.x,c[1]=o.z+2;if(phase>6)say(NM[u.key],dayan?'Döndüm, savaşa devam!':'Döndüm! Büyük kaledeyim.');u.x=u.gx=c[0];u.z=u.gz=c[1];hsh[u.key].visible=true;ring(u.x,u.z,4,0xffb52e)}
// kentteki Burritos de Kadas yaralı askere taco atar: canının üçte biri dolar (kahramanda onda biri)
const tcG=new T.CylinderGeometry(.5,.5,.3,12,1,false,0,PI),tcI=new T.BoxGeometry(.24,.18,.86),tcM=[0xf2b23a,0x5fae3c].map(c=>new T.MeshBasicMaterial({color:c}));
function tacoAt(b,a){a.tcb=time+6;const m=new T.Mesh(tcG,tcM[0]),i=new T.Mesh(tcI,tcM[1]);m.rotation.z=-PI/2;m.rotation.order='YXZ';i.position.x=-.05;m.add(i);if(a.hp>0)a.hp=Math.min(a.max,a.hp+a.max*(a.key?.1:.34));scene.add(m);const x=b.x,z=b.z;let ok=0;
 fx.push({m,t:0,life:.75,up(q){m.position.set(x+(a.x-x)*q,3+Math.sin(q*PI)*4-1.6*q,z+(a.z-z)*q);m.rotation.y=q*9;if(q>.93&&!ok){ok=1;if(a.hp>0){burst(a.x,a.z,0x8dffb8,5,1.2);pt(a.x,2.4,a.z,0,1.4,0,.8,.9,.3,0x8dffb8,.9,1)}}}})}
function bldStep(b,dt){const bt=b.type=='bigtower';if(!b.nt&&(bt||b.type=='tower'||b.type=='keep'||b.type=='castle')){if(b.cd<=0){let t=null,d=(bt?19:14)+(b.gl?3:0);for(const f of U)if(f.team!=b.team&&f.hp>0&&!f.nt&&!f.hold&&!ayri(f.x,f.z,b)){const q=dist(f,b);if(q<d){d=q;t=f}}if(t){b.cd=VH*(b.r>4?.5:.75);shoot(b,t,b.team?17*diff:(bt?52:24)*(b.gl?1.6:1))}else b.cd=.3}}
 if(b.type=='keep'&&phase<4||b.type=='koy'&&met)for(const u of ally(b.x,b.z,b.type=='koy'?26:20))if(!u.tg)u.hp=Math.min(u.max,u.hp+dt*4);
 if(b.type=='altar')for(const u of ally(b.x,b.z,b.gl?18:14))u.hp=Math.min(u.max,u.hp+dt*(b.gl?14:7));
 if(b.sube&&phase>7&&!kd&&(b.tc=(b.tc||0)-dt)<=0){b.tc=1;ally(b.x,b.z,22).filter(a=>!a.b&&!a.nt&&a.hp<a.max*.85&&!(a.tcb>time)).sort((p,q)=>p.hp/p.max-q.hp/q.max).slice(0,2).forEach(a=>tacoAt(b,a))}
 if(b.type=='bdk')for(const u of U)if(u.type=='asci'&&u.hp>0&&b.staff<8&&dist(u,b)<7){u.hp=0;sel.delete(u);b.staff++;burst(b.x,b.z+3,0xff6f5e,8,2);chord(659,784);say('Aşçı','Mutfak bizde! '+b.staff+'/8 aşçı çalışıyor.')}
 if(b.q>0&&(b.q-=dt)<=0){const out=Math.abs(b.x)>40&&b.z>-H,c=b.z<-H?b.x:b.x-Math.sign(b.x)*(out?6:-5),z=b.z<-H?b.z+(b.type=='castle'?12:6):b.z*(out?.6:1);const q0=SQ;b.qk=='koylu'?meksikali(b,c,z):squad(0,b.qk,c,z,b.qk=='asci'?2:6);if(b.gl)for(const a of U)if(!a.team&&a.sq>q0)gucAsker(a);chord(392,523);say('Haberci',b.qk=='asci'?'2 aşçı aramıza katıldı.':TN[b.qk]+' birliği hazır.');if(b.ql&&b.ql.length){b.qk=b.ql.shift();b.q=8}}}
// ---------- yetenekler
const near=(u,r)=>{let b=null,d=r+.05;for(const f of U)if(f.team&&f.hp>0){const q=dist(f,u)-f.r;if(q<d){d=q;b=f}}return b};
const rate=()=>phase==3?4:phase==9?3:phase==6||phase==7?2:1;
const pw=()=>1.4*(1+.3*(lvl-1))*skG,shield=(u,v,t)=>{u.sh=Math.max(u.sh,v*pw());u.shT=t};
// yetenekler düşmana ve ahşap kapıya işler
const kapiVar=()=>phase==2&&gateUp(),hedef=(x,z,r)=>{const L=foes(x,z,r);if(kapiVar()&&hyp(x-cl(x,-GW,GW),z-WZ)<r+.5)L.push(gate);return L};
const SK=[
{id:'pala',n:'Şahin Pala',w:['efe'],cd:6,r:13,f(u,t){const a=Math.atan2(t.x-u.x,t.z-u.z);u.a=a;u.cd=Math.max(u.cd||0,PALS+.15);palaT={u,sg:skG,x:u.x,z:u.z,ox:u.x,oz:u.z,dx:Math.sin(a),dz:Math.cos(a),t:-.15,b:0,s:new Set};snd(700,.35,.07,'sawtooth',150)}},
{id:'nara',n:'Savaş Narası',w:['efe'],cd:16,f(u){for(const a of ally(u.x,u.z,14)){a.buff=9;pt(a.x,.4,a.z,0,2.4,0,.7,1.1,.3,0xff8a1c,.8,1);pt(a.x,1.6,a.z,(R()-.5),2+R(),(R()-.5),.8,.4,.1,0xffc050,1,1)}eIz(u.x,u.z,9,'run',0xff8a1c,1.8,{k:1.7,add:1,don:.9,yay:.35});for(const [g,r] of [[0,14],[1,10]])ring(u.x,u.z,r,g?0xffe09a:0xff9a1c,.9-g*.2);eSutun(u.x,u.z,1.7,9,0xff9a2a,1,1.2);eDalga(u.x,u.z,1.1,1.5);shake(u.x,u.z,.3);snd(160,.6,.1,'sawtooth',260)}},
{id:'gunes',n:'Güneş Darbesi',w:['efe'],cd:20,l:2,r:13,f(u,t){u.x=t.x-.8;u.z=t.z-.8;const X=t.x,Z=t.z;for(const f of hedef(X,Z,8)){hurt(f,150*pw());frz(f,1.5)}eSutun(X,Z,4.4,24,0xffb43a,1.1,1.8);eIz(X,Z,7.5,'yan',0x1c0d06,8,{a:.9});eIz(X,Z,8,'cat',0xff7a1c,2.8,{k:2.4,add:1,yay:.22});eIz(X,Z,8.5,'run',0xffd05a,1.4,{k:1.6,add:1,don:1.6,yay:.3});ring(X,Z,10,0xffe27a,.7);ring(X,Z,7,0xffa040,.5);boom(X,Z,1.1);eKiv(X,1,Z,34,0xffc860,13,.8);eSavur(X,Z,8,1.25);eDalga(X,Z,1.7,1.6);eParla(.4);shake(X,Z,.85);flash(X,Z,3.4,0xffb850,6);snd(90,.7,.14,'sawtooth',40)}},
{id:'donus',n:'Dönen Pala',w:['efe'],cd:12,r:5.5,f(u){const L=2;u.spin=L;u.spR=PI*4;u.dok=L+.05;for(const [r,c,a,y,o] of [[6.7,0xff7d18,0,1.3,1],[6.7,0xff7d18,PI,1.5,1],[4.7,0xfff2c4,1.2,2.1,.8],[4.7,0xfff2c4,1.2+PI,.9,.8]])eYay(u,r,c,L,{don:1,dal:1,a0:a,y,o,k:1.8});eIz(u.x,u.z,7,'run',0xffb02e,L,{k:1.3,add:1,don:5,yay:.3});
  const m=new T.Object3D();eKoy(Object.assign(m,{material:mat}),L,(k,dt)=>{if(!dt||u.hp<=0)return;for(let i=0;i<(low?1:4);i++){const a=R()*6.3,r=3+R()*3.4,s=11;if(R()<dt*30)pt(u.x+Math.cos(a)*r,.3,u.z+Math.sin(a)*r,Math.sin(a)*s,1+R()*3,-Math.cos(a)*s,.7+R()*.4,.9,2.6,0xd6b083,.36,0,0,1.6);if(R()<dt*34)pt(u.x+Math.cos(a)*r,.8+R()*1.4,u.z+Math.sin(a)*r,Math.sin(a)*s*1.2,1+R()*3,-Math.cos(a)*s*1.2,.45,.38,.06,R()<.5?0xffe9a0:0xff9a2a,1,1,0,1)}});
  zone({x:u.x,z:u.z,life:L-.02,tick(z){if(u.hp<=0||z.n>4)return;for(const f of hedef(u.x,u.z,6))hurt(f,u.dmg*1.5*(u.buff>0?1.5:1));const son=z.n==4;eSavur(u.x,u.z,6.2,son?1.15:.4);ring(u.x,u.z,son?9:6.5,0xffe27a,.45);eDalga(u.x,u.z,son?1.3:.45,son?1.2:.8);shake(u.x,u.z,son?.5:.16);flash(u.x,u.z,son?2.4:1.2,0xffc050,3);if(son){eKiv(u.x,1.2,u.z,26,0xffd070,12,.7);eIz(u.x,u.z,6.5,'cat',0xff9a2a,1.6,{k:1.9,add:1})}snd(620,.4,.07,'sawtooth',180)}})}},// 4 tur, her turda 1,5 kat: toplam 6 kat; dönerken hasar almaz
{id:'meydan',n:'Meydan Oku',w:['dobbie'],cd:12,r:10,f(u){for(const f of hedef(u.x,u.z,11)){f.taunt=5;f.tb=u;f.tg=u;pt(f.x,3,f.z,0,.6,0,.7,.9,.3,0xff2f5f,.9,1)}shield(u,260,6);eIz(u.x,u.z,7,'run',0xff2f6a,1.5,{k:1.5,add:1,don:-1.4,yay:.3});eIz(u.x,u.z,5,'cat',0xff3b5f,1.4,{k:1.8,add:1});ring(u.x,u.z,11,0xd3266f,.8);eDalga(u.x,u.z,1,1.3);shake(u.x,u.z,.3);snd(240,.18,.12,'sawtooth',120)}},
{id:'gogus',n:'Göğüs Ger',w:['dobbie'],cd:14,f(u){for(const a of ally(u.x,u.z,9)){shield(a,a.key?160:50,8);pt(a.x,1.2,a.z,0,.5,0,.8,2.2,1.4,0x1fd6cc,.5,1)}eIz(u.x,u.z,8,'run',0x1fd6cc,1.8,{k:1.5,add:1,don:.8,yay:.35});eSutun(u.x,u.z,8.6,3.4,0x1fd6cc,1.3,.9);ring(u.x,u.z,9,0x17b5ae,.8);snd(300,.4,.07)}},
{id:'gulle',n:'Gülle Dalışı',w:['dobbie'],cd:15,l:2,r:14,f(u,t){const x=u.x,z=u.z,d=dist(u,t)||1;for(const f of U)if(f.team&&f.hp>0){const k=cl(((f.x-x)*(t.x-x)+(f.z-z)*(t.z-z))/(d*d),0,1);if(hyp(f.x-x-(t.x-x)*k,f.z-z-(t.z-z)*k)<3){hurt(f,95*pw());frz(f,1.2)}}if(t==gate)hurt(t,95*pw());u.x=t.x;u.z=t.z;for(let i=0;i<8;i++){const X=x+(t.x-x)*i/7,Z=z+(t.z-z)*i/7;dust(X,Z,2.6,5);pt(X,1,Z,0,.6,0,.35+i*.05,2.6,.8,0xff9a3a,.7,1);eSavur(X,Z,2.4,.7)}eIz(t.x,t.z,4.6,'yan',0x1c0d06,6,{a:.8});eIz(t.x,t.z,4.8,'cat',0xff8a2a,1.8,{k:1.9,add:1});eKiv(t.x,1,t.z,20,0xffb050,9);ring(t.x,t.z,6,0xffb050,.5);eDalga(t.x,t.z,1.2,1);shake(t.x,t.z,.5);snd(120,.4,.12,'square',50)}},
{id:'simsek',n:'Şimşek Zinciri',w:['yagmur'],cd:6,r:16,f(u,t){let p=u,c=t;const hit=new Set;eGok(t.x,t.z,1);pt(u.x,3,u.z,0,0,0,.35,3.6,1.2,0x6fb8ff,1,1);for(let i=0;i<7&&c;i++){for(let j=0;j<2;j++)eSimsek([p.x,i?1.5:3,p.z],[c.x,1.3,c.z],j?.6:1.25,j?1:4,.4+i*.05);bolt(c.x,c.z,p.x,i?1.5:3,p.z);if(i)eIz(c.x,c.z,1.7,'yan',0x140d10,5,{a:.7});eIz(c.x,c.z,1.9,'cat',0x6fb8ff,.9,{k:2,add:1});hurt(c,80*pw());hit.add(c);p=c;c=hedef(p.x,p.z,8).find(f=>!hit.has(f))}eSavur(t.x,t.z,2.6,.9);snd(1400,.3,.07,'sawtooth',90);snd(70,.9,.13,'sawtooth',30)}},
{id:'saganak',n:'Sağanak',w:['yagmur'],cd:15,r:18,f(u,t){const X=t.x,Z=t.z;eGirdap(X,Z,14,6.6,0x1d2536,0x7f93ab,{cak:1,kar:.6});rain(X,Z,9.5,0x9fd4ff,6.4,{n:620,a:.55,k:1.2});eIz(X,Z,10,'yan',0x16222e,6.8,{a:.6,yay:.9});eIz(X,Z,8.6,'run',0x5fb4ff,6.2,{k:1.1,add:1,don:.5,yay:.6,a:.6});eGok(X,Z,1.15);
  zone({x:X,z:Z,life:6,tick(z){for(const f of hedef(z.x,z.z,8)){hurt(f,17*pw());f.slow=1}if(z.n%3==0){const f=hedef(z.x,z.z,8)[0];if(f){eGok(f.x,f.z,1.1);hurt(f,50);eSavur(f.x,f.z,2.6,.9);snd(64,.9,.12,'sawtooth',28)}}else{const a=R()*6.3,r=2+R()*6;eGok(z.x+Math.cos(a)*r,z.z+Math.sin(a)*r,.62);if(z.n%2)snd(80,.5,.06,'sawtooth',34)}}});snd(900,.8,.04,'sine',300);snd(60,1.3,.14,'sawtooth',26)}},
{id:'kasirga',n:'Kasırga',w:['yagmur'],cd:22,l:2,r:18,f(u,t){const z={x:t.x,z:t.z,life:6,tick(z){for(const f of hedef(z.x,z.z,10)){if(!isB(f)&&!f.b){f.x+=(z.x-f.x)*.45;f.z+=(z.z-f.z)*.45}hurt(f,24*pw());f.slow=1}if(z.n%3==2){const a=R()*6.3;eGok(z.x+Math.cos(a)*5,z.z+Math.sin(a)*5,.6)}if(z.n==12)eSavur(z.x,z.z,5,1.3)}};zone(z);eHortum(t.x,t.z,6);eGirdap(t.x,t.z,12,6.2,0x2a2b36,0x9a9ea6,{y:10,cak:1,a:.55,hiz:1.8});eIz(t.x,t.z,9,'yan',0x3a2a1c,6.6,{a:.65,yay:.7,don:2});dust(t.x,t.z,9,20);eDalga(t.x,t.z,1.1,1.3);shake(t.x,t.z,.4);snd(200,1.4,.08,'sawtooth',500)}},
{id:'sifa',n:'Şifa Yağmuru',w:['yagmur'],cd:25,f(u){const c=hurtSpot(u)||u;rain(c.x,c.z,10,0x8dffb8,8,{n:300,hiz:9,boy:1.1,en:.045,a:.7,k:1.3});eIz(c.x,c.z,10,'run',0x5dff9f,8,{k:1.25,add:1,don:.35,yay:.7,a:.85});eSutun(c.x,c.z,9.4,8,0x7dffb0,2.2,.7);eSutun(c.x,c.z,2.6,18,0xd8ffc4,1.6,1);ring(c.x,c.z,10,0x7dffb0,1);zone({x:c.x,z:c.z,life:8,tick(z){for(const a of ally(z.x,z.z,10))if(a.hp<a.max){a.hp=Math.min(a.max,a.hp+a.max*(a.key?.016:.035)*pw());pt(a.x+(R()-.5),.4,a.z+(R()-.5),0,1.7+R(),0,1,.55,.12,0xa8ffb8,1,1);if(z.n%3==0)pt(a.x,1.2,a.z,0,.4,0,.7,1.9,1,0x5dff9f,.45,1)}for(let i=0;i<8;i++){const q=R()*6.3,r=R()*9.5;pt(z.x+Math.cos(q)*r,.2,z.z+Math.sin(q)*r,0,1.2+R()*1.4,0,1.6,.34,.08,R()<.3?0xffe9a0:0x8dffb8,.9,1)}if(z.n%4==1)ring(z.x,z.z,10,0x7dffb0,.7)}});chord(523,659,784)}},
{id:'buzpati',n:'Buz Pati',w:['sofie'],cd:9,r:8,f(u,t){for(const f of hedef(t.x,t.z,8)){f.slow=5;hurt(f,30*pw())}eIz(t.x,t.z,8,'buz',0xd6f4ff,4.6,{a:.9,yay:.3});eBuz(t.x,t.z,6.5,26,2.6);ring(t.x,t.z,8,0x9ff6ff,.8);eKiv(t.x,.8,t.z,18,0xc8f4ff,8);eDalga(t.x,t.z,.6,1);snd(1000,.3,.05,'sine',500)}},
{id:'sis',n:'Sis Perdesi',w:['sofie'],cd:15,r:12,f(u,t){for(const f of hedef(t.x,t.z,12))f.miss=6;eGirdap(t.x,t.z,13,6,0xb9b4cc,0xf4f0ff,{y:2,a:.62,hiz:.45});for(let i=0;i<34;i++){const a=R()*6.3,r=Math.sqrt(R())*11;pt(t.x+Math.cos(a)*r,.8+R(),t.z+Math.sin(a)*r,(R()-.5)*.7,.1,(R()-.5)*.7,3.4+R()*2.4,3,6.5,0xe6e0f4,.3,0,0,.1,R()*.8)}snd(400,.8,.04,'sine',200)}},
{id:'ay',n:'Ay Uluması',w:['sofie'],cd:22,l:2,r:11,f(u,t){for(const f of hedef(t.x,t.z,11)){frz(f,3.5);pt(f.x,1.4,f.z,0,.3,0,.9,2,.7,0xbfe8ff,.7,1)}eSutun(t.x,t.z,7,26,0xaecbff,2.6,1.1);eIz(t.x,t.z,11,'buz',0xe4f2ff,4.2,{a:.85,yay:.5});eIz(t.x,t.z,9,'run',0xb8d4ff,3,{k:1.6,add:1,don:-.5,yay:.5});eBuz(t.x,t.z,10,38,3.4);ring(t.x,t.z,12,0xffffff,1);eKaranlik(.9);eDalga(t.x,t.z,1,1.6);snd(420,1.1,.09,'sine',760)}},
{id:'omuz',n:'Omuz Omuza',w:['efe','dobbie'],cd:20,r:11,f(u,t,[e,d]){for(const a of [e,d]){shield(a,250,8);a.haste=8;a.buff=8;for(const f of hedef(a.x,a.z,6)){hurt(f,80*pw());frz(f,1)}eSavur(a.x,a.z,6,.9);eIz(a.x,a.z,6,'cat',0xff5c9d,1.6,{k:2,add:1});eSutun(a.x,a.z,2,10,0xff5c9d,1,1.3);eKiv(a.x,1,a.z,14,0xff9ac4,8);eDalga(a.x,a.z,1,1);ring(a.x,a.z,7,0xff5c9d,.8)}shake(e.x,e.z,.5);snd(130,.5,.12,'square',70)}},
{id:'buzfir',n:'Buz Fırtınası',w:['yagmur','sofie'],cd:22,r:16,f(u,t){const X=t.x,Z=t.z;eGirdap(X,Z,14,5.5,0x35557a,0xd4ecff,{hiz:1.7,cak:1,kar:.55});rain(X,Z,9.5,0xe6f6ff,5.3,{n:520,hiz:15,boy:.5,en:.07,a:.85,k:1.3,kuru:1});eIz(X,Z,10,'buz',0xdaf4ff,6.5,{yay:.9,a:.95});eBuz(X,Z,8,30,5.2);zone({x:X,z:Z,life:5,tick(z){for(const f of hedef(z.x,z.z,9)){hurt(f,20*pw());f.slow=1.5;if(z.n%4==1)frz(f,1.3)}const a=R()*6.3,r=R()*7;eBuz(z.x+Math.cos(a)*r,z.z+Math.sin(a)*r,2.4,9,1.6);eKiv(z.x+Math.cos(a)*r,.6,z.z+Math.sin(a)*r,9,0xd8f6ff,6);if(z.n%4==1){ring(z.x,z.z,9,0xbdf0ff,.7);eDalga(z.x,z.z,.6,1.1)}}});snd(1200,.9,.05,'sine',300)}},
{id:'yildpala',n:'Yıldırım Pala',w:['efe','yagmur'],cd:24,f(u,t,[e]){e.elec=11;e.haste=11;eGok(e.x,e.z,1.3);eGok(e.x-1.5,e.z+1,.7);eIz(e.x,e.z,6,'run',0x5fb4ff,2,{k:1.7,add:1,don:1.8,yay:.3});eSutun(e.x,e.z,2,16,0x6fb8ff,1.2,1.4);ring(e.x,e.z,6,0x7ff0ff,.8);snd(1500,.4,.08,'sawtooth',100);snd(64,1,.14,'sawtooth',28)}},
{id:'cifte',n:'Çifte Uluma',w:['dobbie','sofie'],cd:20,r:12,f(u,t,[d,s]){for(const a of [d,s]){for(const f of hedef(a.x,a.z,11))if(!isB(f)){f.fear=3;f.fx=a.x;f.fz=a.z;pt(f.x,2.6,f.z,0,1,0,.9,.9,.3,0xb06bff,.8,1)}for(const q of [11,7.5,4])ring(a.x,a.z,q,0xc58bff,.6+q*.04);eIz(a.x,a.z,7,'run',0xb06bff,1.6,{k:1.5,add:1,don:1.2,yay:.3});eDalga(a.x,a.z,1.3,1.5)}for(const a of ally(d.x,d.z,14))a.haste=8;snd(330,.9,.08,'sine',620);snd(440,.9,.08,'sine',820)}},
{id:'ayaz',n:'Ayaz Pala',w:['efe','sofie'],cd:22,f(u,t,[e,s]){e.icy=10;e.buff=10;for(const f of hedef(e.x,e.z,7)){f.slow=5;hurt(f,50*pw())}eYay(e,7,0x9fe6ff,.5,{k:1.9});eIz(e.x,e.z,7.5,'buz',0xdaf4ff,4,{yay:.3,a:.9});eBuz(e.x,e.z,6.5,24,2.4);eSutun(e.x,e.z,1.8,11,0x9fe6ff,1,1.3);ring(e.x,e.z,7,0xbdf6ff,.8);eDalga(e.x,e.z,.8,1);snd(800,.5,.06,'sine',1200)}},
{id:'firkal',n:'Fırtına Kalkanı',w:['dobbie','yagmur'],cd:22,f(u,t,hs){for(const a of hs){shield(a,360,10);a.storm=10;eGok(a.x,a.z,.9);eIz(a.x,a.z,4.5,'run',0x5fb4ff,2.2,{k:1.7,add:1,don:-1.6,yay:.3});eSutun(a.x,a.z,2.6,5,0x6fb8ff,1.6,1.2);ring(a.x,a.z,5,0x7ff0ff,.8)}snd(600,.6,.07,'triangle',900)}},
{id:'sombrero',n:'Sombrero Fırtınası',w:['gustavo'],cd:11,r:15,f(u,t){const a=Math.atan2(t.x-u.x,t.z-u.z);hatT={sg:skG,x:u.x,z:u.z,ox:u.x,oz:u.z,dx:Math.sin(a),dz:Math.cos(a),t:0,b:0,s:new Set};snd(420,.5,.09,'sawtooth',160)}},
{id:'aile',n:'Aile Bağı',w:HK,cd:50,l:2,f(u,t,hs){breakShield(u);for(const a of U)if(!a.team&&a.hp>0){a.hp=Math.min(a.max,a.hp+a.max*(a.b?.15:.6));if(!a.b){a.buff=10;a.haste=10;shield(a,a.key?250:50,10)}}for(const f of hedef(u.x,u.z,18)){hurt(f,170*pw());frz(f,2.5)}for(let i=0;i<4;i++){const h=hs[i],c=[0xd3266f,0xff9a1c,0x5fb4ff,0xfff2dc][i];eSutun(h.x,h.z,2.2,24,c,1.9,1.5);eIz(h.x,h.z,5,'run',c,2.2,{k:1.7,add:1,don:i%2?1:-1,yay:.3})}eIz(u.x,u.z,17,'run',0xffb040,2.6,{k:1.5,add:1,don:.5,yay:.6});eIz(u.x,u.z,14,'cat',0xff8a3c,2,{k:2,add:1,yay:.3});eSavur(u.x,u.z,18,1.3);eDalga(u.x,u.z,2,2.4);eParla(.5);shake(u.x,u.z,.9);for(let i=0;i<4;i++)ring(hs[i].x,hs[i].z,18,[0xd3266f,0xff9a1c,0x7ff0ff,0xffffff][i],1.3);burst(u.x,u.z,0xff9a1c,50,2);chord(392,494,587,784)}}].filter(s=>s.w.length!=2);// pembe bağ yetenekleri Efe Mert'in isteğiyle kaldırıldı (26.12.2026)
// Şifa Yağmuru, Yağmur'un yakınında en çok yaralının toplandığı yere yağar
function hurtSpot(u){let b=null,m=0;const A=ally(u.x,u.z,18),H=A.filter(a=>a.hp<a.max*.97);for(const c of H){let s=0;for(const a of H)if(hyp(a.x-c.x,a.z-c.z)<9)s+=1-a.hp/a.max;if(s>m){m=s;b=c}}return b}
function why(s){const hs=s.w.map(k=>hero[k]);if(hs.some(h=>!h))return 'Gustavo ile Meksika köyünde tanışacaksınız';if(hs.some(h=>h.away))return 'Kalede buluşunca açılır';if((s.l||1)>lvl)return 'Buluşunca açılır';const d=hs.find(h=>h.hp<=0);if(d)return NM[d.key]+' düştü, dönmesini bekle';
 if(s.w.length>1&&hs.some(h=>dist(h,hs[0])>15))return s.w.map(k=>NM[k]).join(' ve ')+' yan yana olmalı';if(cds[s.id]>0)return 'Dolmasına '+Math.ceil(cds[s.id]/rate())+' sn';if(s.r&&!hs.some(h=>mark(h,s.r)))return 'Menzilde düşman yok';if(s.id=='sifa'&&!hurtSpot(hs[0]))return 'Yakında yaralı yok';const m=hs.filter(h=>h.skz>0).sort((a,b)=>b.skz-a.skz)[0];if(m)return NM[m.key]+' '+m.skN+' yapıyor, '+Math.ceil(m.skz)+' sn sonra';return ''}
// skil sırası: karakter bir skili bitirmeden yenisine geçemez. Süre (sn) skilin sahnede kaldığı zamandır, ötekiler 1,5 sn
const SKS={pala:1.45,simsek:1,gulle:1,buzpati:1,donus:2,sombrero:2,ay:2.5,aile:2.5,buzfir:5,saganak:6,kasirga:6,sis:6,sifa:8};
let bek=null;// ortak skil: eşi meşgulse bekler, sırası gelince kendiliğinden başlar
function skSay(dt){for(const k in hero){const h=hero[k];if(h&&h.skz>0)h.skz-=dt}
 if(bek){bek.k-=dt;if(bek.k<=0||bek.s.w.some(k=>!hero[k]||hero[k].hp<=0))bek=null;else if(!bek.s.w.some(k=>hero[k].skz>0)&&cast(bek.s,1))bek=null}}
// yetenek, karakterin o an saldırdığı düşmana gider; hedefi yoksa en yakın düşmana
let pend=null;
const live=t=>t&&t.hp>0&&(t.team&&!t.nt||t==gate&&phase==2)?t:null,aim=u=>live(u.ord)||live(u.tg);
const mark=(u,r)=>{const t=aim(u);return t&&dist(t,u)-t.r<=r?t:near(u,r)||(kapiVar()&&dist(gate,u)-gate.r<=r?gate:null)};
function cast(s,quiet){if(phase<1||over)return;const hs=s.w.map(k=>hero[k]),y=why(s);
 const pr=[...hs].sort((a,b)=>(b.key==focus)-(a.key==focus));
 if(!quiet&&s.r){const u=pr.find(h=>h.hp>0&&aim(h));if(u&&(!y||y=='Menzilde düşman yok')&&dist(u,aim(u))-aim(u).r>s.r){pend={s,u,t:aim(u),k:6};u.tg=u.ord=pend.t;u.force=false;say(s.n,'Hedefe yaklaşınca savuracak.');return false}}
 if(y){if(!quiet){if(s.w.length>1&&hs.every(Boolean)&&y.includes(' yapıyor, ')){bek={s,k:10};say(s.n,y+' birlikte başlayacaklar.')}else say(s.n,y)}return false}
 for(const h of hs){h.skz=h.skzT=SKS[s.id]||1.5;h.skN=s.n}
 const u=s.r?pr.find(h=>mark(h,s.r)):hs[0],t=s.r?mark(u,s.r):null;cds[s.id]=s.cd;hs.forEach(h=>{h.ani=.4;h.hr={id:s.id,t:0,d:PSU[s.id]||1,x:h.x,z:h.z}});if(t){u.a=Math.atan2(t.x-u.x,t.z-u.z);if(!quiet)ring(t.x,t.z,2.5,0xff3b3b,.5)}skG=hs.reduce((n,h)=>n+1+.05*((h.sv||1)-1),0)/hs.length;skSus=skSes(s,u)?1:0;try{s.f(u,t,hs)}finally{skG=1;skSus=0}if(!quiet)dersO('skil');return true}
function pending(dt){if(!pend)return;const p=pend;p.k-=dt;if(p.t.hp<=0&&p.u.hp>0&&!p.u.force){const q=near(p.u,16);if(q){p.t=q;p.u.ord=p.u.tg=q}}if(p.k<=0||p.t.hp<=0||p.u.hp<=0||(p.u.ord!=p.t&&p.u.tg!=p.t)){pend=null;return}if(dist(p.u,p.t)-p.t.r<=p.s.r){if(cast(p.s,1))pend=null}}

// ---------- patron yetenekleri: Korku Meleği gökten iner, Ölüm Valisi yeri yarar
const UCS=2.1,ucY=u=>{if(!(u.gok>0))return 0;const e=UCS-u.gok;return 11*(e<.9?Math.sin(e/.9*PI/2):e<1.5?1:e<1.8?1-((e-1.5)/.3)**2:0)};// 0,9 sn yüksel, 0,6 sn asılı kal, 0,3 sn'de in
const zipY=u=>u.zp>0?4*u.zh*(u.zp/.75)*(1-u.zp/.75):0,zipla=(a,h)=>{if(a.key||a==gus){a.zp=.75;a.zh=h}else if(!a.uc)a.uc={t:0,l:.7,x:0,z:0,h}};
const catT=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.lineCap=x.lineJoin='round';const g=x.createRadialGradient(256,256,10,256,256,150);g.addColorStop(0,'rgba(30,14,12,.85)');g.addColorStop(1,'rgba(50,26,18,0)');x.fillStyle=g;x.fillRect(0,0,512,512);
 const dal=(X,Y,a,l,w,n)=>{const p=[[X,Y]];for(let i=0;i<n;i++){a+=(R()-.5)*.75;X+=Math.cos(a)*l;Y+=Math.sin(a)*l;p.push([X,Y]);if(w>5&&R()<.45)dal(X,Y,a+(R()<.5?-.8:.8),l*.7,w*.5,3)}for(let i=1;i<p.length;i++){x.strokeStyle='#1c0b0a';x.lineWidth=w*(1-(i-1)/p.length)+1.5;x.beginPath();x.moveTo(...p[i-1]);x.lineTo(...p[i]);x.stroke()}};
 for(let i=0;i<11;i++)dal(256,256,i*.571+R()*.3,34,15,6);return new T.CanvasTexture(c)})();
const kayG=new T.DodecahedronGeometry(.6);
function catlak(x,z,r,life=8){const m=new T.Mesh(rg,new T.MeshBasicMaterial({map:catT,transparent:true,depthWrite:false,side:2}));m.position.set(x,.12+R()*.05,z);m.rotation.y=R()*6.3;m.renderOrder=1;scene.add(m);fx.push({m,t:0,life,up(k){m.scale.setScalar(r*Math.min(1,.25+k*life*5));m.material.opacity=Math.min(1,(1-k)*2.2)}})}
function kaya(x,z,r,n,life=6){for(let i=0;i<n;i++){const q=i/n*6.283+R()*.4,s=r*(.4+R()*.45),m=new T.Mesh(kayG,new T.MeshLambertMaterial({color:R()<.5?0x9a6b48:0x7a5038}));m.castShadow=true;m.position.set(x+Math.cos(q)*s,-1,z+Math.sin(q)*s);m.scale.set(.8+R()*1.1,.7+R()*1.1,.5+R()*.6);m.rotation.set(R()*3,-q,R()*.8);scene.add(m);fx.push({m,t:0,life,up(k){const e=k*life;m.position.y=e<.14?-1+1.3*e/.14:.3-Math.max(0,e-life+1.2)}})}}
function gokIndi(m){const x=m.x,z=m.z;catlak(x,z,10);eIz(x,z,9,'cat',0xff3b8a,2.4,{k:2.4,add:1,yay:.18});eIz(x,z,7,'yan',0x1c0a10,8,{a:.8});kaya(x,z,8.5,low>1?6:13);dust(x,z,10,low?14:30);burst(x,z,0x9a5f3a,16,1);ring(x,z,9,0xff4b8b,.8);ring(x,z,5.5,0xffffff,.5);eDalga(x,z,1.7,1.7);shake(x,z,1.1);flash(x,z,2.6,0xff6aa8);sfx('yikil',x,z,.9);sfx('guc',x,z,.8);
 for(const a of ally(x,z,8)){const k=1-.5*hyp(a.x-x,a.z-z)/8;zipla(a,(a.key?1.1:2.8)*k);hurt(a,(a.key?140:55)*k*(m.type=='lucifer'?.6:1),m)}}
let YRK=[];// yarıkta sırası gelince çıkacak dikenler
function yarik(v){const L=ally(v.x,v.z,18).sort((a,b)=>dist(a,v)-dist(b,v)),Y=[];for(const a of L){const q=Math.atan2(a.x-v.x,a.z-v.z);if(Y.every(p=>Math.abs(Math.atan2(Math.sin(p-q),Math.cos(p-q)))>.55))Y.push(q);if(Y.length==3)break}
 const vur=new Set();for(const q of Y)for(let i=0;i<8;i++){const s=3.6+i*2,e=(R()-.5)*.8;YRK.push({x:v.x+Math.sin(q)*s+Math.cos(q)*e,z:v.z+Math.cos(q)*s-Math.sin(q)*e,t:.8+i*.12,c:0,v,vur})}
 v.ani=.3;ring(v.x,v.z,6,0xc02bff,.8);catlak(v.x,v.z,5,4);eDalga(v.x,v.z,1,1);shake(v.x,v.z,.6);sfx('guc',v.x,v.z,.8)}
function diken(p){const {x,z,v,vur}=p;eKemik(x,z,1.5,low>1?3:6,1.7);eIz(x,z,2.3,'cat',0xa04bff,1,{k:2.4,add:1});kaya(x,z,1.9,2,3);dust(x,z,2.2,5);burst(x,z,0xa04bff,4,1);shake(x,z,.3);sfx('kemik',x,z,.6);for(const a of ally(x,z,2.2)){if(vur.has(a))continue;vur.add(a);zipla(a,a.key?1:2.4);hurt(a,(a.key?120:60)*(v.son?1.4:.6),v)}}
function patron(dt){if(lusL.length)lusYol(dt);const m=boss;if(m&&m.type=='lucifer'){if(m.hp>0&&!over)lusTik(m,dt);return}if(!m||m.hp<=0||over){YRK.length=0;return}
 for(let i=YRK.length;i--;){const p=YRK[i];p.t-=dt;if(!p.c&&p.t<.6){p.c=1;catlak(p.x,p.z,2.3,3.5)}if(p.t<=0){YRK.splice(i,1);diken(p)}}
 if(m.type=='melek'&&m.gok>0){if(!m.indi&&m.gok<=.3){m.indi=1;gokIndi(m)}return}
 if(m.hold||m.frz>0||m.yur||(m.gs=(m.gs==null?5:m.gs)-dt)>0)return;
 if(m.type=='melek'){if(!ally(m.x,m.z,9).length){m.gs=.6;return}m.gs=11;m.gok=UCS;m.indi=0;m.cig=Math.max(m.cig||0,3.5);ring(m.x,m.z,8,0xff3b8a,1.8);eIz(m.x,m.z,8,'run',0xff3b8a,1.9,{k:1.8,add:1,don:1.8,yay:.3,son:7});dust(m.x,m.z,4,7);sfx('esinti',m.x,m.z,.7);if(!m.dd){m.dd=1;say('Korku Meleği','Gökten üstünüze ineceğim!')}}
 else{if(!ally(m.x,m.z,16).length){m.gs=.6;return}m.gs=m.son?12:15;yarik(m);if(!m.dd){m.dd=1;say('Ölüm Valisi','Mezarlar açılsın, toprak sizi yutsun!')}}}// ---------- köyün kurtuluşu: Gustavo ve kahraman konuşur, savaşçılar evden çıkıp dizilir
const SHX=VX-28,SHZ=-138,CIK=13.9;let sahG=null;
// evden: birlik savaşçı evinin kapısından ikişer ikişer çıkar, yürüyerek yerine dizilir
function evden(type,cx,cz,n=6,gec=0){const e=U.find(q=>q.type=='evi'&&q.hp>0),id=squad(0,type,cx,cz,n);if(!e)return id;let j=0;for(const q of U)if(q.sq==id&&!q.b){q.cik=gec+(j>>1)*.75+.02;q.kx=e.x+(j%2?.75:-.75);q.kz=e.z+4.1;q.x=q.kx;q.z=q.kz;q.a=0;q.set=q.post=q.st=0;j++}return id}
function cikTik(q,dt){q.cik-=dt;q.x=q.kx;q.z=q.kz;if(q.cik<=0){q.cik=0;q.st=0;dust(q.x,q.z,1.2,3)}}
const emoT=(q,n,l)=>{if(q)q.emo={n,l,s:time}};
// el kol hareketleri: yürüyüş ve duruşun üstüne yumuşakça biner
function emo(g,q){const e=q.emo,t=time-e.s;if(t>e.l||t<0||q.mv>0){if(t>e.l)q.emo=null;return}const K=g.children[0].skeleton.bones,w0=Math.min(1,t/.32,(e.l-t)/.32),w=w0*w0*(3-2*w0),d=(i,x,z)=>{const r=K[i].rotation;r.x+=(x-r.x)*w;if(z!=null)r.z+=(z-r.z)*w},s=Math.sin;
 if(e.n=='karsila'){d(13,-.75+.1*s(t*3),1.15);d(9,-.75+.1*s(t*3+.6),-1.15);d(14,-.35);d(10,-.35);d(1,-.08);d(5,-.12)}
 else if(e.n=='konus'){d(13,-.75+.28*s(t*4.3),.5);d(14,-1.15+.35*s(t*4.3+1));d(9,-.35+.12*s(t*2.9),-.45);d(5,.05+.09*s(t*5.2));K[5].rotation.y+=.14*s(t*1.9)*w}
 else if(e.n=='selam'){d(9,-.75,.28);d(10,-1.75);d(1,.3*s(Math.min(1,t/e.l)*PI));d(5,.16)}
 else if(e.n=='isaret'){d(13,-1.5,.75);d(14,-.08);d(2,0);K[2].rotation.y+=.35*w;K[5].rotation.y+=.5*w}
 else if(e.n=='kaldir'){d(13,-2.75+.12*s(t*9),.22);d(14,-.18);d(9,-.4,-.7);d(5,-.22);g.position.y+=Math.abs(s(t*5.2))*.22*w}
 if(q.key=='yagmur'&&e.n!='selam'){const a=K[15].children[K[15].children.length-1];a.rotation.x+=(-(K[13].rotation.x+K[14].rotation.x)-a.rotation.x)*w}}
const SAHNE={1:[['Bienvenidos! Ben Gustavo. Köyümüzü iskeletlerden kurtardınız!','gus1'],['Artık yalnız değilsin Gustavo. Kaleni birlikte geri alacağız!','cvp1'],['Savaşçılarım, dışarı! Bugünden sonra tek orduyuz!','gus2']],
 2:[['Köyümü kurtardınız, amigos! Ben ve ordum artık sizinleyiz!','gus3'],['Birlikte daha güçlüyüz. Sıradaki hedefimiz büyük kale!','cvp2'],['Savaşçılar, dışarı! Kaleye yürüyoruz!','gus4']]};
function sahne(no,son){if(!gus)return son();const H=[me,OTH[me]].map(k=>hero[k]).find(h=>h.hp>0&&!h.away)||null,o={d:cm.d,yaw:cm.yaw};gus.hp=Math.max(gus.hp,1);
 if(no==2||hyp(gus.x-SHX,gus.z-SHZ)>14){gus.x=SHX-5;gus.z=SHZ-3.5}if(H&&hyp(H.x-SHX,H.z-SHZ)>12){H.x=SHX+8;H.z=SHZ+3;const c=Object.keys(OWN).find(k=>OWN[k]==H.key),kp=hero[c];if(kp&&kp.hp>0){kp.x=H.x+2;kp.z=H.z+2}}
 sel.clear();marks();closeP();pend=null;for(const k in keys)keys[k]=0;sahG={no,son,H,o,ph:phase,t:0,b:0,c:[SHX,SHZ,Math.min(30,Math.max(20,cm.d)),0,.9]};acil(sahG);$('hud').classList.add('sahne');$('gec').textContent='Sahneyi geç';reveal(SHX-8,SHZ,30)}
// sahnenin önü açılır: araya giren birlikler yana çekilir, sahne bitince yerlerine döner
function acil(p){p.yer=[];const G={};for(const q of U)if(!q.team&&!q.b&&!q.key&&q!=gus&&q.hp>0&&!(q.cik>0))(G[q.sq]=G[q.sq]||[]).push(q);for(const g of Object.values(G)){const n=g.length,mx=g.reduce((a,q)=>a+q.gx,0)/n-SHX;if(!g.some(q=>Math.abs(q.gx-SHX)<6.5&&q.gz>SHZ-2.5&&q.gz<SHZ+12))continue;const y=(mx<0?-1:1)*(9.5-Math.abs(mx)+(Math.abs(mx)>4?0:4));for(const q of g){p.yer.push([q,q.gx,q.gz]);q.gx+=y;q.set=q.post=0;q.ord=q.tg=null;q.st=0}}
 const kp=k=>hero[Object.keys(OWN).find(x=>OWN[x]==k)],o=hero[OTH[p.H?p.H.key:me]];[[p.H&&kp(p.H.key),4.6,-1],[o,-4.9,-2.4],[kp(OTH[p.H?p.H.key:me]),-5.6,.2]].forEach(([q,x,z])=>{if(q&&q.hp>0&&!q.away&&hyp(q.x-SHX,q.z-SHZ)<22){p.yer.push([q,q.x,q.z,q.own]);q.own=true;q.gx=SHX+x;q.gz=SHZ+z;q.fa=0;q.force=true;q.ord=q.tg=null}})}
function sahBit(){const p=sahG;if(!p)return;sahG=null;if(vozS)try{vozS.stop()}catch(e){}for(const [q,x,z,ow] of p.yer)if(q.hp>0){q.gx=x;q.gz=z;q.set=0;q.force=false;if(q.key)q.own=!!ow}$('hud').classList.remove('sahne');$('gec').textContent='Kutlamayı geç';cm.d=Math.max(22,p.o.d);cm.yaw=0;for(const q of [gus,p.H])if(q){q.emo=null;q.force=false;q.gx=q.x;q.gz=q.z}if(p.t<CIK)for(const q of U)if(q.cik>0)q.cik=Math.max(.02,q.cik-(CIK-p.t));if(!over&&phase==p.ph)p.son()}
function sahTik(dt){const p=sahG;if(over||phase!=p.ph)return sahBit();const t=p.t+=dt,H=p.H,S=SAHNE[p.no],x=H?1.9:0,soz=(q,i)=>{say(q==gus?'Gustavo':NM[q.key],S[i][0]);const k=S[i][1]+(q==gus?'':q.key);speak(VOZ[k]?k:i==0?'gustavo':'')};
 for(const [q,sx] of [[gus,-1],[H,1]])if(q){q.ord=q.tg=null;q.th=1;q.own=true;q.force=true;q.gx=SHX+sx*x;q.gz=SHZ;q.fa=H?-sx*(PI/2-.55):0;if(q.mv<=0&&hyp(q.gx-q.x,q.gz-q.z)<1.2){q.x+=(q.gx-q.x)*Math.min(1,dt*4);q.z+=(q.gz-q.z)*Math.min(1,dt*4)}}
 const B=[[2.3,()=>{emoT(gus,'karsila',1.7);soz(gus,0)}],[4.05,()=>emoT(gus,'konus',3.6)],[8,()=>{if(H){emoT(H,'selam',1.3);soz(H,1)}}],[9.35,()=>emoT(H,'konus',3.6)],[CIK-.5,()=>{emoT(gus,'isaret',2.7);soz(gus,2);sfx('tahta',null,0,.5)}],[CIK+3.2,()=>{emoT(gus,'kaldir',2.4);emoT(H,'kaldir',2.4);chord(392,494,587,784);snd(160,.6,.1,'sawtooth',260);for(const q of ally(SHX,SHZ,24))if(!q.key&&!(q.cik>0)&&!(q.mv>0))zipla(q,.7+R()*.6);ring(SHX,SHZ,7,0xffd05a,1);burst(SHX,SHZ-1.5,0xffb52e,18,2)}],[CIK+5.8,sahBit]];
 while(sahG&&p.b<B.length&&t>=B[p.b][0])B[p.b++][1]();if(!sahG)return;
 const h=t<7.8?[SHX-.3,SHZ,11.5,.12,.5]:t<CIK-.4?[SHX+.3,SHZ,11.5,-.12,.5]:t<CIK+3.1?[SHX-13,SHZ+.5,25,.1,.78]:[SHX-3,SHZ,18,0,.62],v=Math.min(1,dt*(t<2?2.4:2));for(let i=0;i<5;i++)p.c[i]+=(h[i]-p.c[i])*v;cm.x=p.c[0];cm.z=p.c[1];cm.d=p.c[2];cm.yaw=p.c[3]}
for(const n of ['pointerdown','pointerup','click','dblclick','contextmenu','wheel','keydown'])addEventListener(n,e=>{if(!sahG||e.target.id=='gec'&&n!='keydown')return;e.stopPropagation();if(n!='wheel')e.preventDefault();if(n=='keydown'&&!e.repeat&&sahG.t>.6&&[' ','Escape','Enter'].includes(e.key))sahBit()},{capture:true,passive:false});
// ---------- yoldaşlar: oynanan karakter yetenek kullanmaz; ötekiler savaşta arada bir kullanır
let yolT={};
function dogs(dt){dt5-=dt;if(dt5>0||field==1||sahG)return;dt5=.4;if(!autoDog)return;const E=[...sel].filter(q=>q.key),tek=E.length==1?E[0].key:'',el=k=>k==me||k==tek||k==focus||E.length<4&&E.some(q=>q.key==k),SAV=['gogus','sifa','sis'];// kendi yönettiğin kahraman saldırı yeteneğini asla kendiliğinden kullanmaz, yalnız savunmasını kullanabilir
 for(const k of [...HK,'gustavo']){const q=hero[k];if(!q||q.hp<=0||q.away||q.skz>0||bek&&bek.s.w.includes(k))continue;yolT[k]=(yolT[k]??R()*3)-.4;if(yolT[k]>0)continue;
  const sv=foes(q.x,q.z,q.rng>5?13:9).length>=(phase==3?2:3)||boss&&boss.hp>0&&dist(boss,q)<(q.rng>5?14:10);
  const L=SK.filter(s=>{if(s.w[0]!=k||s.w.length>2||el(k)&&!SAV.includes(s.id)||why(s))return false;if(el(k)&&s.id!='sifa'&&!(q.hp<q.max*.75||ally(q.x,q.z,10).filter(a=>a.hp<a.max*.6).length>3))return false;if(s.id=='sifa')return ally(q.x,q.z,18).filter(a=>a.hp<a.max*.7).length>3;if(!sv)return false;if(s.id=='gunes'||s.id=='gulle'){const t=mark(q,s.r);return t&&t!=gate&&dist(t,q)<9&&!ayri(q.x,q.z,t)}return true});
  if(!L.length)continue;const f=L.find(s=>s.id=='sifa')||L[R()*L.length|0];if(cast(f,1)){yolT[k]=phase==3?2.5+R()*2.5:5+R()*5;if(el(k))q.skz=q.skzT=Math.min(q.skz,1)/* senin sıradaki emrini bekletmez */}}}
// ---------- yol bulma: yürüyen birlik düz gitmez, kalabalığın açık tarafından dolaşır
const YAN=[0,.4,-.4,.8,-.8,1.2,-1.2,1.65,-1.65,2.1,-2.1];let sqY={},sqN={};
function yonu(u,a0,d){if(time<(u.yt||0)&&time>(u.yt||0)-1)return u.yo||0;u.yt=time+.17+R()*.08;
 if(d<2.5||Math.abs(u.z-WZ)<6||phase>3&&Math.abs(hyp(u.x-TX,u.z-TZ)-KSR)<7)return u.yo=0;
 const L=Math.min(9,d),B=[],kk=u.sq||u.key;let N=sqN[kk];if(!N||time-N.t>.28||time<N.t||hyp(u.x-N.x,u.z-N.z)>6){N=sqN[kk]={t:time,x:u.x,z:u.z,L:[]};for(const t of U)if(t.hp>0&&Math.abs(t.x-u.x)<19&&Math.abs(t.z-u.z)<19)N.L.push(t)}/* komşu listesi birlikçe paylaşılır */for(const t of N.L){if(t==u||t.hp<=0||t==u.tg||t.sur||t.cik>0||!t.b&&t.sq==u.sq&&t.team==u.team)continue;const x=t.x-u.x,z=t.z-u.z;if(x*x+z*z>(L+3)*(L+3))continue;const dost=t.team==u.team&&!t.b;if(dost&&t.mv>0&&Math.cos(t.a-a0)>.3)continue;B.push([x,z,t.b?t.r+1:1.15,t.b?2.5:dost?.22:1])}
 if(u.z<-H)for(const e of ENG){const x=e[0]-u.x,z=e[1]-u.z;if(hyp(x,z)<L+e[2]+1)B.push([x,z,e[2]+.8,3])}
 if(!B.length)return u.yo=0;const q=sqY[u.sq||u.key],yon=q&&time-q.t<2.5&&time>=q.t?q.y:0;let en=0,es=1e9;
 for(const c of YAN){const a=a0+c,sx=Math.sin(a),sz=Math.cos(a);let s=Math.abs(c)*.75+(yon&&c&&Math.sign(c)!=yon?.7:0)+(u.yo&&c&&Math.sign(c)!=Math.sign(u.yo)?.5:0);for(const [x,z,r,w] of B){const p=x*sx+z*sz;if(p<-.3||p>L+r)continue;const l=Math.abs(x*sz-z*sx);if(l<r)s+=w*(1.35-Math.max(0,p)/(L+r))*(1.2-.5*l/r)}
  if(phase>3&&hyp(u.x+sx*4-TX,u.z+sz*4-TZ)>KSR-3!=hyp(u.x-TX,u.z-TZ)>KSR)s+=6;if(u.x+sx*4<1-W||u.x+sx*4>ex(u.z)-1||u.z+sz*4<zmin()||u.z+sz*4>H)s+=6;if(s<es){es=s;en=c}}
 if(en&&(!yon||Math.sign(en)==yon))sqY[u.sq||u.key]={y:Math.sign(en),t:time};return u.yo=en}
// kim nerede duruyorsa en yakın yere geçer: dizilirken askerler birbirinin içinden çapraz yürümez
function esle(a){if(a.length<2||a[0].fa==null)return;const c=Math.cos(a[0].fa),n=Math.sin(a[0].fa),E=(L,X,Z)=>{const o=L.map(q=>({q,o:X(q)*n+Z(q)*c,l:X(q)*c-Z(q)*n})).sort((p,r)=>r.o-p.o),s=[];for(let i=0;i<o.length;i+=3)s.push(...o.slice(i,i+3).sort((p,r)=>p.l-r.l).map(p=>p.q));return s};
 const A=E(a,q=>q.x,q=>q.z),Y=E(a.map(q=>[q.gx,q.gz]),q=>q[0],q=>q[1]);A.forEach((q,i)=>{q.gx=Y[i][0];q.gz=Y[i][1]})}
// yürüyüş emri alan birlik dostlarının arasından süzülür, düşmanı da omuzlayıp geçer
const suz=u=>!u.b&&(u.force||phase==7&&hyp(u.x-GTX,u.z-GTZ)<14&&!surKap())&&u.mv>0&&!(u.tg&&u.tg.hp>0);
// ---------- eğitilen Meksikalılar Gustavo'nun arkasına dizilir; Gustavo yürürse peşinden gelir
let gusA=[],gusAt=0;
function gusYer(a,k){const f=gus.fa??gus.a,b=5+4.4*(k%4),l=(k>>2)*6.2*((k>>2)%2?1:-1);form(a,cl(gus.x-Math.sin(f)*b+Math.cos(f)*l,-W+3,ex(gus.z)-3),cl(gus.z-Math.cos(f)*b-Math.sin(f)*l,zmin()+2,H-2),f);spot(a);esle(a);for(const q of a){q.set=q.post=q.st=0}}
function meksikali(b,c,z){const ev=b.type=='evi'||b.type=='koy',id=ev?evden('koylu',c,z):squad(0,'koylu',c,z);if(!gus||gus.hp<=0||sahG)return id;const a=U.filter(q=>q.sq==id&&!q.b);surT=phase>3?hyp(gus.x-TX,gus.z-TZ)<KSR?1:2:0;const k=gusA.length;gusYer(a,k);surT=0;gusA.push({id,k,x:gus.x,z:gus.z,g:a.map(q=>q.gx+','+q.gz).join()});return id}
function gusTik(dt){if(!gusA.length||(gusAt-=dt)>0)return;gusAt=.7;gusA=gusA.filter(p=>{const a=U.filter(q=>q.sq==p.id&&!q.b&&q.hp>0);if(!a.length||!gus||gus.hp<=0||partG||sahG)return false;if(a.some(q=>q.ord||q.srb)||a.map(q=>q.gx+','+q.gz).join()!=p.g&&a.length==p.g.split(',').length/2)return false;if(a.every(q=>!(q.cik>0)&&hyp(q.gx-q.x,q.gz-q.z)<1.5))return false;
  if(hyp(gus.x-p.x,gus.z-p.z)>3){surT=phase>3?hyp(gus.x-TX,gus.z-TZ)<KSR?1:2:0;gusYer(a,p.k);surT=0;p.x=gus.x;p.z=gus.z}p.g=a.map(q=>q.gx+','+q.gz).join();return true})}
// ---------- savaş düzeni: bir hedefe aynı anda sınırlı kişi vurur, kalanlar arkada sıra bekler ya da boştaki düşmana geçer
const kap=t=>t.agir?20:t.type=='trol'?6:t.key?(OWN[t.key]?3:4):3;
let sirT=0;
// büyük hedefin (patron, bina) çevresi dolunca: ön sıra vurur, ortadakiler durup bekler, okçular durduğu yerden atar, en arkadakiler açılıp arkayı kollar
const dev=t=>t.agir||t.b,kapD=t=>t.agir?14:t==gate?14:t.b?Math.max(10,Math.round(6.283*(t.r+1.1)/1.5)):kap(t),
 erim=(u,t)=>u.rng+(t==gate?2:0)+(!u.team&&!u.key&&u.rng>6?u.uz==t||u.sk>.1||u.dn>0?(dev(t)?10:8):dev(t)?2:0:0);
function arkaDiz(t,A){let sx=0,sz=0;for(const u of A){const d=hyp(u.x-t.x,u.z-t.z)||1;sx+=(u.x-t.x)/d;sz+=(u.z-t.z)/d}const a0=Math.atan2(sx,sz),r0=t.r+11.5,ac=q=>{const a=Math.atan2(q.x-t.x,q.z-t.z)-a0;return Math.atan2(Math.sin(a),Math.cos(a))};
 A.sort((p,q)=>ac(p)-ac(q));const n=Math.ceil(A.length/2);A.forEach((u,i)=>{const s=i%2,r=r0+s*3.4,j=(i>>1)-(n-1)/2+s*.5,a=a0+j*Math.min(3.1/r0,2.6/Math.max(1,n)),x=cl(t.x+Math.sin(a)*r,-W+3,ex(t.z)-3),z=cl(t.z+Math.cos(a)*r,zmin()+2,H-2),y=ayri(u.x,u.z,{x,z,r:1})||ENG.some(e=>hyp(e[0]-x,e[1]-z)<e[2]+1);u.ark={t,x:y?u.x:x,z:y?u.z:z,a,o:u.ord}})}
// bütün ordu tek büyük hedefe saldırınca: önde vuranlar, arkalarında yedekler, sıra sıra okçular, en arkada yüzü dışarı dönük savunma hattı
const hatS={spear:0,turk:1,koylu:1,yenice:2,cav:3},yonB=(t,A)=>{let sx=0,sz=0;for(const u of A){const d=hyp(u.x-t.x,u.z-t.z)||1;sx+=(u.x-t.x)/d;sz+=(u.z-t.z)/d}return Math.atan2(sx,sz)};
function yerler(t,a0,d0,n,en,ara,sr){const c=Math.cos(a0),s=Math.sin(a0),L=[];const PB=PL.filter(p=>!p.b&&openPl(p));for(let r=0;r<9&&L.length<n;r++){const B=[],k=Math.min(en,Math.ceil((n-L.length)/Math.max(1,sr-r)));for(let j=0;j<en*2.4&&B.length<k;j++){const l=((j%2?1:-1)*((j+1)>>1)+(r%2?.5:0))*ara,b=t.r+d0+r*1.75,x=t.x+s*b+c*l,z=t.z+c*b-s*l;if(x<3-W||x>ex(z)-3||z<zmin()+2||z>H-2||ENG.some(e=>hyp(e[0]-x,e[1]-z)<e[2]+.9)||ayri(t.x+s*(t.r+4),t.z+c*(t.r+4),{x,z,r:1})||U.some(q=>q.b&&q.hp>0&&q!=t&&hyp(q.x-x,q.z-z)<q.r+1.2)||PB.some(p=>hyp(p.x-x,p.z-z)<2.6))continue;B.push({x,z,l,r})}L.push(...B)}return L}
function oturt(A,Y,t,a0,say){const c=Math.cos(a0),s=Math.sin(a0),yan=u=>(u.x-t.x)*c-(u.z-t.z)*s,R3={};for(const y of Y)(R3[y.r]=R3[y.r]||[]).push(y);let i=0;for(const r of Object.keys(R3).sort((p,q)=>q-p)){const S=R3[r].sort((p,q)=>p.l-q.l),B=A.slice(i,i+S.length).sort((p,q)=>yan(p)-yan(q));i+=B.length;B.forEach((u,j)=>say(u,S[j]))}for(;i<A.length;i++)say(A[i],null)}
const bosY=(L,V)=>L.filter(y=>!V.some(v=>hyp(v.x-y.x,v.z-y.z)<1.1));
function hatDiz(t,A){const V=A.filter(u=>u.ark&&u.ark.h).map(u=>u.ark),n=A.length,a0=t.hA=V.length&&t.hA!=null?t.hA:yonB(t,A),Y=bosY(yerler(t,a0,18.6,n+4,30,1.7,n>54?3:n>16?2:1),V);A=A.filter(u=>!(u.ark&&u.ark.h)).sort((p,q)=>(hatS[p.type]??2)-(hatS[q.type]??2));oturt(A,Y.slice(0,A.length),t,a0,(u,y)=>{u.ark={t,x:y?y.x:u.x,z:y?y.z:u.z,a:a0,o:u.ord,h:1};u.arT=0;u.arY=1})}
// okçular ve yeniçeriler ön safın arkasında iki üç düzgün sıra olur, oradan atar
function okDiz(t,A){A=A.filter(u=>!(u.okY&&u.okY.t==t));if(!A.length)return;const V=U.filter(u=>!u.team&&u.hp>0&&u.okY&&u.okY.t==t),a0=t.oA=V.length&&t.oA!=null?t.oA:t.hA??yonB(t,A),n=V.length+A.length;oturt(A,bosY(yerler(t,a0,8.6,n+3,20,1.7,n>40?3:n>12?2:1),V.map(u=>u.okY)).slice(0,A.length),t,a0,(u,y)=>{u.okY=y?{t,x:y.x,z:y.z,s:0}:{t,v:1}})}
function devSira(t,a){const R2=[],S=[];for(const u of a)(u.ark?R2:S).push(u);for(const u of arkL.get(t)||[])if(!R2.includes(u))R2.push(u);S.sort((p,q)=>p.dq-q.dq);const kahr=dev(t)?0:-Math.min(kapD(t)-1,Object.values(hero).filter(h=>h.hp>0&&h.tg==t&&h.rng<=6).length),k=t.type=='castle'?38:t==gate?64:kapD(t),n=S.length+R2.length,ist=n-k>12?dev(t)?n-k-Math.min(16,Math.round(k*.45)):Math.min(26,(n-k)*.4|0):0;
 if(dev(t)&&ist&&R2.length>ist+5){/* ön saf azalınca hattın uçlarından adam çekilir, ortası dolu kalır */const c=Math.min(R2.length-ist,k+8-S.length),uc=u=>u.ark?Math.abs((u.ark.x-t.x)*Math.cos(t.hA)-(u.ark.z-t.z)*Math.sin(t.hA)):0;if(c>0)R2.sort((p,q)=>uc(q)-uc(p)).splice(0,c).forEach(u=>u.ark=null)}else if(R2.length>ist+5||!ist){const c=R2.length-ist;R2.sort((p,q)=>hyp(p.x-t.x,p.z-t.z)-hyp(q.x-t.x,q.z-t.z)).splice(0,c).forEach(u=>u.ark=null)}
 else if(R2.length<ist-4){const y=S.splice(S.length-(ist-R2.length));R2.push(...y);(dev(t)?hatDiz:arkaDiz)(t,R2)}
 let ro=0,ns=0;S.forEach((u,i)=>{if(u.key||i<k+(dev(t)?0:kahr)){u.bek=u.dbk=0}else{u.bek=1;u.dbk=u.rng+2.6+ro*1.7;if(++ns>=3.6*(t.r+u.dbk)/1.45){ns=0;ro++}}})}
// ---------- kuşatma: boss ya da kaleye saldıran ordu hedefi her yandan sarar. Halkalar: önde vuranlar (onY), arkalarında yedekler (ark), okçular (okY), en dışta yüzü dışarı dönük koruma halkası (ark.h). Kapılar düz hatta kalır
let cvM=new WeakMap;
// hedefin çevresi düşman doluyken ordu bölünmez, önden toplu savaşır; çoğu temizlenince hedefi her yandan sarar
let cvKM=new WeakMap;const cvKal=(t,n)=>{let K=cvKM.get(t);if(!K)cvKM.set(t,K={z:-9,v:0,n:0});if(n)K.n=n;if(Math.abs(time-K.z)>=.5){K.z=time;let s=0;for(const q of U)if(q.team&&q.hp>0&&!q.b&&q!=t&&!q.sur&&!q.nt&&hyp(q.x-t.x,q.z-t.z)<t.r+24)s+=q.type=='trol'?4:1;K.v=s>Math.max(K.v?12:18,K.n*(K.v?.55:.75))}return K.v};const cvT=t=>dev(t)&&t!=gate&&t!=sehK&&t.type!='kapi'&&t.type!='skapi',CVN=96,cvA=u=>u.ark||u.onY||u.okY;
function cvAcik(t,a,r,B){const s=Math.sin(a),c=Math.cos(a),x=t.x+s*r,z=t.z+c*r;return!(x<2-W||x>ex(z)-2||z<zmin()+.6||z>H-2||ENG.some(e=>hyp(e[0]-x,e[1]-z)<e[2]+.7)||ayri(t.x+s*(t.r+.5),t.z+c*(t.r+.5),{x,z,r:1})||B.some(q=>hyp(q.x-x,q.z-z)<q.r+1))}
// yarıçapı r olan halkada en çok n yer: önü kapalı açılar atlanır, kalan yere eşit yayılır
function cvHal(t,r,n,ar,B,ke,k){const V=[];for(let i=0;i<CVN;i++){const a=ke+(i+.5)/CVN*2*PI;if(cvAcik(t,a,r,B))V.push(a)}const s=Math.min(n,Math.floor(V.length/CVN*2*PI*r/ar));return Array.from({length:s},(_,i)=>{const f=(i+.5)*V.length/s-.5,a=V[Math.max(0,Math.min(V.length-1,Math.round(f)))];return{a,k,dx:Math.sin(a)*r,dz:Math.cos(a)*r}})}
// herkes kendine yakın açıya gider; dağa ya da sura dayanan yan varsa kimse oradan geçmeye çalışmaz
function cvDag(t,A,Y,P,f){const L=a=>((a-P.ke)%(2*PI)+2*PI)%(2*PI),S=A.map(u=>[L(Math.atan2(u.x-t.x,u.z-t.z)),u]).sort((p,q)=>p[0]-q[0]),n=S.length;Y=Y.map(y=>[L(y.a),y]).sort((p,q)=>p[0]-q[0]);let o=0;if(!P.bos){let en=1e9;for(let s=0;s<n;s++){let c=0;for(let i=0;i<n&&c<en;i++){const d=Math.abs(S[i][0]-Y[(i+s)%n][0]);c+=Math.min(d,2*PI-d)**2}if(c<en){en=c;o=s}}}S.forEach(([a,u],i)=>{const [b,y]=Y[(i+o)%n];y.yo=P.bos?Math.sign(b-a):0;f(u,y)})}
const cvKoy=(u,y,t)=>{const x=t.x+y.dx,z=t.z+y.dz,q={t,x,z,dx:y.dx,dz:y.dz,yo:y.yo,s:0};if(y.k==0){u.ark=null;const e=u.onY;u.onY=q;q.y=e&&e.y&&hyp(x-u.x,z-u.z)<2;q.v=0}else if(y.k==2){u.okY=q;q.v=hyp(x-u.x,z-u.z)<.5?1:0}else{u.onY=null;u.ark=Object.assign(q,{a:y.k==3?y.a:y.a+PI,o:u.ord,h:y.k==3?1:0});u.arT=0;u.arY=1}};
function cvPlan(t,M,O){const B=U.filter(q=>q.b&&q.hp>0&&q!=t&&hyp(q.x-t.x,q.z-t.z)<t.r+34),P={x:t.x,z:t.z,n:M.length+O.length,z0:time,ke:0,bos:0};
 {const V=Array.from({length:CVN},(_,i)=>cvAcik(t,i/CVN*2*PI,t.r+4.5,B));let en=0,o=0,c=0;for(let i=0;i<CVN*2;i++){if(V[i%CVN])c=0;else if(++c>en&&c<=CVN){en=c;o=i}}if(en>=CVN)return null;if(en>7){P.bos=1;P.ke=(o-(en-1)/2)/CVN*2*PI}}
 const n=M.length,kk=t.type=='castle'?38:t.agir?20:kapD(t),g=n+O.length<10?0:Math.min(n>>1,Math.max(Math.ceil(n*.2),n-kk-16)),d=new Map(M.map(u=>[u,dist(u,t)+(u.ark?u.ark.h?60:20:u.onY?-20:0)]));M.sort((p,q)=>d.get(p)-d.get(q));
 const H=(A,r,ar,k,m,ad)=>{let i=0;for(;i<A.length&&m--;r+=ad){const y=cvHal(t,r,A.length-i,ar,B,P.ke,k);if(!y.length)continue;cvDag(t,A.slice(i,i+y.length),y,P,(u,q)=>cvKoy(u,q,t));i+=y.length}return[A.slice(i),r]};
 let [k1]=H(M.slice(0,Math.min(kk,n-g)),t.r+(t.agir?1.6:1.05),1.35,0,2,1.4);let [k2,r]=H([...k1,...M.slice(Math.min(kk,n-g),n-g)],t.r+4.6,1.5,1,2,1.6);if(O.length){O.sort((p,q)=>dist(p,t)-dist(q,t));const [k3,r3]=H(O,Math.max(r,t.r+6.4),1.6,2,4,1.75);r=r3;for(const u of k3)u.okY={t,v:1}}
 const [k4]=H([...k2,...M.slice(n-g)],Math.max(r+1.6,t.r+8.5),n>70?1.7:2.1,3,4,2);for(const u of k4){u.onY=null;u.ark={t,x:u.x,z:u.z,a:Math.atan2(u.x-t.x,u.z-t.z),o:u.ord,h:1}}
 P.f=M.filter(u=>u.onY).length;return P}
function cvSira(t,a,O){const M=[...new Set([...a,...(arkL.get(t)||[])])],n=M.length+O.length;if(n<8||cvKal(t,n)){cvM.delete(t);for(const u of M){u.onY=null;if(u.ark&&u.ark.dx!=null)u.ark=null}for(const u of O)if(u.okY&&u.okY.dx!=null)u.okY=null;arkL.set(t,M.filter(u=>u.ark));devSira(t,M);if(n>kapD(t)+12&&O.some(u=>!u.okY))okDiz(t,O);return}
 for(const u of [...M,...O])for(const q of [u.ark,u.onY,u.okY])if(q&&q.t==t&&q.dx!=null){q.x=t.x+q.dx;q.z=t.z+q.dz}
 let P=cvM.get(t);const yeni=M.filter(u=>!u.ark&&!u.onY).length+O.filter(u=>!u.okY||u.okY.t!=t).length;
 if(!P||hyp(P.x-t.x,P.z-t.z)>5||time<P.z0||time-P.z0>(yeni>6?1.2:2.6)&&(yeni||n<P.n*.72)){P=cvPlan(t,M,O);if(!P){for(const u of M)u.onY=null;devSira(t,M);return}cvM.set(t,P);P.yer=new Map(M.filter(u=>u.onY).map(u=>[u.onY,u]));return}
 // önde düşenin yerini en yakın yedek, yedek yoksa koruma halkasından biri alır
 for(const [y,u] of P.yer){if(u.hp>0&&u.onY==y)continue;P.yer.delete(y);const x=t.x+y.dx,z=t.z+y.dz;let b=null,m=1e9;for(const q of M){if(q.onY)continue;const d=hyp(q.x-x,q.z-z)+(q.ark&&q.ark.h?9:0);if(d<m){m=d;b=q}}if(b){cvKoy(b,{k:0,dx:y.dx,dz:y.dz,yo:0},t);P.yer.set(b.onY,b)}}
 for(const u of M)if(!u.ark&&!u.onY)u.dbk=u.rng+4}
// hedefin öbür yanına giden, içinden değil çevresinden dolaşır
function dolan(u,t,q,dt,m){const p=Math.atan2(u.x-t.x,u.z-t.z),X=q.x-t.x,Z=q.z-t.z,d=hyp(u.x-t.x,u.z-t.z),r=hyp(X,Z);let f=aci(Math.atan2(X,Z)-p);if(Math.abs(f)>.45&&d<r+9){if(q.yo&&Math.sign(f)!=q.yo&&Math.abs(f)>1.2)f=q.yo;const g=p+Math.sign(f)*Math.min(.4,Math.abs(f)),y=Math.max(Math.min(d,r+2.2),r,t.r+2.4);go(u,t.x+Math.sin(g)*y,t.z+Math.cos(g)*y,dt,m)}else go(u,q.x,q.z,dt,m)}
let arkL=new Map;
// boştaki askerlerin duracağı yerler üst üste gelmesin
function yerAc(){const A=U.filter(u=>!u.team&&!u.b&&!u.key&&u.hp>0&&!u.sur&&!(u.cik>0)&&!u.cem&&!u.nob&&!(u.tg&&u.tg.hp>0));for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const a=A[i],b=A[j],X=b.gx-a.gx;if(X>1.05||X<-1.05)continue;const Z=b.gz-a.gz,l=hyp(X,Z);if(l>=1.05)continue;const w=(i*2.4+j)%6.28,ex=l>.05?X/l:Math.cos(w),ez=l>.05?Z/l:Math.sin(w),m=(1.08-l)*.3;a.gx-=ex*m;a.gz-=ez*m;b.gx+=ex*m;b.gz+=ez*m}}
function sira(){yerAc();const L=new Map,D=new Map;arkL=new Map;for(const u of U){u.dbk=0;if(!(u.tg&&u.tg.hp>0))u.dn=0;if(!u.ark)continue;const q=u.ark;if(u.hp<=0||q.t.hp<=0||u.ord!=q.o||u.force||u.cem){u.ark=null;continue}(arkL.get(q.t)||arkL.set(q.t,[]).get(q.t)).push(u)}
 for(const u of U){const t=u.tg;if(!u.team&&!u.b&&!u.key&&u.hp>0&&t&&t.hp>0&&(t.team||t==gate/* ahşap kapı kimsenin değildir ama ona da düzenle saldırılır */)&&u.rng<=6&&!(u.ark&&u.ark.t!=t)&&(u.dq=dist(u,t)-t.r)<(dev(t)?44:32))(D.get(t)||D.set(t,[]).get(t)).push(u)}
 for(const u of U)if(u.onY&&(u.hp<=0||u.onY.t.hp<=0||u.tg!=u.onY.t||u.force||u.cem))u.onY=null;for(const [t,a] of D)if(!cvT(t))devSira(t,a);
 {const O=new Map;for(const u of U){if(u.okY&&(u.hp<=0||u.okY.t.hp<=0||u.ord!=u.okY.t||u.force||u.cem))u.okY=null;const t=u.ord;if(!u.team&&!u.b&&!u.key&&u.hp>0&&u.rng>6&&!u.sur&&t&&t.hp>0&&(t.team||t==gate)&&dev(t)&&!u.force&&!u.cem&&dist(u,t)-t.r<44)(O.get(t)||O.set(t,[]).get(t)).push(u)}for(const t of new Set([...D.keys(),...O.keys(),...arkL.keys()]))if(cvT(t)&&t.hp>0)cvSira(t,D.get(t)||[],O.get(t)||[]);for(const [t,A] of O)if(!cvT(t)&&A.length+(D.get(t)||[]).length>kapD(t)+12&&A.some(u=>!u.okY))okDiz(t,A)}
 for(const u of U)u.nS=0;for(const u of U){const t=u.tg;if(u.dbk||u.ark)continue;if(u.hp<=0||u.b||!u.team&&t&&t.b||!t||t.hp<=0||t.b||u.rng>6||dist(u,t)-t.r>u.rng+7){u.bek=0;continue}let a=L.get(t);if(!a)L.set(t,a=[]);a.push(u)}
 for(const [t,a] of L){const n=t.nS=a.length,k=kap(t);if(n<=k){for(const u of a)u.bek=0;continue}for(const u of a)u.sq2=u.key?-9:dist(u,t)-(u.bek?0:.8);a.sort((p,q)=>p.sq2-q.sq2);a.forEach((u,i)=>u.bek=i>=k&&!u.key?1:0)}}
// sıra bekleyen asker yakında boşta düşman varsa ona gider
function bosta(u){let b=null,m=9;for(const t of U)if(t.team!=u.team&&t.hp>0&&!t.b&&!t.nt&&!t.hold&&(t.nS||0)<kap(t)){const d=dist(u,t)-t.r;if(d<m){m=d;b=t}}return b}
// savaşanlar birbirine daha çok yer bırakır; kahramanların ve dev düşmanların çevresi açık kalır
const yer1=u=>u.b?u.r:u.agir?u.r+.8:u.key?u.r+.35:u.tg&&u.tg.hp>0&&!u.tg.b?u.r+.21:u.r;
// önündeki arkadaşına dayanan asker itmez, yavaşlayıp yer açılmasını bekler
const ilr=u=>u.key||u.agir||!u.sk?1:Math.max(.06,1-u.sk*3.2);
// en kalabalık küme
function kume(x,z,r,q){let b=null,m=0;const L=ally(x,z,r),s=1+(L.length/26|0);for(let i=0;i<L.length;i+=s){const c=L[i];let n=0;for(const a of L)if(hyp(a.x-c.x,a.z-c.z)<q)n++;if(n>m){m=n;b=c}}return b}
// yerde önce işaret belirir, 1,5 saniye sonra vurur: kaçmaya zaman kalır
function uyari(x,z,r,c,f){eIz(x,z,r,'run',c,1.7,{k:1.8,add:1,don:1.6,yay:.3,son:7});eIz(x,z,r*.9,'yan',0x1a0610,1.7,{a:.7,yay:.3,son:7});zone({x,z,life:1.6,tick(q){if(q.n<4)pt(x+(R()-.5)*r,.3,z+(R()-.5)*r,0,2,0,.6,.9,.2,c,.9,1);if(q.n==4)f()}})}
function eKemik(x,z,r,n,life){const P=[];for(let i=0;i<n;i++){const a=R()*6.3,d=Math.pow(R(),.6)*r,h=1.4+R()*2.4*(1.25-d/r),w=.14+R()*.2;P.push([new T.ConeGeometry(w,h,5),R()<.5?'#fff4dd':'#d9c9a6',Math.cos(a)*d,h*.42,Math.sin(a)*d,Math.sin(a)*.45*R(),R()*3,-Math.cos(a)*.45*R()])}const m=mesh(P);m.position.set(x,0,z);eKoy(m,life,k=>{const q=Math.min(1,k*life/.14);m.scale.y=Math.max(.01,q);m.position.y=-Math.max(0,k-.7)*12},1)}
// ---------- Ölüm Valisi'nin büyüleri: kemik mızraklar, ruh emme, ölüm sisi; canı yarının altındayken mor yıldırım yağmuru
function valiBuyu(v,dt){if(!v||v.hp<=0||v.hold||v.frz>0||v.yur||v.son&&yariA)return;if((v.by=(v.by==null?5:v.by)-dt)>0)return;const L=ally(v.x,v.z,20);if(!L.length){v.by=1;return}
 const az=v.hp<v.max*.5,n=v.bn=(v.bn||0)+1,k=(n-1)%(az?4:3);v.by=(az?5.2:6.8)*(diff<1?1.25:diff>1?.85:1);v.ani=.3;
 if(k==0){const c=kume(v.x,v.z,20,5);for(const [x,z] of az?[[c.x,c.z],[c.x+(R()<.5?-7:7),c.z+R()*6-3]]:[[c.x,c.z]])uyari(x,z,5,0xc02bff,()=>{eKemik(x,z,4.6,26,1.9);for(const a of ally(x,z,5)){hurt(a,a.key?115:80,v);if(!a.key)a.frz=Math.max(a.frz,.7)}dust(x,z,5,16);shake(x,z,.4);eDalga(x,z,.8,.9);sfx('guc',x,z,.6)});if(time>nag){nag=time+9;say('Ölüm Valisi','Kemikler, yerden fışkırın! (Mor işaretten kaçın)')}}
 else if(k==1){L.sort((a,b)=>hyp(a.x-v.x,a.z-v.z)-hyp(b.x-v.x,b.z-v.z));const S1=L.filter(a=>!a.key).slice(0,az?9:6);for(const a of S1.length?S1:L.slice(0,2)){eSimsek([a.x,1.3,a.z],[v.x,4.6,v.z],.7,1,.5,0x5dff9f,2);hurt(a,a.key?60:55,v);v.hp=Math.min(v.max*(v.yari?.5:1),v.hp+v.max*.0022);pt(a.x,1.2,a.z,(v.x-a.x),2,(v.z-a.z),.9,.9,.3,0x5dff9f,.9,1)}eSutun(v.x,v.z,2.6,10,0x5dff9f,1.2,1.2);snd(180,.9,.09,'sine',420)}
 else if(k==2){const c=kume(v.x,v.z,20,7),X=c.x,Z=c.z;eGirdap(X,Z,10,6.4,0x14240f,0x86e85c,{y:2.2,a:.6,hiz:.8});eIz(X,Z,7,'run',0x7dff4a,6,{k:1.2,add:1,don:.6,yay:.6,a:.8});zone({x:X,z:Z,life:6,tick(){for(const a of ally(X,Z,7)){hurt(a,a.key?14:10,v);a.slow=1}}});snd(120,1.6,.08,'sawtooth',70)}
 else{for(let i=0;i<5;i++){const a=L[R()*L.length|0],x=a.x+R()*3-1.5,z=a.z+R()*3-1.5;uyari(x,z,3.2,0xff2f8a,()=>{eGok(x,z,.9,0xc46bff);for(const q of ally(x,z,3.2))hurt(q,q.key?95:75,v)})}snd(60,1.3,.12,'sawtooth',26)}}
// canı yarıya inince geri çekilir, arkadan gelen ikinci orduyla birleşip yeniden saldırır
let yariT=0,yariA=0,yariS=0;/* yariA: 1 troller diziliyor, 2 trol ordusu saldırıyor ve vali arkada bekliyor, 3 vali son ordusunu topluyor */
const yariSay=()=>{let t=0,n=0;for(const u of U)if(u.tro&&u.hp>0){n++;if(u.type=='trol')t++}return[t,n]};
function yariSal(ad){for(const u of U)if(u.team&&!u.b&&u.hold){u.hold=0;u.wave=1;u.tro=ad;u.gx=KX+R()*10-5;u.gz=-230;u.th=R()*.4}}
function valiYari(v){v.yari=1;v.acik=v.taban=0;v.dok=9;v.nt=1;v.yur=[KX,-137];v.by=9;yariA=1;yariT=9;yariS=0;ring(v.x,v.z,14,0xc02bff,1.4);eSutun(v.x,v.z,3,16,0xc02bff,1.6,1.4);shake(v.x,v.z,.6);snd(55,2.4,.18,'sawtooth',34);
 for(const f of U){if(f.team&&!f.b&&f!=v&&f.hp>0)f.hold=0;if(!f.team){if(f.ord==v)f.ord=null;if(f.tg==v)f.tg=null}}
 const tr=diff<1?5:diff>1?11:8,q=[];for(let i=0;i<tr;i++)q.push({t:'trol',x:KX-6+(i-(tr-1)/2)*(tr>8?5.2:6.4),z:-153-(i%2)*2.5,h:1});for(let i=0;i<48;i++)q.push({t:i%2?'iskelet':'spear',x:KX-6+(i%24-11.5)*2.05,z:-147+(i/24|0)*1.8,h:1});queue.push(...q);
 banner('Ölüm Valisi trol ordusunu çağırıyor!',3.5);say('Ölüm Valisi','Bu kadarını beklemiyordum... Trollerim, mezarlarınızdan kalkın! Onları ezin, ben buradan izleyeceğim!');setTimeout(()=>phase==6&&!over&&yariA==1&&say(NM[me],'Vali geri çekildi! Troller geliyor, düzeninizi toplayın!'),4200)}
function yariTik(dt){if(!yariA)return;const v=boss;if(!v||!v.son||v.hp<=0){yariA=yariT=0;return}v.dok=1;v.nt=1;
 if(yariA==2){yariS+=dt;const [t,n]=yariSay();if(queue.length||yariS<5||(t||n>5)&&yariS<240)return;yariA=3;yariT=9;v.yur=[KX,-156];const N=diff<1?72:diff>1?144:108;for(let i=0;i<N;i++){const r=i/24|0;queue.push({t:r<1?'spear':r<2?'iskelet':r<4?'archer':i%2?'cav':'iskelet',x:KX-6+(i%24-11.5)*2.05,z:-151+r*1.8,h:1})}
  ring(v.x,v.z,14,0x5dff9f,1.4);snd(55,2.4,.18,'sawtooth',34);banner('Vali son ordusunu topluyor!',3.5);say('Ölüm Valisi','Trollerimi yendiniz demek! O zaman hepinizi kendi ellerimle bitireceğim. İskeletlerim, arkamdan gelin!');setTimeout(()=>phase==6&&!over&&yariA==3&&say(NM[me],'Bu onun son saldırısı! Yaralıları iyileştirin, hattı kurun!'),4600);return}
 if((yariT-=dt)>0)return;yariT=0;snd(80,1.6,.16,'sawtooth',50);
 if(yariA==1){yariSal(1);yariA=2;yariS=0;banner('Trol ordusu geliyor!',3);for(let i=-2;i<3;i++)dust(KX-6+i*9,-154,3,8);return}
 yariSal(0);yariA=0;v.dok=v.nt=0;v.yur=null;v.yx=KX;v.yz=-181;v.dur=0;v.by=3;banner('Ölüm Valisi\'nin son saldırısı!',3)}
// ---------- Eski Kent Merkezi: önce Cehennemin Kapısı, kurtulunca canlı bir kent
let kabir=null,ckapi=null,kent=null,kabT=0,ckT=0,ckB=0,secG=0,kar=null,halk=[],sefer=0;
const ckU={value:0},ckM=new T.ShaderMaterial({uniforms:{uZ:ckU},transparent:true,depthWrite:false,side:2,vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:eGu+'varying vec2 vU;uniform float uZ;void main(){vec2 p=vec2((vU.x-.5)*9.2,vU.y*12.8);float k=p.y<8.2?abs(p.x):length(p-vec2(0.,8.2));if(k>4.6)discard;vec2 q=(p-vec2(0.,6.8))*vec2(1.,.72);float r=length(q),a=atan(q.y,q.x);float d=1.9/(r+.35)+uZ*.55,s=a*.955+d*.9;float n=fb(vec2(cos(s),sin(s))*2.2+vec2(d*1.4,-d)),m=fb(vec2(p.x*.9,p.y*.6-uZ*1.5));float kn=smoothstep(3.1,4.6,k+n*.9);vec3 c=mix(vec3(.11,.0,.03),vec3(.8,.09,.03),smoothstep(.3,.6,n));c=mix(c,vec3(1.7,.62,.09),smoothstep(.55,.72,n));c=mix(vec3(.03,.0,.02),c,smoothstep(.15,1.7,r));c+=vec3(1.6,.62,.12)*kn*(.6+.8*m);c+=vec3(1.5,.5,.1)*smoothstep(.6,.8,m)*smoothstep(7.,.0,p.y)*.8;gl_FragColor=vec4(c,smoothstep(4.6,4.45,k));}'});
// kuru kafa: yukarıdan bakınca da yüzü görünsün diye göz çukurları alnın altında, biraz yukarı bakar
// ---------- gerçekçi yapı dokusu: her parça kendi ölçüsüne göre taş örgü, sıva, ahşap, kiremit ya da döşeme alır (resim dosyası yok)
const AHS=new Set(['#6b3d22','#5b3420','#4a2c1a','#8a5a32','#6b4022','#7a4a26','#2c1c18','#3b2720','#1f1512','#7a4c28','#8b6038','#a8743f','#5a3826','#6b442c','#4d3020','#744b31']),KRM=new Set(['#b5482f','#c9643f','#8f4a35','#6e3b30','#c9423b']);
const KMK=new Set(['#e4d4b0','#efe2c4','#cbb68e','#d9c9a6','#cdbb98','#fff4dd','#a8967a','#8f7e68']);
const dokM=veil(new T.MeshLambertMaterial({vertexColors:true}));{const ob=dokM.onBeforeCompile;dokM.onBeforeCompile=s=>{ob(s);s.vertexShader='attribute vec4 aU;varying vec4 vU4;varying float vY3;\n'+s.vertexShader.replace('vWp=wq.xz;','vWp=wq.xz;vU4=aU;vY3=wq.y;');
 s.fragmentShader=`varying vec4 vU4;varying float vY3;
float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n1(p)*.53+n1(p*2.1+7.3)*.3+n1(p*4.3+3.1)*.17;}
vec3 vo(vec2 p){vec2 n=floor(p),f=fract(p),id=n;float a=9.,b=9.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 g=vec2(float(i),float(j)),o=g+vec2(h1(n+g),h1(n+g+5.3))*.76+.12-f;float d=dot(o,o);if(d<a){b=a;a=d;id=n+g;}else if(d<b)b=d;}return vec3(sqrt(b)-sqrt(a),h1(id+1.7),sqrt(a));}
// örgü: x derz (0) - taş (1), y taşın rengi, z kenar ışığı
vec3 or(vec2 p,float w,float h,float dz){float r=floor(p.y/h),x=p.x/w+.5*mod(r,2.)+.16*(h1(vec2(r,3.))-.5);vec2 c=vec2(floor(x),r),f=(vec2(fract(x),fract(p.y/h))-.5)*vec2(w,h),e=vec2(w,h)*.5-abs(f);float m=min(e.x,e.y)+.035*(n1(p*6.)-.5);return vec3(smoothstep(dz*.35,dz,m),h1(c+6.6),(smoothstep(.16,.03,h*.5-f.y)-smoothstep(.16,.03,h*.5+f.y)*1.2)*smoothstep(dz*.3,dz,m));}
`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
{vec2 p=vU4.xy;float t=vU4.z,far=clamp(1.-(1./gl_FragCoord.w-45.)/80.,.15,1.);vec3 c=diffuseColor.rgb;vec2 q=p+vU4.w*37.;float a=fb(q*.45),b=fb(q*2.6),g=n1(q*11.),yer=smoothstep(1.9,.0,vY3);
 if(t<.5){vec3 o=or(p,1.245,.62,.07);vec3 k=c*(.66+.62*o.y)*(.72+.5*a)*(.9+.22*g*far)*(1.+.34*o.z*far);k=mix(k,k*vec3(1.12,.94,.78),step(.72,h1(vec2(o.y*77.,2.)))*.7);k*=1.-.4*smoothstep(.62,.8,b)*far;
  float iz=smoothstep(.5,.78,fb(vec2(q.x*1.5,p.y*.16)));k*=1.-.34*iz;c=mix(c*.3*(.8+.4*b),k,o.x);c=mix(c,vec3(.25,.29,.15)*(.6+.8*b),yer*smoothstep(.42,.62,a)*.55);c*=1.-.3*yer;}
 else if(t<1.5){vec3 v=vo(p*.95);float st=smoothstep(.03,.12,v.x);c=mix(c*.36,c*(.6+.45*v.y)*(.72+.5*a)*(.9+.2*g),st);c*=1.-.3*smoothstep(.55,.75,b);}
 else if(t<2.5){float pl=fract(p.y/.34),id=floor(p.y/.34),d=n1(vec2(p.x*.9+id*7.,p.y*16.)),e=n1(vec2(p.x*3.+id*3.,p.y*42.));c*=(.62+.5*h1(vec2(id,vU4.w*9.)))*(.68+.42*d+.24*e*far);c*=1.-.55*smoothstep(.1,.0,min(pl,1.-pl));float bd=length((vec2(fract(p.x*.55+id*.37),pl)-.5)*vec2(3.,1.));c*=1.-.45*smoothstep(.22,.08,bd)*step(.6,h1(vec2(floor(p.x*.55+id*.37),id)));}
 else if(t<3.5){float r=floor(p.y/.46),fy=fract(p.y/.46),x=p.x/.42+.5*mod(r,2.),fx=fract(x)-.5,h=h1(vec2(floor(x),r));c*=(.62+.6*h)*(.75+.45*a);c*=(.55+.75*sqrt(max(0.,1.-4.*fx*fx)))*(.62+.5*smoothstep(0.,.32,fy));c=mix(c,vec3(.27,.27,.17),smoothstep(.6,.78,b)*.4);}
 else if(t<4.5){vec3 k=c*(.76+.36*a)*(.93+.14*g*far);k*=1.-.26*smoothstep(.5,.8,fb(vec2(q.x*1.7,p.y*.2)));vec3 v=vo(q*.62+.5*b);k*=1.-.45*smoothstep(.035,.0,v.x)*smoothstep(.45,.6,fb(q*.3+9.))*far;
  float m=smoothstep(.575,.6,fb(q*.62+21.)+.09*yer);vec3 o=or(p,.46,.2,.035);vec3 br=mix(vec3(.3,.25,.21),mix(vec3(.42,.2,.14),vec3(.62,.34,.24),o.y)*(1.+.3*o.z),o.x)*(.75+.4*b)*(.5+.75*dot(c,vec3(.33)));float kn=smoothstep(.55,.578,fb(q*.62+21.)+.09*yer)-m;k=mix(k,br,m);k*=1.-.35*kn;c=k*(1.-.42*yer*(.5+.7*b));}
 else if(t<5.5)c*=(.8+.3*b)*(.9+.2*g*far);
 else if(t>6.5){float k=fb(p*.55),y=fb(vec2(p.x*.35+k,p.y*2.1));c*=(.5+.62*y)*(.72+.52*k)*(.88+.24*g*far);vec3 v=vo(p*.42+.5*k);c*=1.-.5*smoothstep(.07,.0,v.x)*far;c*=1.-.3*yer;}
 else{float k=fb(p*1.7+vU4.w*37.),y=n1(vec2(p.x*7.,p.y*1.6)+vU4.w*9.);c*=mix(vec3(.55,.44,.34),vec3(1.06),smoothstep(.22,.62,k))*(.78+.36*y);vec3 v=vo(p*1.5+.7*k+vU4.w*37.);c*=1.-.62*smoothstep(.05,.0,v.x)*step(.45,k);}
 diffuseColor.rgb=c;}`)}}
// parçalar mesh() ile aynı yazılır; 9. değer örgünün kaydırılması, 10. değer türü (0 taş,1 döşeme,2 ahşap,3 kiremit,4 sıva,5 düz) zorlar
function dokuGeo(parts,ana){const g0=geo(parts),A=[];parts.forEach(([g,col,x=0,y=0,z=0,rx=0,ry=0,rz=0,uo=0,zor],pi)=>{const G=g.index?g.toNonIndexed():g,p=G.attributes.position,n=G.attributes.normal,uv=G.attributes.uv,q=g.parameters||{},kutu=g.type=='BoxGeometry',sil=g.type=='CylinderGeometry'||g.type=='ConeGeometry';g.computeBoundingBox();const bb=g.boundingBox,sx=bb.max.x-bb.min.x,sy=bb.max.y-bb.min.y,sz=bb.max.z-bb.min.z,D=[sx,sy,sz].sort((a,b)=>a-b),h=hs1(pi,x,z),ahs=AHS.has(col),krm=KRM.has(col),R0=sil?Math.max(q.radiusTop||0,q.radiusBottom||q.radius||0):sx/2;
  for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),nx=Math.abs(n.getX(i)),ny=Math.abs(n.getY(i)),nz=Math.abs(n.getZ(i));let U1,V1,t=zor!=null?zor:krm?3:ahs?2:KMK.has(col)?6:/Sphere|Torus|hedron/.test(g.type)||D[1]<.75||ana==4&&D[0]<.16?5:ana;
   if(t==2){const L=[[sx,X],[sy,Y],[sz,Z]].sort((a,b)=>b[0]-a[0]);if(sil){U1=Y;V1=uv.getX(i)*6.283*R0}else{U1=L[0][1];const kal=L.slice(1);V1=kal[0][1]+(kal[1][1])*.7}V1+=h*3}
   else if(sil&&ny<.95){U1=uv.getX(i)*Math.max(4,Math.round(6.283*R0/1.245))*1.245;V1=Y+y}
   else if(ny>.75){U1=X+uo;V1=Z;if(t==0||t==4)t=1}
   else if(kutu){U1=(nx>nz?Z:X)+uo;V1=Y+y}else{U1=Math.atan2(X,Z)*R0;V1=Y+y}
   if(t==3&&ny>.75){V1=Z;U1=X}if(t==6){U1=X+Z*.35+x;V1=Y+Z*.7+y}A.push(U1,V1,t,t==0?0:h)}});g0.setAttribute('aU',new T.Float32BufferAttribute(A,4));return g0}
const doku=(parts,ana=0)=>{const m=new T.Mesh(dokuGeo(parts,ana),dokM);m.castShadow=m.receiveShadow=true;return m};
function kafa(x,y,z,r,t,g,ib){const q=(az,e,k)=>[x+r*k*Math.sin(az)*Math.cos(e),y+r*k*Math.sin(e),z+t*r*k*Math.cos(az)*Math.cos(e)],BN='#efe2c4',o=[[new T.SphereGeometry(r,18,14).scale(1,.96,1.06),BN,x,y,z],[new T.SphereGeometry(r*.62,12,9).scale(1.05,.8,1),BN,x,y-r*.72,z+t*r*.42]];
 for(const s of [-1,1]){o.push([S(r*.32,10),'#1c0a16',...q(s*.46,.36,.83)],[S(r*.13,8),g,...q(s*.44,.4,1.1)],[S(r*.3,8),BN,...q(s*1.0,-.12,.86)],[new T.ConeGeometry(r*.07,r*.24,4),'#1c0a16',...q(s*.1,-.06,1.03)])}
 for(let i=0;i<7;i++){const a=(i-3)*.17;o.push([B(r*.13,r*.3,r*.1),i%2?'#fffaf0':'#dccca6',x+Math.sin(a)*r*.75,y-r*.68,z+t*(r*.42+Math.cos(a)*r*.62)])}
 if(ib){for(const s of [-1,1]){const p=q(s*.46,.62,1.02);o.push([B(r*.62,r*.2,r*.26),'#cdbb98',p[0],p[1]-r*.06,p[2],0,s*.4,s*t*.0+s*.42])}for(let i=0;i<7;i++){const a=(i-3)*.42;o.push([new T.ConeGeometry(r*.1,r*(.5+.12*(3-Math.abs(i-3))),5),'#4a3a30',...q(a,1.02,1.14)])}return o}
 for(let i=0;i<5;i++){const a=(i-2)*.52;for(let k=0;k<5;k++)o.push([S(r*.1,6),i%2?'#e8397d':'#ff8a00',...(p=>[p[0]+Math.cos(k*1.256)*r*.12,p[1]+r*.05,p[2]+Math.sin(k*1.256)*r*.12])(q(a,.98,1.04))]);o.push([S(r*.09,6),'#ffd05a',...q(a,1,1.13)])}return o}
const lavM=new T.MeshBasicMaterial({color:0xff6a1c}),lavK=new T.MeshBasicMaterial({color:0xffb24a});
// kıvrık boynuz/pençe: uca doğru incelen boğumlar
function boynuz(o,x,y,z,a,ka,L,r,n,c1,c2){for(let i=0;i<n;i++){const l=L/n*(1-.3*i/n),dx=Math.sin(a)*l,dy=Math.cos(a)*l,k=1-i/n,k2=1-(i+1)/n;o.push([C(r*Math.max(.04,k2),r*k,l*1.12,8),i%2?c1:c2,x+dx/2,y+dy/2,z,0,0,-a]);x+=dx;y+=dy;a+=ka}}
// ---------- korku parçaları: iblis kafası, kemik kanat, iskelet el, tırpanlı heykel
const mrM=new T.MeshBasicMaterial({color:0xb04dff}),morK=ckM.clone(),zarM=veil(new T.MeshLambertMaterial({color:0x5a141c,side:2}));morK.uniforms=ckM.uniforms;morK.fragmentShader=ckM.fragmentShader.replace('gl_FragColor=vec4(c,','c=vec3(c.r*.52+c.b*.2,c.g*.6,c.r*1.02+.05);gl_FragColor=vec4(c,');
function iblis(isik,R=1,bn='#cbb68e'){const o=[],l=[],K='#120a0c',P=(g,c,x,y,z,rx=0,ry=0,rz=0)=>o.push([g,c,x*R,y*R,z*R,rx,ry,rz]),S1=(r,a=1,b=1,c=1)=>new T.SphereGeometry(r*R,14,10).scale(a,b,c),K1=(r,h)=>new T.ConeGeometry(r*R,h*R,6);
 P(S1(1,1,.9,1.12),bn,0,.3,0);P(S1(.6,1.02,.75,.8),bn,0,-.42,.62);P(S1(.34,.7,.8,.6),K,0,-.12,1.02);P(B(.09*R,.42*R,.2*R),bn,0,-.05,1.18);
 for(const s of [-1,1]){P(S1(.33,1.15,.85,.6),K,s*.43,.2,.86,0,0,s*.35);P(B(.72*R,.24*R,.42*R),bn,s*.45,.5,.98,.25,s*.32,s*.42);P(S1(.27,1.2,.8,1),bn,s*.8,-.12,.58);P(B(.2*R,.85*R,.3*R),bn,s*.74,-.62,.3,.2,0,s*.12);l.push([new T.SphereGeometry(.17*R,10,8).scale(1.3,.75,.7),'#fff',s*.43*R,.19*R,1.06*R,0,0,s*.4]);boynuz(o,s*.78*R,.85*R,-.1*R,s*1.2,-s*.28,3.4*R,.36*R,10,'#2a1f22','#463438');boynuz(o,s*.45*R,1.05*R,.2*R,s*.55,-s*.2,1.5*R,.17*R,6,'#2a1f22','#463438');for(let i=0;i<4;i++)P(K1(.08,.5-.07*i),'#3a2c2c',s*(.98-.05*i),.35-.3*i,-.05,0,0,-s*(1.3+.2*i))}
 for(let i=0;i<9;i++){const a=(i-4)*.27,h=i==1||i==7?.58:i==3||i==5?.36:.26;P(K1(.085,h),'#fff4dd',Math.sin(a)*.62,-.78-h*.4,.55+Math.cos(a)*.52,PI,0,0)}
 for(let i=0;i<9;i++){const a=(i-4)*.33;P(B(.27*R,.26*R,.2*R),bn,Math.sin(a)*.72,-1.24,.3+Math.cos(a)*.66,.1,a,0);if(i%8)P(K1(.075,i==2||i==6?.55:.3),'#fff4dd',Math.sin(a)*.66,-1.02+(i==2||i==6?.1:0),.32+Math.cos(a)*.62)}
 for(const [x,y,z,r,h] of [[.05,1.0,.75,.5,.5],[-.12,.8,.95,-.4,.4],[.15,.72,.98,.7,.3],[-.5,.95,.55,.9,.45],[.55,.9,.55,-.8,.4]])l.push([B(.05*R,h*R,.08*R),'#fff',x*R,y*R,z*R,-.75,0,r]);
 const m=doku(o);m.add(new T.Mesh(geo(l),isik));return m}
// el: avuç ve boğumlu, pençeli beş parmak; th ne kadar öne kapandığı
function el(o,x,y,z,k,s=1,th0=-.3,bn='#cbb68e'){o.push([C(.2*k,.27*k,2.2*k,7),bn,x,y-.9*k,z],[B(.8*k,.3*k,.3*k),bn,x,y+.12*k,z]);for(let j=0;j<5;j++){if(j)o.push([C(.1*k,.13*k,.95*k,6),bn,x+s*(j-2)*.21*k,y+.6*k,z,th0*.3,0,-s*(j-2)*.09]);const bas=j==0,X=x+s*(j-2)*.25*k*(bas?1.5:1);let Y=y+(bas?.55:1)*k,Z=z,t=th0+(j%2)*.12;for(let i=0;i<3;i++){const L=(.62-.1*i-(bas?.12:0))*k,q=[Y+Math.cos(t)*L/2,Z+Math.sin(t)*L/2];o.push([i<2?C((.09-.012*i)*k,(.12-.012*i)*k,L,6):new T.ConeGeometry(.1*k,L*1.25,6),i<2?bn:'#2a1f22',X+s*(bas?-.12:0)*i*k,q[0],q[1],t],[new T.SphereGeometry(.13*k,7,6),bn,X,Y,Z]);Y+=Math.cos(t)*L;Z+=Math.sin(t)*L;t+=.62}}}
function kanat(o,s,x,y,z){const PR=[];for(const [a,k,L] of [[.35,.1,9.5],[.85,.13,10.5],[1.35,.15,9],[1.9,.15,6.5]]){boynuz(o,x,y,z,s*a,s*k,L,.42,9,'#8f7e68','#a8967a');const p=[[x,y]];let X=x,Y=y,q=s*a;for(let i=0;i<9;i++){const l=L/9*(1-.3*i/9);X+=Math.sin(q)*l;Y+=Math.cos(q)*l;q+=s*k;p.push([X,Y])}PR.push(p)}
 const V=[],at=(p,v)=>{const f=v*9,i=Math.min(8,f|0),e=f-i;return[p[i][0]+(p[i+1][0]-p[i][0])*e,p[i][1]+(p[i+1][1]-p[i][1])*e]};for(let i=0;i<3;i++)for(let j=0;j<6;j++)for(let r=0;r<6;r++){const N=(a,b)=>{const u=a/6,sag=1-.34*Math.sin(u*PI)-.05*(a%2),p=at(PR[i],b/6*sag),q=at(PR[i+1],b/6*sag);return[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u,z-.5*Math.sin(u*PI)*b/6]};if(r==4&&hs1(i,j,s+3)<.22)continue;const A=N(j,r),B1=N(j+1,r),C1=N(j+1,r+1),D=N(j,r+1);V.push(...A,...B1,...C1,...A,...C1,...D)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.computeVertexNormals();const m=new T.Mesh(g,zarM);m.castShadow=true;return m}
function azrail(o,l,x,y,z,s){const T1='#5d5468',T2='#4a4256';o.push([B(2,.9,2),'#6f6579',x,y+.45,z,0,0,0,0,0],[C(.5,1.05,3.4,10),T1,x,y+2.6,z,0,0,0,0,5],[new T.SphereGeometry(.72,10,8).scale(1.15,.7,.85),T2,x,y+4.2,z],[new T.ConeGeometry(.62,1.5,10),T2,x,y+5.2,z-.12,-.22,0,0,0,5],[new T.SphereGeometry(.4,10,8),'#0c0810',x,y+4.85,z+.24],[C(.07,.07,5.8,6),'#2c1c18',x+s*1.05,y+3.5,z+.6,0,0,s*.06]);for(const t of [-1,1])o.push([C(.2,.32,1.5,7),T1,x+t*.68,y+3.6,z+.45,-.9,0,t*.25,0,5],[S(.16,6),'#e4d4b0',x+t*.8,y+3.4,z+1]),l.push([S(.09,6),'#fff',x+t*.15,y+4.93,z+.6]);for(let i=0;i<6;i++)o.push([C(.1,.13,1.6,5),T1,x+Math.cos(i)*.75,y+1.7,z+Math.sin(i)*.75,Math.sin(i)*.12,0,-Math.cos(i)*.12,0,5]);boynuz(o,x+s*.85,y+6.3,z+.6,-s*1.35,-s*.24,3,.26,8,'#a9a6b8','#8f8ca0')}
function ckapiM(){const G=tek('cehennem',13),f=new T.Mesh(new T.PlaneGeometry(9.2,12.8),ckM);f.scale.set(.66,.73,1);f.position.set(0,6.6,ckZ);f.renderOrder=2;G.add(f);return G}const ckZ=1.2;
function kabirM(){return tek('kabir',9)}
function kentM(){return tek('kent',5.6)}
const kentO=new T.Group(),kentY=new T.Group();kentO.position.set(TX,0,TZ);kentY.position.copy(kentO.position);kentY.visible=false;scene.add(kentO,kentY);
// ---------- Eski kentin taş suru: yarıçapı KSR olan halka, kuzeyde kapı. Kapı kırılmadan içeri girilmez; kent kurtulunca güneyde iki gedik açılır
// kapı büyük kaleye bakar: kuzeyden batıya 7 dilim (39 derece) dönük. kapYer: kapı kuzeydeymiş gibi verilen yeri döndürür
const SDA=PI/32,GKA=7*SDA,GKS=Math.sin(GKA),GKC=Math.cos(GKA),kapYer=(x,z)=>[x*GKC+z*GKS,z*GKC-x*GKS],GTX=TX-KSR*GKS,GTZ=TZ-KSR*GKC,KAPA=-PI/2-GKA,ACK=[[KAPA,.225],[PI/2-PI/8,.176],[PI/2+PI/4,.176]],GDA=g=>g<0?PI/2-PI/8:PI/2+PI/4;
let sehK=null,surT=0;/* surT: verilen emir surun içinde mi (1) dışında mı (2) */
const surKap=()=>!(phase>7||phase==7&&sehK&&sehK.hp<=0),surAc=()=>phase>7?ACK:surKap()?[]:ACK.slice(0,1),aci=a=>Math.atan2(Math.sin(a),Math.cos(a)),surR=u=>hyp(u.x-TX,u.z-TZ);
// kapı kapalıyken surun iki yanındakiler birbirine dokunamaz; surun üstündekiler ve kapının kendisi hariç
const ayri=(x,z,t)=>phase>3&&!t.sur&&t!=sehK&&(hyp(x-TX,z-TZ)<KSR)!=(surR(t)<KSR)&&surKap();
// surdan yalnız açık yerlerden geçilir, dışarıda çevresinden dolaşılır
function surYol(u,x,z){const X=u.x-TX,Z=u.z-TZ,r0=hyp(X,Z),r1=hyp(x-TX,z-TZ),in0=r0<KSR,in1=Math.abs(r1-KSR)<2?in0:r1<KSR,th=Math.atan2(Z,X);
 if(in0&&in1)return[x,z];
 if(in0!=in1){const O=surAc();if(!O.length){if(in0){const a=Math.atan2(z-TZ,x-TX);return[TX+Math.cos(a)*(KSR-3),TZ+Math.sin(a)*(KSR-3)]}x=TX-GKS*(KSR+5);z=TZ-GKC*(KSR+5)}
  else{let b=null,m=1e9;for(const o of O){const px=TX+Math.cos(o[0])*KSR,pz=TZ+Math.sin(o[0])*KSR,dis=in0?hyp(px-x,pz-z):hyp(px-u.x,pz-u.z),c=hyp(px-u.x,pz-u.z)+hyp(px-x,pz-z)+Math.max(0,dis-KSR)*.4;if(c<m){m=c;b=o}}
   const p=b[1]-1.4/KSR,e=aci(th-b[0]),q=Math.abs(e)<=p?e:p*.92*((u.ph*7.13)%2-1)/* herkes kapının kendi şeridinden geçer, kenarda yığılmaz */,a=b[0]+q,gec=Math.abs(e)<=p+.02&&Math.abs(r0-KSR)<5.5,r=in0?(gec?KSR+4:KSR-3):(gec?KSR-4:KSR+3.4);x=TX+Math.cos(a)*r;z=TZ+Math.sin(a)*r;if(in0||gec)return[x,z]}}
 const dx=x-u.x,dz=z-u.z,k=-(X*dx+Z*dz)/(dx*dx+dz*dz||1);if(k<=0||k>=1||hyp(X+dx*k,Z+dz*k)>KSR+1.5)return[x,z];
 const t2=Math.atan2(z-TZ,x-TX);let f=aci(t2-th);if(th*t2<0&&Math.abs(th)+Math.abs(t2)<PI)f=-Math.sign(f)*(2*PI-Math.abs(f));/* doğu yanı dağ: hep batıdan dolaşılır */if(Math.abs(f)<.14)return[x,z];const a=th+Math.sign(f)*(.2+(r0>KSR+4.6?Math.acos((KSR+4.6)/r0):0)),r=KSR+cl(r0-KSR,4.2,6.4);return[TX+Math.cos(a)*r,TZ+Math.sin(a)*r]}
function surIt(u){const X=u.x-TX,Z=u.z-TZ,r=hyp(X,Z)||.01;if(Math.abs(r-KSR)>1.7)return;const a=Math.atan2(Z,X);for(const o of surAc())if(Math.abs(aci(a-o[0]))<o[1])return;const q=KSR+(r>KSR?1.7:-1.7);u.x=TX+X/r*q;u.z=TZ+Z/r*q}
// sur nöbetçisi yerinden kıpırdamaz: surun 2 metre yakınına gelene ya da kendisini vurana ok atar
function nobet(u,dt){u.th-=dt;if(u.th<=0||u.tg&&u.tg.hp<=0){u.th=.3+R()*.2;let b=u.vur&&u.vur.hp>0&&!u.vur.away&&dist(u,u.vur)<=u.rng+3?u.vur:null,m=b?dist(u,b)-3:u.rng+1;u.vur=b;for(const t of U)if(!t.team&&!t.b&&!t.nt&&t.hp>0&&!t.away&&Math.abs(surR(t)-KSR)<=1.4+2*M+t.r*.5){const d=dist(u,t);if(d<m){m=d;b=t}}u.tg=b}
 const t=u.tg,a=(t?Math.atan2(t.x-u.x,t.z-u.z):u.sa)-u.a;u.a+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*7);if(t&&t.hp>0&&u.cd<=0&&!(u.frz>0)){u.cd=VH*u.rate*(1.2+R()*.4);strike(u,t)}}
// ---------- sur çizimi: sıra sıra taş, mazgal, kule
const TASR=['#a39178','#93826c','#b3a187','#8a7a67','#9c8b75','#aa9a83'];
const surP=(a,r,t=0)=>[Math.cos(a)*r-Math.sin(a)*t,Math.sin(a)*r+Math.cos(a)*t];
function surPar(o,i,yik=0){const a=KAPA+(i+.5)*SDA,ry=PI/2-a,L=2*KSR*Math.tan(SDA/2)+.12,uo=i*3.735,P=(g,c,r,y,t=0,rx=0,rz=0,tur)=>{const [x,z]=surP(a,r,t);o.push([g,c,x,y,z,rx,ry,rz,uo+t,tur])},h=hs1(i,3,9);
 P(B(L,4.95,1.9),'#8d7f6e',KSR,2.48);P(B(L+.14,.95,2.7),'#7a6d5e',KSR,.47);P(B(L+.12,.22,2.45),'#9a8c79',KSR,1.05,0,0,0,5);P(B(L+.1,.3,2.75),'#8f8170',KSR,5.12);
 for(let k=0;k<5;k++)P(B(.3,.42,.55),'#7a6d5e',KSR+1.2,4.76,(k-2)*L/5,0,0,5);/* bindirme taşları */
 P(B(L,.62,.46),'#8d7f6e',KSR+1.2,5.58);for(const t of [-1,1]){const kir=hs1(i,t,21)<.16,H=kir?.45:1.05;P(B(1.16,H,.5),'#948673',KSR+1.2,5.85+H/2,t*.93,0,kir?.05*t:0);if(!kir){P(B(1.28,.16,.66),'#a39582',KSR+1.2,6.96,t*.93,0,0,5);P(B(.15,.6,.54),'#15100e',KSR+1.2,6.35,t*.93,0,0,5)}}
 P(B(L,.4,.32),'#837666',KSR-1.2,5.45);
 if(i%4==1){P(B(1.05,3.7,1),'#857867',KSR+1.35,1.85);P(B(1.05,.9,.8),'#857867',KSR+1.2,3.75,0,0);P(B(1.15,.16,1.1),'#9a8c79',KSR+1.36,3.74,0,0,0,5)}
 if(i%4==3)P(B(.2,1.5,.12),'#120d0c',KSR+.96,2.9,0,0,0,5),P(B(.62,.14,.12),'#120d0c',KSR+.96,3.05,0,0,0,5)}
function surKule(o,a,k=1,ates,cati){const [x,z]=surP(a,KSR);const P=(g,c,X,y,Z,rx=0,ry=0,rz=0,tur)=>o.push([g,c,x+X,y,z+Z,rx,ry,rz,0,tur]),H=8.6*k,r=2.35*k;
 P(C(r*1.06,r*1.34,1.7,20),'#7a6d5e',0,.85,0);P(C(r*1.12,r*1.12,.2,20),'#9a8c79',0,1.76,0,0,0,0,5);P(C(r*.93,r*1.02,H,20),'#8d7f6e',0,H/2,0);P(C(r*1.02,r*1.02,.2,20),'#9a8c79',0,H*.55,0,0,0,0,5);
 for(let j=0;j<14;j++){const b=j/14*6.283;P(B(.3,.62,.5),'#7a6d5e',Math.cos(b)*r*1.08,H-.12,Math.sin(b)*r*1.08,0,PI/2-b,0,5)}
 P(C(r*1.26,r*1.2,.5,20),'#847766',0,H+.42,0);P(C(r*1.24,r*1.24,.12,20),'#8f8170',0,H+.72,0);
 for(let j=0;j<11;j++){const b=j/11*6.283+.2,kir=!cati&&hs1(j,a*7,6)<.2,h=kir?.6:1.2;P(B(1,h,.46),'#948673',Math.cos(b)*r*1.12,H+.72+h/2,Math.sin(b)*r*1.12,0,PI/2-b,0);if(!kir)P(B(1.12,.15,.6),'#a39582',Math.cos(b)*r*1.12,H+1.98,Math.sin(b)*r*1.12,0,PI/2-b,0,5)}
 for(let j=0;j<6;j++){const b=j/6*6.283+a;for(const y of [.36,.76]){P(B(.52,1.5,.2),'#9a8c79',Math.cos(b)*r*.97,H*y,Math.sin(b)*r*.97,0,PI/2-b,0,5);P(B(.17,1.15,.26),'#120d0c',Math.cos(b)*r*.98,H*y,Math.sin(b)*r*.98,0,PI/2-b,0,5)}}
 if(cati){for(let j=0;j<6;j++){const b=j/6*6.283;P(C(.11,.13,2.6,6),'#4a2c1a',Math.cos(b)*r*.98,H+2,Math.sin(b)*r*.98)}P(new T.ConeGeometry(r*1.55,3,16,1),'#6e3b30',0,H+4.7,0);P(C(r*1.56,r*1.5,.16,16),'#4a2c1a',0,H+3.2,0);P(C(.05,.09,1.1,6),'#4a2c1a',0,H+6.5,0)}
 if(ates){P(C(.55,.32,.6,10),'#2b2628',0,H+1.1,0,0,0,0,5);P(C(.12,.2,.6,6),'#2b2628',0,H+.9,0,0,0,0,5);ates.push([new T.ConeGeometry(.42,1.5,7),'#fff',x,H+2.1,z],[new T.ConeGeometry(.24,.9,6),'#fff',x+.25,H+1.9,z+.15])}}
const kentS=new T.Group();kentS.position.set(TX,0,TZ);scene.add(kentS);
// kentin doğusunu kapatan kayalık: surun iki ucu buna dayanır, cehennemin kapısı içinden çıkar
const CKX=18,CKZ=7,CKA=-PI/4;
{const kn=z=>25.5+1.3*Math.sin(z*.31)+.9*Math.sin(z*.83+1)-5.2*Math.exp(-Math.pow((z-3)/10,2))+Math.max(0,Math.abs(z)-32)*.95,PR=[[-1,0],[2.5,.7],[5.2,1.1],[5.9,2.8],[9.6,3.6],[13.4,4.4],[14.2,7],[18.6,8.2],[22.5,9.6],[24,15],[21,28],[13,46]],P=[],A=[],K=[],c=new T.Color,k2=new T.Color('#2b2026'),BND=['#7d4334','#98513b','#b5654a','#8c4836','#a85a40','#c07350'];
 const N=(j,r)=>{const z=j*2.6,n=hs1(j,r,3),y=PR[r][0]*(1.05-.5*Math.min(1,Math.pow(Math.abs(z)/66,2)))*(.86+.3*hs1(j,r>8?8:r,6));return[kn(z)+PR[r][1]+(n-.5)*(r?1.9:.5),r?y:-1,z+(hs1(j,r,8)-.5)*1.5]};
 for(let j=-25;j<25;j++)for(let r=0;r<PR.length-1;r++){const a=N(j,r),b=N(j+1,r),e=N(j+1,r+1),f=N(j,r+1),z=j*2.6;for(const t of [[a,b,e],[a,e,f]]){c.set(BND[(r+(hs1(j,r,1)*2|0))%6]).lerp(k2,.78*Math.exp(-Math.pow((z-4)/17,2))+.1);for(const v of t){P.push(...v);A.push(v[2],v[1]+v[0]*.4,7,hs1(j,r,4));K.push(c.r,c.g,c.b)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setAttribute('aU',new T.Float32BufferAttribute(A,4));g.computeVertexNormals();const m=new T.Mesh(g,dokM);m.castShadow=m.receiveShadow=true;kentS.add(m);
 const o=[];for(let i=0;i<34;i++){const z=-34+i*2.05,h=hs1(i,3,2),w=.5+h*1.5;if(Math.abs(z-CKZ+1)<9)continue;o.push([new T.DodecahedronGeometry(w),BND[i%6],kn(z)-.6-h,w*.35,z,h*5,i,h*3,0,7])}kentS.add(doku(o))}
// kapı kanatları: kalın kalas, demir kuşak, iri çivi, ortada kuru kafa. Yıkılınca kalkar
function sehKapiM(){return tek('surkapi',[10.1,5.75,3])}
const sehKS=sehKapiM();sehKS.position.set(GTX-TX,0,GTZ-TZ);sehKS.rotation.y=GKA;kentS.add(sehKS);
// sur parçaları: dış yüzü ve mazgalları dışa bakar; gedik olacak dilimler (kapıdan 33-36 ve 45-48) kentO içinde durur
function surDiz(i0,n,g){const k=Math.ceil(n/2),w=n/k;for(let j=0;j<k;j++){const a=KAPA+(i0+(j+.5)*w)*SDA,p=surP(a,KSR);nes('sur',p[0],p[1],-PI/2-a,[(2*KSR*Math.tan(w*SDA/2)+.2)/1.76,4.42,3.5],['#ffffff','#f1e9de','#e9e2d8'][j%3],g)}}
{const o=[];for(const [i,n,g] of [[3,13,kentS],[30,3,kentS],[33,4,kentO],[37,8,kentS],[45,4,kentO],[49,12,kentS]])surDiz(i,n,g);
 const kl=(a,k)=>{const p=surP(a,KSR);nes('surkule',p[0],p[1],PI/2-a+a*3,[4*k,5.4*k,4*k],'#f6efe6',kentS)};for(const s of [-1,1]){kl(KAPA+s*3*SDA,1);for(const k of s>0?[8.5,14,31.6]:[7,11,14.4,19.6])kl(KAPA+s*k*SDA,k==7||k==14||k==19.6?1.12:.98)}kl(PI/2,1);
 // kapı üstü: kemer, yürüyüş yolu, mazgal
 o.push([B(21,1.5,2.3),'#8d7f6e',0,7.85,-KSR],[B(21,.3,3),'#8f8170',0,8.72,-KSR]);for(let i=0;i<11;i++)for(const t of [-1,1]){const q=(i-5)/5,ka=q*.62;o.push([B(1.66,1.35,.3),i==5?'#b3a48e':'#9a8c79',(i-5)*1.68,7.72-.32*q*q,-KSR+t*1.2,0,0,-ka*t*t,0,5])}for(let i=0;i<11;i++)o.push([B(1.1,1.15,.5),'#948673',(i-5)*1.75,9.42,-KSR-1.2],[B(1.22,.16,.66),'#a39582',(i-5)*1.75,10.05,-KSR-1.2,0,0,0,0,5]);for(let i=0;i<18;i++)o.push([B(.34,.5,.5),'#7a6d5e',(i-8.5)*1.1,8.35,-KSR-1.3,0,0,0,0,5]);
 for(const s of [-1,1])o.push([B(.7,7.2,2.2),'#857867',s*8.95,3.6,-KSR]);
 {const m=doku(o);m.rotation.y=GKA;kentS.add(m)}
 
 for(const s of [-1,1]){const q=kapYer(s*11,-36.4);SABIT.push(pole(kentO,q[0],9.6,q[1],2,5.6,.62),pole(kentY,q[0],9.6,q[1],s<0?0:1,5.6,.62))}
 // gediklerin iki yanında yıkıntı; ortası geçişe açık
 const y=[];for(const g of [-1,1])for(const s of [-1,1])for(let i=0;i<9;i++){const h=hs1(i,g,s+3),a=GDA(g)+s*(.17+.03*h),q=surP(a,KSR+(hs1(i,s,g+5)-.5)*5),w=.7+h*1.1;y.push([B(w*1.4,w,w),TASR[i%6],q[0],w*.36+(i<3?.7*h:0),q[1],h*.7,h*6,h*.5])}
 for(const g of [-1,1])for(const s of [-1,1]){const a=GDA(g)+s*2*SDA,q=surP(a,KSR);y.push([B(1.1,3.4,1.9),'#75675a',q[0],1.7,q[1],0,PI/2-a,s*.12],[B(1,1.5,1.8),'#93826c',q[0],4,q[1],0,PI/2-a,s*.3])}
 kentY.add(doku(y))}
// nöbetçiler: her iki yanda sur boyunca, üçü kapının üstünde
function nobetci(){const L=[[0,8.88],[-.1,8.88],[.1,8.88]];for(const s of [-1,1])for(const k of s>0?[4.1,4.8,5.5,6.1,9.8,10.9,12,13,37.4]:[4.1,4.8,5.5,6.1,8.2,9.4,12.3,13.2,15.8,18,21.2,23.4])L.push([s*k*SDA,5.27]);
 L.forEach(([k,y],i)=>{if(diff<1&&i%3==2)return;const a=KAPA+k,[x,z]=surP(a,KSR+.2),sa=Math.atan2(Math.cos(a),Math.sin(a));unit(1,'archer',TX+x,TZ+z,{sur:1,y,sa,a:sa,th:R()})})}
// ---------- büyük kalenin çevresi: arka ve yan surlar, dört kule, bahçeler, hurmalar, su havuzları, meşaleler
{const o=[],ates=[],g=new T.Group();g.position.set(KX,0,0);
 const duvar=(x0,z0,x1,z1)=>{const L=hyp(x1-x0,z1-z0),n=Math.round(L/6.4),w=L/n,ry=-Math.atan2(z1-z0,x1-x0),dx=(x1-x0)/L,dz=(z1-z0)/L;for(let i=0;i<n;i++){const c=(i+.5)*w;nes('sur',x0+dx*c,z0+dz*c,ry+(x0<0&&dz?PI:0),[w/1.75,4.1,3.3],'#ffe2ae',g)}};
 duvar(-39,-242.5,39,-242.5);for(const s of [-1,1])duvar(s*39,-242,s*39,-223);
 const kule=(x,z)=>nes('surkule',x,z,x*z,[4.4,6.3,4.4],'#ffe2ae',g);
 for(const s of [-1,1]){kule(s*39,-222);kule(s*39,-242)}
 // bahçeler: alçak taş kenar, çim, çiçek öbekleri, hurma, agav, ortada havuz
 for(const s of [-1,1])for(const [z,b] of [[-194,9],[-213,5.5]]){const x=s*(b>6?37:38);o.push([B(10.6,.3,b*2+.6),'#d9bd8a',x,.15,z],[B(10,.34,b*2),'#7f9a4e',x,.17,z]);
   if(b>6)nes('cesme',x,z,0,3.3,'#fff2dc',g,.2);
   for(const a of [-1,1])for(const c of [-1,1]){const X=x+a*3.6,Z=z+c*(b-1.8),h=5.4+hs1(X,Z,1)*1.6;hurma(X,Z,h,g)}
   for(let i=0;i<b*5;i++){const X=x+(hs1(i,z,s+2)-.5)*9,Z=z+(hs1(i,z,s+5)-.5)*(b*2-1);if(b>6&&hyp(X-x,Z-z)<3.4)continue;if(i%4==0)for(let k=0;k<6;k++)o.push([new T.ConeGeometry(.13,1.1,4),'#5f9f9a',X+Math.sin(k)*.25,.75,Z+Math.cos(k)*.25,.6*Math.cos(k),0,-.6*Math.sin(k)]);else o.push([S(.3,6),'#4c8f3c',X,.5,Z],[S(.2,6),['#ff5c9d','#ffd05a','#ffffff','#e8397d','#ff8a00'][i%5],X,.8,Z])}}
 // kale önündeki meydanın kenar taşları, meşaleler, heykel kaideleri
 for(const s of [-1,1])for(let i=0;i<4;i++){const x=s*30,z=-189-i*9.5;if(i==2)continue;o.push([B(1.5,.5,1.5),'#ad8a57',x,.25,z],[C(.3,.42,2.8,8),'#c9a873',x,1.9,z],[C(.75,.4,.6,10),'#6b4a34',x,3.5,z]);ates.push([new T.ConeGeometry(.46,1.5,7),'#fff',x,4.4,z],[new T.ConeGeometry(.26,.9,6),'#fff',x+.25,4.1,z+.1])}
 g.add(mesh(o),new T.Mesh(geo(ates),glow));scene.add(g)}{const o=[],kz=[];EVK.forEach(([x,z],i)=>{nes('yanikev',x,z,cl(Math.atan2(-x,-z),-1.1,1.1),2.75,['#ffffff','#e8dcd2','#d8d0cc'][i%3],kentO);kz.push([new T.DodecahedronGeometry(.14),'#fff',x+.4,.2,z+2.6])});
 for(let i=0;i<9;i++){const a=i/9*6.28+.35,x=Math.cos(a)*(15+5*(i%2)),z=Math.sin(a)*(14+4*(i%3)),h=3+hs1(x,z,1)*2;if(x>8&&z>-4||Math.abs(aci(a-KAPA))<.4)continue;o.push([C(.14,.34,h,6),'#2c1c18',x,h/2,z,.05,0,.1]);for(let k=0;k<4;k++){const b=k*1.7+i;o.push([C(.05,.12,1.7,5),'#2c1c18',x+Math.cos(b)*.6,h*.72+k*.22,z+Math.sin(b)*.6,Math.sin(b)*.9,0,-Math.cos(b)*.9])}}
 for(let i=0;i<18;i++){const a=i/18*6.28,r=9.6+2.6*(i%2);if(Math.abs(Math.sin(a-KAPA))<.35)continue;mzr(Math.cos(a)*r,Math.sin(a)*r,hs1(i,2,3)-.5,1.05,kentO)}
 const at=[];for(let i=0;i<16;i++){const a=(i+.5)/16*6.283,r=26+hs1(i,1,1)*3,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(aci(a-KAPA))<.3||x>19||EVK.some(e=>hyp(e[0]-x,e[1]-z)<4))continue;if(i%4==0){// dev kaburga
   for(let k=0;k<5;k++)o.push([new T.TorusGeometry(1.25-.12*Math.abs(k-2),.11,6,14,PI*1.25).rotateZ(-PI*.125).rotateY(PI/2),'#d9c9a6',x+(k-2)*.85,.55,z]);for(let k=0;k<7;k++)o.push([S(.24,6),'#cbb68e',x+(k-3)*.75,1.72-.03*k*k*.2,z]);o.push([S(.62,10),'#e4d4b0',x+3.1,.6,z],[B(.5,.35,.6),'#d9c9a6',x+3.6,.35,z],[B(.16,.2,.18),'#1c0a16',x+3.55,.78,z+.28],[B(.16,.2,.18),'#1c0a16',x+3.55,.78,z-.28])}
  else if(i%4==2){o.push([B(2.6,.2,1.7),'#3b2720',x,.7,z,.25,a,.2],[new T.TorusGeometry(.75,.1,6,14),'#2c1c18',x+1.1,.7,z+1],[new T.TorusGeometry(.75,.1,6,14),'#2c1c18',x-1.4,.14,z+1.5,PI/2]);}
  else{for(let k=0;k<5;k++)o.push([C(.12,.16,1.9,6),'#1f1512',x,.3,z,PI/2-.25,k*1.256,0]);at.push([new T.ConeGeometry(.6,1.9,7),'#fff',x,1.1,z],[new T.ConeGeometry(.36,1.2,6),'#fff',x+.45,.8,z+.2],[new T.ConeGeometry(.3,1,6),'#fff',x-.4,.7,z-.25])}}
 kentO.add(doku(o,4),new T.Mesh(geo(at),glow),new T.Mesh(geo(kz),lavM));}
// kurtulan kent: renkli Türk ve Meksika evleri, meydan, çarşı, portakal ağaçları, flamalar
{const o=[],K=['#f2b84b','#5fb7b0','#e86a5a','#f1d6a8','#e8823a','#7fb7d8','#e98bab','#9fc06a','#f1d6a8','#d98c5f','#8fc4b7'];
 EVK.forEach(([x,z],i)=>nes(i%2?'koyevi':'turkevi',x,z,cl(Math.atan2(-x,-z),-1.1,1.1),i%2?2.8:3.3,'#'+new T.Color(K[i%11]).lerp(new T.Color('#fff'),i%2?.55:.75).getHexString(),kentY));
 for(const [x,z,c] of [[2,-20,'#ff5c9d'],[13.5,-15.5,'#17b5ae'],[-14,16,'#ffd05a']]){nes('tezgah',x,z,0,2.3,c=='#ff5c9d'?'#ffffff':c=='#17b5ae'?'#dff6ff':'#fff3cf',kentY)}
 for(let i=0;i<14;i++){const a=i/14*6.28+.2,x=Math.cos(a)*16.4,z=Math.sin(a)*16.4;if(PL.some(p=>p.c==4&&hyp(p.x-TX-x,p.z-TZ-z)<4.6)||Math.abs(aci(a-KAPA))<.3)continue;nes('portakal',x,z,a*3,2.3+.4*hs1(i,2,2),'#ffffff',kentY)}
 // kubbeli çarşı (solda) ve çan kuleli kilise (sağda)
 {const x=-31,z=0;o.push([B(8,3.6,9),'#d9cbb2',x,1.8,z],[B(8.5,.4,9.5),'#b9a88f',x,3.7,z]);for(const a of [-1,1])for(const b of [-1,0,1])o.push([new T.SphereGeometry(1.45,14,8,0,6.284,0,PI/2),'#5f8f96',x+a*2,3.85,z+b*2.9],[C(.07,.07,.7,5),'#ffd05a',x+a*2,5.6,z+b*2.9]);for(const b of [-1,0,1])o.push([B(.25,2.3,1.5),'#4a2c1a',x+4.05,1.2,z+b*2.8],[new T.CylinderGeometry(.75,.75,.25,14).rotateZ(PI/2),'#4a2c1a',x+4.05,2.35,z+b*2.8],[B(1.5,.12,2.1),['#c5202c','#17a08e','#ff8a3c'][b+1],x+4.8,2.9,z+b*2.8,0,0,-.3]);for(let i=0;i<12;i++)o.push([C(.32,.26,.6,8),['#b5653f','#e2c79a','#8a5a32'][i%3],x+5.1,.3,z-4+i*.72],[S(.27,6),['#e23b2e','#ffb52e','#7fbf3a','#f1d6a8'][i%4],x+5.1,.66,z-4+i*.72])}
 {const x=0,z=29.5;o.push([B(6.4,4.6,8),'#f3e6cc',x,2.3,z],[B(6.9,.35,8.5),'#c9643f',x,4.7,z],[B(2.8,8.6,2.8),'#fbf0da',x-2.6,4.3,z+4.2],[B(3.2,.3,3.2),'#c9643f',x-2.6,7.1,z+4.2],[B(3.2,.3,3.2),'#c9643f',x-2.6,8.7,z+4.2],[new T.SphereGeometry(1.35,14,8,0,6.284,0,PI/2),'#17a08e',x-2.6,8.85,z+4.2],[B(.16,1.2,.16),'#ffd05a',x-2.6,10.7,z+4.2],[B(.7,.16,.16),'#ffd05a',x-2.6,10.8,z+4.2],[new T.SphereGeometry(2.1,16,9,0,6.284,0,PI/2),'#17a08e',x+.6,4.85,z-1.6],[B(1.5,2.4,.2),'#5b3420',x-2.6,1.2,z+5.65]);for(const s of [-1,1])o.push([B(.95,1.3,.12),'#33113d',x-2.6,7.9,z+4.2+s*1.41],[C(.18,.36,.5,8),'#d9a53c',x-2.6,7.8,z+4.2+s*1.5]);for(let i=0;i<3;i++)o.push([B(.14,1.5,.8),'#33424f',x-3.25,2.4,z-2.6+i*1.9])}
 // sokak lambaları, çiçek tarhları, testi ve sandıklar, iki kuyu
 for(let i=0;i<22;i++){const a=(i+.5)/22*6.283,x=Math.cos(a)*25.6,z=Math.sin(a)*25.6;if(Math.abs(aci(a-KAPA))<.25||x>20||x>13&&z>6||z>22&&Math.abs(x)<8||ACK.some(q=>Math.abs(aci(a-q[0]))<.22))continue;if(PL.some(p=>p.c==4&&hyp(p.x-TX-x,p.z-TZ-z)<3)||EVK.some(e=>hyp(e[0]-x,e[1]-z)<3.6))continue;o.push([C(.08,.12,3.2,6),'#2f2a30',x,1.6,z],[B(.5,.6,.5),'#ffe2a0',x,3.4,z],[new T.ConeGeometry(.5,.4,4),'#2f2a30',x,3.9,z,0,PI/4,0]);if(i%2){o.push([C(1.1,1.2,.35,10),'#b9a88f',x,.18,z],[C(.95,.95,.4,10),'#5a3d28',x,.2,z]);for(let k=0;k<9;k++)o.push([S(.2,6),['#ff5c9d','#ffd05a','#ffffff','#ff7a1c'][k%4],x+Math.cos(k*.7)*.7,.55+(k%2)*.14,z+Math.sin(k*.7)*.7])}else o.push([B(.9,.8,.9),'#a8703c',x+1,.4,z,0,a,0],[B(.7,.6,.7),'#8a5a32',x+1.1,1.1,z,0,a+.4,0],[C(.3,.22,.8,8),'#b5653f',x-.9,.4,z+.3])}
 for(const s of [-1]){const x=3,z=-25.5;o.push([C(1.25,1.35,1,12),'#b9a88f',x,.5,z],[C(.95,.95,1.04,12),'#2c6f86',x,.52,z],[B(3,.18,2.4),'#b5482f',x,3.1,z,.12]);for(const t of [-1,1])o.push([C(.09,.09,3,5),'#6b4022',x+t*1.2,1.5,z])}
 for(let i=0;i<8;i++){const a=(i+.5)/8*PI*2,b=a+PI/4,r=13.6,p=[Math.cos(a)*r,Math.sin(a)*r],q=[Math.cos(b)*r,Math.sin(b)*r];o.push([C(.11,.14,4.8,6),'#7a4a26',p[0],2.4,p[1]],[S(.24,7),'#ffd05a',p[0],4.95,p[1]]);if(i==5)continue;for(let j=1;j<13;j++){const k=j/13;o.push([B(.6,.5,.05),['#ff5c9d','#17b5ae','#ffd05a','#ff7a1c','#7a52c9'][j%5],p[0]+(q[0]-p[0])*k,4.6-1.1*Math.sin(k*PI),p[1]+(q[1]-p[1])*k,0,-Math.atan2(q[1]-p[1],q[0]-p[0]),0])}}
 // cehennemin kapısı kapandı: yerinde moloz ve iki yanında kaya, önünde Burritos de Kadas
 {const p=[],F='#6b4022';if(0)for(const s of [-1,1])p.push([B(.55,4,.55),F,s*2.1,2,0],[B(.4,.4,2.4),F,s*2.1,3.7,-1.1],[B(1.6,.3,.3),F,s*1.5,3.3,.05,0,0,s*.8]);if(0)p.push([B(5.4,.6,.7),F,0,4.2,0],[B(4.2,4,.1),'#0c0810',0,2,-1.6],[B(1.7,.9,2.2),'#5a5560',.2,.85,3,0,.2,0],[B(.12,.1,6),'#8a8792',-.5,.08,2.4],[B(.12,.1,6),'#8a8792',.8,.08,2.4]);for(let i=0;i<0;i++)p.push([B(2.2,.1,.3),F,.15,.04,i],[new T.DodecahedronGeometry(.32),i%2?'#ffd05a':'#17b5ae',-.2+(i%3)*.4,1.4,2.3+i*.25]);for(let i=0;i<14;i++){const h=hs1(i,4,4);p.push([new T.DodecahedronGeometry(.6+h),'#6b4a42',(i%2?1:-1)*(4.6+2.4*h),.4,-2.6+2*hs1(i,2,9),h*5,i,0,0,7])}const m=doku(p);m.position.set(CKX+.6,0,CKZ-.6);m.rotation.y=CKA;kentY.add(m)}
 kentY.add(doku(o,4));for(const s of [-1,1])SABIT.push(pole(kentY,s*6.6,.1,3,s<0?0:1,9,.62));for(const p of PL)if(p.c==4)p.m.visible=false}
function kentAc(v){uK.value=v?1:0;kentO.visible=!v;kentY.visible=!!v;for(const p of PL)if(p.c==4)p.m.visible=!!v}
function kentSil(){kentAc(0);lusSil();kentB=null;kbT=0;sehK=null;sehKS.visible=true;kabir=ckapi=kent=kar=null;kd=kdB=0;secG=0;sefer=yariT=yariA=0;halk=[];for(const k in HLK)HLK[k].count=0;if(atG)atG.visible=false;$('sec').hidden=true}
// kentte yürüyen silahsız halk: Meksikalı köylü, Türk şehirli, aşçı
const HLK={};let atG=null;
function halkHazir(){[['koylu',2.8,1.3],['turk',2.85,1.35],['asci',2.85,1.25]].forEach(([t,b,r],i)=>setTimeout(()=>{if(phase>5&&!HLK[t])HLK[t]=kalabalik(MDL[t],b,r,{kalkan:0},()=>{},12)[0]},300+i*350));setTimeout(()=>phase>5&&arabaYap(),1500)}
function halkGelsin(){halk=[];for(let i=0;i<36;i++){const a=R()*6.3,r=7+R()*16;halk.push({t:['koylu','turk','koylu','asci'][i%4],x:TX+Math.cos(a)*r,z:TZ+Math.sin(a)*r,gx:TX+Math.cos(a+.3)*r,gz:TZ+Math.sin(a+.3)*r,w:R()*4,a:R()*6,f:R()*9})}}
function halkTik(dt){kbTik(dt);const c={};for(const h of halk){const dx=h.gx-h.x,dz=h.gz-h.z,d=hyp(dx,dz);let yr=0;if(h.w>0)h.w-=dt;else if(d<.4){h.w=1.5+R()*5;const a=Math.atan2(h.z-TZ,h.x-TX)+(R()-.5)*2,r=7.5+R()*17;h.gx=TX+Math.min(17,Math.cos(a)*r);h.gz=TZ+Math.sin(a)*r}else{yr=1;const s=dt*1.7,e=hyp(h.x-TX,h.z-TZ)<5.6;h.x+=dx/d*s;h.z+=dz/d*s;if(e){const q=hyp(h.x-TX,h.z-TZ)||1;h.x=TX+(h.x-TX)/q*5.6-(h.z-TZ)/q*s;h.z=TZ+(h.z-TZ)/q*5.6+(h.x-TX)/q*s}const a=Math.atan2(dx,dz)-h.a;h.a+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*6)}
  const M=HLK[h.t];if(!M)continue;const i=c[h.t]=(c[h.t]??-1)+1;if(i>=12)continue;const t=time*5+h.f;dum.position.set(h.x,yr?Math.abs(Math.sin(t))*.05:0,h.z);dum.rotation.set(0,h.a,0);dum.scale.setScalar(1);dum.updateMatrix();M.setMatrixAt(i,dum.matrix);satir([M],i,yr?Math.floor(((t/(PI*2))%1)*32)&31:64)}for(const k in HLK){HLK[k].count=Math.min(12,(c[k]??-1)+1);HLK[k].instanceMatrix.needsUpdate=true}}
// at arabası: 2 dakikada bir kentten Burritos de Kadas'a malzeme taşır
const KYOL=[...[-13,-23,-34,-46].map(z=>{const q=kapYer(0,z);return[TX+q[0],TZ+q[1]]}),[KX+3,-182],[KX+10.7,-194],[KX+16.5,-204],[KX+22,-206],[KX+24,-210]];
// malzeme arabası: küçük, boyalı at arabası. Sürücü kasabalı, başında sombrero; tekerlekler döner, kasa atı biraz geriden izler
function arabaYap(){if(atG)return;atG=new T.Group();const a=rigModel(MDL.suvari,3.8,1.35,KAT,atli(KH,DM,0));a.traverse(c=>{if(!c.isBone&&!c.isSkinnedMesh&&c!=a)c.visible=false});a.userData.L.forEach(l=>l.visible=true);a.scale.multiplyScalar(.76);a.position.z=.5;
 const q=new T.Group(),o=[],MR='#e8553f',PT='#17857f',KR='#fff0dc',AL='#ffc93c',AH='#7a4a26';q.position.z=-1.1;
 o.push([B(1.5,.14,2.7),AH,0,.86,-1.75],[B(1.72,.1,.16),'#4a2c1a',0,.72,-.85],[B(1.72,.1,.16),'#4a2c1a',0,.72,-2.65]);
 for(const s of [-1,1]){o.push([B(.09,.62,2.7),MR,s*.76,1.2,-1.75],[B(.12,.09,2.8),AL,s*.77,1.53,-1.75],[B(.12,.07,2.8),PT,s*.77,.96,-1.75]);for(let i=0;i<5;i++)o.push([B(.05,.24,.24),i%2?AL:KR,s*.82,1.25,-.72-i*.51,PI/4,0,0]);for(const z of [-.42,-3.08])o.push([B(.13,.86,.13),PT,s*.76,1.26,z],[S(.1,8),AL,s*.76,1.74,z]);o.push([C(.045,.055,2.5,7),AH,s*.42,.93,.75,PI/2,0,s*.05])}
 o.push([B(1.5,.62,.09),MR,0,1.2,-3.08],[B(1.56,.09,.12),AL,0,1.53,-3.08],[B(1.5,.42,.09),MR,0,1.1,-.42],[B(1.36,.1,.56),AH,0,1.5,-.62],[B(1.36,.5,.08),PT,0,1.78,-.92,-.14]);
 for(const [x,z,c,m] of [[-.36,-1.42,'#c98a4a','#e23b2e'],[.37,-1.42,'#b5793c','#ffd23f'],[-.36,-2.15,'#b5793c','#5fae3c'],[.37,-2.15,'#c98a4a','#ff8a2a']]){o.push([B(.64,.44,.62),c,x,1.16,z],[B(.68,.06,.66),AH,x,1.37,z]);for(let i=0;i<6;i++)o.push([S(.135,8),m,x+(i%3-1)*.19,1.47+(i%2)*.05,z+(i/3|0)*.27-.13])}
 for(const s of [-1,1])o.push([S(.33,10),s<0?'#e2c79a':'#d9b67e',s*.36,1.27,-2.76],[C(.1,.15,.14,8),'#b5793c',s*.36,1.6,-2.76]);
 for(const s of [-1,1])o.push([C(.04,.05,1.5,6),AH,s*.7,2.25,-3.02]);for(let i=0;i<7;i++){const p=(i-3)/3;o.push([B(.19,.24,.03),[MR,AL,PT,'#e8397d',KR][i%5],p*.62,2.78+.16*p*p,-3.02])}
 q.add(mesh(o));const W=[];for(const [z,r] of [[-.85,.52],[-2.65,.66]])for(const s of [-1,1]){const w=[[new T.TorusGeometry(r,.075,7,22).rotateY(PI/2),AH,0,0,0],[new T.TorusGeometry(r-.09,.03,5,22).rotateY(PI/2),AL,0,0,0],[C(.13,.13,.24,10).rotateZ(PI/2),PT,0,0,0]];for(let i=0;i<4;i++)w.push([B(.06,r*1.9,.08),MR,0,0,0,i*PI/4]);const m=mesh(w);m.position.set(s*.93,r+.06,z);m.userData.r=r;q.add(m);W.push(m)}
 let K=null;const d=rigModel(MDL.koylu,2.75,1.3,KEM,(k,J)=>{K=k;K.y0=J[1];return()=>{}});d.position.set(0,.38,-.66);K[16].rotation.x=K[20].rotation.x=-1.42;K[17].rotation.x=K[21].rotation.x=1.25;K[9].rotation.set(-.55,0,-.2);K[13].rotation.set(-.55,0,.2);K[10].rotation.x=K[14].rotation.x=-.75;
 const sp=gusM.userData.sapka.clone();sp.visible=true;sp.traverse(c=>{c.visible=true});sp.scale.setScalar(ARS[0]);sp.position.set(0,ARS[1],ARS[2]);K[5].add(sp);q.add(d);
 const g=[];for(const s of [-1,1])g.push([C(.014,.014,2.35,4),'#2c1c14',s*.2,1.72,.72,PI/2+.03,0,s*.02]);q.add(mesh(g,false));
 atG.add(a,q);atG.userData={a,q,w:W,K};atG.visible=false;scene.add(atG)}
const ARS=[1.12,.17,0];
// yolu üstündeki engeller: sur, kaya, bina (karE) ve kişiler (karK). Araba boş yandan dolaşır; yol tümden kapalıysa duran askerler kenara çekilip sonra yerine döner
let karY=[];const karE=(x,z)=>Math.abs(hyp(x-TX,z-TZ)-KSR)<2.6&&Math.abs(aci(Math.atan2(z-TZ,x-TX)-KAPA))>.185||ENG.some(e=>hyp(e[0]-x,e[1]-z)<e[2]+.9)||U.some(b=>b.b&&b.hp>0&&hyp(b.x-x,b.z-z)<b.r+1.5),karK=(N,x,z,r)=>N.reduce((n,u)=>n+(hyp(u.x-x,u.z-z)<r),0);
function karYolVer(k,N){for(const u of N){if(u.team||u.key||u.tg&&u.tg.hp>0||u.ord||hyp(u.gx-u.x,u.gz-u.z)>1.3||karY.some(y=>y.u==u))continue;const X=u.x-k.x,Z=u.z-k.z,s=Math.sin(k.a),c=Math.cos(k.a),on=X*s+Z*c,ya=X*c-Z*s;if(on<0||on>8||Math.abs(ya)>2.6)continue;const m=(ya<0?-3:3)-ya,x=u.x+c*m,z=u.z-s*m;if(karE(x,z))continue;karY.push({u,gx:u.gx,gz:u.gz,x,z});u.gx=x;u.gz=z;u.set=0}}
function karGit(k,dt){const q=KYOL[k.i],dx=q[0]-k.x,dz=q[1]-k.z,d=hyp(dx,dz);if(d<((k.tk||0)>2.5?6:2.2)){k.tk=0;k.i+=k.s=='git'?1:-1;if(k.i>=KYOL.length){k.s='indir';k.b=4;teslim()}else if(k.i<0){k.s='bekle';k.t=Math.max(5,k.t);atG.visible=phase==8}return}
 const N=U.filter(u=>!u.b&&!u.sur&&u.hp>0&&hyp(u.x-k.x,u.z-k.z)<11),h0=Math.atan2(dx,dz);if(!((k.hs=(k.hs||0)-dt)>0)){k.hs=.16;let b=h0,m=1e9;for(const o of [0,.28,-.28,.56,-.56,.9,-.9,1.3,-1.3,1.8,-1.8]){const h=h0+o;let c=Math.abs(o)*1.6+Math.abs(aci(h-(k.hd??h0)))*.9;for(const r of [2,3.8,5.8]){if(r>d+1)break;const X=k.x+Math.sin(h)*r,Z=k.z+Math.cos(h)*r;if(karE(X,Z))c+=70/r;c+=Math.min(3,karK(N,X,Z,1.7))*13/r}if(c<m){m=c;b=h}}k.hd=b;if(m>5)karYolVer(k,N)}
 const f=aci((k.hd??h0)-k.a);k.a+=cl(f,-dt*1.6,dt*1.6);const X=k.x+Math.sin(k.a)*2.1,Z=k.z+Math.cos(k.a)*2.1,ki=karK(N,X,Z,1.45),du=karE(X,Z);if(ki||du){k.tk=(k.tk||0)+dt;if(ki)karYolVer(k,N)}else k.tk=Math.max(0,(k.tk||0)-dt*.5);
 const acil=k.tk>9,v=(ki||du)&&!acil?0:3.3*(Math.abs(f)>1?.3:Math.abs(f)>.5?.65:1);if(k.tk>11)k.tk=0;k.v=(k.v||0)+(v-(k.v||0))*Math.min(1,dt*(v?2.5:9));const s=k.v*dt;k.x+=Math.sin(k.a)*s;k.z+=Math.cos(k.a)*s;return s}
function karTik(dt){if(!kar||!atG)return;const k=kar,D=atG.userData,at=D.a.userData.rig;for(let i=karY.length;i--;){const y=karY[i],u=y.u,git=u.gx!=y.x||u.gz!=y.z;if(git||u.hp<=0||k.s=='bekle'||hyp(y.gx-k.x,y.gz-k.z)>6.5&&hyp(u.x-k.x,u.z-k.z)>4.5&&(y.gx-k.x)*Math.sin(k.a)+(y.gz-k.z)*Math.cos(k.a)<0||hyp(u.x-k.x,u.z-k.z)>16){if(!git){u.gx=y.gx;u.gz=y.gz;u.set=0}karY.splice(i,1)}}
 if(k.s=='bekle'){if(phase!=8)return;k.t-=dt;if(k.t<=0){k.s='git';k.i=1;k.x=KYOL[0][0];k.z=KYOL[0][1];k.a=k.ya=k.hd=Math.atan2(KYOL[1][0]-k.x,KYOL[1][1]-k.z);k.v=k.tk=0;k.t=120;atG.visible=true;say('Haberci','At arabası yola çıktı: kentten Burritos de Kadas\'a taze malzeme gidiyor.')}at(time*3,0,0,0);return}
 k.t-=dt;let s=0;if(k.s=='indir'){if((k.b-=dt)<=0){k.s='don';k.i=KYOL.length-2}}else s=karGit(k,dt)||0;const yu=Math.min(1,(k.v||0)/3.3)*(k.s=='indir'?0:1);at(yu>.08?time*6.2:time*3,yu>.08?.75*yu:0,0,0);for(const w of D.w)w.rotation.x+=s/w.userData.r;
 k.ya=k.ya??k.a;k.ya+=cl(aci(k.a-k.ya),-dt*.9,dt*.9)*(s?1:0);{const f=cl(aci(k.ya-k.a),-.6,.6);k.ya=k.a+f;D.q.rotation.y=f}D.q.position.y=yu*Math.abs(Math.sin(time*7))*.035;D.K[1].rotation.x=.08+yu*Math.sin(time*6.2)*.03;D.K[5].rotation.y=Math.sin(time*.7)*.35;
 for(const u of U)if(!u.b&&!u.sur&&u.hp>0&&hyp(u.x-k.x,u.z-k.z)<6)for(const r of [0,-2.9]){const X=u.x-k.x-Math.sin(k.ya)*r,Z=u.z-k.z-Math.cos(k.ya)*r,d=hyp(X,Z)||.1;if(d<1.5){u.x+=X/d*Math.min(1.5-d,dt*4);u.z+=Z/d*Math.min(1.5-d,dt*4)}}
 if(s&&R()<dt*4)pt(k.x-Math.sin(k.ya)*3.8,.25,k.z-Math.cos(k.ya)*3.8,0,.5,0,.8,.5,1.4,0xdcb68a,.3,0,0,1);
 atG.position.set(k.x,0,k.z);atG.rotation.y=k.a}
// malzeme gelince: yemek ve altın artar, bütün ordu taze burritoyla iyileşip güçlenir
function teslim(){sefer++;food+=70;petals+=60;yazi.push({x:KX+24,z:-208,s:'+70 yemek, +60 altın',t:performance.now()});for(const u of U)if(!u.team&&!u.b&&u.hp>0){u.hp=Math.min(u.max,u.hp+u.max*.4);u.buff=Math.max(u.buff,15)}ring(KX+24,-208,7,0xffd05a,1);burst(KX+24,-207,0xff6f5e,16,2);chord(523,659,784);say('Aşçı',['Domates, mısır ve peynir geldi! Burritolar artık çok daha lezzetli, herkes doydu.','Kentten taze biber ve et geldi. Bütün Şehitler diyarına yetecek kadar burrito sarıyoruz!','Türk ve Meksikalı köylülerin malzemesiyle mutfak dolup taştı. Afiyet olsun!'][(sefer-1)%3])}
// ---------- LUCIFER: Cehennemin Kapısı kırılınca içinden çıkan son düşman. Kara zırh, altın kenar, yarasa kanadı, alevli kılıç
function lusModel(){const G=new T.Group(),K=[],J=[[0,.99,0],[0,1.09,0],[0,1.19,0],[0,1.31,0],[0,1.42,.01],[0,1.5,.02],[0,1.6,.05],[0,1.5,.1],[.05,1.38,0],[.26,1.38,0],[.38,1.12,-.02],[.52,.92,.05],[-.05,1.38,0],[-.26,1.38,0],[-.38,1.12,-.02],[-.52,.92,.05],[.13,.92,0],[.19,.53,.03],[.2,.13,-.03],[.22,.04,.08],[-.13,.92,0],[-.19,.53,.03],[-.2,.13,-.03],[-.22,.04,.08],[.09,1.36,-.14],[-.09,1.36,-.14]];
 J.forEach((p,i)=>{const b=new T.Group(),q=KEM[i],e=q<0?[0,0,0]:J[q];b.position.set(p[0]-e[0],p[1]-e[1],p[2]-e[2]);K.push(b);(q<0?G:K[q]).add(b)});
 const Z='#1c161b',Z2='#2b2228',A='#c9962f',A2='#8a6220',D='#5c1a18',D2='#74251d',KU='#7a1118',SP=(r,a=1,b=1,c=1,n=14)=>new T.SphereGeometry(r,n,10).scale(a,b,c),LT=(p,n=22)=>new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n),KN=(r,h,n=6)=>new T.ConeGeometry(r,h,n);
 // kemiğe göre parça: a ekleminden b eklemine uzanan çerçeve, y aşağı doğru
 const uz=(a,b,o,l)=>{const g=new T.Group(),v=new T.Vector3(J[b][0]-J[a][0],J[b][1]-J[a][1],J[b][2]-J[a][2]).normalize();g.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),v);if(o.length)g.add(mesh(o));if(l&&l.length)g.add(new T.Mesh(geo(l),lavM));K[a].add(g);return g},ek=(i,o,l)=>{const m=[mesh(o)];if(l)m.push(new T.Mesh(geo(l),lavM));K[i].add(...m)};
 // gövde: göğüs zırhı, karın kasları, bel kuşağı
 {const o=[[LT([[.13,-.2],[.17,-.14],[.225,-.02],[.245,.06],[.215,.13],[.12,.17],[.07,.2]]).scale(1,1,.66),Z,0,0,0]],l=[];for(const s of [-1,1]){o.push([SP(.115,1.05,.8,.62),Z2,s*.1,.03,.105,0,s*.25,0],[B(.022,.2,.02),A,s*.082,.075,.158,-.12,s*.35,-s*.75],[B(.016,.13,.02),A2,s*.13,-.035,.15,0,s*.55,s*1.1],[SP(.06,1.1,1.5,.7),D,s*.09,.16,-.03,0,0,s*.7]);for(let i=0;i<3;i++)o.push([KN(.018,.12),A2,s*(.07+.05*i),.17-.012*i,-.1,-.7,0,-s*.25]);l.push([B(.012,.13,.02),'#fff',s*.16,-.07,.135,0,s*.5,s*.5],[B(.01,.1,.02),'#fff',s*.045,-.075,.153,0,0,-s*.3])}
  o.push([new T.OctahedronGeometry(.052),A,0,.01,.165],[new T.TorusGeometry(.115,.016,7,26).scale(1,1,.8),A,0,.165,0,PI/2]);l.push([new T.OctahedronGeometry(.037),'#fff',0,.01,.19],[B(.012,.12,.02),'#fff',0,-.09,.155]);ek(3,o,l)}
 {const o=[[LT([[.15,-.14],[.15,-.06],[.14,.02],[.16,.1]]).scale(1,1,.72),D,0,0,0]];for(const s of [-1,1])for(let i=0;i<3;i++)o.push([SP(.037,1.15,.85,.6),D2,s*.043,.045-i*.062,.1]);for(const s of [-1,1])for(let i=0;i<3;i++)o.push([B(.03,.05,.16),Z,s*(.145-.004*i),.05-i*.06,0,0,0,s*.25]);ek(1,o)}
 {const o=[[LT([[.12,-.13],[.175,-.06],[.17,.03],[.15,.06]]).scale(1,1,.78),Z,0,0,0],[new T.TorusGeometry(.165,.02,7,26).scale(1,1,.8),A,0,.035,0,PI/2]];o.push(...[[SP(.05,1,1.1,.6),'#e4d4b0',0,.03,.14],[S(.013,6),'#120a0c',-.018,.035,.168],[S(.013,6),'#120a0c',.018,.035,.168]]);
  for(const t of [-1,1])for(let i=0;i<5;i++){const x=(i-2)*.055,h=.42-.05*Math.abs(i-2)+(i%2)*.05;o.push([B(.052,h,.014),i%2?KU:'#5a0c12',x,-h/2-.02,t*(.135-.006*Math.abs(i-2)),-t*.1,0,0],[KN(.027,.07,4),i%2?KU:'#5a0c12',x,-h-.04,t*(.135+.1*h),PI,0,0])}
  for(const s of [-1,1])for(let i=0;i<3;i++)o.push([B(.035,.17,.13),i%2?Z2:Z,s*(.17+.02*i),-.05-.085*i,0,0,0,s*.28],[B(.04,.014,.135),A,s*(.185+.025*i),-.13-.085*i,0,0,0,s*.28]);
  const ky=[];boynuz(ky,0,0,0,2.2,-.2,1.05,.05,11,D,'#48120f');boynuz(ky,.76,-.33,0,.6,.1,.16,.05,3,Z,A);const q=mesh(ky);q.rotation.y=PI/2;q.position.set(0,-.02,-.1);K[0].add(q);G.userData.kuy=q;ek(0,o)}
 // baş: iblis kafası, uzun boynuz, altın taç
 {const b=iblis(lavM,.098,'#6e2320');b.position.set(0,.09,.0);b.rotation.x=.08;K[5].add(b);const o=[[C(.062,.085,.13,12),D,0,-.03,-.01]];for(let i=0;i<9;i++){const a=(i-4)*.5;o.push([KN(.014,i%2?.09:.15,5),A,Math.sin(a)*.098,.215+(i%2?0:.02),.005+Math.cos(a)*.1])}o.push([new T.TorusGeometry(.1,.012,6,24),A,0,.175,.005,PI/2]);ek(5,o)}
 // kollar: dikenli omuzluk, kaslı pazı, kanatlı kolluk, pençe
 for(const s of [1,-1]){const a=s>0?9:13,o=[[SP(.078,1,1.1,1),D,0,-.02,0],[C(.066,.052,.24,12),D,0,-.14,0],[SP(.062,.95,1.5,1),D2,0,-.13,.02]],l=[];for(let i=0;i<3;i++){const r=.135-.018*i;o.push([new T.SphereGeometry(r,16,8,0,PI*2,0,PI*.5).scale(1,.8,1.05),i%2?Z2:Z,s*.02,.02-.05*i,0,0,0,-s*(.25+.12*i)],[new T.TorusGeometry(r,.01,6,24).scale(1,1.05,1),A,s*.02,.02-.05*i,0,PI/2,s*(.25+.12*i),0])}
  for(let i=0;i<3;i++)boynuz(o,s*(.03+.02*i),.1-.02*i,(i-1)*.08,s*(.5+.1*i),-s*.14,.24-.03*Math.abs(i-1),.028,5,'#4a3a30','#cbb68e');uz(a,a+1,o,l);
  const p=[[SP(.06,1,1,1),Z,0,0,0],[C(.054,.072,.2,12),Z,0,-.12,0],[C(.076,.076,.02,14),A,0,-.045,0],[C(.056,.056,.02,14),A,0,-.215,0],[KN(.035,.13,5),Z2,0,.02,-.07,-1.9,0,0]];for(let i=0;i<3;i++)p.push([KN(.02,.12,4),A2,s*.07,-.08-.05*i,-.02,0,0,-s*2.1]);uz(a+1,a+2,p,[[B(.012,.13,.02),'#fff',0,-.13,.062]]);
  const e=[[SP(.052,.95,1.1,.8),D,0,-.05,0]];for(let i=0;i<4;i++)e.push([C(.013,.016,.06,6),D2,(i-1.5)*.024,-.1,.025,-.6],[KN(.013,.06,5),Z,(i-1.5)*.024,-.135,.055,PI-1.1,0,0]);e.push([KN(.017,.08,5),Z,-s*.05,-.07,.03,PI-.7,0,s*.4]);const m=mesh(e);K[a+2].add(m)}
 // bacaklar: kaslı uyluk, dizlik, zırhlı baldır, pençeli çizme
 for(const s of [1,-1]){const a=s>0?16:20;uz(a,a+1,[[SP(.095,1,1.1,1),D,0,-.02,0],[C(.098,.068,.4,12),D,0,-.2,0],[SP(.085,.9,1.9,.9),D2,s*.012,-.17,.025],[B(.1,.24,.03),Z,s*.035,-.17,.09,.08,s*.3,0],[B(.108,.016,.035),A,s*.035,-.05,.1,.08,s*.3,0]]);
  uz(a+1,a+2,[[SP(.075,1,1,1),Z,0,0,.015],[KN(.04,.15,5),A2,0,.05,.075,.55,0,0],[C(.082,.056,.36,12),Z,0,-.2,0],[SP(.06,.9,1.8,.9),Z2,0,-.15,-.035],[C(.086,.086,.022,14),A,0,-.055,0],[C(.062,.062,.022,14),A,0,-.35,0]],[[B(.014,.2,.02),'#fff',0,-.2,.07,.07]]);
  const f=[[B(.11,.09,.2),Z,0,-.065,.04],[SP(.058,1,.8,1.1),Z2,0,-.05,.13]];for(let i=0;i<3;i++)f.push([KN(.024,.11,5),'#cbb68e',(i-1)*.042,-.085,.2,PI/2+.25,0,0]);f.push([KN(.02,.08,5),'#cbb68e',0,-.08,-.09,-PI/2-.3,0,0]);K[a+2].add(mesh(f))}
 // kanatlar
 const W=[];for(const s of [1,-1]){const o=[],b=K[s>0?24:25],z=kanat(o,s,0,0,0),q=new T.Group();q.add(mesh(o),z);z.material=lusZar;q.scale.setScalar(.135);b.add(q);b.userData.s=-s;W.push(b)}
 // alevli kılıç
 const kl1=new T.Group();{const o=[[C(.017,.017,.2,8),'#3a1512',0,0,0,PI/2],[new T.OctahedronGeometry(.036),A,0,0,-.13],[B(.055,.05,.05),A,0,0,.1]],l=[];for(const s of [-1,1])boynuz(o,0,s*.02,.1,s>0?.05:PI-.05,s*.22,.17,.024,5,A,A2);
  const bl=new T.Shape();[[0,-.05],[.55,-.062],[.95,-.075],[1.32,0],[.95,.075],[.55,.062],[0,.05]].forEach((p,i)=>i?bl.lineTo(...p):bl.moveTo(...p));const g=new T.ExtrudeGeometry(bl,{depth:.018,bevelEnabled:false});g.translate(0,0,-.009);g.rotateY(-PI/2);o.push([g,Z,0,0,.12]);l.push([B(.026,.026,1.05),'#fff',0,0,.68]);for(let i=0;i<9;i++)for(const s of [-1,1])l.push([KN(.026,.13+.05*(i%3),5),'#fff',0,s*(.07+.012*(i%2)),.2+i*.115,s>0?.7:PI-.7,0,0]);kl1.add(mesh(o),new T.Mesh(geo(l),lavM));kl1.rotation.x=.2}
 elde(K,kl1,0,-.06,.03);
 G.traverse(o=>{if(o.isMesh&&o.material==mat)o.castShadow=o.receiveShadow=true});
 G.userData.L=[0,1,2,3,4].map(()=>new T.Object3D());G.userData.W=W;G.userData.boy=1.7;G.userData.uc=new T.Object3D();G.userData.uc.position.z=.9;kl1.add(G.userData.uc);G.userData.rig=insan({adim:.75,kalkan:0,kol:.3},()=>null)(K,J[0],G,{});return G}
const lusZar=zarM.clone();lusZar.color.set(0x7a0f16);lusZar.onBeforeCompile=zarM.onBeforeCompile;
const LUS=3,lusM=lusModel(),LG=[TX+CKX-7.4,TZ+CKZ+7.4];lusM.scale.setScalar(HERO*LUS/1.7);lusM.visible=false;scene.add(lusM);
let lusB=0,lusL=[],akin=0,akinT=0,akinS=0;/* lusB: Lucifer ölünce kapının kapanmasına kalan süre, akin: kentteki bütün ordu saldırıya kalktı */
const lusVar=()=>!!(boss&&boss.type=='lucifer');
// kapı kırıldı: Lucifer çıkar
function lusCik(){const g=ckapi,x=g.x-4.4,z=g.z+4.4;g.hp=1;g.nt=1;zones.length=0;boss=unit(1,'lucifer',x,z,{agir:1,m:lusM,r:2,a:-PI/4,dok:3.2,yur:LG,th:0});boss.tk=0;lusM.visible=true;lusM.position.set(x,0,z);
 for(const u of U)if(u.ord==g||u.tg==g||u.ara==g){u.ord=u.tg=boss;u.ara=null}
 for(let i=0;i<5;i++)setTimeout(()=>phase==7&&!over&&eSutun(x+(i-2)*2.2,z+(i-2)*2.2,2.6,18,0xff5a14,1.5,1.7),i*140);eDalga(x,z,1.8,2.2);eParla(.4);catlak(x,z,9);kaya(x,z,8,low>1?5:11);shake(x,z,1.2);flash(x,z,3,0xff5a14);boom(x,z,1.8,3);sfx('yikil',null,0,.9);snd(48,2.8,.2,'sawtooth',26);for(const a of ally(x,z,9)){zipla(a,a.key?1:2.2);hurt(a,a.key?40:15,boss)}
 banner('LUCIFER uyandı!',4);say('Lucifer','Kapımı kırmaya cüret ettiniz! Bu kent de, burritolarınız da ateşimde yanacak!');setTimeout(()=>lusVar()&&!over&&say(NM[me],'Cehennemi kapatmanın tek yolu onu yenmek. Hep birlikte Lucifer\'e!'),5600);setTimeout(()=>lusVar()&&!over&&say('Haberci','Yerde ateş çemberi görünce o birliği hemen oradan çek!'),11000)}
const icerde=(x,z,r=KSR-5)=>{let X=x-TX,Z=z-TZ,d=hyp(X,Z)||1,k=Math.min(1,r/d);return[TX+Math.min(15.5,X*k),TZ+Z*k]};
function lusTik(m,dt){
 if(R()<dt*34){const p=m.m.userData.uc.getWorldPosition(new T.Vector3()),k=(R()-.3);pt(p.x+(R()-.5)*1.2,p.y+(R()-.5)*1.2,p.z+(R()-.5)*1.2,(R()-.5)*.8,1.2+R()*1.8,(R()-.5)*.8,.5+R()*.4,.85,.1,R()<.5?0xffb03a:0xff5a1c,.9,1);const a=R()*6.3;pt(m.x+Math.cos(a)*1.9,.2,m.z+Math.sin(a)*1.9,0,1.4+R()*1.6,0,.7,.7,.1,R()<.5?0xff7a1c:0xff3a14,.75,1)}
 if(m.gok>0){const e=UCS-m.gok,k=cl((e-.45)/1.3,0,1);m.x=m.gx=m.sx+(m.ux-m.sx)*k;m.z=m.gz=m.sz+(m.uz-m.sz)*k;if(!m.indi&&m.gok<=.3){m.indi=1;m.yx=m.x;m.yz=m.z;gokIndi(m);for(let i=0;i<6;i++){const a=i/6*6.283;eSutun(m.x+Math.cos(a)*5.5,m.z+Math.sin(a)*5.5,1.6,9,0xff5a14,1,1.5)}}return}
 if(m.hp<m.max*.5&&!m.ofke){m.ofke=1;m.gs=1.2;m.dur=0;ring(m.x,m.z,10,0xff3a14,1.4);eDalga(m.x,m.z,1.6,2);eParla(.3);shake(m.x,m.z,.9);snd(60,2,.18,'sawtooth',30);banner('Lucifer öfkelendi!',2.5);say('Lucifer','Cehennemin bütün ateşi benimle! Kullarım, kalkın!');lusCagir()}
 if(m.yur||m.dok>0||m.frz>0||(m.gs=(m.gs==null?2.5:m.gs)-dt)>0)return;const L=ally(m.x,m.z,24);if(!L.length){m.gs=.6;return}m.gs=(m.ofke?6.8:8.5)*(diff<1?1.35:diff>1?.85:1);const n=m.tk++%(m.ofke?4:3);
 if(n==0){/* ateş yağmuru */m.ani=.3;const N=m.ofke?5:4,S1=[];for(let i=0;i<40&&S1.length<N;i++){const a=L[R()*L.length|0],p=icerde(a.x+R()*4-2,a.z+R()*4-2,KSR-2);if(S1.every(q=>hyp(q[0]-p[0],q[1]-p[1])>5.5))S1.push(p)}S1.forEach(([x,z])=>uyari(x,z,4,0xff4a14,()=>{if(!lusVar())return;eGok(x,z,.8);eSutun(x,z,3.2,17,0xff6a1c,1.1,1.7);boom(x,z,.8);catlak(x,z,3.4,4);for(const a of ally(x,z,4)){zipla(a,a.key?.8:2);hurt(a,a.key?65:36,m)}}));if(!m.d0){m.d0=1;say('Lucifer','Gökten ateş yağacak!')}}
 else if(n==1){/* kanatlanıp en kalabalık birliğin üstüne iner */const c=kume(m.x,m.z,17,5)||L[0],p=icerde(c.x,c.z);m.sx=m.x;m.sz=m.z;m.ux=p[0];m.uz=p[1];m.gok=UCS;m.indi=0;eIz(p[0],p[1],8,'run',0xff3a14,1.9,{k:1.9,add:1,don:1.8,yay:.3,son:7});ring(p[0],p[1],8,0xff3a14,1.8);dust(m.x,m.z,5,9);sfx('esinti',m.x,m.z,.8);if(!m.d1){m.d1=1;say('Lucifer','Gökten düştüm, şimdi de üstünüze düşeceğim!')}}
 else if(n==2){/* kılıcını yere vurur, üç alev yolu uzanır */m.ani=.3;const c=kume(m.x,m.z,20,5)||L[0],q=Math.atan2(c.x-m.x,c.z-m.z),vur=new Set();m.a=q;for(const e of m.ofke?[-.7,-.35,0,.35,.7]:[-.42,0,.42])for(let i=0;i<8;i++){const s=4+i*2.3;lusL.push({x:m.x+Math.sin(q+e)*s,z:m.z+Math.cos(q+e)*s,t:.75+i*.11,c:0,vur})}ring(m.x,m.z,5,0xff5a14,.7);shake(m.x,m.z,.5);sfx('guc',m.x,m.z,.8);if(!m.d2){m.d2=1;say('Lucifer','Önümde diz çökün, yoksa yanın!')}}
 else lusCagir()}
function lusCagir(){if(U.filter(f=>f.team&&!f.b).length>45)return;const g=ckapi;if(!g)return;for(const [t,a,b,n] of [['iskelet',-9,4,4],['spear',-4,9,4],['trol',-6,6,1]])squad(1,t,g.x+a,g.z+b,n,{wave:1,gx:TX,gz:TZ+6});burst(g.x-3.5,g.z+3.5,0xff5a14,18,2);flash(g.x-3.5,g.z+3.5,2,0xff5a14)}
function lusYol(dt){for(let i=lusL.length;i--;){const p=lusL[i];p.t-=dt;if(!p.c&&p.t<.6){p.c=1;eIz(p.x,p.z,1.9,'run',0xff4a14,.7,{k:1.8,add:1,yay:.1,son:7})}if(p.t<=0){lusL.splice(i,1);eSutun(p.x,p.z,1.7,9,0xff6a1c,.8,1.6);eIz(p.x,p.z,2.1,'yan',0x1a0610,4,{a:.7});burst(p.x,p.z,0xff7a1c,4,1.3);if(R()<.4)sfx('patla',p.x,p.z,.3);if(lusVar())for(const a of ally(p.x,p.z,2.1))if(!p.vur.has(a)){p.vur.add(a);zipla(a,a.key?.7:1.8);hurt(a,a.key?60:34,boss)}}}}
// Lucifer ölür, kapının içine çekilir; kapı kapanınca kent kurtulur
function lusOldu(t){boss=null;bossDone=true;lusB=3;lusL.length=0;zones.length=0;lusM.userData.o=[t.x,t.z,t.a];for(const f of U)if(f.team&&f.hp>0&&!f.b)f.frz=9;for(let i=0;i<4;i++)ring(t.x,t.z,8+i*5,[0xff3a14,0xffd05a,0xffffff,0xff9a1c][i],1.5);burst(t.x,t.z,0xff5a14,50,2.4);eDalga(t.x,t.z,1.8,2.2);eParla(.5);shake(t.x,t.z,1);chord(392,523,659,784,1047);petals+=300;banner('Lucifer yenildi!',3);say('Lucifer','Hayır! Beni o kapının ardına yeniden kapatamazsınız!');snd(90,2.6,.18,'sawtooth',28);if(ckapi)eGirdap(ckapi.x-3,ckapi.z+3,7,3,0x3a0a08,0xff5a14,{y:5})}
function lusKapan(dt){if(!(lusB>0))return false;const k=1-(lusB-=dt)/3,o=lusM.userData.o,g=ckapi,e=k*k;if(g){lusM.position.set(o[0]+(g.x-1-o[0])*e,.4+3*Math.sin(k*PI),o[1]+(g.z+1-o[1])*e);lusM.rotation.set(-1.1*k,o[2]+k*5,0);lusM.scale.setScalar(HERO*LUS/1.7*Math.max(.05,1-e));if(R()<dt*60)pt(lusM.position.x,lusM.position.y+2,lusM.position.z,(R()-.5)*3,R()*3,(R()-.5)*3,.8,1,.1,R()<.5?0xff7a1c:0xff3a14,.9,1)}if(lusB<=0){lusSil();act8()}return true}
function lusSil(){lusM.visible=false;lusM.rotation.set(0,0,0);lusM.scale.setScalar(HERO*LUS/1.7);lusB=akin=akinT=akinS=0;lusL.length=0}
// kente girince içerideki bütün ordu saldırır; surdaki okçular yerinde kalır
function akinTik(dt,yk){const ic=yk.filter(a=>surR(a)<KSR-3);if(!akin){if(ic.length>=Math.min(70,yk.length*.5)&&ic.length>7||ic.length&&(akinT+=dt)>6){akin=1;akinS=0;banner('Bütün ordu üstünüze geliyor!',3);say('Haberci','Kentteki iskeletlerin hepsi saldırıya kalktı! Toplu durun.');snd(70,1.8,.16,'sawtooth',40)}else return}
 if((akinS-=dt)>0)return;akinS=.8;const H=ic.length?ic:yk;for(const f of U){if(!f.team||f.b||f.sur||f.hold||f.hp<=0||isB(f))continue;f.wave=1;if(f.tg&&f.tg.hp>0)continue;let b=null,m=1e9;for(const a of H){const d=(a.x-f.x)**2+(a.z-f.z)**2;if(d<m){m=d;b=a}}if(b){f.gx=b.x+R()*2-1;f.gz=b.z+R()*2-1}}}
// ---------- kapının kapandığı yerde açılan Burritos de Kadas
let kentB=null,kbT=0;const KBX=TX+18.6,KBZ=TZ+6.4;
function kentBdk(sus){kentB=building('bdk',KBX,KBZ,1,null,{nt:1,staff:8,sube:1});kentB.m.rotation.y=CKA;kbT=sus?0:7;kentB.m.scale.setScalar(sus?1:.001);kbG.visible=!!sus;SP.push({x:KBX,z:KBZ,b:kentB,ok:()=>phase>7&&kbT<=0})}
function kbTik(dt){if(!kentB||!(kbT>0))return;kbT-=dt;if(kbT<1){const k=1-Math.max(0,kbT),b=1+2.2*(k-1)**3+1.2*(k-1)**2;kentB.m.scale.setScalar(Math.max(.001,b))}
 if(kbT<1&&!kbG.visible){kbG.visible=true;dust(KBX,KBZ,7,18);banner('Yeni Burritos de Kadas açıldı!',4);say('Aşçı','Cehennemin Kapısı\'nın kapandığı yerde artık burrito pişiyor. Kent yeniden bizim, herkes sofraya!');chord(523,659,784,1047)}
 if(kbT<=0){kbT=0;for(let i=0;i<4;i++){ring(KBX-3,KBZ+3,5+i*3,[0xff6f5e,0x17b5ae,0xfff0dc,0xffd05a][i],1.4);burst(KBX-5+i*2,KBZ+2+i,[0xff6f5e,0x17b5ae,0xffd05a,0xffffff][i],16,2.6)}}}
// lokantanın önü: şemsiyeli masalar, çiçekler, ışıklar; surlarda renkli flamalar
const kbG=new T.Group();{const o=[],l=[],q=[[5.4,3.6],[8,5.6],[5.2,7]];q.forEach(([x,z],i)=>{const c=['#ff6f5e','#1d6d7c','#ffd05a'][i];o.push([C(1.05,1.05,.12,14),'#a8703c',x,1.05,z],[C(.09,.12,3.1,7),'#6b4022',x,1.55,z],[new T.ConeGeometry(1.95,.8,8),c,x,3.35,z],[new T.ConeGeometry(1.2,.52,8),'#fff0dc',x,3.62,z],[S(.12,6),'#ffd05a',x,3.95,z]);for(let k=0;k<4;k++){const a=k*1.571+.5;o.push([C(.32,.3,.6,9),['#1d6d7c','#ff6f5e'][k%2],x+Math.cos(a)*1.75,.3,z+Math.sin(a)*1.75]);if(k%2)o.push([C(.13,.13,.5,8).rotateZ(PI/2),'#e9cf9a',x+Math.cos(a)*.6,1.22,z+Math.sin(a)*.6],[C(.27,.22,.06,10),'#fff0dc',x+Math.cos(a)*.6,1.14,z+Math.sin(a)*.6])}});
 for(const s of [-1,1]){const x=s*4.6,z=3.7;o.push([B(1.3,.7,.9),'#b5653f',x,.35,z]);for(let k=0;k<7;k++)o.push([S(.2,6),['#ff5c9d','#ffd05a','#ff7a1c','#ffffff'][k%4],x-.5+k*.17,.82+(k%2)*.14,z+(k%3-1)*.2])}
 for(let i=0;i<13;i++){const k=i/12;l.push([S(.13,7),'#fff',-4.4+8.8*k,5.1-.55*Math.sin(k*PI*3)**2,4.3])}for(const s of [-1,1])o.push([C(.08,.1,5.3,6),'#6b4022',s*4.5,2.65,4.3]);
 kbG.add(mesh(o),new T.Mesh(geo(l),new T.MeshBasicMaterial({color:0xffe08a})));kbG.position.set(CKX+.6,0,CKZ-.6);kbG.rotation.y=CKA;kbG.visible=false;kentY.add(kbG)}
{const o=[],l=[],CR=['#ff6f5e','#1d6d7c','#ffd05a','#fff0dc','#e8397d'];for(let i=-6;i<60;i+=2){if(i>8&&i<23||i>25&&i<30||i>37&&i<42||i>51&&i<62)continue;const a=-PI/2+(i+.5)*SDA,[x,z]=surP(a,KSR-1.12),ry=PI/2-a,c=CR[(i>>1)%5];o.push([B(1.7,3,.08),c,x,3.35,z,0,ry,0],[B(1.7,.32,.1),CR[((i>>1)+1)%5],x,2.3,z,0,ry,0],[B(2.1,.14,.16),'#6b4022',x,4.9,z,0,ry,0],[new T.OctahedronGeometry(.42),CR[((i>>1)+3)%5],...(p=>[p[0],3.7,p[1]])(surP(a,KSR-1.2)),0,ry,0]);
  const [X,Z]=surP(a,KSR-2.5);if(i%4==1&&X<18){o.push([B(2.6,.45,1),'#b5653f',X,.22,Z,0,ry,0]);for(let k=0;k<8;k++){const [u1,w]=surP(a,KSR-2.5+(k%2)*.35-.18,(k-3.5)*.3);o.push([S(.23,6),['#ff5c9d','#ffd05a','#ffffff','#ff7a1c','#4c8f3c'][k%5],u1,.6+(k%3)*.08,w])}}}
 for(let i=0;i<8;i++){const a=(i+.5)/8*PI*2,b=a+PI/4,r=13.6;for(let j=1;j<8;j++){const k=j/8;l.push([S(.12,6),'#fff',(Math.cos(a)*(1-k)+Math.cos(b)*k)*r,4.95-.7*Math.sin(k*PI),(Math.sin(a)*(1-k)+Math.sin(b)*k)*r])}}
 kentY.add(mesh(o),new T.Mesh(geo(l),new T.MeshBasicMaterial({color:0xffe08a})))}
// ---------- son vali savaşından sonra seçim: burada bitir ya da kente yürü
function secim(){if(secG)return;secG=1;for(const k in keys)keys[k]=0;sel.clear();marks();closeP();setTimeout(()=>{if(secG){$('sec').hidden=false;$('secD').focus()}},1800)}
$('secD').onclick=()=>{$('sec').hidden=true;secG=0;act7()};$('secB').onclick=()=>{$('sec').hidden=true;secG=0;finish(true)};
// 7. bölüm: Eski Kent Merkezi'ni kurtarma. Önce iskelet okçu çıkaran büyük mezar, sonra Cehennemin Kapısı yıkılır
function act7(sus){phase=7;nightT=.7;field=2;holdT=0;boss=null;bossDone=false;valiM.visible=false;lusSil();queue=[];castle.nt=1;save(6);for(const k in cds)cds[k]=0;petals+=400;for(const u of U)if(!u.team&&u.hp>0&&!u.b)u.hp=u.max;for(const k in hero)if(hero[k].hp<=0)hero[k].down=Math.min(hero[k].down,1);halkHazir();
 sehKS.visible=false;sehK=building('skapi',GTX,GTZ,42000*diff,null,{team:1,r:1.7});sehK.m.rotation.y=GKA;nobetci();kabir=building('kabir',TX,TZ-4,20000*diff,null,{team:1,r:6.4});ckapi=building('ckapi',TX+CKX,TZ+CKZ,55000*diff,null,{team:1,r:4.6,nt:1});ckapi.m.rotation.y=CKA;kabT=6;ckT=9;ckB=5;for(const s of [-1,1]){const q=kapYer(s*13,-27);building('tower',TX+q[0],TZ+q[1],2600,null,{team:1})}
 [['iskelet',-7,-46],['iskelet',7,-46],...[-12,-4,4,12].map(x=>['spear',x,-28]),...[-18,-9,9,18].map(x=>['archer',x,-22]),['cav',-25,-10],['cav',20,-13],['spear',-12,0],['spear',12,0],['iskelet',-12,8],['iskelet',4,20],['archer',-8,12],['archer',8,12],['cav',-16,14],['cav',5,27]].forEach(([t,x,z],i)=>{if(diff>=1||i%3)squad(1,t,TX+x,TZ+z,6)});
 for(const [x,z] of [[-6,-20],[6,-20],[0,-16],[-10,9],[7,14]].slice(0,diff<1?3:5))squad(1,'trol',TX+x,TZ+z,1);
 if(sus)return;for(let i=0;i<3;i++)setTimeout(()=>phase==7&&boom(TX+CKX-7+(i-1)*5,TZ+CKZ+7+(i-1)*5,1.8,2),i*300);cm.x=TX;cm.z=TZ-8;cm.d=70;reveal(TX,TZ,48);banner('Cehennemin Kapısı açıldı!',4);snd(55,2.6,.18,'sawtooth',32);
 [['Haberci','Büyük kalenin aşağısındaki eski kent merkezinde yer yarıldı! Orada diyarın en büyük mezarı var, çevresi de büyük taş surlarla kapalı.'],['Aşçı','Burritolarımızın malzemesi eskiden o kentten gelirdi. Kenti kurtarırsak Türk ve Meksikalı köylüler herkese yemek taşır!'],[NM[me],'Önce surun büyük kaleye bakan kapısını kıralım. Sonra büyük mezarı yıkar, en son Cehennemin Kapısı\'nı kapatırız. Surlardaki okçulara dikkat: 2 metre yaklaşanı vuruyorlar!'],['Gustavo','Dikkat amigos: burada düşen kahraman ancak 4 dakika sonra büyük kaleden dönebilir.']].forEach(([w,x],i)=>setTimeout(()=>phase==7&&!over&&say(w,x),1500+i*5600));setTimeout(()=>{if(phase==7&&!over&&cm.x==TX)look(me)},5200)}
function cehTik(dt){const k=kabir,g=ckapi;{const q=.72+.28*Math.sin(time*2.6);mrM.color.setRGB(.66*q,.2*q,1.0*q)}if(k&&k.hp>0&&R()<dt*20){const y=R()<.6;pt(k.x+(R()-.5)*(y?4:3),y?4.2:3.5+R()*4,k.z+(y?3:.6),(R()-.5)*1.2,1.6+R()*2.2,.3+R()*.9,1.4+R(),.34,.06,R()<.6?0xb04dff:0x7dff9a,.9,1,-.5)}if(g&&g.hp>0&&R()<dt*16){const q=(R()-.5)*5,x=g.x+q-1;pt(x,1+R()*8,g.z+q+1,(R()-.5)*1.4,1.5+R()*2.4,.6+R()*1.6,1.2+R(),.28,.05,R()<.5?0xffb03a:0xff5a1c,1,1,-.6)}if(surKap()||lusKapan(dt))return;const yk=ally(TX,TZ,KSR+8);if(yk.length)akinTik(dt,yk);if(lusVar()){if(!yk.length)boss.hp=Math.min(boss.max,boss.hp+boss.max*.002*dt);return}if(!yk.length){for(const b of [k,g])if(b&&b.hp>0&&!b.nt)b.hp=Math.min(b.max,b.hp+b.max*.002*dt);return}
 const say1=foes(TX,TZ,56).length;
 if(k&&k.hp>0&&(kabT-=dt)<=0){kabT=diff<1?13:diff>1?8:10;if(say1<95){const a=yk[R()*yk.length|0];for(const s of [-1,1]){squad(1,'archer',TX+s*6,TZ+4.5,diff<1?4:6,{wave:1,risen:1,gx:a.x+R()*6-3,gz:a.z+R()*4-2});burst(TX+s*6,TZ+4.5,0xc02bff,9,1.5)}eSutun(TX,TZ-1.5,2.4,14,0xa35bff,1.2,1.2);snd(110,.5,.08,'sawtooth',70)}}
 if(g&&g.hp>0&&!g.nt&&(ckT-=dt)<=0){ckT=diff<1?12:diff>1?7:9;if(say1<95){const a=yk[R()*yk.length|0];squad(1,'iskelet',g.x-9,g.z+5,6,{wave:1,gx:a.x,gz:a.z});squad(1,R()<.5?'trol':'spear',g.x-4,g.z+9.5,1,{wave:1,gx:a.x,gz:a.z});burst(g.x-3.5,g.z+3.5,0xff5a14,16,2);flash(g.x-3.5,g.z+3.5,2,0xff5a14)}}
 // kapıdan fışkıran ateş: yerdeki işaretten kaçılır
 if(g&&g.hp>0&&(ckB-=dt)<=0){ckB=diff>1?5:7;const c=kume(TX,TZ,KSR,5);if(c)for(const [x,z] of g.nt?[[c.x,c.z]]:[[c.x,c.z],[c.x+(R()<.5?-8:8),c.z+R()*8-4]])uyari(x,z,4.6,0xff4a14,()=>{eSutun(x,z,3.6,15,0xff6a1c,1.1,1.6);boom(x,z,.8);for(const a of ally(x,z,4.6))hurt(a,a.key?110:75,g)})}}
function surYik(){for(const i of [-1,0,1]){const q=kapYer(i*4,-KSR);boom(TX+q[0],TZ+q[1],1.5,2);burst(TX+q[0],TZ+q[1],0x8a5a32,14,2.5)}dust(GTX,GTZ,7,26);shake(GTX,GTZ,.7);petals+=150;chord(392,494,587);banner('Kentin kapısı kırıldı!',3);say(NM[me],'Kapı açıldı, içeri! Bütün ordu üstümüze gelecek, birlikte girelim!')}
function kabirYik(){if(ckapi)ckapi.nt=0;petals+=200;for(let i=0;i<4;i++)ring(TX,TZ,8+i*5,[0xc02bff,0xffd05a,0xffffff,0xff9a1c][i],1.4);for(let i=-1;i<2;i++)setTimeout(()=>boom(TX+i*5,TZ,1.7,3),(i+1)*220);chord(392,494,587);banner('Büyük mezar yıkıldı!',3);say(NM[me],'Geriye bir tek Cehennemin Kapısı kaldı. Kapıya sağ tıklayın, onu sonsuza kadar kapatalım!')}
// 8. bölüm: kent kurtuldu. Malzeme arabaları, daha büyük ordu, 10 dakika hazırlık
function act8(sus){phase=8;nightT=0;ckapi=kabir=null;queue=[];zones.length=0;for(const f of U.slice())if(f.team&&f.hp>0){if(f.b){f.hp=0;scene.remove(f.m)}else{f.sh=0;f.dok=0;f.nt=0;hurt(f,1e7)}}arrows.forEach(a=>{if(a.s&&a.s.team)a.d=0});save(7);kentAc(1);kent=building('kent',TX,TZ,(8000*(2-diff*.8)*1.7),null,{nt:1,r:4});SP.push({x:TX,z:TZ,b:kent,ok:()=>phase>7&&!kd});fin=600;food+=60;petals+=400;castle.hp=castle.max;kar={s:'bekle',t:12};for(const k in hero)if(hero[k].hp<=0)hero[k].down=Math.min(hero[k].down,3);level(1.1);for(const u of U)if(!u.team&&!u.b&&u.hp>0)u.hp=u.max;kentBdk(sus);halkGelsin();if(army().length<=CAP()-12){squad(0,'koylu',TX-9,TZ-8);squad(0,'turk',TX+9,TZ-8)}
 if(!sus){for(let i=0;i<5;i++){ring(TX,TZ+6,6+i*5,[0xff6f5e,0xffd05a,0x17b5ae,0xffffff,0xff5c9d][i],1.6);burst(TX-10+i*5,TZ+4,[0xff5c9d,0xffd05a,0x17b5ae,0xff7a1c,0xffffff][i],16,3)}for(let i=0;i<3;i++)setTimeout(()=>boom(TX+CKX+(i-1)*4,TZ+CKZ+(i-1)*4,2,3),i*220)}
 banner('Eski Kent Merkezi kurtuldu!',4);chord(392,494,587,784,988);
 [['Haberci','Cehennemin Kapısı kapandı, bütün iskeletler toza döndü! Kentliler evlerine dönüp sokakları çiçeklerle süslüyor. Bundan sonra at arabası 2 dakikada bir Burritos de Kadas\'a malzeme taşıyacak.'],['Gustavo','Patlama surda iki gedik açtı. Kuzey kapısıyla birlikte kentin üç açıklığı var, düşman oralardan gelecek! Kent halkı da bize katılıyor: artık '+CAP()+' askere kadar çıkabiliriz. Kentteki "+" yerlerine kule ve kışla kurun.'],['Haberci','Son Ölüler Günü\'ne 10 dakika var! İskeletler önce kente saldıracak. Kentte herkes ölürse büyük kaleye yürürler. Orduyu kentte toplayın.']].forEach(([w,x],i)=>setTimeout(()=>phase==8&&!over&&say(w,x),1200+i*5800+(i?6200:0)));if(!sus){for(const g of [-1,1]){const p=surP(GDA(g),KSR);boom(TX+p[0],TZ+p[1],2.2,3);dust(TX+p[0],TZ+p[1],7,20)}eDalga(TX+CKX,TZ+CKZ,2,2.6);eParla(.55);for(let i=0;i<4;i++)ring(TX,TZ+10,16+i*9,[0xffffff,0xffd05a,0xff8a3c,0xffffff][i],1.8)}}
// 9. bölüm: son Ölüler Günü. Dalga dalga kente gelirler; kentte kimse kalmazsa büyük kaleye yürürler. Yalnız kale yıkılırsa yenilinir
let dalN=0,dalT=0,kd=0,kdB=0,kdT=0;const DALGA=5,kentte=()=>U.filter(a=>!a.team&&!a.b&&!a.nt&&a.hp>0&&hyp(a.x-TX,a.z-TZ)<KSR+14);
function act9(){phase=9;nightT=1;fin=0;castle.nt=0;castle.hp=castle.max;kd=kdB=kdT=0;kent.nt=1;kent.hp=kent.max;dalN=0;dalT=3;queue=[];for(const k in cds)cds[k]=0;for(const k in HLK)HLK[k].count=0;halk=[];dansHazir();banner('Son Ölüler Günü!',4);chord(294,349,440,587);snd(60,2.2,.16,'sawtooth',38);say('Haberci','Hepsi eski kente geliyor, surdaki üç açıklığı tutun! Kentte kimse kalmazsa büyük kaleye yürüyecekler. Yetenekler üç kat hızlı doluyor!')}
// surdaki üç açıklığın dışı: kuzey kapısı, güney gediği, sol gedik. Her dalga üçünden birden gelir
const ACIK=[kapYer(0,-47),[17,43],[-35,37]];
function dalga(){if(dayan)return dayanDalga();dalN++;const n=((diff<1?26:diff>1?46:38)+dalN*4)*2,tr=((diff<1?1:diff>1?3:2)+(dalN>2?1:0)+(dalN>4?2:0))*2,L=[];for(let i=0;i<tr;i++)L.push('trol');for(let i=0;i<n;i++)L.push(['iskelet','iskelet','spear','archer','iskelet','cav','spear'][i%7]);
 L.forEach((t,i)=>{const h=kd?0:1,q=ACIK[i%3],ky=i%2?1:-1;queue.push({t,h,x:h?TX+q[0]+R()*12-6:KX+ky*45+R()*7,z:h?TZ+q[1]+R()*7-3.5:-182+R()*16})});
 for(let i=queue.length;i-->1;){const j=R()*(i+1)|0;[queue[i],queue[j]]=[queue[j],queue[i]]}if(!kd)for(const q of ACIK)for(let i=0;i<3;i++)ring(TX+q[0]*.8,TZ+q[1]*.8,4+i*3,[0xff3a14,0xffd05a,0xff3a14][i],1.8);banner(dalN<DALGA?dalN+'. dalga':'Son dalga!',2.5);say('Haberci',kd?'Büyük kaleye iki yandan geliyorlar!':'Surdaki üç açıklıktan geliyorlar: büyük kaleye bakan kapı, güney gediği ve sol gedik!')}
function sonTik(dt){const n=U.filter(u=>u.team&&!u.b).length;dalT-=dt;if((dayan||dalN<DALGA)&&!queue.length&&(dalT<=0||dalN&&n<8&&dalT<30)){dalT=diff>1?66:72;dalga()}
 if(queue.length&&(qt-=dt)<=0&&n<170){qt=.35;for(let i=0;i<4&&queue.length;i++){const q=queue.pop(),u=unit(1,q.t,q.x,q.z,{wave:1,risen:1,gx:q.h&&!kd?TX+R()*4-2:KX+R()*8-4,gz:q.h&&!kd?TZ+R()*4-2:-230});if(dayan){u.hp=u.max*=1.2+.12*dalN+.02*dalN*dalN;u.dmg*=1+.07*dalN+.01*dalN*dalN}else{u.hp=u.max*=q.t=='trol'?2.4:3;u.dmg*=diff>1?2:1.8}burst(q.x,q.z,0x9dffb0,3)}}
 if(kd){if(R()<dt*9){const [x,z]=EVK[R()*EVK.length|0];pt(TX+x+R()*3-1.5,3+R()*3,TZ+z+R()*3-1.5,0,2.4,0,.9,1.6,.4,0xff7a1c,.8,1)}}
 else if((kdT-=dt)<=0){kdT=.6;const H=kentte();let ic=0;for(const f of U){if(!f.team||f.b||f.hp<=0)continue;if(hyp(f.x-TX,f.z-TZ)<16)ic++;if(f.tg&&f.tg.hp>0)continue;let b=null,m=1e9;for(const a of H){const d=(a.x-f.x)**2+(a.z-f.z)**2;if(d<m){m=d;b=a}}f.gx=(b?b.x:TX)+R()*2-1;f.gz=(b?b.z:TZ+6)+R()*2-1}kdB=!H.length&&ic?kdB+.6:0;if(kdB>1.5)kentDus()}
 if(!dayan&&dalN>=DALGA&&!queue.length&&!n)finish(true)}
// kentte kimse kalmadı: kent düşer, bütün düşman büyük kaleye yürür
function kentDus(){if(dayan)return dayanBit();kd=1;for(const f of U)if(f.team&&!f.b&&f.hp>0){f.gx=KX+R()*8-4;f.gz=-230;f.tg=f.ord=null;f.wave=1}boom(TX,TZ,2,3);shake(TX,TZ,.8);snd(60,2.4,.18,'sawtooth',30);banner('Kent düştü!',4);say('Haberci','Kentte kimse kalmadı! İskeletler büyük kaleye yürüyor. Kale yıkılırsa yeniliriz, herkes kaleye!')}
// ---------- hikâye
let sayT=0,banT=0;const say=(w,t)=>{$('toast').textContent='';const b=document.createElement('b');b.textContent=w+': ';$('toast').append(b,t);$('toast').classList.add('on');sayT=4.5};
const banner=(t,s=3)=>{$('banner').textContent=t;$('banner').classList.add('on');banT=s};
function level(m){lvl++;for(const k of gus?[...HK,'gustavo']:HK){const u=hero[k];u.max*=m;u.hp=u.max;u.dmg*=m;ring(u.x,u.z,6,0xffd05a,1.2);burst(u.x,u.z,0xffd05a,14,2)}drawSkills()}
function story(dt){
 if(phase==1)road(dt);
 else if(phase==2)siege2(dt);
 else if(phase==3){qt-=dt;const n=U.filter(u=>u.team).length;if(queue.length&&qt<=0&&n<120){qt=.45;for(let i=0;i<4&&queue.length;i++){const a=R()*6.3,r=30+R()*7,mz=R()<.3,x=VX+(mz?R()*16-4:cl(-30+Math.cos(a)*r*1.1,-71,12)),z=mz?-119:cl(-144+Math.sin(a)*r,-174,-113),t=queue.pop(),u=unit(1,t,x,z,{wave:1,risen:1,gx:VX-30+R()*4-2,gz:-146+R()*4-2});u.hp=u.max*=1.7;u.dmg*=1.6;burst(x,z,0x9dffb0,4)}}
  if(!queue.length&&!U.some(u=>u.team))koyZafer()}
 else if(phase==7)cehTik(dt);
 else if(phase==8){fin-=dt;if(fin<=0){act9();if(dayan){banner('Dayanın!',3);say('Haberci','Dalgalar bitmeyecek ve her biri daha güçlü olacak. Kentte savunan kimse kalmayınca oyun biter!')}}}
 else if(phase==9)sonTik(dt);
 else if(phase==4){sorties(dt);lord(dt);valiBuyu(boss&&boss.lord?boss:null,dt);if(bossDone&&(kalT-=dt)<=0)act5()}
 else if(phase==5){fin-=dt;if(fin<=0)act6()}
 else if(phase==6){lastBoss(dt);if(boss&&boss.son)valiBuyu(boss,dt);yariTik(dt);qt-=dt;if(queue.length&&qt<=0){qt=.25;for(let i=0;i<12&&queue.length;i++){const q=queue.shift(),h=field==1||q.h&&yariT>0,u=unit(1,q.t,q.x,q.z,h?{hold:1,a:PI}:{wave:1,gx:KX+R()*8-4,gz:-230});if(q.t!='vali')u.hp=u.max*=q.t=='trol'?(yariA?2.6:1.1):yariA==1?1.6:1.35;else{boss=u;Object.assign(u,{m:valiM,son:1,agir:1,acik:0,taban:0,r:2.1,dmg:u.dmg*1.6,max:40000*diff,hp:40000*diff});valiSize(2.9);valiM.visible=true;sonA=9;ring(u.x,u.z,9,0xc02bff,1.4)}if(i%3==0)burst(q.x,q.z,0x9dffb0,3)}}
  if(field==1){if(!queue.length)holdT-=dt;tq-=dt;if(tq<=0){tq=.25;const e=U.filter(u=>u.hold);if(U.some(a=>!a.team&&!a.b&&a.hp>0&&a.gz>-190&&a.z>-196&&a.z<-150&&e.some(u=>dist(a,u)<9)))fight(false)}if(holdT<=0)fight(true)}
  if(field==2&&!queue.length&&bossDone&&!U.some(u=>u.team))secim()}}
// 1. bölüm: seçilen kahraman kaleye yürür, tapınağı alır, mağarayı yıkar, kalede pusuya düşer; diğeri yardıma gelir
function road(dt){const e=hero[me],s=sd,on=e.hp>0,o=OTH[me];
 if(stg==0&&SH[s<0?0:1].own==0){stg=1;cp=[s*74,0];say(NM[me],'Tapınak bizim! Bu iskeletler yer altından çıkıyor. Mağaralarını bulalım.')}
 if(cave&&cave.hp>0){if(on&&!caveS&&dist(e,cave)<26){caveS=1;say(NM[me],'İşte mağara! Yıkana kadar 5 saniyede bir yeni iskelet çıkacak. Mağaraya sağ tıkla, mezarı başlarına yıkalım!')}
  if(ally(cave.x,cave.z,20).length&&(caveT-=dt)<=0){caveT=5;if(foes(cave.x,cave.z,22).length<26){const id=squad(1,R()<.65?'spear':'archer',cave.x,cave.z+5.5,4),a=ally(cave.x,cave.z,22);for(const u of U)if(u.sq==id){const q=a[R()*a.length|0];u.gx=q.x;u.gz=q.z}burst(cave.x,cave.z+5,0xb04be0,10,1);snd(110,.4,.08,'sawtooth',70)}}
  if(on&&hyp(e.x,e.z)<24&&time>nag){nag=time+8;say(NM[me],'Önce mağarayı yıkmalıyız, yoksa arkamızdan gelmeye devam ederler!')}}
 else if(stg<2){stg=2;cp=[s*CX,0];setTimeout(()=>phase==1&&stg==2&&say(NM[me],'Mezar başlarına yıkıldı! Şimdi kalemize gidelim.'),900)}
 if(stg==2&&on&&hyp(e.x,e.z)<20){stg=3;for(const q of [SH[2],SH[3]]){q.own=1;q.p=-1}ct=pulse=0;cp=[s*12,4];banner('Pusu!',2.5);say(NM[me],'Tapınaklara ve kalemize saklanmışlar! Kalenin önünde dayanın, '+NM[o]+' yolda!');snd(90,1.3,.15,'sawtooth',45);for(const u of U)if(u.team&&!u.b){u.wave=1;u.gx=R()*6-3;u.gz=R()*6+2}}
 if(stg==3){ct+=dt;if(pulse<5&&ct>pulse*7){const K=[0,6.8],L=[SH[2].x,SH[2].z+4],Q=[SH[3].x,SH[3].z+4],P=[[K],[L,Q],[K],[Q,L],[K,L,Q]][pulse],T2=[['spear','archer','spear'],['cav','spear','archer'],['spear','archer','cav'],['cav','archer','spear'],['spear','cav','archer']][pulse++];T2.forEach((t,i)=>{const p=P[i%P.length];squad(1,t,p[0]+(P.length>1?0:(i-1)*4.6),p[1]+(i>=P.length&&P.length>1?1.6:0),t=='cav'?4:6,{wave:1,a:Math.atan2(-p[0],3-p[1]),gx:R()*6-3,gz:R()*6+2})});
   // pusudakiler kapıdan çıkar: mor ışık ve toz
   for(const p of P){eSutun(p[0],p[1]-1,2.6,9,0xa35bff,1.3,1.2);ring(p[0],p[1],5,0xb04be0,.9);dust(p[0],p[1],3.5,14);burst(p[0],p[1],0xb04be0,14,1.5)}snd(110,.5,.1,'sawtooth',60)}
  if(!joined&&ct>10)join();
  if(joined&&pulse>4&&!U.some(u=>u.team&&!u.b)&&on&&hero[o].hp>0)settle()}}
function here(k){const u=hero[k];u.away=0;u.hp=u.max;u.down=0;u.own=false;hsh[k].visible=true;return u}
// başlangıç birlikleri: [tür, öne uzaklık, z]
const TEAM={efe:[['spear',0,5.5],['turk',0,-5.5],['turkok',5,-9]],yagmur:[['turk',0,5.5],['turkok',5,-5.5],['turkok',5,10]]};
function join(){joined=true;const o=OTH[me],s=-sd;[o,DOG[o]].forEach((k,i)=>{const u=here(k);u.x=s*54;u.z=i*3;u.gx=s*9;u.gz=4;u.a=u.fa=s>0?-PI/2:PI/2});SH[s<0?0:1].own=0;SH[s<0?0:1].p=1;
 for(const [t,q,z] of TEAM[o]){const id=squad(0,t,s*(56+q),z);const a=U.filter(u=>u.sq==id);form(a,s*(11+q),z,s>0?-PI/2:PI/2);a.forEach(u=>u.asl=true)}
 banner(NM[o]+' geldi!',2.5);say(NM[o],'Dayanın, geliyoruz! '+NM[DOG[o]]+', saldır!');chord(392,494,587);cm.x=s*20;cm.z=4}
// 2. bölüm: kaleye yerleşme, ahşap sur, büyük mezar, köy
function settle(){save(2);phase=2;st2='hazir';wt=120;gn=gt=0;keep=building('keep',0,0,3500*(2-diff*.8));for(const k of HK)if(hero[k].hp<=0)revive(hero[k]);
 const c={};for(const u of U)if(!u.team&&u.sq){u.hp=u.max;(c[u.sq]=c[u.sq]||[]).push(u)}for(const a of Object.values(c))if(a[0].type!='asci')for(let i=a.length;i<6;i++)unit(0,a[0].type,a[0].x+R(),a[0].z+R(),{sq:a[0].sq,gx:a[0].gx+R()*2,gz:a[0].gz+R()*2});
 petals+=500;level(1.3);squad(0,'spear',-5,-13);squad(0,'archer',5,14);for(const [k,x,z] of [['turk',-6,18],['turkok',6,19],['yenice',0,-18],['cav',14,14],['spear',-14,14]]){const id=squad(0,k,x-sd*46,z*.7),a=U.filter(u=>u.sq==id);form(a,x,z,0);a.forEach(u=>u.asl=true)}/* yolun öteki ucundan yürüyerek gelirler */// klan birleşince gelen takviye
 mast();boss=unit(1,'melek',0,-106,{grave:1,hold:2,agir:1,tk:0,ts:.8,a:0,r:1.3,m:melekM,cig:4});melekM.visible=true;const p=PL.find(p=>p.c==1&&p.x<0&&p.z>0);if(!p.b)p.b=building('barracks',p.x,p.z,900,p);
 banner('Klan birleşti!');say('Haberci','Beş yeni birlik bayrağımızın altına geldi. Artık 180 askere kadar çıkabiliriz!');chord(392,494,587,784,988);setTimeout(()=>phase==2&&say(NM[OTH[me]],'Kale bizim! Kışlada yeniçeri yetiştirelim, "+" yerlerine pazar kurup altın kazanalım.'),4500);
 setTimeout(()=>phase==2&&st2=='hazir'&&say('Haberci','Çitin arkasında Korku Meleği büyük bir ordu topluyor. İster burada bekleyin, ister orduyu seçip ahşap kapıya sağ tıklayın: kapıyı biz de kırabiliriz!'),9500)}
const GN=()=>diff<1?15:diff>1?25:20;let bizden=false,north=false;
function rise(run){const i=gn++,t=['spear','spear','archer','spear','cav'][i%5];squad(1,t,run?R()*24-12:(i%5-2)*7.5,run?-98:-88-(i/5|0)*5,t=='cav'?4:6,run?bizden?{grave:1,gx:R()*14-7,gz:-96}:{grave:1,wave:1,gx:R()*16-8,gz:R()*4}:{grave:1,hold:2,a:0});burst(run?0:(i%5-2)*7.5,run?-98:-88-(i/5|0)*5,0x9dffb0,8,1)}
function charge(){while(gn<GN())rise();st2='kapi';gate.nt=0;for(const u of U)if(u.grave&&u.type!='melek'){u.hold=0;u.wave=1;u.ord=gate;u.gx=0;u.gz=WZ-4;u.th=R()*.5}banner('Kapıya saldırıyorlar!');say('Haberci','İskeletler kapıyı kırıyor! Orduyu surun arkasına dizin.');snd(80,1.6,.16,'sawtooth',50)}
function breach(){if(phase!=2)return;bizden=st2=='hazir';while(gn<GN())rise();st2='akin';gt=bizden?12:3;for(const u of U)if(u.grave){u.ord=u.tg=null;u.hold=0;if(u.type!='melek'&&!bizden){u.gx=R()*16-8;u.gz=R()*4}}banner('Kapı kırıldı!');
 bizden?say(NM[me],'Kapıyı biz kırdık! İleri: mezarlığın sonunda Korku Meleği var, onu öldürürsek burası bizim olur.'):say(NM[me],'Kapı düştü! Önce saldırıyı durduralım, sonra mezarlığa girip Korku Meleği\'ni öldürelim!')}
// Korku Meleği: çığlığı yakındaki askerleri kısa süre kaçırır, kahramanları etkilemez
// mezarlığını korur: yerinden ayrılmaz, 17 birim çevresine mor şimşek yollar, savaş sürdükçe iki yanından takviye iskelet çıkar
function mezarKoru(m,dt){const L=ally(m.x,m.z,17);if(!L.length)return;
 if((m.orb=(m.orb==null?2:m.orb)-dt)<=0){m.orb=3.2;m.ani=.3;for(let i=0;i<3&&L.length;i++){const a=L.splice(R()*L.length|0,1)[0];bolt(a.x,a.z,m.x,5,m.z,0xa35bff);hurt(a,a.key?80:45,m);burst(a.x,a.z,0xa35bff,7,1.5)}}
 if(m.tk<(diff<1?5:diff>1?11:8)&&(m.ts-=dt)<=0&&foes(m.x,m.z,30).length<45){m.ts=5;for(const s of [-1,1]){squad(1,['spear','archer','spear','cav'][(m.tk+(s>0?1:0))%4],m.x+s*9,m.z-1,6,{grave:1,gx:s*(3+R()*4),gz:-99+R()*3});burst(m.x+s*9,m.z-1,0x9dffb0,12,1.5);ring(m.x+s*9,m.z-1,4,0x9dffb0,.8)}if(!m.tk++){banner('Mezarlıktan takviye çıkıyor!',2.2);say('Korku Meleği','Kalkın ölülerim, mezarlığımı koruyun!');nag=time+8}}}
function angel(dt){const m=boss;if(m&&m.type=='melek'&&!m.hold&&!(m.frz>0))mezarKoru(m,dt);if(!m||m.type!='melek'||m.hold||m.frz>0||(m.cig-=dt)>0)return;const L=ally(m.x,m.z,10);if(!L.length)return m.cig=1;m.cig=9;m.ani=.3;for(const a of L)if(!a.key){a.fear=1.7;a.fx=m.x;a.fz=m.z}ring(m.x,m.z,10,0xa35bff,1);ring(m.x,m.z,6,0xe7d5ff,.7);sfx('ciglik',m.x,m.z,.6);if(time>nag){nag=time+20;say('Korku Meleği','Çığlığımı duyan kaçar!')}}
// mezarlığın hakimiyeti: kalan iskeletler dağılır, tek Türk bayrağı dikilir, gelir artar, köy yolu açılır
let domG=null,capP=0;
function mast(){if(domG)return;domG=new T.Group();domG.position.set(0,0,GZ);scene.add(domG);domG.userData.f=[pole(domG,0,0,5,2,14,.6),pole(domG,0,0,5,1,14,.6)];capP=0;raise()}
function raise(){const [k,a]=domG.userData.f,tp=14-.3-1.2,q=9.5;k.visible=capP<.5;a.visible=capP>=.5;k.position.y=tp-q*Math.min(1,capP*2);a.position.y=tp-q*(1-cl(capP*2-1,0,1))}
function dominate(){north=true;mast();capP=1;raise();NB=[-1,1].map(s=>({s,t:0,u:guardOf(s)}))}
// bayrak nöbetçileri: iki yeniçeri. Birlik numaraları (sq) yoktur; orduya, sınıra ve seçime girmezler. Düşen nöbetçinin yerine 20 saniyede yenisi gelir
let NB=[];
const guardOf=s=>{const x=s*2.2,z=GZ+6.6,u=unit(0,'yenice',x,z,{nob:1,a:0,fa:0,gx:x,gz:z,set:1,post:1});u.hp=u.max=700;return u};
function watch(dt){for(const n of NB)if(n.u.hp>0){n.t=0;if(!n.u.tg)n.u.hp=Math.min(n.u.max,n.u.hp+20*dt)}else if((n.t+=dt)>20&&!foes(0,GZ+6,16).length){n.t=0;n.u=guardOf(n.s)}}
function tamed(m){boss=null;melekM.visible=false;for(let i=0;i<3;i++)ring(m.x,m.z,7+i*5,[0xa35bff,0xffd05a,0xffffff][i],1.4);burst(m.x,m.z,0x3b2350,40,2.5);chord(392,494,587);for(const f of U.slice())if(f.team&&!f.b&&f.hp>0&&f!=m)hurt(f,1e6);st2='bayrak';capP=0;petals+=100;
 banner('Korku Meleği öldü!',3);say(NM[me],'Şimdi Ölüm Valisi\'nin siyah bayrağını indirelim! Askerlerle direğin yanında durun.')}
// siyah bayrak: tapınaklar gibi, yanında durarak ele geçirilir. Dolarken siyah bayrak iner, sonra Türk bayrağı çekilir
function capture(dt){const n=ally(0,GZ+5,6.5).filter(u=>!u.nob).length,b=foes(0,GZ+5,6.5).length;capP=n&&!b?Math.min(1,capP+dt/6):n?capP:Math.max(0,capP-dt/8);raise();if(capP<1)return;
 st2='koy';petals+=150;dominate();village(true);for(const u of U)if(!u.team&&!u.b&&u.hp>0)u.hp=Math.min(u.max,u.hp+u.max*.4);ring(0,GZ+5,12,0xff3b3b,1.4);chord(392,494,587,784);banner('Mezarlık bizim!',3.5);say(NM[me],'Bayrağımız dalgalanıyor, mezarlığın hakimiyeti bizde! Altın gelirimiz arttı. Şimdi sol yolu takip edip Meksika köyüne geçelim.')}
function siege2(dt){
 if(st2=='hazir'){wt-=dt;gt-=dt;if(gt<=0&&gn<GN()){gt=105/GN();rise()}if(wt<=0)charge()}
 else if(st2=='akin'){gt-=dt;if(gt<=0&&gn<GN()+4){gt=6;rise(1)}angel(dt)}
 else if(st2=='bayrak')capture(dt);
 else if(st2=='koy'){if(HK.some(k=>hero[k].hp>0&&hyp(hero[k].x+30-VX,hero[k].z+146)<14)&&!foes(-30+VX,-146,15).length){met=true;st2='olu';wt=110;petals+=150;evden('koylu',-39+VX,-139,6,CIK);evden('koylu',-39+VX,-134,6,CIK+2);evden('asci',-34+VX,-133,2,CIK+4);gusSpawn(-30+VX,-142.6);wt=125;save(3);chord(392,494,587);banner('Meksika köyü kurtuldu!',2.5);sahne(1,()=>{banner('Meksikalılar aramızda',2.5);say('Gustavo','Turuncu savaşçı evine tıklayın, istediğiniz kadar Meksikalı savaşçı yetiştirin. Ben de seninleyim: beni seç, Q ile sombreromu fırlatayım!');
   [['Gustavo','Sağ yukarıdaki büyük kale eskiden bizim taco ve burrito merkezimizdi. İskeletler elimizden aldı!'],[NM[me],'O kaleyi birlikte geri alacağız. İşgal planı başlasın: önce orduyu büyütelim!'],['Gustavo','Ama bu gece Ölüler Günü! Yendiğiniz iskeletler geri dönecek. Boş arsalara kule ve kışla kurun, köyü birlikte savunalım!']].forEach(([w,x],i)=>setTimeout(()=>phase==2&&met&&say(w,x),5500*(i+1)))})}}
 else if(st2=='olu'){wt-=dt;if(wt<=0){for(const u of U)if(u.team&&!u.b)u.wave=1;deadDay()}}}
// son patron: Ölüm Valisi. Yalnız Aile Bağı kalkanını kırınca yaralanır, her seferinde canının en çok üçte biri gider
let sonA=0;
function lastBoss(dt){if(yariA)return;const v=boss;if(v&&v.son&&!v.hold&&v.hp>0&&(v.dv=(v.dv==null?4:v.dv)-dt)<=0){const L=ally(v.x,v.z,8);v.dv=L.length?6:.5;if(L.length){v.ani=.3;for(const a of L)hurt(a,a.key?90:55,v);ring(v.x,v.z,8,0xc02bff,.9);dust(v.x,v.z,3,16);shake(v.x,v.z,.35);sfx("guc",v.x,v.z,.6)}}if(field==2&&boss&&boss.son&&(sonA-=dt)<=0){sonA=9;if(U.filter(u=>u.team).length<30){squad(1,R()<.6?'spear':'archer',boss.x+R()*8-4,boss.z+5,6,{wave:1,gx:KX+R()*8-4,gz:-230});burst(boss.x,boss.z+4,0xc02bff,10,1)}}}
function breakShield(e){const v=boss;if(!v||!v.son||v.hp<=0)return;if(dist(v,e)>22)return say('Ölüm Valisi','Oradan bana ulaşamazsınız! (Aile Bağı\'nı onun yanında kullanın)');if(v.hold)fight(false);v.acik=11;v.taban=Math.max(0,v.hp-v.max*.34);ring(v.x,v.z,8,0xffd05a,1.2);bolt(v.x,v.z);banner('Kalkan kırıldı, saldırın!',2.5)}
let tq=0;
function fight(siege){if(field!=1)return;field=2;for(const u of U)if(u.team){u.hold=0;u.wave=1;u.gx=KX+R()*8-4;u.gz=-230;u.th=R()*.4}
 if(siege){banner('Kuşatma!');say('Haberci','Beklemekten vazgeçtiler, şehre saldırıyorlar!')}else{banner('Meydan savaşı!');for(const u of U)if(!u.team&&!u.b)u.buff=30;say('Yağmur','Saldırı bizden! Ordumuz 30 saniye coşkulu.')}snd(80,1.6,.16,'sawtooth',50)}
function save(act){if(dayan)return;const a={};for(const u of army())if(u!=gus)a[u.type]=(a[u.type]||0)+1;try{localStorage.setItem('dekadas-kayit',JSON.stringify({act,me,diff,petals:Math.floor(petals),a,time,stat,pz:PL.flatMap((p,i)=>p.b&&p.b.type=='pazar'&&p.b.hp>0?[[i,p.b.lv]]:[]),ag:gucSay(),cg:castle&&!castle.team&&castle.gl?1:0,hs:svAl()}))}catch(e){}}
const saved=()=>{try{const s=JSON.parse(localStorage.getItem('dekadas-kayit'));return s&&(s.act>=2&&s.act<=7)?s:null}catch(e){return null}};
function village(guard){SP.push({x:-52+VX,z:-144,b:building('evi',-52+VX,-144,1,null,{nt:1,r:3.2}),ok:()=>met});SP.push({x:-30+VX,z:-146,b:building('koy',-30+VX,-146,1,null,{nt:1}),ok:()=>met});if(guard)for(const [t,x,z,n] of [['spear',2,-128,5],['spear',-22,-140,5],['cav',-32,-137,3],['archer',-20,-147,4]])squad(1,t,x+VX,z,n)}
// kuşatma: önce surlar yıkılır, sonra içeride kalan iskeletler temizlenir. Surlar ayaktayken kaleden takviye çıkar
let sieT=0,sieN=0;
function castleFall(){const c=castle;c.team=0;c.nt=1;c.max=c.hp=6500*(2-diff*.8);for(const u of U)if(u.ord==c||u.tg==c)u.ord=u.tg=null;for(let i=-1;i<2;i++)setTimeout(()=>boom(KX+i*6,-223,1.8,3),(i+1)*260);for(let i=-2;i<3;i++)burst(KX+i*2.6,-223,0xc97b4b,12,2);ring(KX,-226,13,0xffd05a,1.3);sfx('yikil',null,0,.85);banner('Surlar düştü!',2.5);boss=unit(1,'vali',KX,-220,{wave:1,gx:KX,gz:-213,m:valiM,lord:1,agir:1,a:0,r:1.9});boss.dmg*=1.5;boss.hp=boss.max=45000*diff;sonA=5;valiSize(2.5);valiM.visible=true;ring(KX,-220,9,0xc02bff,1.4);for(const x of [-9,-3,3,9])squad(1,x*x>9?'cav':'spear',KX+x,-217,6,{wave:1,gx:KX+x,gz:-209});setTimeout(()=>{if(boss&&boss.lord&&!over){banner('Ölüm Valisi avluda!',3);say('Ölüm Valisi','Surlarımı yıktınız, ama bu kaleyi benden kimse alamaz!');snd(70,1.6,.15,'sawtooth',45)}},1800)}
// büyük kalenin efendisi: surlar yıkılınca Ölüm Valisi avluya iner; o ölünce kale bizim olur
let kalT=0;
function lord(dt){const v=boss;if(!v||!v.lord||v.hp<=0||(sonA-=dt)>0)return;const L=ally(v.x,v.z,8);if(!L.length){sonA=1;return}sonA=8;v.ani=.3;for(const a of L)hurt(a,a.key?90:45,v);ring(v.x,v.z,8,0xc02bff,.9);dust(v.x,v.z,3,16);shake(v.x,v.z,.35);sfx('guc',v.x,v.z,.6);if(U.filter(u=>u.team&&!u.b).length<90)for(const s of [-1,1]){squad(1,s<0?'spear':'archer',v.x+s*5,v.z-3,6,{wave:1,gx:v.x,gz:v.z+5});burst(v.x+s*5,v.z-3,0x9dffb0,6,1)}}
function lordDown(t){boss=null;bossDone=true;kalT=2.6;valiM.visible=false;for(let i=0;i<4;i++)ring(t.x,t.z,8+i*5,[0xc02bff,0xffd05a,0xffffff,0xff9a1c][i],1.5);burst(t.x,t.z,0x9a4bff,45,2);chord(392,523,659,784,1047);for(const f of U.slice())if(f.team&&f!=t&&f.hp>0)hurt(f,1e6);banner('Ölüm Valisi devrildi!',3);say('Ölüm Valisi','Ölümü öldüremezsiniz... Geri döneceğim!')}
function sorties(dt){if(!castle.team||sieN>9||!ally(KX,-226,34).length||(sieT-=dt)>0)return;sieT=8;const t=['spear','archer','spear','cav'][sieN++%4];const id=squad(1,t,KX,-218,6,{gx:KX+R()*8-4,gz:-211});for(const u of U)if(u.sq==id)u.hp=u.max*=1.2;burst(KX,-220,0x9dffb0,6,1)}
function act4(ek){sieT=4;sieN=0;save(4);phase=4;nightT=0;keep.nt=1;{const k=koyB();k.nt=1;k.hp=k.max}if(!gus)gusSpawn(-26+VX,-139);[[-39,-139],[-39,-134],[-34,-130],[-45,-137]].forEach(([x,z],i)=>evden('koylu',x+VX,z,6,(ek?CIK:0)+i*1.6));petals+=250;boss=null;for(const u of U)if(!u.team&&!u.b&&u.hp>0)u.hp=u.max;
 castle=building('castle',KX,-230,90000*diff,null,{team:1});hoist(castle.m,1);SP.push({x:KX,z:-230,b:castle,ok:()=>phase>4});
 [...[-20,-12,-4,4,12,20].map(x=>['spear',x,-194]),['cav',-28,-196],['cav',28,-196],...[-16,-8,0,8,16].map(x=>['archer',x,-199]),...[-22,-15,0,15,22].map(x=>['spear',x,-204]),...[-18,-6,6,18].map(x=>['archer',x,-209]),['cav',-26,-208],['cav',26,-208],['spear',-15,-214],['spear',15,-214],['archer',-23,-215],['archer',23,-215],['cav',-31,-202],['cav',31,-202]].forEach(([t,x,z],i)=>{if(diff>=1||i%3)squad(1,t,x+KX,z,6)});
 bossDone=false;valiSize(2.5);valiM.visible=true;valiM.position.set(KX,9.2,-225.7);valiM.rotation.set(0,0,0);
 building('tower',KX-10,-204,750,null,{team:1});building('tower',KX+10,-204,750,null,{team:1});
 banner('Köy kurtuldu!');const soz=()=>{say('Gustavo','Köyümü kurtardınız! Ben ve ordum artık sizinleyiz. Sağ yukarıdaki büyük kaleyi birlikte kuşatalım!');setTimeout(()=>phase==4&&!over&&say(NM[me],'Yolun sonundaki kale bir zamanlar taco ve burrito merkeziydi. Onu geri alıyoruz, ileri!'),6000);setTimeout(()=>phase==4&&!over&&!bossDone&&castle.team&&say('Ölüm Valisi','Kalemin terasından sizi izliyorum. Gelin de ordumla tanışın!'),11500)};ek?sahne(2,soz):soz()}
function act5(){save(5);phase=5;boss=null;valiM.visible=false;for(const s of [-1,1])for(let i=0;i<3;i++){ring(KX+s*7,-224,3+i*3,s<0?0xffffff:0xffd05a,1.2);burst(KX+s*7,-223,[0xe23b2e,0xffffff,0x2f9e5b][i],10,2.5)}castle.nt=0;castle.hp=castle.max;hoist(castle.m);petals+=350;food=60;fin=300;if(!gus)gusSpawn(KX-8,-204);bdk=building('bdk',KX+27,-219.5,1,null,{nt:1,staff:0});SP.push({x:KX+27,z:-219.5,b:bdk,ok:()=>true});level(1.15);
 squad(0,'turk',KX-4,-204);squad(0,'turkok',KX+4,-204);squad(0,'asci',KX+20,-204,2);for(const u of U)if(u.type=='asci'){u.gx=KX+27;u.gz=-214.5;u.force=true;u.set=0}for(const u of U)if(!u.team&&!u.b)u.hp=u.max;banner('Büyük kale bizim!');chord(392,494,587,784,988);
 [['Gustavo','Kalemizi geri aldık, amigos! Şimdi mutfağı açma zamanı.'],['Aşçı','Burritos de Kadas açıldı! İlk aşçılar mutfağa giriyor. Kaleden yeni aşçı yetiştirip restorana yollayın, altın ve yemek kazanın.'],['Haberci','Ölüm Valisi yeniden dirildi! Daha büyük bir orduyla yola çıktı, 5 dakikaya burada! Kalenin önündeki "+" yerlerine okçu kuleleri dikin.'],[NM[me],'Orduyu yeniden güçlendirelim. Bu son savaş: kale düşerse her şeyi kaybederiz!']].forEach(([w,x],i)=>setTimeout(()=>{if(phase!=5||over)return;say(w,x);if(i==1){banner('Burritos de Kadas açıldı!',3.5);for(let q=0;q<4;q++){ring(KX+27,-216,5+q*3,[0xff6f5e,0xffd05a,0x17b5ae,0xffffff][q],1.3);burst(KX+21+q*4,-214,[0xff5c9d,0xffd05a,0x17b5ae,0xff7a1c][q],14,2.5)}chord(523,659,784,1047)}},i*5200+(i?0:200)))}
function act6(){phase=6;nightT=1;field=1;holdT=60;bossDone=false;boss=null;qt=1.5;queue=[];const n=diff<1?240:diff>1?336:300;for(const u of U)if(u.team&&!u.b){u.gx=KX;u.gz=-230;u.wave=1}
 for(let i=0;i<n;i++){const r=i/24|0;queue.push({t:r<3?(Math.abs(i%24-11.5)>8?'cav':'spear'):r<6?'archer':r<9?'spear':i%2?'cav':'archer',x:KX+(i%24-11.5)*2.05,z:-179+r*1.65})}for(let i=0,m=diff<1?3:diff>1?6:4;i<m;i++)queue.push({t:'trol',x:KX+(i-(m-1)/2)*11,z:-184.5});queue.push({t:'vali',x:KX,z:-182.5});{const g={};for(const u of U)if(!u.team&&!u.b&&u.hp>0&&u.gz>-195&&u.gz<-146&&Math.abs(u.gx-KX)<36){u.force=true;u.tg=u.ord=null;if(u.key){u.gz=-192.5;u.fa=0}else(g[u.sq]=g[u.sq]||[]).push(u)}Object.values(g).sort((a,b)=>RK[a[0].type]-RK[b[0].type]).forEach((a,i)=>{i<10?form(a,KX+[0,-10.75,10.75,-21.25,21.25][i%5],-195-(i/5|0)*4.8,0):form(a,KX+((i-10)%6-2.5)*6.2,-205-((i-10)/6|0)*4.8,0);spot(a)})}
 cm.x=KX;cm.z=-182;cm.d=52;banner('Ölüm Valisi geldi',4);snd(60,2.2,.18,'sawtooth',38);say('Ölüm Valisi','Kaleniz benim olacak! Ya meydana çıkın ya da surlarınızla birlikte düşün!');setTimeout(()=>phase==6&&!over&&say('Yağmur','Kalkanı durdukça onu çok az yaralıyoruz. Dördümüz yan yana gelip Aile Bağı\'nı kullanmalıyız! Yerdeki mor işaretlerden kaçın.'),6000)}
function resume(){const s=saved();if(!s)return;resume0();svKoy(s.hs);const g=s.ag||{};for(const k in g)army().filter(a=>a.type==k).slice(0,g[k]).forEach(gucAsker);if(s.cg&&castle&&!castle.team){castle.gl=1;castle.max*=1.5;castle.hp=castle.max}
 const t=saved();if(t){t.ag=gucSay();t.cg=s.cg;t.hs=s.hs;try{localStorage.setItem('dekadas-kayit',JSON.stringify(t))}catch(e){}}}
function resume0(){const s=saved();if(!s)return;diff=s.diff;me=s.me||'efe';start();unseen(255,s.act>4?-999:s.act==2?WZ:-160);for(const u of U)if(u.b&&(u!=gate||s.act>2))scene.remove(u.m);if(s.act>2)gate=null;cave=null;U=U.filter(u=>u.key||u==gate);rub[0].visible=rub[1].visible=true;kills=[];HK.forEach(here);joined=true;for(const [i,lv] of s.pz||[]){const p=PL[i];if(!p||p.b)continue;p.b=building('pazar',p.x,p.z,700+250*(lv-1),p,{lv});if(lv>1){scene.remove(p.b.m);p.b.m=pazarM(lv);p.b.m.position.set(p.x,0,p.z);scene.add(p.b.m)}}
 if(s.act==2){time=s.time;stat=s.stat;petals=s.petals;stg=3;HK.forEach((k,i)=>{const u=hero[k];u.x=u.gx=[-1.5,-3.5,1.5,3.5][i];u.z=u.gz=9});let i=0;for(const k in s.a)for(let n=s.a[k];n>0;n-=6,i++)squad(0,k,-12+(i%5)*6,14+(i/5|0)*5,Math.min(6,n));for(let i=0;i<45;i++)kills.push(TY[i%3]);settle();return look(me)}
 phase=3;met=true;village(false);dominate();keep=building('keep',0,0,3500);level(1.3);if(s.act>3)level(1.15);time=s.time;stat=s.stat;petals=s.petals;const y=s.act>4?-202:-142,ox=s.act>4?KX:-28+VX;
 HK.forEach((k,i)=>{const u=hero[k];u.x=u.gx=ox+[-1.5,-3.5,1.5,3.5][i];u.z=u.gz=y});if(s.act==3){phase=2;st2='olu';wt=110;gusSpawn(-26+VX,-139)}else act4();if(s.act>4){castle.team=0;castle.nt=1;castle.max=castle.hp=6500*(2-diff*.8);for(const u of U)if(u.team){if(u.b)scene.remove(u.m)}U=U.filter(u=>!u.team);if(gus){gus.x=gus.gx=KX-6;gus.z=gus.gz=y-2}petals=s.petals}
 let i=0;for(const k in s.a)for(let n=s.a[k];n>0;n-=6,i++)squad(0,k,ox-12+(i%5)*6,y+5+(i/5|0)*5,Math.min(6,n));if(s.act>4){act5();if(s.act>5){bdk.staff=6;petals=s.petals;act7(s.act>6);if(s.act>6){petals=s.petals;act8(1)}}}else save(s.act);look(me)}
let total=0;
const koyB=()=>U.find(u=>u.type=='koy');
function deadDay(){phase=3;dansHazir();nightT=1;keep.nt=1;{const k=koyB();k.nt=0;k.hp=k.max=4500*(2-diff*.8)}const qn=diff<1?170:diff>1?300:240;queue=Array(qn).fill('iskelet');total=queue.length;qt=4;for(const u of U)if(u.team)u.wave=1,u.gx=-30+VX,u.gz=-146;for(const k in cds)cds[k]=0;level(1.15);banner('Ölüler Günü',4);say('Sofie','Hav! Eli kılıçlı '+total+' iskelet köye geliyor. Yetenekler dört kat hızlı doluyor!');chord(294,349,440,587)}
// zafer şöleni: Meksikalılar ve Türkler aynı sofrada burrito yer
// ---------- son zafer kutlaması: büyük kalenin ve iki restoranın çevresinde ayakta. Silahlar bırakılır, bir elde burrito öbüründe içecek, halkalar döner, şapkalar havaya uçar
const burM=()=>mesh([[C(.056,.05,.13,10),'#dfe5e8',0,-.03,0],[C(.052,.054,.17,10),'#f0d3a0',0,-.17,0],[C(.043,.043,.02,8),'#5f9f3a',0,-.26,0],[S(.022,5),'#e23b2e',.015,-.265,.012],[S(.02,5),'#fff6e0',-.018,-.265,-.01]]),
 icM=c=>mesh([[C(.044,.066,.18,10),c,0,-.12,0],[C(.071,.071,.018,10),'#ffffff',0,-.215,0],[C(.009,.009,.15,5),'#ffffff',.025,-.28,0,0,0,.2]]);
// s: adım açısı, ye: burritodan ısırma
function dansPoz(K,s,ye){const a=Math.sin(s),p=Math.max(0,a),n=Math.max(0,-a);K[1].rotation.x=-.05;K[2].rotation.y=a*.22;K[2].rotation.z=a*.07;K[5].rotation.set(ye?.12:-.12,-a*.15,-a*.1);
 if(ye){K[13].rotation.set(-.62+a*.04,0,.12);K[14].rotation.x=-2.2-a*.05}else{K[13].rotation.set(-2.65+a*.28,0,.12);K[14].rotation.x=-.35}
 K[9].rotation.set(-2.65-a*.28,0,-.12);K[10].rotation.x=-.35;K[20].rotation.x=-.6*p;K[21].rotation.x=1.05*p;K[16].rotation.x=-.6*n;K[17].rotation.x=1.05*n}
// şapka: d eşiği üstündeki üçgenler ayrı ekleme bağlanır. r satırı: 0-31 dans, 32-63 şapka havada, 64-80 burrito yeme
const SPK={turk:[1.53,0,0],spear:[1.5,0,0],turkok:[1.58,0,0],yenice:[1.5,0,0],koylu:[1.5,.06,0],asci:[1.5,0,0]},DMD={turk:['turk',2.85,1.35],spear:['mizrak',3,1.4],turkok:['okcu',2.75,1.35],yenice:['yenice',3,1.35],koylu:['koylu',2.8,1.3],asci:['asci',2.85,1.25]},ICR={koylu:'#ff5c9d',turk:'#ff7a1c',spear:'#e8397d',turkok:'#17b5ae',yenice:'#ffd05a',asci:'#7fbf3a'},DNS={};
function dansci(t){if(DNS[t])return DNS[t];const [ad,boy,renk]=DMD[t],[y0,on,arka]=SPK[t],sus=K=>{K[15].add(grup(burM()));K[11].add(grup(icM(ICR[t])));const h=wp(K[5]);K.sap=don(K[5],new T.Group(),0,y0+.08-h.y,-h.z);const sac=mesh([[S(.1,12),'#241610',0,y0-.045-h.y,-.02-h.z]]);K[5].add(sac);K.sap.add(mesh([t=='koylu'?[C(.135,.14,.025,14),'#b98d42',0,-.035,0]:[C(.085,.09,.02,12),'#8d8577',0,-.02,0]]))},
 o={kalkan:0,sap:(x,y,z)=>t=='koylu'&&hyp(x,z+.02)>.15||y>y0+(z>0?on:arka)*Math.min(1,Math.abs(z)/.1),dans(K,r){const u=r>31&&r<64,q=u?(r-32)/31:0;dansPoz(K,r<32?r/32*2*PI:u?(r-32)/32*4*PI:(r-64)/17*2*PI,r>63);if(!K.sapY)K.sapY=K.sap.position.y;K.sap.position.y=K.sapY+q*(1-q)*7.6;K.sap.rotation.x=q*4*PI}};
 const M=kalabalik(MDL[ad],boy,renk,o,sus,200)[0];return DNS[t]=M}
let partG=null;
// kutlama askerleri zafer anında birer birer hazırlanır, oyunun açılışını uzatmaz
function dansHazir(){Object.keys(DMD).forEach((t,i)=>setTimeout(()=>phase>2&&dansci(t),60+i*230))}
// kutlama yerleri: ortadaki halkalar, iki restoranın ve kalenin çevresi [x, z, yarıçap, kişi, yön]; masalar restoranların dış yanında
const PX=0,PZ2=-205,HALKA=[[0,PZ2,4.9,14,1],[0,PZ2,6.9,20,-1],[25,-208.5,4.2,14,1],[25,-208.5,6.2,20,-1],[-24,-212,6.2,17,-1],[-24,-212,8,22,1],[0,-230,13.2,40,1]],MASA=[[38.5,-209.5],[38.5,-203.5],[-38.5,-209.5],[-38.5,-203.5]];
function masalar(){const o=[];MASA.forEach(([x,z],r)=>{o.push([B(7.6,.16,1.5),'#8a5a32',x,1.12,z],[B(7.8,.05,.8),r%2?'#17a08e':'#ff6f5e',x,1.22,z]);for(const s of [-1,1])for(const a of [-3.2,3.2])o.push([B(.2,1.1,.2),'#6b4022',x+a,.55,z+s*.5]);for(let i=0;i<8;i++){const a=x-3.2+i*.92,q=z+(i%2?.36:-.36);o.push([C(.34,.34,.05,12),'#fff6e6',a,1.26,q],[C(.12,.12,.52,9),'#f0d3a0',a,1.4,q,0,.5,PI/2],[C(.13,.13,.26,9),'#d3dade',a-.12,1.4,q+.07,0,.5,PI/2])}});const m=mesh(o);m.position.x=KX;return m}
// koy: ilk kutlama, köy Ölüler Günü'nden kurtulunca köy meydanında; ordu saklanır, bitince oyun sürer
function koyZafer(){save(4);parti(1)}
function parti(koy){const X=koy?VX-30:KX+PX,Z=koy?-144:PZ2,HL=koy?[[X-KX,Z,7.6,22,-1],[X-KX,Z,10.4,32,1]]:HALKA,MS=koy?[]:MASA,K=[];for(const q of U)if(!q.team&&!q.b&&!q.key&&q.hp>0&&q!=gus)K.push(({cav:'turk',archer:'turkok',yenicek:'yenice'})[q.type]||q.type);while(K.length<(koy?54:100))K.push(K.length%5==4?'asci':'koylu');/* az asker kaldıysa köylüler de katılır */
 K.sort(()=>R()-.5);const L=[],say0={},YR=[...HL.map(h=>h[3]),...MS.map(()=>7)],top=YR.reduce((a,b)=>a+b),kac=YR.map(m=>Math.floor(m*Math.min(1,K.length/top)));for(let i=0,f=Math.min(K.length,top)-kac.reduce((a,b)=>a+b);f>0;i++)if(kac[i%kac.length]<YR[i%kac.length]){kac[i%kac.length]++;f--}
 let n=0;const ekle=o=>{const t=DMD[K[n]]?K[n]:'koylu';n++;L.push({t,i:say0[t]=(say0[t]??-1)+1,f:R()*.3,h:R()*4|0,...o})};
 HL.forEach(([x,z,r,,d],q)=>{for(let i=0;i<kac[q];i++)ekle({x:KX+x,z,r,a:i/kac[q]*PI*2,d})});MS.forEach(([x,z],q)=>{const m=kac[HL.length+q];for(let i=0;i<m;i++){const s=i%2?1:-1;ekle({x:KX+x-2.9+i*.97,z:z+s*1.45,r:0,a:s>0?PI:0,d:0})}});
 for(const t in say0)dansci(t);let G=null,b2=null,gz=[];if(koy){gz=U.filter(q=>q.b&&!q.team&&q.type!='koy'&&(hyp(q.x-X,q.z-Z)<12.2||q.z>Z+6&&q.z<Z+26&&Math.abs(q.x-X)<10)).map(q=>q.m);gz.push(tezG);for(const m of gz)m.visible=false}else{G=masalar();scene.add(G);b2=building('bdk',KX-24,-212,1,null,{nt:1,staff:8});b2.m.scale.setScalar(.001);U=U.filter(q=>q.b||q.key||q==gus)}const kon=['efe','yagmur','gustavo','dobbie','sofie'].map(k=>hero[k]).filter(q=>q).map(q=>[q,q.x,q.z,q.a]);
 dead.length=0;const kah=[];
 for(const [k,x,z] of koy?[['efe',-2.1,2.7],['yagmur',2.1,2.7],['gustavo',0,3.4],['dobbie',5,0],['sofie',-5,0]]:[['efe',-2,0],['yagmur',2,0],['gustavo',0,.9],['dobbie',3,0],['sofie',-3,0]]){const q=hero[k],g=hsh[k];if(!q)continue;q.hp=q.max;q.x=X+x;q.z=Z+z;q.a=0;q.mv=q.ani=q.spin=q.hit=0;q.tg=null;g.visible=true;g.rotation.x=0;if(OWN[k])continue;
  const B=g.children[0].skeleton.bones,sil=[15,10,11].flatMap(i=>B[i].children.filter(c=>!c.isBone&&c.visible));for(const c of sil)c.visible=false;const e=grup(burM()),d=grup(icM(k=='efe'?'#ff7a1c':'#ffd05a'));B[15].add(e);B[11].add(d);let h=null;
  if(k!='gustavo'){h=mesh([[C(.25,.27,.03,18),'#e0b352',0,0,0],[C(.06,.115,.14,12),'#e0b352',0,.075,0],[C(.118,.121,.032,12),k=='efe'?'#c5202c':'#17a08e',0,.03,0]]);h.scale.setScalar(1.15);h.position.set(0,.2,-.01);B[5].add(h)}kah.push({k,g,B,sil,e,d,h,b0:B.map(b=>b.rotation.clone())})}
 partG={L,say0,G,b2,gz,kon,koy,HL,kah,t:0,b:0,X,Z,as:0};sel.clear();marks();closeP();boss=null;hatT=palaT=null;valiM.visible=false;nightT=night=0;$('hud').classList.add('parti');$('hud').classList.toggle('koy',!!koy);if(koy){Object.assign(cm,{x:X,z:Z+1.5,d:30,yaw:0});reveal(X,Z,34);banner('Köy bizim! Herkese burrito!',5)}else{Object.assign(cm,{x:KX-24,z:-208,d:25,yaw:.45});reveal(KX,-216,56)}chord(392,494,587,784,988)}
function partiBit(){const p=partG;partG=null;if(p.G){scene.remove(p.G);p.G.geometry.dispose()}for(const m of p.gz)m.visible=true;if(p.koy)for(const [q,x,z,a] of p.kon){q.x=q.gx=x;q.z=q.gz=z;q.a=a}for(const t in DNS)DNS[t].count=0;for(const e of p.kah){for(const c of e.sil)c.visible=true;e.e.parent.remove(e.e);e.d.parent.remove(e.d);if(e.h)e.h.parent.remove(e.h);e.B.forEach((b,i)=>b.rotation.copy(e.b0[i]));if(e.k=='gustavo')gusM.userData.sap.visible=true}hatM.visible=false;$('hud').classList.remove('parti','koy')}
function partiGec(){if(sahG)return sahG.t>.6?sahBit():0;if(partG&&partG.koy&&partG.t>.6)partG.t=99}
const DT0=2*PI/6.5;
// önce ikinci restoran açılır, sonra kahramanlar, sonra bütün kale görünür
function partiTik(dt){const p=partG;if(p.koy?phase!=3||over:!over||phase<1)return partiBit();const t=p.t+=dt;if(p.koy&&t>12){partiBit();return act4(1)}if(sel.size){sel.clear();marks()}
 if(p.koy){cm.x=p.X;cm.z=p.Z+1.5;cm.d=30;cm.yaw=Math.sin(t*.25)*.35}else{{const q=cl((t-.7)/.9,0,1),b=1+2.7*Math.pow(q-1,3)+1.7*Math.pow(q-1,2);p.b2.m.scale.setScalar(Math.max(.001,b));if(p.as==0&&t>.7){p.as=1;banner('İkinci Burritos de Kadas açıldı!',2.6);for(let i=0;i<4;i++){ring(KX-24,-209,5+i*3,[0xff6f5e,0xffd05a,0x17b5ae,0xffffff][i],1.3);burst(KX-30+i*4,-207,[0xff5c9d,0xffd05a,0x17b5ae,0xff7a1c][i],14,2.5)}chord(523,659,784,1047)}if(p.as==1&&t>4.2){p.as=2;banner('Zafer! Herkese burrito!',4.5);chord(392,494,587,784,988)}}
 {const h=t<4?[KX-24,-208,25,.45]:t<9.5?[KX,-203.5,20,Math.sin(t*.4)*.3]:[KX,-213,60,Math.sin((t-9.5)*.2)*.3],v=Math.min(1,dt*(t<4?9:1.7));cm.x+=(h[0]-cm.x)*v;cm.z+=(h[1]-cm.z)*v;cm.d+=(h[2]-cm.d)*v;cm.yaw+=(h[3]-cm.yaw)*v}}
 for(const e of p.L){const n=t/DT0+e.f,c=Math.floor(n),f=n-c,M=DNS[e.t],k=c<2?0:((c>>1)+e.h)%(e.r?4:3),a=e.a+(e.r?e.d*t*1.35/e.r:0),r=k==0?32+Math.min(31,((c&1)+f)*16|0):k==2||!e.r?64+(f*17|0):f*32|0;dum.position.set(e.x+Math.sin(a)*e.r,Math.abs(Math.sin(f*2*PI))*(e.r?.32:.06),e.z+Math.cos(a)*e.r);dum.rotation.set(0,a+e.d*PI*(e.r>13?.3:.1),0);dum.scale.setScalar(1);dum.updateMatrix();M.setMatrixAt(e.i,dum.matrix);satir([M],e.i,r)}
 for(const k in p.say0){const M=DNS[k];M.count=p.say0[k]+1;M.instanceMatrix.needsUpdate=true}
 p.kah.forEach((e,i)=>{const n=t/DT0+i*.12,c=Math.floor(n),f=n-c,g=e.g;for(const b of e.B)b.rotation.set(0,0,0);dansPoz(e.B,f*2*PI,0);g.position.y=Math.abs(Math.sin(f*2*PI))*.32;g.rotation.y=Math.sin(t*1.3+i)*.5;const k=c<2?0:((c>>1)+i+1)%3,q=k?0:((c&1)+f)/2,u=4*q*(1-q);
  if(e.h){e.h.position.y=.2+u*1.9;e.h.rotation.x=q*4*PI}else{gusM.userData.sap.visible=!q;if(hatM.visible=q>0){hatM.position.set(g.position.x,g.position.y+3+u*3.4,g.position.z);hatM.rotation.set(.12,q*4*PI,0)}}});
 ['dobbie','sofie'].forEach((k,i)=>{const u=hero[k],g=hsh[k];if(!u)return;const a=t*1.1+i*PI,s=t*13+i;u.x=p.X+Math.sin(a)*(p.koy?5.1:3.5);u.z=p.Z+Math.cos(a)*(p.koy?5.1:3.5);u.a=a+PI/2;g.position.set(u.x,Math.abs(Math.sin(s*.5))*.35,u.z);g.rotation.y=u.a;const L=g.userData.L,q=Math.sin(s)*.7;L[0].rotation.x=q;L[1].rotation.x=-q;L[2].rotation.x=-q;L[3].rotation.x=q;g.userData.rig(s,1,0)});
 if((p.b-=dt)<=0){p.b=.35;const h=p.HL[R()*p.HL.length|0],a=R()*6.3,r=h[2]*(.6+R()*.6);burst(KX+h[0]+Math.sin(a)*r,h[1]+Math.cos(a)*r,[0xff5c9d,0xffd05a,0x17b5ae,0xff7a1c][R()*4|0],9,3)}}
function partiAd(){if(cm.d>34)return;ox.textAlign='center';ox.font='800 13px Nunito,sans-serif';ox.lineWidth=4;ox.strokeStyle='#33113d';ox.fillStyle='#fff';for(const k of [...HK,'gustavo']){const h=hero[k];if(!h)continue;const [x,y,z]=scr(h.x,-.35,h.z);if(z<1){ox.strokeText(NM[k],x,y);ox.fillText(NM[k],x,y)}}}let feastG=null;
function feast(){const FX0=KX+42,FZ=-208,o=[];for(let r=0;r<3;r++){const z=FZ+(r-1)*6;o.push([B(16,.2,1.9),'#8a5a32',FX0,1.15,z],[B(16.2,.05,1),r%2?'#17a08e':'#ff6f5e',FX0,1.28,z]);for(const s of [-1,1])for(const x of [-7,0,7])o.push([B(.25,1.1,.25),'#6b4022',FX0+x,.55,z+s*.6]);for(let i=0;i<15;i++){const x=FX0-7.2+i*1.03,q=z+(i%2?.42:-.42);o.push([C(.42,.42,.06,12),'#fff6e6',x,1.33,q],[C(.17,.17,.72,9),'#f0d3a0',x,1.52,q,0,.5,PI/2],[C(.185,.185,.36,9),'#d3dade',x-.17,1.52,q+.09,0,.5,PI/2])}}
 for(let i=0;i<4;i++){const x=FX0+(i%2?-9.5:9.5),z=FZ+(i<2?-9:9);o.push([C(.12,.15,5,6),'#7a4a26',x,2.5,z],[S(.28,8),'#ffd05a',x,5.1,z])}feastG=mesh(o);scene.add(feastG);
 let m=U.filter(u=>!u.team&&!u.b&&!u.key&&u.hp>0&&u.type!='cav'&&u!=gus&&!u.nob);const mx=m.filter(u=>u.type=='koylu'||u.type=='asci'),tr=m.filter(u=>!mx.includes(u)),S0=[];while(mx.length||tr.length){if(mx.length)S0.push(mx.pop());if(tr.length)S0.push(tr.pop())}
 S0.forEach((u,i)=>{if(i>=48){u.hp=0;return}const r=i%6,s=r%2?1:-1;u.x=FX0-7+(i/6|0)*2;u.z=FZ+((r>>1)-1)*6+s*1.75;u.a=s>0?PI:0;u.mv=u.ani=0;u.tg=null});U=U.filter(u=>u.hp>0||u.key);
 for(const u of U)if(u.type=='cav'&&!u.team)u.hp=0;[...HK.map(k=>hero[k]),gus].forEach((u,i)=>{if(!u)return;u.hp=Math.max(1,u.hp);if(u.key)hsh[u.key].visible=true;u.x=FX0-5+i*2.5;u.z=FZ+11;u.a=0;u.mv=u.ani=0;u.tg=null});
 sel.clear();marks();boss=null;nightT=night=0;cm.x=FX0-3;cm.z=FZ+2;cm.d=34;cm.yaw=0;reveal(FX0,FZ,26);banner('Zafer! Herkese burrito!',6);let n=0;const h=setInterval(()=>{if(++n>14||!over)return clearInterval(h);burst(FX0-10+R()*20,FZ-8+R()*18,[0xff5c9d,0xffd05a,0x17b5ae,0xff7a1c][n%4],10,3)},450)}
function finish(w){if(over)return;if(dayan)return dayanBit();over=true;if(w&&phase>5)dansHazir();if(w)setTimeout(()=>over&&phase>5&&parti(),1600);setTimeout(()=>{if(!over)return;$('hud').hidden=true;$('end').hidden=false;$('endT').textContent=w?'Zafer!':phase==3?'Köy düştü':kent&&kent.hp<=0?'Kent düştü':'Kale düştü';$('endP').textContent=(w&&phase>8?'Lucifer yenildi, Cehennemin Kapısı kapandı, '+(kd?'Eski Kent Merkezi düşse de büyük kale dayandı.':'büyük kale ve Eski Kent Merkezi son Ölüler Günü\'nden sağ çıktı.')+' At arabaları malzeme taşıyor, Burritos de Kadas bütün Şehitler diyarını doyuruyor! ':!w&&phase>8?'Son Ölüler Günü\'nde önce kent, sonra büyük kale düştü. Kayıttan devam edip orduyu kentte topla, kente ve kaleye kule dik. ':w?'Ölüm Valisi yenildi, büyük kale bizim. Meksikalılar ve Türkler büyük kalenin çevresinde ve iki Burritos de Kadas\'ta hep birlikte kutluyor! ':phase>3?'Ölüm Valisi büyük kaleyi ele geçirdi. Kayıttan devam edip daha çok aşçı, okçu kulesi ve askerle yeniden dene. ':phase==3?'Köy meydanı Ölüler Günü\'nde düştü. Kayıttan devam edip köye daha çok kule ve kışla kur. ':'İskeletler kaleyi aldı. Kuleleri ve şifa sunağını erken kurmak işe yarar. ')+Math.floor(time/60)+' dakikada '+stat.k+' iskelet yendiniz, '+stat.l+' asker kaybettiniz.';if(w)chord(523,659,784,1047,1319)},w?phase>5?20000:9500:1500)}
function clear(){if(partG)partiBit();kentSil();srb=null;if(feastG){scene.remove(feastG);feastG=null}for(const u of U)if(u.b&&u.type!='keep')scene.remove(u.m);for(const a of arrows)scene.remove(a.m);U=[];arrows=[];SP.length=0;food=field=0;met=joined=false;st2='';stg=0;caveS=0;caveT=0;bdk=castle=boss=cave=gate=null;flags=SABIT.slice();kaleV=0;bayCek(keepM.userData.bay,0);for(const s of SH)bayCek(s.b,0);dead.length=0;eOn=eOk.count=0;eW.length=0;bizden=north=false;NB=[];sahBit();yolT={};sqY={};sqN={};gusA=[];gus=hatT=palaT=null;delete hero.gustavo;melekM.visible=false;if(domG){scene.remove(domG);domG=null}valiM.visible=false;valiSize(2)}
function start(){dayan=dayanIst;dayanIst=0;$('grup').hidden=true;clear();unseen(0);arrows=[];zones.length=0;kills=[];queue=[];sel.clear();for(const p of PL)p.b=null;for(const s of SH){s.f.parent.visible=true;s.own=-1;s.p=0}
 phase=1;petals=300;lvl=1;wave=0;wt=0;time=0;boss=null;bossDone=false;over=false;stat={k:0,l:0};nightT=night=0;cds={};for(const s of SK)cds[s.id]=0;valiM.visible=false;
 sd=me=='efe'?-1:1;const s=sd;cp=[s*(FX-9),0];nag=0;for(const [k,x,z] of [['efe',0,0],['dobbie',-2,2],['yagmur',0,0],['sofie',-2,2]]){const q=k==me||OWN[k]==me,u=hero[k]=unit(0,k,s*(FX-9+x),z,{key:k,a:s<0?PI/2:-PI/2,r:.7});hsh[k].visible=q;if(!q){u.away=1;u.hp=0;u.down=1e9}}
 for(const [t,q,z] of TEAM[me])squad(0,t,s*(FX-14+q),z);
 {const p=PL.find(p=>p.c==0&&p.x*s>0&&p.z<0);p.b=building('barracks',p.x,p.z,900,p)}setTimeout(()=>phase==1&&!army().some(u=>u.type=='yenice')&&say('Haberci','Kışlaya tıkla: altının yettikçe asker eğitebilirsin.'),7000);
 rub[s<0?0:1].visible=false;rub[s<0?1:0].visible=true;cave=building('magara',s*CX,CZ,6000*diff,null,{team:1});gate=building('kapi',0,WZ,20500,null,{nt:1});
 const y=s<0?1:-1;// yol tapınağının başında büyük bir muhafız ordusu, önünde devriye
  for(const [t,x,z,n] of [['spear',100,y*3,4],['spear',84,y*15,6],['spear',84,y*23,6],['archer',78,y*27.5,6],['spear',77,y*13.5,6],['cav',70,y*11,4],['archer',69,y*20,6],['spear',69,y*26.5,6],['archer',58,-6,4],['spear',46,-13,5],['archer',42,-17,3],['spear',30,4,5],['cav',22,-5,3],['spear',0,9,4],['archer',0,-9,3]])squad(1,t,s*x,z,n);for(const u of U)if(u.team&&!u.b&&Math.abs(u.x)>60)u.a=u.fa=s<0?-PI/2:PI/2;// nöbetçiler yola bakar
 pick([hero[me]]);focus=me;$('intro').hidden=$('end').hidden=true;$('hud').hidden=false;drawHeroes();drawSkills();look(me);cm.d=innerWidth<innerHeight?38:29;
 say(NM[me],'Şehitler Yolu uzun. '+NM[DOG[me]]+' ve Türk askerleri, benimle gelin! Kaleye giden yolda önce tapınağı alalım.')}
// ---------- seçim ve emir
const cm={x:0,z:9,d:22,yaw:0,p:.36};
function pick(a){sel=new Set(a);if(a.length==1&&a[0].key)speak(a[0].key);else if(a.length>1)speakAll(a.filter(u=>u.key).map(u=>u.key));const h=a.find(u=>u.key);if(h&&h.key!=focus){focus=h.key;drawSkills()}closeP();marks()}
const army=()=>U.filter(u=>!u.team&&u.sq&&u.hp>0&&u.type!='asci');
function look(k){const u=hero[k];cm.x=u.x;cm.z=u.z+2}
function heroBtn(k){if(k=='atis')return atis();if(k=='hat')return hat();if(k=='gustavo'&&!hero[k])return say('Haberci','Gustavo ile Meksika köyünde tanışacaksınız.');if(hero[k]&&hero[k].away)return say('Haberci',NM[k]+' henüz yolda. Kalede buluşacaksınız.');if(k=='ordu'){const a=army();if(!a.length)return say('Haberci','Ordun yok. Bir binadan birlik eğit.');pick(a);speakAll(['efe','yagmur','gustavo']);say('Ordu','Bütün birlikler emrinde. Sağ tıkla ilerlet, düşmana sağ tıkla saldırt.')}else if(k=='hepsi'){pick([...[...HK,'gustavo'].map(k=>hero[k]).filter(u=>u&&u.hp>0),...army()]);marks()}else{if(hero[k].hp>0)pick([hero[k]]);if(focus!=k){focus=k;drawSkills()}look(k);marks()}}
function order(x,z,force,tgt){dersO(tgt?'saldir':'git');const SV=new Set();for(const u of sel)if(u.sq&&u.tg&&u.tg.hp>0)SV.add(u.sq);const hs=[],sq={};for(const u of sel)if(u.hp>0)u.key?hs.push(u):(sq[u.sq]=sq[u.sq]||[]).push(u);if(!hs.length&&!Object.keys(sq).length)return;
 if(z<zmin()-2)say('Haberci',phase==1?'Önce kalemize ulaşmalıyız, kuzey yolu sonra açılacak.':phase==2&&gateUp()?'Surun kapısı kapalı. Orduyu seçip kapıya sağ tıklarsan kırarız.':phase==2&&(st2=='akin'||st2=='bayrak')?'Köy yolu, mezarlıktaki siyah bayrağı indirince açılacak.':'Büyük kalenin yolu, Ölüler Günü bitince açılacak.');z=cl(z,zmin(),H);x=cl(x,-W,ex(z));if(z<-H)for(const e of ENG){const p=x-e[0],q=z-e[1]||.1,k=hyp(p,q),r=e[2]+3.5;if(k<r){x=e[0]+p/k*r;z=e[1]+q/k*r}}if(phase>3){let q=hyp(x-TX,z-TZ);const a=Math.atan2(z-TZ,x-TX),ic=sel.size&&surR([...sel][0])<KSR;if(surKap()&&!ic&&q<KSR+3.4&&tgt!=sehK&&!(tgt&&tgt.sur)){if(phase==7){tgt=sehK;x=TX-GKS*(KSR+5);z=TZ-GKC*(KSR+5);say(NM[me],'Surlar kapalı. Önce kentin kapısını kıralım!')}else{x=TX+Math.cos(a)*(KSR+5);z=TZ+Math.sin(a)*(KSR+5);say('Haberci','Eski kentin kapısı kapalı.')}}else if(!tgt&&Math.abs(q-KSR)<3){q=KSR+(q<KSR?-3.4:3.4);x=TX+Math.cos(a)*q;z=TZ+Math.sin(a)*q}}surT=phase>3&&hyp(x-TX,z-TZ)<KSR+45?hyp(x-TX,z-TZ)<KSR?1:2:0;const near=foes(x,z,7).length>0,far=!near,f=u=>{u.cem=u.set=u.post=u.st=u.srb=0;const go=force=='auto'?far&&(!!(u.tg&&u.tg.hp>0)||SV.has(u.sq)):force;u.yo=u.yy=0;u.force=go;u.asl=!go&&(!!tgt||near);u.fT=go?hyp(x-u.x,z-u.z)/u.sp/HR*2.2+4:0;u.ara=null;u.ord=tgt||null;u.tg=tgt||null;u.th=tgt?1:0;if(go)u.cd=.3};
 const sqs=merge(Object.values(sq)),all=[...hs,...sqs.flat()],mx=all.reduce((s,u)=>s+u.x,0)/all.length,mz=all.reduce((s,u)=>s+u.z,0)/all.length,old=all.find(u=>u.fa!=null),
  fa=hyp(x-mx,z-mz)<4&&old?old.fa:Math.atan2(x-mx,z-mz),P=(l,b)=>[x+Math.cos(fa)*l-Math.sin(fa)*b,z-Math.sin(fa)*l-Math.cos(fa)*b];
 const mains=hs.filter(u=>!OWN[u.key]).sort((a,b)=>(a.x-b.x)*Math.cos(fa)-(a.z-b.z)*Math.sin(fa));for(const u of hs){if(OWN[u.key]){if(sel.has(hero[OWN[u.key]]))continue;u.own=true}else if(u.key!='gustavo'){const d=hero[u.key=='efe'?'dobbie':'sofie'];d.own=false;d.srb=0;d.ord=tgt||null}
  const i=mains.indexOf(u);[u.gx,u.gz]=P(i<0?0:(i-(mains.length-1)/2)*4.6,0);u.fa=fa;f(u)}
 // savaş düzeni: önde ortada Efe Mert ve Yağmur, sonra mızrakçılar, süvariler, kılıçlılar, en arkada okçular
 const cols=sqs.length>12?6:4;let back=hs.length?3.8:0;for(let r=0;r<6;r++){const L=sqs.filter(a=>RK[a[0].type]==r),yl=a=>a.reduce((s,u)=>s+u.x*Math.cos(fa)-u.z*Math.sin(fa),0)/a.length;if(L.length<=cols)L.sort((a,b)=>yl(a)-yl(b));for(let i=0;i<L.length;i+=cols){const w=L.slice(i,i+cols);w.forEach((a,j)=>{const p=P((j-(w.length-1)/2)*6.2,back);form(a,cl(p[0],-W+3,ex(p[1])-3),cl(p[1],zmin()+2,H-2),fa);if(!tgt&&a[0].type!='asci')spot(a);esle(a);a.forEach(f)});back+=4.6}}
 ring(x,z,2,tgt?0xff3b3b:force?0xffffff:0xff8a1c,.6);snd(620,.06,.03);if(sqs.some(a=>a[0].type!='asci'&&a.some(u=>u.asl)))speak('asker')}// askerler saldırı emrinde nara atar
// savunma hattı: korunan yer arkada kalır. Yakın dövüşçüler önde, süvariler kanatta, tüfekçi ve okçular arkada. Dört yandan baskın yenen ilk kale savunmasında çember kurulur
function hat(){if(phase<1||over||paused||partG)return;const hs=['efe','yagmur','gustavo'].map(k=>hero[k]).filter(u=>u&&u.hp>0&&!u.away&&(phase<8||!sel.size||sel.has(u))),g={};{const L=army(),q=phase>7?L.filter(u=>sel.has(u)):[];for(const u of q.length?q:L)(g[u.sq]=g[u.sq]||[]).push(u)}/* kent bölümünde seçili birlikler varsa yalnız onlar dizilir: ordu ikiye bölünebilir */
 const S=merge(Object.values(g)).sort((a,b)=>RK[a[0].type]-RK[b[0].type]);if(!S.length)return say('Haberci','Ordun yok. Bir binadan birlik eğit.');for(const a of S)for(const u of a)u.cx=null;
 const uzak=S.filter(a=>a[0].rng>6),atli=S.filter(a=>a[0].type=='cav'),yaya=S.filter(a=>!uzak.includes(a)&&!atli.includes(a));
 const emir=u=>{u.cem=u.set=u.post=u.st=u.srb=u.sy=0;u.asl=false;u.ord=u.tg=null;u.force=true;u.fT=hyp(u.gx-u.x,u.gz-u.z)/u.sp/HR*1.5+3},yer=(a,x,z,fa)=>{form(a,cl(x,-W+3,ex(z)-3),cl(z,zmin()+2,H-2),fa);spot(a);esle(a);a.forEach(emir)},kah=(x,z,fa)=>hs.sort((a,b)=>(a.x-b.x)*Math.cos(fa)-(a.z-b.z)*Math.sin(fa)).forEach((u,i)=>{const l=(i-(hs.length-1)/2)*6.4;u.gx=cl(x+Math.cos(fa)*l,-W,ex(z));u.gz=cl(z-Math.sin(fa)*l,zmin(),H);u.fa=fa;emir(u);for(const k in OWN)if(OWN[k]==u.key&&hero[k]){hero[k].own=false;hero[k].srb=0;hero[k].ord=null}});
 const yan=i=>(i%2?1:-1)*((i+1)>>1);
 // tam yuvarlak: ortada okçular, sonra yeniçeriler, kılıçlılar, süvariler, en dışta mızrakçılar. Asker sayısına göre halkalar büyür, bir halkaya sığmayan ikinciye geçer
 const yuvarlak=(x,z,r0,son)=>{const HL=[];let r=r0;for(const T of [['archer','turkok'],['yenice'],['koylu','turk'],['cav'],['spear']]){const L=S.filter(a=>T.includes(a[0].type)).flat(),ar=T[0]=='cav'?2.8:1.9;const sig=Math.max(8,2*PI*(r+3)/ar|0),pay=Math.ceil(L.length/Math.ceil(L.length/sig));while(L.length){const w=L.splice(0,pay);if(HL.length)r=Math.max(r+2.9,w.length*ar/6.28);else r=Math.max(r,w.length*ar/6.28);HL.push([r,w])}}
  const k=Math.max(1,son/r),E=U.filter(b=>b.b&&b.hp>0);HL.forEach(([r,w],j)=>w.forEach((u,i)=>{const q=(i+.5*(j%2))/w.length*2*PI,R1=r*k;let X=x+Math.sin(q)*R1,Z=z+Math.cos(q)*R1;for(const b of E){const d=hyp(X-b.x,Z-b.z)||.1,m=b.r+1.1;if(d<m){X=b.x+(X-b.x)/d*m;Z=b.z+(Z-b.z)/d*m}}u.gx=cl(X,-W+2,ex(Z)-2);u.gz=cl(Z,zmin(),H);u.fa=q;emir(u);u.cem=1}));
  for(const a of S){const cx=a.reduce((s,u)=>s+u.gx,0)/a.length,cz=a.reduce((s,u)=>s+u.gz,0)/a.length;for(const u of a){u.cx=cx;u.cz=cz;u.fn=a.length}}cm.x=x;cm.z=z+2}; const duz=(x,z,fa,ara)=>{const on=[],n=Math.min(2,atli.length),Y=[...yaya,...atli.slice(n)];for(let i=0;i<5-n&&Y.length;i++)on.push(Y.shift());on.push(...atli.slice(0,n));let b=2.6;const sira=(L,s)=>{L.forEach((a,i)=>{const l=yan(i)*s;yer(a,x+Math.cos(fa)*l-Math.sin(fa)*b,z-Math.sin(fa)*l-Math.cos(fa)*b,fa)});b+=5};if(on.length)sira(on,ara);for(const L of [Y,uzak.slice()])while(L.length)sira(L.splice(0,9),6.2);kah(x,z,fa);cm.x=x-Math.sin(fa)*6;cm.z=z-Math.cos(fa)*6};
 const bos=PL.filter(p=>!p.b&&openPl(p)).map(p=>({b:1,hp:1,x:p.x,z:p.z,r:2.3}));for(const [x,z] of [[-57,-130],[-62,-143],[-57,-159],[-47,-165],[-39,-165],[-24,-165],[-6,-164],[-50,-122],[-5,-122],[-43,-117]])bos.push({b:1,hp:1,x:x+VX,z,r:2.2});if(phase>7)for(const [x,z] of EVK)bos.push({b:1,hp:1,x:TX+x,z:TZ+z,r:2.9});U.push(...bos);/* boş kule yerlerine ve köy evlerinin içine asker dizilmesin */
 let ne='';const oy=S.flat(),ox1=oy.reduce((s,u)=>s+u.x,0)/oy.length,oz1=oy.reduce((s,u)=>s+u.z,0)/oy.length;if(phase>7&&hyp(ox1-TX,oz1-TZ)<hyp(ox1-KX,oz1+175)){yuvarlak(TX,TZ,8.5,cl(11+oy.length*.13,14,18));kah(TX,TZ+6.5,0);ne='Kent meydanının çevresinde tam çember'}
 else if(phase>4&&phase!=7){duz(KX,-192.5,0,10.6);ne='Büyük kale arkamızda'}
 else if(phase==3||phase==2&&st2=='olu'){const n=S.flat().length;yuvarlak(VX-30,-144,7,cl(10+n*.13,13.5,18));kah(VX-30,-139.6,0)/* az asker, dar çember; çeşme ortada */;ne='Köyün çevresinde tam çember'}
 else if(phase==2&&(st2=='hazir'||st2=='kapi'||st2=='akin'&&!bizden)){duz(0,-27,PI,6.2);ne='Kale arkamızda'}
 else if(phase==1&&stg==3&&joined){yuvarlak(0,0,8,13);kah(0,8,0);ne='Kale arkamızda, her yöne bakıyoruz'}
 else{const A=S.flat(),x=A.reduce((s,u)=>s+u.x,0)/A.length,z=A.reduce((s,u)=>s+u.z,0)/A.length;let b=null,d=45;for(const t of U)if(t.team&&t.hp>0&&hyp(t.x-x,t.z-z)<d){d=hyp(t.x-x,t.z-z);b=t}duz(x,z,b?Math.atan2(b.x-x,b.z-z):A[0].fa||0,6.2);ne=b?'Yüzümüz düşmana dönük':'Olduğumuz yerde dizildik'}
 U=U.filter(q=>!bos.includes(q));cm.d=Math.max(cm.d,34);banner('Savunma hattı!',1.2);snd(330,.2,.08,'sawtooth',440);say('Ordu',ne+'. '+(ne.includes('çember')?'Okçular ortada, mızrakçılar en dışta.':uzak.length&&yaya.length+atli.length?'Yakın dövüşçüler önde, atıcılar arkada.':'Herkes yerine!'))}
// atış serbest: bir kez basınca herkes, basıldığı andaki yerlerinin 20 m çevresindeki bütün düşmanlar ölene kadar en yakınına saldırır, sonra yerine döner. Yeni emir alan birlik ayrılır
let srb=null;
function atis(){if(phase<1||over||paused||partG)return;const L=[...[...HK,'gustavo'].map(k=>hero[k]).filter(u=>u&&u.hp>0&&!u.away),...army()],g={};for(const u of U)u.srb=0;for(const u of L){u.srb=1;u.sy=0;g[Math.round(u.x/3)+'_'+Math.round(u.z/3)]=[u.x,u.z]}
 srb={A:Object.values(g),t:0,bos:0,f:phase};if(!srbTick(0)){srbBit();return say('Haberci','20 metre çevrede düşman yok. Biraz daha yaklaşın.')}
 banner('Atış serbest!',1.2);snd(330,.25,.08,'sawtooth',520);if(L.some(u=>!u.key&&u.ord))speak('asker')}
function srbBit(){for(const u of U)if(u.srb){u.srb=0;u.asl=false}srb=null}
function srbTick(dt){if(!srb)return 0;if(srb.f!=phase)return srbBit();if((srb.t-=dt)>0)return 0;srb.t=.3;const kapali=phase==2&&gateUp(),zm=zmin()-2,
  T=U.filter(t=>t.team&&t.hp>0&&!t.nt&&!(t.hold&&phase==6)&&t.z>zm&&(srb.A.some(a=>hyp(a[0]-t.x,a[1]-t.z)-t.r<20*M)||t.tg&&!t.tg.team&&t.tg.hp>0&&dist(t,t.tg)<13));let n=0;
 for(const u of U){if(!u.srb||u.hp<=0)continue;let b=null,bd=1e9,cur=1e9;for(const e of T){if(kapali&&(e.z-WZ)*(u.z-WZ)<0||ayri(u.x,u.z,e)||e.sur&&u.rng<6)continue;const q=dist(u,e)-e.r+(e.b?3:0);if(e==u.ord)cur=q;if(q<bd){bd=q;b=e}}
  if(u.ord&&u.ord.hp>0&&u.ord.team){n++;if(!b||cur-bd<2||cur>1e8&&dist(u,u.ord)<bd+2)continue}else if(!b)continue;else n++;
  if(!(u.key&&OWN[u.key])&&!u.asl&&hyp(u.gx-u.x,u.gz-u.z)>3&&!u.sy){u.gx=u.x;u.gz=u.z}u.sy=1;u.force=false;u.fT=0;u.set=u.post=u.st=0;u.ord=u.tg=b;u.th=.3;if(!u.key)u.asl=true}
 if(n)srb.bos=0;else if(dt&&(srb.bos+=.3)>1.5){srbBit();say('Haberci','Çevremiz temiz. Herkes yerine dönüyor.')}return n}
// panel
const CAP=()=>phase>7?216:phase>1?180:132,inQ=()=>U.reduce((n,b)=>n+(b.b&&b.q>0?[b.qk,...(b.ql||[])].filter(k=>k!='asci').length*6:0),0);// eğitimdeki askerler de sınıra sayılır
// kendi binanı yıkmak: harcanan altının yarısı, binanın canına göre geri gelir
const yikP=b=>{let c=BD[b.type][1];if(b.type=='pazar')for(let i=1;i<b.lv;i++)c+=PZU[i];if(b.gl)c+=GUC[b.type];return Math.floor(c*.5*cl(b.hp/b.max,0,1))};
function yik(p){const b=p.b,g=yikP(b);petals+=g;p.b=null;b.hp=0;sel.delete(b);scene.remove(b.m);dust(b.x,b.z,5,24);kaya(b.x,b.z,3.5,low>1?4:8,3);shake(b.x,b.z,.3);sfx('yikil',b.x,b.z,.7);say('Haberci',BD[b.type][0]+' yıkıldı, '+g+' altın geri geldi.');closeP()}
// ---------- güçlendirme: her bina bir kez. Güçlü binadan çıkan yeni askerler daha dayanıklı ve sert olur
const GUC={barracks:150,archery:150,stable:180,tower:150,bigtower:200,altar:150,evi:150,koy:200,kent:300,castle:300},
 gucAsker=a=>{if(a.gl||a.b||a.key||a.type=='asci')return;a.gl=1;a.max*=1.3;a.hp*=1.3;a.dmg*=1.25},
 gucHalka=b=>{const m=new T.Mesh(new T.TorusGeometry(2.75,.1,6,40),new T.MeshBasicMaterial({color:0xffd05a}));m.rotation.x=PI/2;m.position.y=.22;m.scale.setScalar(1/(b.m.scale.x||1));b.m.add(m)};
function guclendir(p){const b=p.b,c=GUC[b.type];if(!c||b.gl||b.team||b.hp<=0||!pay(c))return;b.gl=1;b.max*=1.5;b.hp=Math.min(b.max,b.hp+b.max/3);if(b.p)gucHalka(b);ring(b.x,b.z,b.r+3,0xffd05a,1);burst(b.x,b.z,0xffd05a,22,2);chord(523,659,784);say('Haberci',(SPN[b.type]||BD[b.type][0])+' güçlendi!');openP(p)}
const gucSay=()=>{const g={};for(const u of army())if(u.gl)g[u.type]=(g[u.type]||0)+1;return g};
function closeP(){pan=null;$('panel').classList.remove('on')}
function pay(c){if(petals<c){say('Haberci','Yeterli altın yok: '+Math.ceil(c-petals)+' altın daha lazım.'+(phase>4?' Restorana aşçı yerleştir.':''));return false}petals-=c;return true}
function openP(p){pan=p;const e=$('panel');e.textContent='';const h=document.createElement('h2'),d=document.createElement('div');e.append(h,d);
 const add=(t,s,cost,fn,g,c)=>{const b=document.createElement('button');b.append(t+(cost?' · '+cost+(g==2?' yemek':' altın'):''));if(s){const m=document.createElement('small');m.textContent=s;b.append(m)}if(cost){b.dataset.c=cost;b.dataset.g=g||0}if(c)b.className=c;b.onclick=fn;d.append(b)};
 const train=(k,c,g)=>add(k=='asci'?'2 aşçı':TN[k]+' birliği',k=='asci'?'Restoranda kazandırır, bıçağıyla az hasar verir':k=='yenice'?'6 asker: uzağa tüfek, yakına kılıç':'6 asker, 8 saniye',c,()=>{const b=p.b;b.ql=b.ql||[];if(b.q>0&&b.ql.length>3)return say('Haberci','Sıra dolu: en fazla 5 birlik.');if(k!='asci'&&army().length+inQ()+6>CAP())return say('Haberci','Ordu dolu: en fazla '+CAP()+' asker.');if(!pay(c,g))return;if(b.q>0){b.ql.push(k);say('Haberci',TN[k]+' sıraya girdi.')}else{b.q=8;b.qk=k;say('Haberci','Eğitim başladı.')}snd(440,.1,.05)},g);
 if(!p.b){h.textContent='Bina kur';for(const k in BD){const q=BD[k];if(q[4]&&phase<5)continue;add(q[0],q[2],q[1],()=>{if(k=='pazar'&&pazarS().length>2)return say('Haberci','En fazla 3 pazar kurabilirsin. Kurduklarını büyütebilirsin.');if(!pay(q[1],q[4]))return;p.b=building(k,p.x,p.z,q[3],p,k=='pazar'?{lv:1}:{});ring(p.x,p.z,4,0xffd05a);sfx('tahta',null,0,.5);TR[k]?openP(p):closeP()},q[4])}}
 else if(p.b.type=='kent'){h.textContent='Kent merkezi';train('koylu',90);train('turk',120);train('yenice',140);train('asci',80)}
 else if(p.b.type=='koy'){h.textContent='Köy meydanı';train('asci',80);train('koylu',90)}
  else if(p.b.type=='pazar'){const b=p.b;h.textContent='Pazar yeri · seviye '+b.lv+'/3';PZU[b.lv]?add('Pazarı büyüt','Kazanç saniyede '+vir(PZ[b.lv])+' altından '+vir(PZ[b.lv+1])+' altına çıkar',PZU[b.lv],()=>pazarBuyut(b)):add('Pazar en büyük hâlinde','Saniyede '+vir(PZ[b.lv])+' altın kazandırıyor',0,closeP)}
   else if(p.b.type=='evi'){h.textContent='Savaşçı evi';train('koylu',90)}
 else if(p.b.type=='castle'){h.textContent='Büyük kale';train('turk',130,1);train('turkok',130,1);train('koylu',90);train('asci',80);add('Surları onar','Kale canının yarısı',100,()=>{if(pay(100,1)){castle.hp=Math.min(castle.max,castle.hp+castle.max/2);say('Haberci','Surlar onarıldı.')}},1)}
 else if(p.b.type=='bdk'){h.textContent=p.b.sube?'Burritos de Kadas · Kent şubesi':'Burritos de Kadas · '+bdk.staff+'/8 aşçı';if(!p.b.sube)add('Aşçıları çağır','Diyardaki bütün aşçılar mutfağa gelir',0,()=>{const a=U.filter(u=>u.type=='asci'&&u.hp>0);if(!a.length)return say('Haberci','Aşçı yok. Köyden veya kaleden yetiştir.');for(const u of a){u.gx=bdk.x;u.gz=bdk.z+5;u.force=true;u.ord=null}say('Aşçı',a.length+' aşçı yola çıktı.')});
  add('Burrito ziyafeti','Bütün ordu iyileşir ve '+(sefer?40:25)+' sn güçlenir',60,()=>{if(food<60)return say('Aşçı','Yeterli yemek yok.');food-=60;for(const u of U)if(!u.team&&!u.b&&u.hp>0){u.hp=Math.min(u.max,u.hp+u.max*.7);u.buff=sefer?40:25;burst(u.x,u.z,0xff6f5e,2,2)}say('Aşçı','Afiyet olsun!');chord(523,659,784)},2)}
 else{const q=TR[p.b.type];h.textContent=BD[p.b.type][0];if(q)train(q[0],q[1]);if(p.b.type=='barracks'){train('turk',130);train('yenice',150)}add('Onar','Binayı tamamen onarır',40,()=>{if(pay(40)){p.b.hp=p.b.max;say('Haberci','Onarıldı.')}})}
 if(p.b&&GUC[p.b.type]&&!p.b.team){const y=p.b.type;if(p.b.gl)h.textContent+=' ★';else add('Güçlendir',y=='altar'?'Bina sağlamlaşır, iki kat hızlı iyileştirir':y=='tower'||y=='bigtower'?'Kule sağlamlaşır, daha sert ve uzağa atar':'Bina sağlamlaşır, yeni askerleri güçlenir',GUC[y],()=>guclendir(p))}
 if(p.b&&PL.includes(p)&&BD[p.b.type]){const b=p.b,g=yikP(b);let e=0;add('Binayı yık',g+' altın geri gelir',0,ev=>{if(p.b!=b||b.hp<=0)return closeP();if(b.q>0)return say('Haberci','Önce içerideki eğitim bitsin.');if(!e++){const t=ev.currentTarget;t.firstChild.data='Emin misin? Yık';t.style.background='#c5202c';return}yik(p)},0,'yik')}
 add('Kapat','',0,closeP,0,'x');e.classList.add('on');money()}
function money(){$('panel').querySelectorAll('[data-c]').forEach(b=>b.classList.toggle('no',[petals,petals,food][+b.dataset.g]<+b.dataset.c))}// giriş
const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0),v3=new T.Vector3();
function ground(cx,cy){ray.setFromCamera({x:cx/innerWidth*2-1,y:1-cy/innerHeight*2},cam);const o=new T.Vector3();return ray.ray.intersectPlane(plane,o)}
const scr=(x,y,z)=>{v3.set(x,y,z).project(cam);return[(v3.x+1)/2*innerWidth,(1-v3.y)/2*innerHeight,v3.z]};
let dbl={t:0};
function tap(cx,cy){if(phase<1||over||partG||secG)return;let b=null,bd=1;
 // kahramanlar önce gelir: kalabalıkta gövdelerinin herhangi bir yerine tıklamak yeter
 for(const u of Object.values(hero)){if(!u||u.hp<=0||u.away)continue;const q=scr(u.x,OWN[u.key]?1:1.8,u.z),e=scr(u.x,0,u.z);if(q[2]>1)continue;const s=Math.max(26,hyp(q[0]-e[0],q[1]-e[1])*(OWN[u.key]?1.25:1.15)),d=hyp(q[0]-cx,q[1]-cy)/s;if(d<bd){bd=d;b=u}}
 if(b)return heroBtnNoCam(b.key);for(const u of U){if(u.b||u.hp<=0||u.team)continue;const [x,y]=scr(u.x,1.2,u.z),d=hyp(x-cx,y-cy)/(u.key?34:26);if(d<bd){bd=d;b=u}}
 const g=ground(cx,cy);if(!g)return;
 if(b&&b.key)return heroBtnNoCam(b.key);
 for(const p of PL)if(openPl(p)&&hyp(g.x-p.x,g.z-p.z)<2.9)return openP(p);
 for(const p of SP)if(p.ok()&&hyp(g.x-p.x,g.z-p.z)<p.b.r+1.5)return openP(p);
 // duvara ya da çatıya tıklanınca da bina açılır; başlangıç kalesi kışlasını açar
 if(!b){const hit=(x,z,r,H)=>{for(let h=0;h<=H;h+=.5){const k=(h-ray.ray.origin.y)/ray.ray.direction.y;if(hyp(ray.ray.origin.x+ray.ray.direction.x*k-x,ray.ray.origin.z+ray.ray.direction.z*k-z)<r)return true}return false};
  for(const p of PL)if(p.b&&openPl(p)&&hit(p.x,p.z,2.5,4))return openP(p);
  for(const p of SP)if(p.ok()&&hit(p.x,p.z,p.b.r,p.b.type=='castle'?10:4))return openP(p);
  if(phase==1&&hit(sd*FX,0,5.5,6.5)){const p=PL.find(p=>openPl(p)&&p.b&&p.b.type=='barracks')||PL.find(openPl);if(p)return openP(p)}}
 if(b&&b.nob)return say('Yeniçeri','Bu bayrağın nöbetçisiyiz, yerimizden ayrılmayız!');
 if(b){const n=performance.now(),c=CLS[b.type];if(n-dbl.t<420&&dbl.c==c&&hyp(cx-dbl.x,cy-dbl.y)<40){dbl.t=0;const a=U.filter(u=>!u.team&&u.sq&&u.hp>0&&CLS[u.type]==c);pick(a);return say('Haberci','Bütün '+c.toLocaleLowerCase('tr')+' seçildi: '+a.length+' asker.')}dbl={t:n,c,x:cx,y:cy};return pick(U.filter(u=>u.sq==b.sq&&u.hp>0))}
 closeP();sel.clear();marks()}
function heroBtnNoCam(k){pick([hero[k]])}
const UZK=125;/* kameranın en uzak mesafesi */const pts=new Map;let drag=null,pinch=null,box=null;const gl=$('gl');
gl.addEventListener('pointerdown',e=>{gl.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);if(pts.size==1)drag={x:e.clientX,y:e.clientY,m:false,b:e.button,t:e.pointerType};else{drag=null;pinch=null}});
gl.addEventListener('pointermove',e=>{const o=pts.get(e.pointerId);if(!o)return;const dx=e.clientX-o.clientX,dy=e.clientY-o.clientY;pts.set(e.pointerId,e);if(phase<1)return;
 if(pts.size==2){const [a,b]=[...pts.values()],d=hyp(a.clientX-b.clientX,a.clientY-b.clientY),r=Math.atan2(a.clientY-b.clientY,a.clientX-b.clientX);if(pinch){cm.d=cl(cm.d*pinch.d/d,16,UZK);let q=r-pinch.r;q=Math.atan2(Math.sin(q),Math.cos(q));cm.yaw+=q}pinch={d,r};return}
 if(!drag)return;if(!drag.m&&hyp(e.clientX-drag.x,e.clientY-drag.y)<(drag.b==2?16:9))return;drag.m=true;
 if(drag.t=='mouse'&&drag.b==0){box=[Math.min(drag.x,e.clientX),Math.min(drag.y,e.clientY),Math.max(drag.x,e.clientX),Math.max(drag.y,e.clientY)];Object.assign($('box').style,{display:'block',left:box[0]+'px',top:box[1]+'px',width:box[2]-box[0]+'px',height:box[3]-box[1]+'px'})}
 else if(drag.t=='mouse'&&drag.b==1)cm.yaw-=dx*.006;else move(-dx*cm.d*.0016,-dy*cm.d*.0021)});
function up(e){pts.delete(e.pointerId);if(drag&&!drag.m&&e.type=='pointerup'){if(drag.b==2){const g=ground(e.clientX,e.clientY);tapR(e.clientX,e.clientY,g)}else if(drag.b==0)tap(e.clientX,e.clientY)}
 if(box){const s=U.filter(u=>{if(u.team||u.b||u.nob||u.hp<=0)return false;const [x,y]=scr(u.x,1,u.z);return x>box[0]&&x<box[2]&&y>box[1]&&y<box[3]});if(s.length)pick(s);box=null;$('box').style.display='none'}drag=null;pinch=null}
function tapR(x,y,g){if(phase<1||over||partG||secG)return;if(![...sel].some(u=>u.hp>0))return say('Haberci','Önce sol tıkla bir karakter ya da birlik seç.');const b=under(x,y,g);if(b&&b.nt&&b==ckapi)return say(NM[me],'Kapıyı büyük mezar koruyor. Önce mezarı yıkmalıyız!');if(b&&b==gate&&st2=='hazir')say(NM[me],'Kapıyı kırıyoruz! Arkasındakilere hazır olun.');if(b)order(b.x,b.z,false,b);else if(g)order(g.x,g.z,'auto')}
// farenin altındaki saldırılacak düşman: sağ tık ve kırmızı kılıç imleci aynı seçimi kullanır
function under(x,y,g){let b=null,d=38;for(const u of U)if(u.team&&u.hp>0&&!(u.b&&u.nt)&&!(u.son&&yariA)){const q=scr(u.x,1.2+(u.y||0),u.z),k=hyp(q[0]-x,q[1]-y);if(k<d){d=k;b=u}}if(!b&&g)b=U.find(u=>u.team&&u.b&&u.hp>0&&hyp(u.x-g.x,u.z-g.z)<u.r+1.2);if(!b&&phase==2&&gateUp())for(let h=0;h<5;h+=.5){const o=ray.ray.origin,q=ray.ray.direction,k=(h-o.y)/q.y;if(Math.abs(o.x+q.x*k)<GW+.8&&Math.abs(o.z+q.z*k-WZ)<1.3){b=gate;break}}if(!b&&phase==7)for(const c of [ckapi,kabir,sehK])if(!b&&c&&c.hp>0)for(let h=0;h<13;h+=.5){const o=ray.ray.origin,q=ray.ray.direction,k=(h-o.y)/q.y;if(hyp(o.x+q.x*k-c.x,(o.z+q.z*k-c.z)*(c==kabir?1:2.5))<(c==sehK?6:c.r+1.2)){b=c;break}}if(!b&&castle&&castle.team)for(let h=0;h<11;h+=.5){const o=ray.ray.origin,q=ray.ray.direction,k=(h-o.y)/q.y;if(hyp(o.x+q.x*k-castle.x,o.z+q.z*k-castle.z)<7){b=castle;break}}return b}
const KILIC=`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><g stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="#fff"><path d="M2 2l9 2.500 15 15-6.500 6.500-15-15z"/><path d="M16 29L29 16M25 25l9 9"/></g><path d="M2 2l9 2.500 15 15-6.500 6.500-15-15z" fill="#e8102e"/><path d="M4 4l18.500 18.500" stroke="#ff8a94" stroke-width="1.600"/><path d="M16 29L29 16M25 25l9 9" stroke="#8d0a1e" stroke-width="4" stroke-linecap="round"/></svg>')}") 2 2,crosshair`;
let hov=null,fare=false,imlec='';addEventListener('pointermove',e=>fare=e.pointerType=='mouse');
function hover(){hov=null;if(phase>0&&!over&&!paused&&fare&&mx>=0&&left<=0&&!onBtn&&!box&&[...sel].some(u=>u.hp>0))hov=under(mx,my,ground(mx,my))||null;const c=hov?KILIC:'';if(c!=imlec)gl.style.cursor=imlec=c;
 if(hov){const r=hov==gate?GW:hov.r+.7,[x,y,z]=scr(hov.x,.1,hov.z),q=scr(hov.x+Math.cos(cm.yaw)*r,.1,hov.z-Math.sin(cm.yaw)*r);if(z<1){const w=hyp(q[0]-x,q[1]-y);for(const [l,c] of [[6,'#33060ecc'],[3,'#ff2a3f']]){ox.lineWidth=l;ox.strokeStyle=c;ox.beginPath();ox.ellipse(x,y,w,w*(hov==gate?.25:.62),0,0,7);ox.stroke()}}}}
gl.addEventListener('pointerup',up);gl.addEventListener('pointercancel',up);gl.addEventListener('contextmenu',e=>e.preventDefault());
gl.addEventListener('wheel',e=>{e.preventDefault();cm.d=cl(cm.d*(1+Math.sign(e.deltaY)*.1),16,UZK)},{passive:false});
function move(dx,dz){const c=Math.cos(cm.yaw),s=Math.sin(cm.yaw);cm.x=cl(cm.x+dx*c+dz*s,-W,ex(cm.z));cm.z=cl(cm.z-dx*s+dz*c,-238,H+4)}
let mx=-1,my=-1;addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});let onBtn=false,left=0;addEventListener('pointermove',e=>{left=0;onBtn=!!(e.target.closest&&e.target.closest('button,#panel,#skills,#map'))});
// fare pencereden çıkınca hangi kenardan çıktıysa o yöne kaymaya devam eder
document.documentElement.addEventListener('mouseleave',e=>{const x=e.clientX,y=e.clientY,q=[[x,'l'],[innerWidth-x,'r'],[y,'t'],[innerHeight-y,'b']].sort((a,b)=>a[0]-b[0])[0][1];mx=cl(x,0,innerWidth);my=cl(y,0,innerHeight);if(q=='l')mx=0;if(q=='r')mx=innerWidth;if(q=='t')my=0;if(q=='b')my=innerHeight;left=4;onBtn=false});
addEventListener('blur',()=>{mx=-1;left=0});
function edge(dt){if(!phase||over||mx<0||drag||onBtn)return;if(left>0&&(left-=dt)<=0){mx=-1;return}const q=dt*cm.d*1.1,E=26;if(mx<E)move(-q,0);if(mx>innerWidth-E)move(q,0);if(my<E)move(0,-q);if(my>innerHeight-E)move(0,q)}
const keys={};addEventListener('keydown',e=>{if(phase<1||over||secG)return;const k=e.key.toLowerCase();if(partG){if(!e.repeat&&(k==' '||k=='escape'||k=='enter')){e.preventDefault();partiGec()}return}if(k=='p'&&!e.repeat)return setPause(!paused);if(k=='k'&&!e.repeat)return anlikYaz();if(paused){if(k=='escape')setPause(false);return}keys[k]=1;if(k.startsWith('arrow'))e.preventDefault();if(e.repeat||grupTus(e))return;const i='1234567'.indexOf(k);if(k=='t')atis();if(k=='g')hat();if(i>=0)heroBtn([...HK,'ordu','hepsi','gustavo'][i]);const j=hot().indexOf(k.toUpperCase());if(j>=0&&mine()[j])cast(mine()[j]);if((k=='a'||k=='s')&&!e.ctrlKey)cast(SK[SK.length-1]);if(k=='escape'){closeP();sel.clear();marks()}});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
for(const ev of ['pointerdown','pointermove'])$('map').addEventListener(ev,e=>{if(ev=='pointermove'&&!e.buttons)return;const r=$('map').getBoundingClientRect();cm.x=((e.clientX-r.left)/r.width*2-1)*W;const q=zr();cm.z=q[0]+(e.clientY-r.top)/r.height*(q[1]-q[0])});
// ---------- arayüz
const face={efe:'<path d="M7 48q2-11 17-11t17 11z" fill="#aeb8c0"/><path d="M19 34h10v7H19z" fill="#dba078"/><path d="M12 23q0-13 12-13t12 13v2H12z" fill="#94693c"/><ellipse cx="24" cy="26" rx="11" ry="13" fill="#e6ad84"/><path d="M13 27q2 3 6 2.500q5-1.500 10 0q4 .5 6-2.500q0 12-11 12.500q-11-.5-11-12.500z" fill="#b58352"/><path d="M16 21.500l5.500-.5M32 21.500l-5.500-.5" stroke="#7a4e2b" stroke-width="1.800"/><circle cx="19" cy="24.500" r="1.700"/><circle cx="29" cy="24.500" r="1.700"/><path d="M20.500 33.500h7" stroke="#8f4f43" stroke-width="1.800"/><path d="M10 20h4v9q0 3.500-1.200 5q-2.800-3-2.800-7.500zM38 20h-4v9q0 3.500 1.200 5q2.800-3 2.800-7.500z" fill="#8a959e"/><path d="M10.500 20C10.500 9.500 16.500 5.500 24 5.500S37.500 9.500 37.500 20z" fill="#b9c3ca"/><path d="M24 5.500C31.500 5.500 37.500 9.500 37.500 20H30.500C30.500 13 28.500 8 24 5.500z" fill="#8a959e"/><path d="M17 9.500q-3 3-3.200 7" stroke="#eef3f6" stroke-width="1.600" fill="none" stroke-linecap="round"/><path d="M22.200 6.500L24 .8l1.800 5.700z" fill="#ffd05a"/><path d="M22.600 20h2.800v7l-1.400 1.800-1.400-1.800z" fill="#a4afb7"/><rect x="9" y="16.800" width="30" height="4" rx="2" fill="#c79a3c"/><g fill="#7a5a1c"><circle cx="13" cy="18.800" r=".8"/><circle cx="18.500" cy="18.800" r=".8"/><circle cx="24" cy="18.800" r=".8"/><circle cx="29.500" cy="18.800" r=".8"/><circle cx="35" cy="18.800" r=".8"/></g>',
 yagmur:'<path d="M9 42V24a15 16 0 0130 0v18z" fill="#5a3322"/><path d="M5 48q2-12 19-12t19 12z" fill="#2b4296"/><circle cx="24" cy="40" r="2" fill="#ffd05a"/><circle cx="24" cy="27" r="11" fill="#e6ad84"/><path d="M13 24q3-10 11-10t11 10q-8-5-11-5t-11 5z" fill="#5a3322"/><circle cx="15" cy="15" r="4" fill="#7ff0e6"/><circle cx="24" cy="11" r="4.5" fill="#3f9be8"/><circle cx="33" cy="15" r="4" fill="#7ff0e6"/><circle cx="20" cy="27" r="1.7"/><circle cx="28" cy="27" r="1.7"/><path d="M20 32q4 3 8 0" stroke="#a33" stroke-width="2" fill="none"/>'};
const df=(c,d,s,e='#000',y='#ffd05a')=>`<path d="M10 14q-7 8-3 20l7-4zM38 14q7 8 3 20l-7-4z" fill="${d}"/><rect x="11" y="10" width="26" height="28" rx="11" fill="${c}"/><rect x="16" y="26" width="16" height="13" rx="6" fill="${d}"/><path d="M21 27h6l-3 4z"/><circle cx="18" cy="21" r="2.2" fill="${e}"/><circle cx="30" cy="21" r="2.2" fill="${e}"/><path d="M12 39h24v6H12z" fill="${s}"/><path d="M12 39h24v1.500H12z" fill="${y}"/>`;
face.dobbie=df('#34323b','#19181d','#1f7a4c','#5c3317');face.sofie=df('#f3dfba','#d9b27c','#f25a9e','#000','#ffdf2e');
// seçim düğmeleri için oyundaki savaş kıyafetli modellerin resmi
const pics={};
// seçim kartlarının manzarası: Efe Mert'te gün batımı ve kale, Yağmur'da şimşekli fırtına
function manzara(h){const c=document.createElement('canvas'),x=c.getContext('2d'),W0=688,H0=800;c.width=W0;c.height=H0;const E=h=='efe';let q=11;const r=()=>(q=(q*16807)%2147483647)/2147483647,gr=(a,b,L)=>{const g=x.createLinearGradient(0,a,0,b);L.forEach(([k,f])=>g.addColorStop(k,f));return g},rad=(X,Y,R0,L)=>{const g=x.createRadialGradient(X,Y,0,X,Y,R0);L.forEach(([k,f])=>g.addColorStop(k,f));x.fillStyle=g;x.fillRect(0,0,W0,H0)},tepe=(y,a,f,k)=>{x.fillStyle=f;x.beginPath();x.moveTo(0,H0);for(let i=0;i<=W0;i+=8)x.lineTo(i,y-a*(Math.sin(i*.009*k+k*3)+.5*Math.sin(i*.021*k+k)));x.lineTo(W0,H0);x.fill()},elp=(X,Y,a,b,f)=>{x.fillStyle=f;x.beginPath();x.ellipse(X,Y,a,b,0,0,PI*2);x.fill()};
 if(E){x.fillStyle=gr(0,560,[[0,'#e8622c'],[.45,'#ff9a3c'],[.8,'#ffd27a'],[1,'#ffe9b0']]);x.fillRect(0,0,W0,H0);const X=470,Y=250;x.fillStyle='rgba(255,240,190,.16)';for(let i=0;i<14;i++){const a=i/14*PI*2;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*1100,Y+Math.sin(a)*1100);x.lineTo(X+Math.cos(a+.2)*1100,Y+Math.sin(a+.2)*1100);x.fill()}rad(X,Y,330,[[0,'rgba(255,250,220,.95)'],[.3,'rgba(255,236,170,.7)'],[1,'rgba(255,200,110,0)']]);elp(X,Y,92,92,'#fff6d2');for(let i=0;i<7;i++)elp(r()*W0,90+r()*330,90+r()*90,8+r()*10,'rgba(255,244,214,.42)');
  tepe(545,26,'#d9733a',1);x.fillStyle='#b4512c';for(const [a,b,w,t] of [[70,420,54,1],[124,470,130,0],[254,420,54,1],[160,370,58,1]]){x.fillRect(a,b,w,170);for(let i=0;i<w-8;i+=20)x.fillRect(a+i,b-12,12,14);if(t){x.beginPath();x.moveTo(a-8,b-10);x.lineTo(a+w/2,b-62);x.lineTo(a+w+8,b-10);x.fill()}}x.fillRect(187,262,4,54);x.fillStyle='#e30a17';x.fillRect(191,262,40,24);tepe(585,16,'#a8452a',1.7);x.fillStyle='#6e7f34';for(const [a,b,k] of [[610,600,1.1],[30,610,.9]]){x.beginPath();x.roundRect(a-11*k,b-130*k,22*k,140*k,11*k);x.roundRect(a-42*k,b-92*k,15*k,46*k,7*k);x.roundRect(a-42*k,b-56*k,36*k,13*k,6*k);x.roundRect(a+27*k,b-108*k,15*k,46*k,7*k);x.roundRect(a+6*k,b-72*k,36*k,13*k,6*k);x.fill()}x.fillStyle=gr(600,H0,[[0,'#e9a55c'],[1,'#b8683a']]);x.fillRect(0,600,W0,200)}
 else{x.fillStyle=gr(0,580,[[0,'#0b3550'],[.5,'#157a90'],[1,'#8fe0d8']]);x.fillRect(0,0,W0,H0);rad(190,190,280,[[0,'rgba(235,255,250,.85)'],[.24,'rgba(190,246,240,.45)'],[1,'rgba(120,220,225,0)']]);elp(190,190,66,66,'#f2fffb');for(let i=0;i<26;i++){const a=r()*W0,b=30+r()*150;for(let j=0;j<4;j++)elp(a+j*36-54,b+(r()-.5)*24,42+r()*26,22+r()*18,i%2?'rgba(9,48,70,.34)':'rgba(214,246,246,.13)')}const sm=(X,Y,n,w)=>{let a=X,b=Y;const P=[[a,b]];for(let i=0;i<n;i++){a+=(r()-.5)*74;b+=44+r()*16;P.push([a,b])}for(const [k,f] of [[w*5,'rgba(140,245,255,.25)'],[w*2.2,'rgba(190,252,255,.6)'],[w,'#ffffff']]){x.strokeStyle=f;x.lineWidth=k;x.lineJoin='round';x.beginPath();P.forEach(p=>x.lineTo(...p));x.stroke()}};sm(560,120,8,5);sm(610,140,5,3);sm(70,170,7,3);tepe(560,24,'#1c6472',1.2);tepe(592,16,'#134b59',2);x.strokeStyle='rgba(225,255,255,.32)';x.lineWidth=2.5;for(let i=0;i<120;i++){const a=r()*W0,b=r()*620;x.beginPath();x.moveTo(a,b);x.lineTo(a-9,b+36);x.stroke()}x.fillStyle=gr(600,H0,[[0,'#3f9a94'],[1,'#1d5d68']]);x.fillRect(0,600,W0,200);for(let i=0;i<7;i++)elp(r()*W0,640+r()*140,40+r()*50,6+r()*6,'rgba(214,255,250,.3)')}
 x.fillStyle='rgba(20,16,20,.28)';for(const [X,Y,a] of [[390,722,150],[200,742,120]]){x.beginPath();x.ellipse(X,Y,a,22,0,0,PI*2);x.fill()}const t=new T.CanvasTexture(c);t.encoding=ren.outputEncoding;t.minFilter=T.LinearFilter;return t}
function snapWho(){const s=new T.Scene(),l=new T.DirectionalLight(0xffe2b0,.85),c=new T.PerspectiveCamera(26,.86,.1,60);l.position.set(-4,8,9);s.add(new T.HemisphereLight(0xffffff,0xa8603c,.75),l);c.position.set(-.45,2.7,11);c.lookAt(-.4,1.95,0);ren.setPixelRatio(1);ren.setSize(344,400,false);
 for(const [h,d] of [['efe','dobbie'],['yagmur','sofie']]){const a=hsh[h],b=hsh[d];a.visible=b.visible=true;a.position.set(0,0,0);a.rotation.set(0,.12,0);b.position.set(-1.5,0,.7);b.rotation.set(0,.35,0);s.add(a,b);a.userData.rig(0,0,0,0);b.userData.rig(0,0,0);s.background=manzara(h);ren.render(s,c);s.background.dispose();const v=document.createElement('canvas');v.width=344;v.height=400;v.getContext('2d').drawImage(ren.domElement,0,0,344,400);pics[h]=v.toDataURL('image/png');scene.add(a,b)}size()}
function drawWho(){$('who').innerHTML=[['efe','Kılıçlı savaşçı','Köpeği Dobbie ile beraber'],['yagmur','Fırtına büyücüsü','Köpeği Sofie ile beraber']].map(([k,n,d])=>`<button data-k="${k}" aria-pressed="${k==me}"><img src="${pics[k]}" alt=""><span>${n}<small>${d}</small></span></button>`).join('');$('who').querySelectorAll('button').forEach(b=>b.onclick=()=>{me=b.dataset.k;drawWho();speak(me)})}
function drawHeroes(){$('heroes').innerHTML=[...HK,'gustavo'].map(k=>`<button data-k="${k}" aria-label="${NM[k]}"><img src="${YUZ[k]}" alt="" draggable="false"><u class="sv"></u><i><b></b></i><em></em></button>`).join('')+'<button class="t" data-k="ordu">Ordu</button><button class="t" data-k="hepsi">Herkes</button><button class="t atis" data-k="atis" title="20 metre çevredeki bütün düşmanlar ölene kadar herkes saldırır (T)">Atış serbest</button><button class="t hat" data-k="hat" title="Bütün ordu, korunan yeri arkasına alıp dizilir (G)">Savunma hattı</button>';$('heroes').querySelectorAll('button').forEach(b=>b.onclick=()=>heroBtn(b.dataset.k));marks()}
let selK='';
function selInfo(){const c={},q={},e=$('birlik');let n=0;for(const u of sel)if(u.hp>0&&u.sq){n++;c[u.type]=(c[u.type]||0)+1;(q[u.type]=q[u.type]||new Set).add(u.sq)}
 e.hidden=!n;if(!n){selK='';return}
 const ty=Object.keys(c).sort((a,b)=>RK[a]-RK[b]),sq=ty.reduce((s,t)=>s+q[t].size,0),k=ty.map(t=>t+c[t]+'/'+q[t].size).join();if(k==selK)return;selK=k;
 e.innerHTML=`<h2>${n} asker seçili · ${sq} birlik</h2><div>${ty.map(t=>`<p><span>${TN[t]}</span><b>${c[t]}</b></p>`).join('')}</div>`}
function marks(){const on=[...sel].some(u=>u.key);$('skills').hidden=!on;kart();$('heroes').querySelectorAll('button').forEach(b=>b.classList.toggle('on',on&&b.dataset.k==focus));selInfo()}
face.gustavo='<path d="M7 48q2-11 17-11t17 11z" fill="#17a08e"/><path d="M19 34h10v7H19z" fill="#a5673c"/><ellipse cx="24" cy="28" rx="10.500" ry="11.500" fill="#b9784a"/><circle cx="19.500" cy="26.500" r="1.700"/><circle cx="28.500" cy="26.500" r="1.700"/><path d="M24 31q-4-1.500-8 3 4 1.500 8-.6 4 2.100 8 .6-4-4.500-8-3z" fill="#1d1412"/><clipPath id="gsh"><path d="M1 20.500Q24 27 47 20.500 43 16 34 16 33 3 24 3T14 16Q5 16 1 20.500z"/></clipPath><image href="'+SAP+'" x="0" y="0" width="48" height="48" clip-path="url(#gsh)"/><path d="M1 20.500Q24 27 47 20.500" fill="none" stroke="#17a08e" stroke-width="2.200"/>';
const mine=()=>[...SK.filter(s=>s.w.length==1&&s.w[0]==focus),...(focus=='gustavo'?[]:[...SK.filter(s=>s.w.length==2&&s.w.includes(focus)),SK[SK.length-1]])],hot=()=>{let a=0,b=0;return mine().map(s=>s.w.length==1?'QWER'[a++]:'A / S')};
function drawSkills(){$('skills').classList.toggle('tek',mine().length<2);$('skills').innerHTML='<h2>'+NM[focus]+'</h2>'+mine().map((s,i)=>`<button class="${s.w.length>2?'fam':s.w.length>1?'bond':i>2?'wide':''}" data-i="${i}"><u></u><span>${phone?'':'<kbd>'+hot()[i]+'</kbd>'}${s.n}</span></button>`).join('');$('skills').querySelectorAll('button').forEach(b=>b.onclick=()=>cast(mine()[b.dataset.i]))}
$('auto').onclick=()=>{autoDog=!autoDog;lab();say('Haberci',autoDog?'Yoldaşların savaşta arada bir kendi yeteneklerini kullanır. Yönettiğin kahraman yalnız kalkan, şifa ve sis gibi savunma yeteneklerini kendiliğinden kullanır, saldırı hep sende.':'Artık herkes yetenek için senin emrini bekliyor.')};$('snd').onclick=()=>{sound=!sound;lab();if(!sound&&vozS)try{vozS.stop()}catch(e){}if(AU)AU.mute()};$('mus').onclick=()=>{music=!music;lab();if(AU)AU.mute()};
// ---------- duraklatma ve yetenek listesi
let paused=false;
const SD={sombrero:'Desenli şapkasını fırlatır. Şapka dönerek 16 adım gider, sonra eline geri döner; geçtiği yerdeki düşmanlara iki kez vurur ve onları sersemletir.',pala:'Palasını karşıya fırlatır. Pala dönerek 15 adım gider, sonra eline geri döner; yolundaki düşmanlara giderken de dönerken de vurur. Korku Meleği, Ölüm Valisi ve Lucifer\'e 2 kat hasar verir.',nara:'Yakındaki ordu 9 saniye boyunca %50 fazla vurur.',gunes:'Hedefin üstüne atlar, büyük hasar verir ve çevresini sersemletir.',donus:'Kendi etrafında 4 tur döner, her turda çevresindeki bütün düşmanlara normal vuruşunun 1,5 katı hasar verir. Dönerken hiç hasar almaz.',meydan:'Yakındaki düşmanları 5 saniye kendine çeker, kendine kalkan açar.',gogus:'Yakındaki bütün dostlara 8 saniyelik kalkan verir.',gulle:'Hedefe doğru dalar, yolundaki düşmanlara vurup sersemletir.',simsek:'Hedeften başlayıp en fazla 7 düşmana sıçrayan şimşek.',saganak:'6 saniye yağmur yağdırır: hasar verir, yavaşlatır, yıldırım düşürür.',sifa:'Yakındaki yaralıların üstüne 8 saniye yağar, askerlerin canının yarıdan fazlasını, kahramanların dörtte birini geri verir.',kasirga:'6 saniye boyunca düşmanları içine çeker ve hasar verir.',buzpati:'Hedefin çevresindekilere hasar verir ve 5 saniye yavaşlatır.',sis:'Sisin içindeki düşmanlar 6 saniye boyunca çoğu vuruşu ıskalar.',ay:'Hedefin çevresindeki düşmanları 3,5 saniye dondurur.',omuz:'İkisine kalkan, hız ve güç verir; yanlarındaki düşmanlara hasar verir.',buzfir:'5 saniye boyunca geniş alanda hasar verir, yavaşlatır ve dondurur.',yildpala:'11 saniye boyunca pala çevredeki düşmanlara şimşek saçar.',cifte:'Yakındaki düşmanlar 3 saniye korkup kaçar, ordu hızlanır.',ayaz:'10 saniye boyunca pala vurduğu düşmanı dondurur ve daha sert vurur.',firkal:'İkisine 10 saniyelik güçlü kalkan verir, onlara vurana yıldırım düşer.',aile:'Bütün orduyu iyileştirir ve güçlendirir, çevredeki düşmanlara büyük hasar verir. Ölüm Valisi\'nin kalkanını yalnız bu kırar.'};
function skillList(){const sn=s=>s.cd+' sn',lock=s=>(s.l||1)>lvl?'<small>Klan birleşince açılır</small>':'',row=(s,k,x='')=>`<div class="s"><em>${sn(s)}</em>${k?`<kbd>${k}</kbd>`:''}<b>${s.n}</b><p>${SD[s.id]}</p>${x}${lock(s)}</div>`,bk=(s,k)=>'ASD'[SK.filter(q=>q.w.length==2&&q.w.includes(k)).indexOf(s)];
 $('skList').innerHTML=[...HK,'gustavo'].map(k=>`<section><h3><img class="yz" src="${YUZ[k]}" alt="">${NM[k]}</h3>${SK.filter(s=>s.w.length==1&&s.w[0]==k).map((s,i)=>row(s,'QWER'[i])).join('')}</section>`).join('')+`<section class="all"><h3>Aile yeteneği: dördü yan yana olmalı</h3>${SK.filter(s=>s.w.length>2).map(s=>row(s,'A / S')).join('')}<div class="s"><p>Sağdaki süre, yeteneğin yeniden dolma süresidir. Ölüler Günü'nde 4 kat, son savaşta 2 kat hızlı dolar.</p></div></section>`}
function pTab(h){$('skList').hidden=h;$('how').hidden=!h;$('tabS').setAttribute('aria-selected',!h);$('tabH').setAttribute('aria-selected',h);$('pause').querySelector('.body').scrollTop=0}
function setPause(v){if(v&&(phase<1||over||partG||secG))return;paused=v;if(AU)AU.mute();$('pause').hidden=!v;ayarGor();for(const k in keys)keys[k]=0;mx=-1;if(v){skillList();$('how').innerHTML='<ul>'+document.querySelector('#intro details ul').innerHTML+'</ul>';pTab(false);$('resume').focus()}else $('resume').blur()}
$('stop').onclick=()=>setPause(true);$('resume').onclick=()=>setPause(false);$('tabS').onclick=()=>pTab(false);$('tabH').onclick=()=>pTab(true);
function lab(){$('auto').textContent='Yoldaşlar: '+(autoDog?'kendisi':'emirle');$('snd').textContent=sound?'Ses açık':'Ses kapalı';$('mus').textContent=music?'Müzik açık':'Müzik kapalı'}lab();
$('go').onclick=()=>{if(phase==2&&wt>0){petals+=Math.floor(wt);wt=.01}else if(phase==5||phase==8){petals+=Math.floor(phase==8?fin/2:fin);fin=.01}};
$('diff').onclick=e=>{const b=e.target.closest('button');if(!b)return;diff=+b.dataset.d;$('diff').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b))};
$('play').onclick=()=>{aud();start();dersBasla()};$('cont').onclick=()=>{aud();resume()};$('again').onclick=()=>{$('end').hidden=true;intro()};
function intro(){dayan=0;dersBit();$('rekorS').hidden=true;clear();for(const s of SH)s.f.parent.visible=false;rub[0].visible=rub[1].visible=true;unseen(255);if(!pics.efe)snapWho();drawWho();phase=0;bek=null;const s=saved();$('cont').hidden=!s;if(s)$('cont').textContent='Devam et: '+(s.act==7?'Eski Kent Merkezi':s.act==6?'Cehennemin Kapısı':s.act==5?'büyük kale':s.act==2?'klan birleşti':s.act==3?'Meksika köyü':'büyük kale kuşatması');sel.clear();nightT=0;valiM.visible=false;$('intro').hidden=false;$('hud').hidden=true;HK.forEach((k,i)=>{const p=[[-4.7,12.7],[-2,10.2],[4.7,12.7],[2,10.2]][i];hero[k]={key:k,x:p[0],z:p[1],a:0,hp:1,max:1,mv:0,ani:0,ph:i};hsh[k].visible=true})}
const zr=()=>[-241,34];
function ui(){const f='<svg width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="8.500" fill="#c98a12"/><circle cx="9" cy="9" r="7" fill="#ffd05a"/><circle cx="9" cy="9" r="4.800" fill="none" stroke="#c98a12" stroke-width="1.200"/><path d="M5 5.500q1.500-1.800 3.500-2" stroke="#fff3c4" stroke-width="1.300" fill="none" stroke-linecap="round"/></svg>';
 $('res').innerHTML=f+Math.floor(petals)+' altın (+'+Math.round(income)+'/sn'+')'+(phase>4?' · Yemek '+Math.floor(food):'');{const n=army().length,q=inQ();$('cap').textContent='Asker '+n+'/'+CAP()+(q?' (+'+q+' eğitimde)':'');$('cap').classList.toggle('full',n+q+6>CAP())}const ms=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');const left=U.filter(u=>u.team).length;
 $('obj').textContent=phase==1?(stg==0?'Kahramanını tapınağa götür, "Bayrağı göndere çek" tuşuna bas':stg==1?'Mağarayı bul, iskeletleri öldür, mezarı başlarına yık':stg==2?'Kalemize ulaş':joined?`Birlikte savaşın: ${left} iskelet`:`Kaleyi savun, ${NM[OTH[me]]} yolda: ${left} iskelet`):phase==2?(st2=='hazir'?`Çitin arkasında ${left} düşman. Saldırıya ${ms(Math.max(0,wt))}`:st2=='kapi'?'İskeletler ahşap kapıyı kırıyor!':st2=='akin'?(bizden?`Korku Meleği'ni öldür, mezarlığı al: ${left} düşman`:`Saldırıyı durdur, sonra Korku Meleği'ni öldür: ${left} düşman`):st2=='bayrak'?'Siyah bayrağın yanında dur, mezarlığı ele geçir':st2=='koy'?'Mezarlık bizim! Soldaki yoldan Meksika köyüne ulaş':`Köyü kur, orduyu büyüt. Ölüler Günü'ne ${ms(Math.max(0,wt))}`):phase==3?`Ölüler Günü! Köyü savun: ${left+queue.length} iskelet`:phase==4?(castle&&castle.team?`Surları yık, Ölüm Valisi'ni dışarı çıkar: ${left} iskelet`:bossDone?'Kale bizim, bayraklar dikiliyor!':'Ölüm Valisi avluda! Onu öldür, bayraklarımızı dikelim'):phase==7?(sehK&&sehK.hp>0?`Eski kentin surundaki kapıyı kır: %${Math.ceil(100*sehK.hp/sehK.max)}`:kabir&&kabir.hp>0?`Büyük mezarı yık: %${Math.ceil(100*kabir.hp/kabir.max)} · ${foes(TX,TZ,60).length} düşman`:lusB>0?'Lucifer yenildi, Cehennemin Kapısı kapanıyor!':lusVar()?`Lucifer'i yen: %${Math.ceil(100*boss.hp/boss.max)}`:ckapi?`Cehennemin Kapısı'nı kapat: %${Math.ceil(100*ckapi.hp/ckapi.max)}`:''):phase==8?`Son Ölüler Günü'ne ${ms(Math.max(0,fin))}`+(kar?kar.s=='bekle'?` · Malzeme arabası ${ms(Math.max(0,kar.t))}`:kar.s=='don'?' · Araba kente dönüyor':' · Araba yolda':''):phase==9?`${kd?'Kent düştü, büyük kaleyi savun':'Kenti savun'} · Dalga ${dalN}/5 · ${kd?'':'Kentte '+kentte().length+' savunucu · '}Kale %${Math.ceil(100*castle.hp/castle.max)} · ${left+queue.length} iskelet`:phase==5?'Okçu kuleleri dik, orduyu büyüt. Ölüm Valisi: '+ms(Math.max(0,fin)):field==1?'Ordu kale önünde. Saldırıya '+ms(Math.max(0,holdT)):boss&&boss.son?(boss.acik>0?`Kalkan kırık, saldırın! ${Math.ceil(boss.acik)} sn`:yariA==1?'Vali geri çekildi, trol ordusu diziliyor!':yariA==2?(([t,n])=>`Trol ordusunu yen: ${t} trol, ${n-t} iskelet kaldı`)(yariSay()):yariA==3?'Vali son saldırısı için ordusunu topluyor!':'Dört kahraman yan yana Aile Bağı ile kalkanı kırsın'):`Son savaş: ${left+queue.length} iskelet`;$('go').textContent=phase==5?'Orduyu bekleme':phase==8?'Bekleme, son savaşı başlat':'Bekleme, başlat';
 $('go').hidden=!(phase==2&&(st2=='hazir'||st2=='olu')&&wt>0||phase==5||phase==8);
 $('heroes').querySelector('.atis').classList.toggle('acik',!!srb);$('heroes').querySelectorAll('button').forEach(b=>{const h=hero[b.dataset.k];if(b.dataset.k=='gustavo')b.hidden=!h;if(!h)return;b.classList.toggle('down',h.hp<=0);{const d=h.hp<=0&&!h.away&&h.down<999?Math.ceil(h.down):0,e=b.querySelector('em');if(e)e.textContent=d?d>59?Math.floor(d/60)+':'+String(d%60).padStart(2,'0'):d:''}b.querySelector('b').style.width=100*Math.max(0,h.hp)/h.max+'%'});
 const m=mine();kart();$('skills').querySelectorAll('button').forEach((b,i)=>{const s=m[i];b.classList.toggle('off',!!why(s));b.querySelector('u').style.transform=`scaleX(${Math.max(0,cds[s.id]/s.cd,...s.w.map(k=>hero[k]&&hero[k].skz>0?hero[k].skz/hero[k].skzT:0))})`});
 money();selInfo();ekUi();
 const c=$('map'),x=c.getContext('2d'),w=c.width=308,h=c.height=280,X=a=>(a/W+1)/2*w,Q=zr(),Z=a=>(a-Q[0])/(Q[1]-Q[0])*h;c.style.height=h/2+'px';$('opts').style.top=h/2+16+'px';x.fillStyle=nightT?'#4a2a5e':'#c98a52';x.fillRect(0,0,w,h);
 if(phase){x.fillStyle=nightT?'#2a163dcc':'#f0d3aebb';for(let j=0;j<EH;j+=4)for(let i=0;i<EW;i+=4)if(seen[j*EW+i]<120){const a=Math.floor(X(i-154)),b=Math.floor(Z(j-244));x.fillRect(a,b,Math.floor(X(i-150))-a,Math.floor(Z(j-240))-b)}}
 for(const s of SH){x.fillStyle=['#17b5ae','#6b1f8a'][s.own]||'#eee';x.fillRect(X(s.x)-7,Z(s.z)-7,14,14)}
 x.fillStyle='#6b4022';x.fillRect(X(-W),Z(WZ)-2,X(-GW)-X(-W),5);x.fillRect(X(GW),Z(WZ)-2,X(W)-X(GW),5);if(gateUp()){x.fillStyle='#d9a05a';x.fillRect(X(-GW),Z(WZ)-2,X(GW)-X(-GW),5)}x.fillStyle='#5d5468';x.fillRect(X(-8),Z(GZ-3)-7,X(8)-X(-8),14);if(cave&&cave.hp>0){x.fillStyle='#8b2bd0';x.fillRect(X(cave.x)-7,Z(cave.z)-7,14,14)}
 for(const a of [-FX,0,FX]){x.fillStyle='#fff0cf';x.fillRect(X(a)-8,Z(0)-8,16,16)}if(phase>3)x.fillRect(X(KX)-12,Z(-230)-12,24,24);if(phase>6){x.fillStyle=phase==7?'#ff3b1c':'#ffd05a';x.fillRect(X(TX)-7,Z(TZ)-7,14,14);x.strokeStyle='#e9d6b0';x.lineWidth=4;x.beginPath();for(let i=0;i<=64;i++){const a=KAPA+i*SDA,ac=Math.abs(aci(a))<.76||surAc().some(o=>Math.abs(aci(a-o[0]))<o[1]);x[i&&!ac?'lineTo':'moveTo'](X(TX+Math.cos(a)*KSR),Z(TZ+Math.sin(a)*KSR))}x.stroke();if(kar&&atG&&atG.visible){x.fillStyle='#2f7a45';x.fillRect(X(kar.x)-6,Z(kar.z)-6,12,12)}}{x.fillStyle='#ff6f5e';for(const p of SP)if(p.b.type!='castle')x.fillRect(X(p.x)-6,Z(p.z)-6,12,12)}
 for(const u of U)if(u.hp>0&&(!u.team||u.wave||u.hold||known(u.x,u.z))){x.fillStyle=u.team?'#b00028':u.key?'#fff':'#0b7d78';const r=u.key?5:isB(u)?9:3;x.beginPath();x.arc(X(u.x),Z(u.z),r,0,7);x.fill()}
 x.strokeStyle='#fff';x.lineWidth=2;x.strokeRect(X(cm.x)-cm.d*.9,Z(cm.z)-cm.d*.7,cm.d*1.8,cm.d*1.4)}
const ov=$('ov'),ox=ov.getContext('2d');
const SPN={pazar:'Pazar yeri',barracks:'Kışla',archery:'Okçuluk alanı',stable:'Ahır',magara:'Mağara',kapi:'Ahşap kapı',koy:'Köy meydanı',evi:'Savaşçı evi',bdk:'Burritos de Kadas',castle:'Büyük kale',kabir:'Büyük mezar',ckapi:'Cehennemin Kapısı',skapi:'Kentin kapısı',kent:'Kent merkezi'};
// tapınak bayrağı: seçili kahraman tapınağa gelince çıkan tuş
let cekU=0,cekS=null;const cekD=document.createElement('button');cekD.id='cekB';cekD.type='button';cekD.hidden=true;$('hud').append(cekD);cekD.onclick=()=>{cekD.blur();if(cekS)cekBas(cekS)};
function cekY(u,s){return u.hp>0&&!u.away&&hyp(u.x-s.x,u.z-s.z)<6.5}
function cekKim(s){return Object.values(hero).find(u=>u&&sel.has(u)&&cekY(u,s))}
function cekBas(s){const u=cekKim(s);if(!u||s.own==0||s.cek||foes(s.x,s.z,6.5).length)return false;s.cek=u;u.gx=u.x;u.gz=u.z;u.ord=u.tg=null;u.force=false;ring(s.x,s.z,6,0xffd05a,.8);snd(330,.5,.08,'triangle',620);return true}
function cekGor(){const s=phase&&!over&&!partG&&!sahG&&!paused?SH.find(s=>s.own!=0&&!s.cek&&cekKim(s)):null;cekS=s||null;if(s){const [x,y,z]=scr(s.x,7.4,s.z),d=foes(s.x,s.z,6.5).length>0,m=d?'Önce düşmanları temizle':'Bayrağı göndere çek';if(cekD.textContent!=m){cekD.textContent=m;cekD.disabled=d}cekD.style.left=cl(x,120,innerWidth-120)+'px';cekD.style.top=cl(y-62,70,innerHeight-190)+'px'}if(cekD.hidden!=!s)cekD.hidden=!s}
document.fonts&&document.fonts.load('700 17px Skranji','Aağışöüçİ');
function overlay(){cekGor();const w=innerWidth,h=innerHeight;ox.clearRect(0,0,w,h);hover();if(phase<1)return;if(partG)return partiAd();ox.textAlign='center';ox.font='800 13px Nunito,sans-serif';
 for(let i=yazi.length;i--;){const a=yazi[i],q=(performance.now()-a.t)/1500;if(q>=1){yazi.splice(i,1);continue}const [x,y,z]=scr(a.x,4.8+q*2.2,a.z);if(z<1){ox.globalAlpha=Math.min(1,3-3*q);ox.lineWidth=4;ox.strokeStyle='#33113d';ox.font='800 16px Nunito,sans-serif';ox.strokeText(a.s,x,y);ox.fillStyle='#ffd05a';ox.fillText(a.s,x,y);ox.globalAlpha=1;ox.font='800 13px Nunito,sans-serif'}}
 const bar=(x,y,W2,k,c,s)=>{ox.fillStyle='#1a0620bb';ox.fillRect(x-W2/2-1,y-1,W2+2,6);ox.fillStyle=c;ox.fillRect(x-W2/2,y,W2*cl(k,0,1),4);if(s){ox.fillStyle='#7ff0ff';ox.fillRect(x-W2/2,y-3,W2*cl(s,0,1),2)}};
 // bina adları: oyma ahşap tabela havasında yazı, altın iç renk
 const ad=(t,x,y)=>{const f=ox.font,g=ox.createLinearGradient(0,y-14,0,y+3);g.addColorStop(0,'#ffe58a');g.addColorStop(1,'#ff9d2e');ox.font="700 17px Skranji,'Baloo 2',Nunito,sans-serif";ox.lineJoin='round';ox.lineWidth=5;ox.strokeStyle='#2e0f14';ox.strokeText(t,x,y);ox.fillStyle=g;ox.fillText(t,x,y);ox.font=f};
 const txt=(t,x,y,c='#fff')=>{ox.lineWidth=3;ox.strokeStyle='#33113d';ox.strokeText(t,x,y);ox.fillStyle=c;ox.fillText(t,x,y)};
 for(const u of U){if(u.hp<=0||u.cik>0)continue;const top=u.type=='castle'?20:u.type=='trol'?7.4:u.type=='ckapi'?18.5:u.type=='skapi'?11.5:u.type=='kabir'?15.5:u.type=='kent'?7:u.type=='keep'?12.9:u.type=='evi'?10:u.type=='bigtower'?11.8:u.type=='tower'?9:u.type=='bdk'?8.8:u.type=='kapi'||u.type=='magara'?7.4:u.b?6:u.type=='vali'?HERO*valiK+1:u.type=='melek'?HERO*MELEK+2:u.type=='lucifer'?HERO*LUS+3.4:u.type=='cav'?3.8:u.key?(OWN[u.key]?3.6:4.8):3.4;const [x,y,z]=scr(u.x,top+(u.y||0)+ucY(u),u.z);if(z>1||x<-20||x>w+20||y<-20||y>h+20)continue;
  if(u.key){if(u.hp<u.max*.99||sel.has(u))bar(x,y,36,u.hp/u.max,'#5fd068',u.sh/300)}else if(isB(u)){bar(x,y,130,u.hp/u.max,'#ff3b8a');txt(u.son?(u.acik>0?'Ölüm Valisi: şimdi saldırın!':'Ölüm Valisi (kalkanlı: az yaralanır, Aile Bağı kalkanı kırar)'):u.type=='melek'?'Korku Meleği':u.type=='lucifer'?'LUCIFER':'Ölüm Valisi',x,y-6)}else if(u.b){if(SPN[u.type]||u.gl)ad((u.gl?'★ ':'')+(!SPN[u.type]?BD[u.type][0]:u.type=='castle'&&phase<5?'Eski taco ve burrito merkezi':u==gate&&st2=='hazir'&&u.hp==u.max?'Ahşap kapı (kırmak için sağ tıkla)':SPN[u.type]),x,y-(u.q>0?24:8));if(u==gate&&u.hp<u.max||!u.nt&&(u.hp<u.max||u.type=='keep'||u.type=='castle'))bar(x,y,60,u.hp/u.max,'#ffb52e');if(u.q>0)txt('Eğitim '+Math.ceil(u.q)+(u.ql&&u.ql.length?' (+'+u.ql.length+')':''),x,y-8)}else{const s=sel.has(u),az=u.hp<u.max*(sel.size>30?.6:1);if(az||s){if(!az&&sel.size>30)ox.globalAlpha=.55;bar(x,y,20,u.hp/u.max,u.team?'#ff4b4b':u.gl?'#ffd05a':'#5fd068',u.sh/50);ox.globalAlpha=1}}}
 {const h=hero[focus],t=h&&h.hp>0&&sel.has(h)&&aim(h);if(t){const [x,y,z]=scr(t.x,t.b?5:3.4,t.z);if(z<1){ox.font='800 22px Nunito,sans-serif';txt('▼',x,y-8,'#ff3b3b');ox.font='800 13px Nunito,sans-serif'}}}
 for(const p of PL)if(!p.b&&openPl(p)){const [x,y,z]=scr(p.x,.4,p.z);if(z<1){ox.font='800 26px Nunito,sans-serif';txt('+',x,y+8,'#ffe27a');ox.font='800 13px Nunito,sans-serif'}}
 if(phase==2){const [x,y,z]=scr(0,13.5,GZ-3);if(z<1)ad('Büyük mezar',x,y);if(st2=='bayrak'){const [a,b,c]=scr(0,5.5,GZ+5);if(c<1){txt('Siyah bayrağı indir',a,b);bar(a,b+4,80,capP,'#17b5ae')}}}
 for(const s of SH){const [x,y,z]=scr(s.x,7.4,s.z);if(z<1){ad(s.own==0?'Bizim tapınak':'Tapınak',x,y);if(Math.abs(s.p)<1&&s.p)bar(x,y+4,s.cek?84:46,Math.abs(s.p),s.p>0?'#17b5ae':'#b04be0')}}}
// ---------- çizim döngüsü
const selM=new T.InstancedMesh(selG,new T.MeshBasicMaterial({color:0xffffff,side:2,transparent:true,opacity:.85,depthWrite:false}),260);selM.frustumCulled=false;scene.add(selM);
// ---------- kahramanlar (Efe Mert, 26.12.2026): daha büyük, isimsiz, sol üstte fotoğraflı kart, yeteneğe özel hareket
const YUZ={dobbie:(VERI[175]),efe:(VERI[176]),gustavo:(VERI[177]),sofie:(VERI[178]),yagmur:(VERI[179])};
const KB=1.35,KBK=1.4,KRNK={efe:0xff4a2e,yagmur:0x3fb4ff,dobbie:0x2fd08a,sofie:0xff6fb5,gustavo:0xffd05a};
for(const k in KRNK)hsh[k].userData.bs=hsh[k].scale.x;
// her kahramanın ayağında kendi renginde halka: kalabalıkta yeri belli olur
const halM=new T.InstancedMesh(selG,new T.MeshBasicMaterial({color:0xffffff,side:2,transparent:true,opacity:.9,depthWrite:false}),5);halM.frustumCulled=false;for(let i=0;i<5;i++)halM.setColorAt(i,new T.Color(0xffffff));scene.add(halM);
const halC=new T.Color(),wpV=new T.Vector3();
function boyHal(){let n=0;for(const k in KRNK){const g=hsh[k],u=hero[k];g.scale.setScalar(g.userData.bs*(phase&&!partG?OWN[k]?KBK:KB:1));if(phase&&!partG&&!sahG&&u&&u.hp>0&&!u.away){dum.position.set(u.x,.1,u.z);dum.rotation.set(0,0,0);dum.scale.setScalar(OWN[k]?1.25:1.5);dum.updateMatrix();halM.setMatrixAt(n,dum.matrix);halM.setColorAt(n++,halC.set(KRNK[k]))}}halM.count=n;halM.instanceMatrix.needsUpdate=true;halM.instanceColor.needsUpdate=true}
// hareket süreleri (sn)
const PSU={pala:1.55,nara:1.5,gunes:1.3,donus:2,omuz:1.1,yildpala:1.6,ayaz:1.5,simsek:1,saganak:1.8,kasirga:1.7,sifa:1.9,buzfir:1.6,firkal:1.5,meydan:1.5,gogus:1.6,gulle:1.1,cifte:1.7,buzpati:1.5,sis:1.6,ay:2,sombrero:1.6,aile:2};
// eklemler her karede sıfırdan başlar; bir önceki hareketten eğri kol, bacak kalmaz
const pozSil=g=>{for(const b of g.children[0].skeleton.bones)b.rotation.set(0,0,0)};
const yum=q=>{q=cl(q,0,1);return q*q*(3-2*q)};
function poz(g,u,dt){const h=u.hr;if(!h)return;h.t+=dt;const k=h.t/h.d;if(k>=1||partG||sahG){u.hr=null;return}
 const K=g.children[0].skeleton.bones,S=Math.sin,C2=Math.cos,t=h.t,B=g.scale.x,id=h.id,e=yum(Math.min(k*5,(1-k)*4)),w=S(PI*k),
  // eklemi hedef duruşa yumuşakça götürür
  d=(i,x,y=0,z=0,m=e)=>{const r=K[i].rotation;r.x+=(x-r.x)*m;r.y+=(y-r.y)*m;r.z+=(z-r.z)*m},
  yuk=m=>K[0].position.y+=m/B,// dünya ölçüsünde yükselme
  iz=(i,x,y,z,c,n=1,s=.7,vy=.6)=>{if(!dt)return;if(low>1)n=Math.ceil(n/2);const b=K[i]||i,y0=i===0?1.9:i===1?.8:.3;b.updateWorldMatrix(true,false);for(let j=0;j<n;j++){wpV.set(x,y,z).applyMatrix4(b.matrixWorld);pt(wpV.x+(R()-.5)*y0,wpV.y+(R()-.5)*y0*.6,wpV.z+(R()-.5)*y0,(R()-.5)*1.6,vy+R()*.8,(R()-.5)*1.6,.3+R()*.3,s*(.55+R()*.4),.1,c,.6,1)}},
  halka=(r,y,c,n,hz)=>{if(!dt)return;for(let i=0;i<n;i++){const a=t*hz+i*PI*2/n;pt(u.x+C2(a)*r,y,u.z+S(a)*r,0,.7,0,.5,.75,.1,c,.95,1)}},
  // atlayış: eski yerinden yeni yerine kavis çizer. 1 havada, 2 yere indiği an, 0 yerde
  ucus=(m,yk)=>{const q=Math.min(1,k/m);if(q<1){g.position.x=h.x+(u.x-h.x)*q;g.position.z=h.z+(u.z-h.z)*q;yuk(yk*S(PI*q));return 1}if(!h.in){h.in=1;return 2}return 0},
  atil=(v,m)=>{g.position.x+=S(u.a)*m*v;g.position.z+=C2(u.a)*m*v};
 g.updateMatrixWorld(true);
 if(OWN[u.key]){// köpek: 0 gövde, 1 baş, 2 kuyruk, 3-4 ön, 5-6 arka, 7-10 alt bacaklar
  const F=(a,b=a,z=0)=>{d(3,a,0,z);d(4,b,0,-z)},A=(a,b=a)=>{d(5,a);d(6,b)},alt=(o,a)=>{d(7,o);d(8,o);d(9,a);d(10,a)},
   saha=a=>{K[0].rotation.x-=a;K[0].position.y+=S(Math.abs(a))*.3},// arka ayaklarına kalkar
   uluma=c=>{saha(.42*e);A(.42);F(.1);d(1,-.95+.06*S(t*24));d(2,-.7,.2*S(t*9));if(R()<.6)iz(1,0,.15,.3,c,1,.9,1.9)};
  if(id=='meydan'){const v=Math.abs(S(PI*2*k));saha(.8*v);A(.8*v);F(-.9*v+.5*S(t*26)*v,-.9*v-.5*S(t*26)*v);alt(.7*v,-.2*v);d(1,.45*v+.15*S(t*30));d(2,-.6);g.scale.multiplyScalar(1+.12*v);if(v>.7)iz(1,0,.05,.32,0xff5a8a,2,.9)}
  else if(id=='gogus'){saha(.28*e);A(.28);F(-.15,-.15,.35);d(1,-.3);d(2,-.8);g.scale.multiplyScalar(1+.2*e);halka(2.1,.8+w*1.6,0x2fe0c8,2,9)}
  else if(id=='gulle'){const f=ucus(.42,3.4);if(f==1){const q=k/.42;K[0].rotation.x+=yum(q)*PI*2;F(.9);A(-.9);alt(.8,-.8);iz(0,0,0,0,0xffa24a,3,1.1)}else{if(f==2){dust(u.x,u.z,3,12);shake(u.x,u.z,.4)}K[0].position.y-=.12*e;K[0].rotation.x+=.18*e;F(-.75);A(.5);alt(.5,-.5);d(1,-.25)}}
  else if(id=='omuz'){const v=S(PI*Math.min(1,k*1.5));K[0].rotation.x+=.22*v;atil(v,1.7);yuk(.5*S(PI*Math.min(1,k*3)));F(-1*v);A(.95*v);d(1,.35*v);iz(0,0,.1,.4,0xff7ab0,2)}
  else if(id=='cifte')uluma(0xc58bff);
  else if(id=='ay'){uluma(0xf4f8ff);halka(.4,4.8*(.6+.4*e),0xf4f8ff,3,5)}
  else if(id=='firkal'){d(0,0,0,.34*S(t*38));d(1,.1,0,-.4*S(t*38));d(2,0,1.1*S(t*38));F(0,0,.18);iz(0,0,.25,0,0x7ff0ff,2,.7,1.6)}
  else if(id=='buzpati'){const a=yum(k)*PI*4;g.position.x+=S(a)*1.4*e;g.position.z+=(1-C2(a))*e;K[0].rotation.y+=a;K[0].rotation.z-=.3*e;F(-.55,-.3,.35);A(.55,.35);d(1,-.1);d(2,-.3,.4);iz(3,0,-.35,0,0xbdf6ff,3,.7,.3)}
  else if(id=='sis'){const a=k*PI*6;g.position.x+=C2(a+1)*1.5*e;g.position.z+=S(a+1)*1.5*e;K[0].rotation.y+=(-a-1-u.a)*e;K[0].rotation.z+=.25*e;const q=S(t*24)*.8;F(q,q*.7);A(-q,-q*.7);d(2,-.9);if(dt&&R()<.7)pt(g.position.x,.6,g.position.z,0,.7,0,.9,1.2,3,0xe9e2ff,.5,0,0,1)}
  else if(id=='ayaz'){const v=Math.min(1,k*3)*(k>.8?(1-k)*5:1);K[0].rotation.x+=.26*v;F(-.85*v);alt(.3*v,0);A(-.26*v);d(1,-.05,.25*S(t*5));d(2,-1);for(let i=0;i<2&&dt;i++)pt(u.x+S(u.a)*2,1.5,u.z+C2(u.a)*2,S(u.a)*7+(R()-.5)*2,.2,C2(u.a)*7+(R()-.5)*2,.45,.5,1.2,0xa8e4ff,.38,1)}
  else if(id=='buzfir'){const v=Math.abs(S(PI*3*k));yuk(1.2*v);F(-.8*v);A(.8*v);d(1,-.3);K[0].rotation.y+=yum(k)*PI*2;iz(0,0,.1,0,0xffffff,2)}
  else if(id=='aile'){const v=S(PI*k);yuk(2.2*v);saha(.55*v);F(-1*v);A(.75*v);d(1,-.6);iz(0,0,0,0,KRNK[u.key],2,.9)}
  return}
 // insan: 13-14-15 silah kolu, 9-10-11 öteki kol, 20-21 ve 16-17 bacaklar. Kolda -x öne kalkar, dışa açılma 13'te +z, 9'da -z
 const y=u.key=='yagmur';let egi=0,son=null;// asanın öne eğilmesi
 const uc=(c,n=2,s)=>y?son=[c,n,s]:iz(15,-.02,-.16,.75,c,n,s),kesk=()=>{if(!y)d(15,1.35)},// bıçak kolun uzantısı olur
  sag=(x,z=.2,f=-.1,yy=0)=>{d(13,x,yy,z);d(14,f)},sol=(x,z=.25,f=-.3)=>{d(9,x,0,-z);d(10,f)},
  hamle=(m=1)=>{d(16,-.75*m);d(17,.65*m);d(20,.6*m);d(21,.2*m);K[0].position.y-=.09*m*e},// ileri adım
  diz=(m=1)=>{d(16,-1.45*m);d(17,1.45*m);d(20,.1*m);d(21,1.5*m);K[0].position.y-=.37*m*e},// tek diz üstüne çöker
  sark=(m=1)=>{d(16,.25*m);d(17,.5*m);d(20,.05*m);d(21,.3*m)};// havada sarkan bacaklar
 if(id=='pala'){if(k<.1){const q=yum(k/.1);kesk();sag(.9*q,1*q,-.6);sol(-.3*q,.7);d(2,0,-.7*q);d(1,-.1*q)}else if(k<.84){const q=yum((k-.1)/.1);sag(.9-2.45*q,1-.75*q,-.6+.5*q);sol(.25*q,.9);d(2,0,-.7+1.15*q);d(1,.26*q);d(5,0,-.25*q);hamle(q)}else{const q=(k-.84)/.16;sag(-1.9+.3*q,.3,-.3);sol(-.1,.6);d(1,-.12);d(2,0,.2);yuk(.3*S(PI*q))}}
 else if(id=='nara'){const v=.05*S(t*36);kesk();sag(-2.85+v,.28,-.08);sol(-.55-v,1.15,-1.35);d(1,-.22);d(2,-.12);d(5,-.42+v);d(16,-.15,0,-.26);d(20,.1,0,.26);g.scale.multiplyScalar(1+.14*w);yuk(.45*S(PI*Math.min(1,k*3.2)));uc(0xff9a1c,2);if(R()<.35)iz(5,0,-.05,.6,0xffc85a,1,.5)}
 else if(id=='gunes'){const f=ucus(.36,4.6);kesk();if(f==1){sag(-2.75,.1,-.35);sol(-2.6,.1,-.4);d(1,-.3);d(2,-.2);d(5,.1);d(16,-1);d(17,1.3);d(20,.35);d(21,1.1);uc(0xffe27a,5,1)}else{if(f==2){dust(u.x,u.z,4,16);shake(u.x,u.z,.6)}sag(-.75,.05,-.1);sol(-.65,.1,-.35);d(1,.6);d(2,.25);d(5,-.45);diz();uc(0xffb52e,2)}}
 else if(id=='donus'){kesk();sag(-.15,1.5,-.05);sol(-.1,1.35,-.25);d(1,.12);d(2,0,-.25);d(16,-.45);d(17,.5);d(20,.35);d(21,.5);yuk(.35*e);uc(0xffe27a,4)}
 else if(id=='omuz'){const v=S(PI*Math.min(1,k*1.5));sol(-1.15,-.15,-1.75);sag(.7,.6,-.7);d(1,.5);d(2,.1,-.75);d(5,-.3,.6);atil(v,1.8);const q=S(t*16);d(16,q*.95);d(17,.2+.7*Math.max(0,q));d(20,-q*.95);d(21,.2+.7*Math.max(0,-q));iz(9,0,-.05,.1,0xff7ab0,2)}
 else if(id=='yildpala'&&!y){const v=k<.62;kesk();if(v){sag(-3.02,.05,-.03);sol(-.1,.95,-.4);d(1,-.12);d(5,-.45);yuk(.8*S(PI*Math.min(1,k/.62)));sark(.8);if(dt&&R()<.22)flash(u.x,u.z,1.4,0x7ff0ff)}else{sag(-.55,.9,-.1);sol(-.35,1.05,-.5);d(1,.28);d(2,0,-.4);hamle(1.1)}uc(0x7ff0ff,5)}
 else if(id=='ayaz'){kesk();if(k<.28){sag(-2.8,.1,-.3);sol(-2.55,.15,-.45);d(1,-.25)}else{sag(-.55,-.1,-.12);sol(-.6,-.05,-.4);d(1,.42);d(2,.15);d(5,-.25);diz();halka(1.2+k*2.6,.4,0xbdf6ff,3,6)}uc(0xbdf6ff,3)}
 else if(id=='simsek'||id=='yildpala'){const q=yum((k-.18)/.16);sag(.55-2.15*q,.25,-.75+.65*q);sol(-.6+.9*q,.75,-.6);d(1,-.1+.36*q);d(2,0,.45-.75*q);hamle(q);egi=1.15*q;uc(0x9ff6ff,4)}
 else if(id=='saganak'||id=='firkal'){sag(-2.35+.2*S(t*7),.45+.22*C2(t*7),-.25);sol(-2.5,.6+.15*S(t*5),-.25);d(1,-.16);d(5,-.42);yuk((1+.12*S(t*6))*e);sark();egi=.25*S(t*7);uc(id=='firkal'?0x7ff0ff:0x8fe3ff,3);halka(1.6,.5+w*2.6,0x8fe3ff,2,8)}
 else if(id=='kasirga'){K[0].rotation.y+=yum(k)*PI*6;sag(-.25,1.35,-.15);sol(-.25,1.45,-.1);d(5,-.3);yuk(1.7*w);sark();halka(1.2+w,.4+k*3.4,0xbdeeff,3,14);uc(0xbdeeff,1)}
 else if(id=='sifa'){sag(-.95,1.05+.08*S(t*3),-.45);sol(-1.05,1.1+.08*S(t*3),-.35);d(1,-.2);d(2,-.12);d(5,-.38);yuk((.65+.12*S(t*5))*e);sark(.8);halka(1.8,.3+((t*1.6)%1)*3.2,0x7dffb0,3,3);uc(0x7dffb0,1)}
 else if(id=='buzfir'){if(k<.4){const q=yum(k/.3);sag(-2.8*q,.2,-.15);sol(-2.6*q,.35,-.25);d(1,-.18);d(5,-.35);yuk(1.5*S(PI*Math.min(1,k/.4)*.5));sark()}else{if(!h.in){h.in=1;ring(u.x,u.z,5,0xe8fbff,.6);shake(u.x,u.z,.3)}yuk(1.5*Math.max(0,1-(k-.4)/.07));sag(-.9,.1,-.35);sol(-.35,1.15,-.35);d(1,.38);d(5,-.15);diz()}uc(0xe8fbff,4)}
 else if(id=='sombrero'){if(k<.2){const q=yum(k/.2);sol(-2.75*q,.1,-1.15);sag(-.2,.6,-.6);d(2,0,-.65*q);d(1,-.12)}else if(k<.78){const q=yum((k-.2)/.13);sol(-2.75+1.25*q,-.15+1.05*q,-1.15+1.1*q);sag(.5,.75,-.7);d(1,.3*q);d(2,0,-.65+1.35*q);d(5,-.2);hamle(q)}else{sol(-2.7,.15,-.7);sag(-.2,.5,-.6);d(5,-.3);d(1,-.12);yuk(.55*S(PI*(k-.78)/.22))}iz(11,0,-.1,.05,0xffb24a,1)}
 else if(id=='aile'){kesk();sag(-2.85,.35,-.1);sol(-2.75,.45,-.15);d(1,-.2);d(5,-.35);K[0].rotation.y+=yum(k)*PI*2;yuk(2.3*w);sark(1.2);iz(3,0,0,0,KRNK[u.key],3,1)}
 if(y){const a=K[15].children[K[15].children.length-1],q=-(K[13].rotation.x+K[14].rotation.x+K[1].rotation.x+K[2].rotation.x+K[0].rotation.x)+egi;a.rotation.x+=(q-a.rotation.x)*e;a.rotation.z+=(-K[13].rotation.z-a.rotation.z)*e;if(son)iz(a,0,.93,0,...son)}}
// sol üst kahraman kartı: fotoğraf, can, altında yetenekler
const kartEl=document.createElement('div');kartEl.id='hk';kartEl.hidden=true;kartEl.innerHTML='<div class="us"><img alt=""><div><b></b><i><u></u></i><em></em></div></div>';kartEl.append($('skills'));$('hud').append(kartEl);let kartK='';
function kart(){kartEl.hidden=$('skills').hidden;if(kartK!=focus&&YUZ[focus]){kartK=focus;kartEl.querySelector('img').src=YUZ[focus];kartEl.querySelector('.us b').textContent=NM[focus]}kartCan()}
function kartCan(){const h=hero[focus];if(h&&!kartEl.hidden){kartEl.querySelector('.us u').style.width=100*Math.max(0,h.hp)/h.max+'%';kartEl.querySelector('.us em').textContent=Math.ceil(Math.max(0,h.hp))+' / '+Math.round(h.max)}}
const dayC=[0xf3b27a,0xffe9d8,0x8a6472,0xffe6c4].map(c=>new T.Color(c)),nigC=[0x3a2160,0xb7a0ff,0x4a2a5c,0xa99cff].map(c=>new T.Color(c));
// vuruş eğrisi: -1 silah geride/havada, +1 vuruş anı, 0 dinlenme
const engd=u=>!!(u.tg&&u.tg.hp>0&&!(u.frz>0)&&!(u.fear>0)&&dist(u,u.tg)-u.tg.r<u.rng+.8);
function swing(u,on){if(u.ani>0){const p=1-Math.min(1,u.ani/.3);return p<.35?-1+2*p/.35:1-(p-.35)/.65}const hz=u.type=='trol'?.8:.5;if(!on||u.bek||!(u.cd<hz))return 0;const w=1-Math.max(0,u.cd)/hz;return -w*w*(3-2*w)}
const pm=new T.Matrix4(),pe=new T.Euler(),pw2=new T.Matrix4();
function limbs(M,i,V,A,c){dum.updateMatrix();for(let k=0;k<5;k++){const m=M[k];if(!m)continue;if(k){pm.makeRotationFromEuler(pe.set(A[k][0],0,A[k][1]||0));pm.setPosition(V[k][0],V[k][1],V[k][2]+(A[k][2]||0));pw2.multiplyMatrices(dum.matrix,pm);m.setMatrixAt(i,pw2)}else m.setMatrixAt(i,dum.matrix);m.setColorAt(i,c)}}
function soldier(u,ty,M,i,dt){const on=engd(u),v=swing(u,on),b=Math.max(0,v),t=time*(ty=='trol'?4.2:u.team&&ty!='cav'?7.2:8.2)+u.ph,w=u.mv>0,s=Math.sin(t),cav=ty=='cav',bow=ty=='archer'||ty=='turkok',gun=ty=='yenice',h=u.hit>0?Math.sin(Math.min(1,u.hit/.28)*PI):0;
 u.low=(u.low||0)+((on?1:0)-(u.low||0))*Math.min(1,dt*8);const L=u.low,kick=gun&&u.ani>0?Math.sin(u.ani/.3*PI):0,go=bow||gun?0:cav?.25:.4;
 dum.position.set(u.x+Math.sin(u.a)*b*go+(u.hx||0)*h*.28,(w?Math.abs(s)*(cav?.2:.1):0)+(u.y||0),u.z+Math.cos(u.a)*b*go+(u.hz||0)*h*.28);
 const arm=ty=='spear'?[1.25*L,0,L*(-1.7+(v<0?v*.5:v*1.2))]:cav?[w?s*.04:0,0,v<0?v*.45:v*.9]:bow?[0,0,v<0?v*.4:0]:gun?[-.2*kick,0,-.2*kick]:[v<0?v*1.6:v*.6-(w?s*.25:0),v*.18];
 dum.rotation.set((w?.1:0)+(cav?.04:.17)*v*(bow||gun?0:1)-h*.32-kick*.1,u.a+(ty=='spear'||cav||bow||gun?0:v*.28)+(on&&!w?Math.sin(time*2.3+u.ph)*.06:0),w?s*.05:0);dum.scale.setScalar(1);if(u.uc||u.hv>0)eUcus(u,dt);satir(M,i,v?32+Math.round((v+1)*15.5):w?Math.floor(((t/(PI*2))%1)*32)&31:L>.96?48:L<.04?64:73+Math.round(L*7));
 const q=w?s*(cav?.6:.65):L*.22;limbs(M,i,PVT[ty],[0,arm,[(w&&!bow?s*.25:0)-L*(bow?.1:.3)-h*.5],[q],[-q]],col)}
function corpse(d,M,i){const u=d.u,k=Math.min(1,d.t/.42),f=k*k,z=Math.max(0,d.t-(low?2.1:6)),cav=u.type=='cav',o=k<1?0:Math.max(0,.12-(d.t-.42))*Math.sin((d.t-.42)*26);
 const sy=u.sur?Math.min(1,d.t/.7):0;dum.position.set(u.x+(u.sur?Math.sin(u.sa)*3.4*sy:(u.hx||0)*f*.7),.22*f-z*.9+(u.y||0)*(1-sy*sy),u.z+(u.sur?Math.cos(u.sa)*3.4*sy:(u.hz||0)*f*.7));dum.rotation.set(cav?0:d.s*(PI/2)*f-o,u.a+d.r*f,cav?d.s*(PI/2)*f:0);dum.scale.setScalar(1);if(d.uc)eCeset(d);
 satir(M,i,65+Math.min(7,Math.floor(k*7.99)));limbs(M,i,PVT[u.type],[0,[-1.1*f*(.4+d.b),.5*f],[-.7*f,-.6*f],[.45*f*d.b],[-.35*f]],col)}
function render(dt){if(flags.length)flutter();boyHal();GK.setFromProjectionMatrix(gm4.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));{let n=0;for(const m of ORDU)n+=m.count;ORDU.sd=!partG&&cm.d>21||n>(ORDU.sd?85:105)?1:0;for(const m of ORDU)m.geometry=m.userData.ag[ORDU.sd]}const cnt=inst.map(o=>Object.fromEntries(Object.keys(o).map(k=>[k,0])));let sn=0;
 for(const u of U){if(partG||u.b||u.hp<=0||u.key||isB(u)||u.type=='gustavo'||u.cik>0||disari(u.x,u.z))continue;const ty=u.mel>0?'yenicek':u.type=='archer'&&!u.team?'turkok':u.type,M=inst[u.team][ty],i=cnt[u.team][ty]++;if(i>=M[0].instanceMatrix.count){cnt[u.team][ty]--;continue}
   col.set(u.frz>0?0x7fd8ff:u.fear>0?0xd6a6ff:u.risen?0xa8ffb8:u.slow>0?0xb8e4ff:u.hit>.12?0xffc4b0:u.buff>0?0xffd9a0:0xffffff);soldier(u,ty,M,i,dt)}
 for(let n=dead.length;n--;){const d=dead[n],u=d.u;d.t+=dt;if(d.t>(low?2.9:6.8)){dead.splice(n,1);continue}if(disari(u.x,u.z))continue;const ty=u.type=='archer'&&!u.team?'turkok':u.type,M=inst[u.team][ty],i=cnt[u.team][ty]++;if(i>=M[0].instanceMatrix.count){cnt[u.team][ty]--;continue}col.set(u.risen?0x8fd99c:0xc9bcc0);corpse(d,M,i)}
 for(const e of [0,1])for(const t in inst[e])for(const m of inst[e][t])if(m){m.count=cnt[e][t];m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
 for(const u of sel)if(u.hp>0&&sn<260){dum.position.set(u.x,.12,u.z);dum.rotation.set(0,0,0);dum.scale.setScalar(u.key?1.85:.8);dum.updateMatrix();selM.setMatrixAt(sn++,dum.matrix)}selM.count=sn;selM.material.opacity=sn>30?.4:.85;selM.instanceMatrix.needsUpdate=true;
 const an=(g,u)=>{const L=g.userData.L,t=(phase?time:performance.now()/1000)*7.8+u.ph,w=u.mv>0?1:0,q=Math.sin(t)*.7*w;g.position.set(u.x,(w?Math.abs(Math.sin(t))*.1:Math.sin(t*.25)*.02)+ucY(u)+zipY(u),u.z);if(u.spin>0){g.rotation.y+=Math.min(dt,u.spin)*(u.spR||25);u.spin-=dt;if(u.spin<=0)u.spR=0}else g.rotation.y=u.a;L[0].rotation.x=q;L[1].rotation.x=-q;const sv=u.key=='efe'||u.key=='gustavo'||isB(u),v=sv?swing(u,engd(u)):0,hit=sv?(v<0?v*2.1:v*.35):u.ani>0?-1.9*Math.sin(Math.min(1,u.ani/.3)*PI):0;
  if(u.key&&OWN[u.key]){L[2].rotation.x=-q;L[3].rotation.x=q;L[4].rotation.y=Math.sin(t*1.4)*.5;g.rotation.x=hit*.05;if(g.userData.rig)g.userData.rig(t,w,u.ani)}else{L[2].rotation.x=-q*.7;L[3].rotation.x=q*.7+hit;if(g.userData.rig)g.userData.rig(t,w,v,engd(u))}};
 for(const k of HK)if(hero[k]&&hero[k].hp>0){pozSil(hsh[k]);an(hsh[k],hero[k]);if(hero[k].emo)emo(hsh[k],hero[k]);poz(hsh[k],hero[k],dt)}if(gusM.visible=!!(gus&&gus.hp>0)){pozSil(gusM);an(gusM,gus);if(gus.emo)emo(gusM,gus);poz(gusM,gus,dt)}gusM.userData.sap.visible=!hatT;hsh.efe.userData.pala.visible=!palaT||palaT.t<0;if(palaM.visible=!!palaT&&palaT.t>=0){palaM.position.set(palaT.x,1.9,palaT.z);palaM.rotation.set(0,time*24,.1)}if(hatM.visible=!!hatT){hatM.position.set(hatT.x,1.9,hatT.z);hatM.rotation.set(.12,time*22,0);if(dt){pt(hatT.x,1.9,hatT.z,0,.2,0,.45,2,.4,0xff8a2a,.7,1);pt(hatT.x,1.5,hatT.z,(R()-.5)*5,1,(R()-.5)*5,.5,.35,.06,0xffd070,1,1,-6)}}if(partG)partiTik(dt);if(boss)an(boss.m,boss);if(lusVar()){const g=lusM.userData;for(const w of g.W)w.rotation.y=w.userData.s*(.1+(boss.gok>0?.75*Math.sin(time*10):.28*Math.sin(time*2.2)));g.kuy.rotation.y=PI/2+.35*Math.sin(time*1.7)}if(boss&&boss.type=='melek'){melekM.position.y+=.35+.15*Math.sin(time*2);for(const w of melekM.userData.W)w.rotation.y=w.userData.s*(.28+.3*Math.sin(time*(boss.gok>0?11:boss.mv>0?6:2.6)))}
 night+=(nightT-night)*Math.min(1,dt*.8);scene.background.copy(dayC[0]).lerp(nigC[0],night);scene.fog.color.copy(scene.background);hemi.color.copy(dayC[1]).lerp(nigC[1],night);hemi.groundColor.copy(dayC[2]).lerp(nigC[2],night);sun.color.copy(dayC[3]).lerp(nigC[3],night);sun.intensity=.8-.2*night;rim.intensity=.26+.2*night;hemi.intensity=.6;uT.value+=dt;partic(dt);
 for(let i=fx.length;i--;){const f=fx[i];f.t+=dt;const k=f.t/f.life;if(k>=1){scene.remove(f.m);if(f.m.material!=mat)f.m.material.dispose();if(f.own)f.m.geometry.dispose();fx.splice(i,1)}else f.up(k,dt)}
 const P=phase?partG?.64:sahG?sahG.c[4]:.98:cm.p;let x=cm.x,z=cm.z,d=cm.d,y=cm.yaw,ly=1;if(!phase){menuNes();x=0;z=9;d=innerWidth<innerHeight?21:16.5;y=Math.sin(performance.now()/6000)*.22;ly=innerWidth<innerHeight?-.8:-1.5}
 cam.position.set(x+Math.sin(y)*Math.cos(P)*d,Math.sin(P)*d+1,z+Math.cos(y)*Math.cos(P)*d);if(shk>0){const q=performance.now()/1000,s=shk*shk*.9;cam.position.x+=Math.sin(q*61)*s;cam.position.y+=Math.sin(q*73+1)*s*.7}cam.lookAt(x,ly,z);cam.updateMatrixWorld();{const e=Math.max(0,d-42);scene.fog.near=60+e*1.3;scene.fog.far=150+e*1.9}
 {const h=Math.round(cl(d*1.25,30,108)/4)*4,uk=1.3*Math.max(1,h/64),c=sun.shadow.camera;if(c.right!=h){c.left=c.bottom=-h;c.right=c.top=h;c.far=131*uk;c.updateProjectionMatrix()}
  // gölge haritasını kendi noktalarına oturt: harita kayarken gölgeler titremesin
  const e=2*h/sun.shadow.mapSize.x,a=x*sR.x+z*sR.z,b=x*sU.x+z*sU.z,da=Math.round(a/e)*e-a,db=Math.round(b/e)*e-b,X=x+sR.x*da+sU.x*db,Y=sU.y*db,Z=z+sR.z*da+sU.z*db;sun.target.position.set(X,Y,Z);sun.position.set(X-28*uk,Y+44*uk,Z+24*uk)}
 eCiz(dt)}
const sR=new T.Vector3(0,1,0).cross(new T.Vector3(-28,44,24)).normalize(),sU=new T.Vector3(-28,44,24).normalize().cross(sR);
$('gec').onclick=()=>{partiGec();$('gec').blur()};function size(){ptU.uS.value=innerHeight*pr*.5/Math.tan(21*PI/180);ren.setPixelRatio(pr);ren.setSize(innerWidth,innerHeight,false);pBoy();cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();const q=Math.min(2,devicePixelRatio||1);ov.width=innerWidth*q;ov.height=innerHeight*q;ox.setTransform(q,0,0,q,0,0)}
addEventListener('resize',size);size();intro();
// ---------- ekler (Efe Mert, 26.12.2026): seviyeler, birlik grupları, öğretici, dayanma modu, yeni sesler
// 1) kahraman seviyeleri: yakınında ölen her düşman deneyim verir, kendi vurduğu daha çok verir
const SVM=10,XPT={trol:5,vali:40,melek:40,lucifer:60},xpG=n=>Math.round(14*Math.pow(n,1.6));
function xpVer(t,s){if(phase<1)return;const p=XPT[t.type]||1;for(const k in hero){const h=hero[k];if(!h||!(h.hp>0)||h.away||(h.sv||1)>=SVM)continue;const o=s&&s.key==k;if(!o&&hyp(h.x-t.x,h.z-t.z)>18)continue;
  h.xp=(h.xp||0)+p*(o?2.5:1)*(k=='gustavo'&&(h.sv||1)<(hero[me].sv||1)?2:1);while((h.sv||1)<SVM&&h.xp>=xpG(h.sv||1)){h.xp-=xpG(h.sv||1);svAt(h)}}}
let svIlk=0;
function svAt(h){h.sv=(h.sv||1)+1;h.max*=1.03;h.dmg*=1.03;h.hp=Math.min(h.max,h.hp+h.max*.25);const c=KRNK[h.key];ring(h.x,h.z,5,0xffd05a,.9);eSutun(h.x,h.z,1.5,11,c,1.3,1.1);for(let i=0;i<14;i++){const a=i/14*PI*2;pt(h.x+Math.cos(a)*1.3,.3,h.z+Math.sin(a)*1.3,0,2.2+R()*1.6,0,1,.42,.08,0xffe08a,1,1)}
  yazi.push({x:h.x,z:h.z,s:NM[h.key]+' '+h.sv+'. seviye!',t:performance.now()});sfx('seviye',null,0,.4);if(!svIlk){svIlk=1;say(NM[h.key],'Güçleniyorum! Her seviyede canım, vuruşum ve yeteneklerim artıyor.')}}
const svAl=()=>{const o={};for(const k in hero)if(hero[k]&&(hero[k].sv||hero[k].xp))o[k]=[hero[k].sv||1,Math.round(hero[k].xp||0)];return o};
function svKoy(o){for(const k in o||{}){const h=hero[k];if(!h)continue;const [n,x]=o[k],m=Math.pow(1.03,n-1);h.sv=n;h.xp=x;h.max*=m;h.dmg*=m;if(h.hp>0)h.hp=h.max}}
{const d=document.createElement('div');d.className='sev';d.innerHTML='<span></span><s><u></u></s>';kartEl.querySelector('.us>div').append(d)}

// 2) birlik grupları: Shift ya da Ctrl ile 8, 9, 0 grup yapar; tuşun kendisi grubu seçer, iki kez basınca oraya gider
const GRT={Digit8:8,Digit9:9,Digit0:10},grN=n=>n==10?'0':n,grL=n=>U.filter(u=>u.gr==n&&u.hp>0&&!u.team&&!u.b&&!u.away);let grSon=[0,0],grK='';
function grupYap(n){const S=new Set,K=new Set;for(const u of sel)if(u.hp>0&&!u.team&&!u.b)u.key?K.add(u):S.add(u.sq);if(!S.size&&!K.size)return say('Haberci','Önce birlik seç, sonra Shift ile '+grN(n)+' tuşuna bas.');for(const u of U){if(u.gr==n)u.gr=0;if(!u.team&&!u.b&&u.hp>0&&(K.has(u)||u.sq&&!u.key&&S.has(u.sq)))u.gr=n}dersO('grup');chord(523,659);say('Haberci','Grup '+grN(n)+' hazır: '+grL(n).length+' kişi. '+grN(n)+' tuşuna basınca hepsi seçilir.');grK=''}
function grupSec(n){const L=grL(n),t=performance.now();if(!L.length)return say('Haberci','Grup '+grN(n)+' boş. Birlik seçip Shift ile '+grN(n)+' tuşuna basarsan grup olur.');if(grSon[0]==n&&t-grSon[1]<450){cm.x=L.reduce((s,u)=>s+u.x,0)/L.length;cm.z=L.reduce((s,u)=>s+u.z,0)/L.length+2}grSon=[n,t];pick(L);grK=''}
function grupTus(e){const n=GRT[e.code];if(!n)return false;e.preventDefault();e.shiftKey||e.ctrlKey?grupYap(n):grupSec(n);return true}
function grupGor(){const g=$('grup'),V=[8,9,10].map(n=>grL(n)),as=[...sel].some(u=>u.hp>0&&u.sq&&!u.key),bos=[8,9,10].find((n,i)=>!V[i].length),on=V.map(L=>L.length>0&&L.length==sel.size&&L.every(u=>sel.has(u))),yeni=as&&bos&&!on.some(Boolean),k=V.map(L=>L.length).join()+on+yeni+bos;
 g.style.bottom=($('birlik').hidden?8:$('birlik').offsetHeight+14)+'px';if(k==grK)return;grK=k;g.innerHTML=V.map((L,i)=>L.length?`<button data-g="${8+i}" class="${on[i]?'on':''}" title="Grubu seç. İki kez tıklarsan oraya gider"><kbd>${grN(8+i)}</kbd>${L.length} kişi</button>`:'').join('')+(yeni?`<button class="yeni" data-y="${bos}" title="Seçtiklerini grup yap (Shift+${grN(bos)})">Grup yap <kbd>Shift+${grN(bos)}</kbd></button>`:'');g.hidden=!g.innerHTML}
$('grup').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.blur();b.dataset.y?grupYap(+b.dataset.y):e.shiftKey?grupYap(+b.dataset.g):grupSec(+b.dataset.g)};

// 3) öğretici: ilk bölümde adım adım, her adım yapılınca kendiliğinden geçer
const DK='dekadas-ders',yakin=(L,p)=>L.reduce((b,u)=>!b||hyp(u.x-p.x,u.z-p.z)<hyp(b.x-p.x,b.z-p.z)?u:b,null);
const DERS=[
 ['birlik','Askerlerinden birine <b>sol tıkla</b>. Bütün birlik birlikte seçilir.',()=>[...sel].some(u=>u.sq&&!u.key),()=>yakin(army(),hero[me])],
 ['git','Şimdi yolun ilerisinde boş bir yere <b>sağ tıkla</b>. Birlik oraya yürür.'],
 ['kamera','<b>Fare tekerleğini</b> çevir: yaklaşıp uzaklaşırsın. Fareyi ekranın kenarına götürünce harita kayar.',d=>Math.abs(cm.d-d.kd)>2],
 ['kendin',()=>`Şimdi kendini seç: soldaki fotoğrafına tıkla ya da <b>${HK.indexOf(me)+1}</b> tuşuna bas.`,()=>sel.has(hero[me]),()=>hero[me]],
 ['kisla','Kışlana <b>sol tıkla</b>, açılan listeden bir birlik eğit. Eğitim altın harcar.',()=>U.some(b=>b.b&&!b.team&&b.q>0),()=>U.find(b=>b.b&&!b.team&&b.type=='barracks')],
 ['grup','Birliklerini seç ve <b>Shift+8</b> tuşlarına bas: grup olurlar. Sonra <b>8</b> tuşu onları hemen seçer.'],
 ['saldir','Yolda iskeletler bekliyor. Yanlarına git ve bir iskelete <b>sağ tıkla</b>: seçtiklerin ona saldırır.',null,()=>yakin(U.filter(u=>u.team&&!u.b&&u.hp>0),hero[me])],
 ['skil','Kendini seç, yakınında düşman varken <b>Q</b> tuşuna bas: yeteneğini kullanırsın. Ötekiler <b>W, E, R</b> tuşlarında.',null,()=>yakin(U.filter(u=>u.team&&!u.b&&u.hp>0),hero[me])]];
function dersBasla(z){let o=0;try{o=localStorage.getItem(DK)}catch(e){}if(phase!=1||dayan||phone||o&&!z)return;ders={i:0};dersGor()}
function dersBit(yaz){if(!ders)return;ders=null;$('ders').hidden=true;if(yaz)try{localStorage.setItem(DK,1)}catch(e){}}
function dersGor(){const d=DERS[ders.i],e=$('ders');ders.kd=cm.d;ders.t=0;e.innerHTML=`<p>${typeof d[1]=='function'?d[1]():d[1]}</p><div><i>${ders.i+1} / ${DERS.length}</i><button data-d="g">Bu adımı geç</button><button data-d="k">Öğreticiyi kapat</button></div>`;e.hidden=false}
function dersIleri(ok){if(ok)chord(659,880);if(++ders.i>=DERS.length){dersBit(1);if(ok)say('Haberci','Hazırsın! Tapınağı al, mağarayı yık, kaleye ulaş. Bütün tuşlar P ile açılan ekranda yazıyor.')}else dersGor()}
function dersO(k){if(ders&&DERS[ders.i][0]==k&&(k!='git'&&k!='saldir'||[...sel].some(u=>u.hp>0)))ders.ok=1}
function dersTik(dt){if(!ders)return;if(phase!=1||over){dersBit(phase>1);return}$('ders').hidden=!!(partG||sahG);ders.t+=dt;const d=DERS[ders.i];if(ders.t>.6&&(ders.ok||d[2]&&d[2](ders))){ders.ok=0;return dersIleri(1)}
 const h=d[3]&&d[3]();if(h){const [x,y,z]=scr(h.x,(h.b?7:4.2)+Math.sin(performance.now()/170)*.35,h.z);if(z<1){ox.textAlign='center';ox.font='800 34px Nunito,sans-serif';ox.lineWidth=5;ox.strokeStyle='#33113d';ox.strokeText('▼',x,y);ox.fillStyle='#ffd05a';ox.fillText('▼',x,y)}}}
$('ders').onclick=e=>{const b=e.target.closest('button');if(!b||!ders)return;b.blur();b.dataset.d=='g'?dersIleri():dersBit(1)};
$('dersAc').onclick=()=>{if(phase!=1||dayan)return;setPause(false);dersBit();dersBasla(1)};

// 4) ses düzeyi: 70 olağan düzey, 100 daha yüksek
{let a=null;try{a=JSON.parse(localStorage.getItem('dekadas-ses'))}catch(e){}const S=$('ayS'),M=$('ayM');S.value=a&&a.s!=null?a.s:70;M.value=a&&a.m!=null?a.m:70;const uy=()=>{sesV=S.value/70;muzV=M.value/70;if(AU)AU.mute()};uy();
 S.oninput=M.oninput=()=>{uy();try{localStorage.setItem('dekadas-ses',JSON.stringify({s:+S.value,m:+M.value}))}catch(e){}};S.onchange=()=>{aud();sfx('kilic',null,0,.5)}}
function ayarGor(){$('dersAc').hidden=phase!=1||!!dayan;$('dayanB2').hidden=!dayan}

// 5) yetenek sesleri: hepsi burada üretilir. Her yetenek kendi sesini çıkarır
const SKSES={pala:[['kesik',.6]],nara:[['narab',.6]],gunes:[['ates',.8]],donus:[['donme',.7]],meydan:[['havla',.7]],gogus:[['kalkan',.55]],gulle:[['darbe',.75]],simsek:[['gok',.75]],saganak:[['yagmur',.6],['gok',.4]],kasirga:[['ruzgar',.75]],sifa:[['sifa',.55]],buzpati:[['buz',.55]],sis:[['ruzgar',.35]],ay:[['uluma',.6]],omuz:[['darbe',.65],['narab',.35]],buzfir:[['buz',.5],['ruzgar',.55]],yildpala:[['gok',.7],['kesik',.45]],cifte:[['uluma',.65],['uluma2',.5]],ayaz:[['kesik',.5],['buz',.5]],firkal:[['kalkan',.5],['gok',.5]],sombrero:[['sapka',.65]],aile:[['bag',.75],['darbe',.5]]};
function skSes(s,u){const L=SKSES[s.id];if(!L||!AU)return 0;for(const [k,g] of L)sfx(k,u.x,u.z,g);return 1}
// sesler oyun başlayınca tek tek hazırlanır, savaşta takılma olmaz
function ekSesHazir(){[...new Set(Object.values(SKSES).flat().map(a=>a[0])),'seviye'].forEach((k,i)=>setTimeout(()=>{try{AU.yapSes(k)}catch(e){console.error(e)}},700+i*220))}
function ekSes(k,{buf,nz,rg,kick,W,sr}){const S=Math.sin,P2=6.2832,
  // süzgeçli gürültü: f(k) kesim, g(k) yükseklik; k 0..1
  hava=(d,at,len,f,g,a)=>{let l=0,h=0;const s=at*sr|0,n=len*sr|0;for(let i=0;i<n&&s+i<d.length;i++){const q=i/n,c=cl(P2*f(q)/sr,.003,.9);l+=(W()-l)*c;h+=(l-h)*c*.45;d[s+i]+=(l-h)*g(q)*a}},
  // kayan sesli ton: f(k) perde, H üst sesler
  ses=(d,at,len,f,g,H,a)=>{let p=0;const s=at*sr|0,n=len*sr|0;for(let i=0;i<n&&s+i<d.length;i++){const q=i/n;p+=P2*f(q,i/sr)/sr;let v=0;for(let j=0;j<H.length;j++)v+=S(p*(j+1))*H[j];d[s+i]+=v*g(q)*a}},
  can=(a,b)=>q=>Math.min(1,q/a)*Math.pow(1-q,b);
 return({
  kesik:()=>buf(.85,d=>{hava(d,0,.3,q=>900+5200*S(q*PI),q=>S(q*PI)**2,2.2);rg(d,.1,[1850,2740,3900,5230],8,.3);nz(d,.1,.03,9000,4000,.8);kick(d,.11,150,55,22,.5)}),
  narab:()=>buf(1.5,d=>{const H=[1,.75,.6,.42,.3,.2,.12];for(const [f,g] of [[147,1],[220,.7],[294,.45]])ses(d,0,1.45,(q,t)=>f*(q<.12?.86+q*1.17:1)*(1+.006*S(t*34)),can(.08,.7),H,.3*g);nz(d,0,.12,1200,300,.35)}),
  ates:()=>buf(2.2,d=>{kick(d,0,150,32,3.6,1.1);nz(d,0,1.5,3200,130,1.5);hava(d,.1,2,q=>700-450*q,can(.1,1.5),1.3);for(let i=0;i<26;i++)nz(d,.15+Math.random()*1.6,.02,5200,1800,.55)}),
  donme:()=>buf(2.1,d=>{for(let i=0;i<4;i++){hava(d,i*.5,.48,q=>500+3600*S(q*PI)**2,q=>S(q*PI)**2,1.8);rg(d,i*.5+.24,[1700+i*90,2600+i*110],12,.12)}kick(d,1.75,130,42,12,.8);nz(d,1.75,.3,2400,300,.8)}),
  gok:()=>buf(2.8,d=>{nz(d,0,.05,18000,9000,2.6);for(let i=0;i<9;i++)nz(d,.02+Math.random()*.26,.035,12000,4000,1.3);kick(d,.02,120,30,3,1);nz(d,.05,2.6,900,55,1.9);hava(d,.3,2.4,q=>160-90*q,q=>(1-q)**1.4*(.6+.4*S(q*41)),2.6)}),
  yagmur:()=>buf(6,d=>{hava(d,0,6,()=>5200,q=>Math.min(1,q*7)*Math.min(1,(1-q)*5),.8);hava(d,0,6,()=>650,q=>Math.min(1,q*7)*Math.min(1,(1-q)*5)*(.7+.3*S(q*23)),.9);for(let i=0;i<150;i++)rg(d,.2+Math.random()*5.4,[1300+Math.random()*2600],95,.09)}),
  ruzgar:()=>buf(5.6,d=>{const g=q=>Math.min(1,q*6)*Math.min(1,(1-q)*3.5);hava(d,0,5.6,q=>520+380*S(q*21)+260*S(q*47),q=>g(q)*(.75+.25*S(q*33)),2);ses(d,0,5.6,(q,t)=>330+130*S(q*19)+40*S(t*5),q=>g(q)*.1*(1+S(q*29)),[1,.2],1)}),
  buz:()=>buf(1.7,d=>{nz(d,0,.05,15000,8000,1.2);for(let i=0;i<20;i++){const f=1500+Math.random()*3800;rg(d,Math.pow(Math.random(),1.7)*1.1,[f,f*1.51,f*2.32],15,.26)}hava(d,0,1.1,q=>7000-4200*q,can(.05,1.6),.5)}),
  sifa:()=>buf(3.4,d=>{[523,659,784,988,1175,1319,1568].forEach((f,i)=>rg(d,i*.19,[f,f*2,f*3.01],2.4,.34));[262,392].forEach(f=>ses(d,0,3.2,()=>f,can(.3,1.2),[1,.25],.16));for(let i=0;i<40;i++)rg(d,.3+Math.random()*2.5,[2100+Math.random()*1900],60,.05)}),
  uluma:()=>buf(2.3,d=>ses(d,0,2.25,(q,t)=>(330+290*S(Math.min(1,q*3)*1.571)-170*Math.max(0,q-.62)/.38)*(1+.011*S(t*33)*Math.min(1,q*4)),q=>Math.min(1,q*9)*Math.min(1,(1-q)*3.2),[1,.42,.2,.08],.8)),
  uluma2:()=>buf(2.6,d=>ses(d,.3,2.2,(q,t)=>(430+360*S(Math.min(1,q*2.6)*1.571)-210*Math.max(0,q-.6)/.4)*(1+.013*S(t*37)*Math.min(1,q*4)),q=>Math.min(1,q*9)*Math.min(1,(1-q)*3.2),[1,.35,.16],.7)),
  havla:()=>buf(1.05,d=>{for(const at of [0,.3,.58]){ses(d,at,.19,q=>250+190*S(q*PI)-60*q,q=>S(Math.sqrt(q)*PI)**1.3,[1,.9,.75,.55,.4,.25],.42);hava(d,at,.17,q=>1500-700*q,q=>S(q*PI),.7)}}),
  kalkan:()=>buf(2.4,d=>{rg(d,0,[196,294,393,527,711],2.3,.5);nz(d,0,.04,6000,2500,.7);hava(d,.05,1.5,q=>1200+2600*q,can(.4,1.1),.28)}),
  darbe:()=>buf(1.1,d=>{kick(d,0,165,38,7,1.2);nz(d,0,.5,1900,160,1.6);for(let i=0;i<8;i++)nz(d,.06+Math.random()*.45,.03,2600,700,.4)}),
  sapka:()=>buf(1.9,d=>{hava(d,0,1.85,q=>1300+1500*S(q*PI),q=>S(q*PI)*(.35+.65*Math.abs(S(q*52))),2);ses(d,0,1.85,q=>210+120*S(q*PI),q=>S(q*PI)*Math.abs(S(q*52))*.25,[1,.5,.3],1)}),
  bag:()=>buf(3.6,d=>{[[131,.5],[196,.42],[262,.4],[330,.36],[392,.32],[523,.26]].forEach(([f,g],i)=>ses(d,i*.07,3.1,(q,t)=>f*(1+.003*S(t*28+i)),can(.12,1.3),[1,.45,.25,.1],g));kick(d,.02,130,34,4,.9);[784,1047,1319,1568].forEach((f,i)=>rg(d,.45+i*.13,[f,f*2],3,.2))}),
  seviye:()=>buf(1.5,d=>{[523,659,784,1047].forEach((f,i)=>rg(d,i*.085,[f,f*2,f*2.99],4,.45));hava(d,0,.9,q=>2500+4000*q,can(.3,1.4),.12)})
 })[k]()}

// 6) dayanma modu: eski kentte bitmeyen dalgalar ve rekor tablosu
const RK5='dekadas-rekor',rekL=()=>{try{const a=JSON.parse(localStorage.getItem(RK5));return Array.isArray(a)?a:[]}catch(e){return[]}},ZA=d=>d<1?'Kolay':d>1?'Zor':'Normal',dkS=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');let dayId=0;
function rekYaz(){if(!dalN)return;const L=rekL().filter(r=>r.i!=dayId);L.push({i:dayId,w:dalN,k:stat.k,t:Math.round(time),d:diff,h:me,g:new Date().toLocaleDateString('tr-TR')});L.sort((a,b)=>b.w-a.w||b.k-a.k);try{localStorage.setItem(RK5,JSON.stringify(L.slice(0,5)))}catch(e){}}
const rekTab=()=>`<table class="rek"><caption>En iyi 5 dayanma</caption><tr><th></th><th>Dalga</th><th>Yenilen</th><th>Süre</th><th>Zorluk</th><th>Tarih</th></tr>${rekL().map((r,i)=>`<tr class="${r.i==dayId?'bu':''}"><td>${i+1}</td><td>${+r.w}</td><td>${+r.k}</td><td>${dkS(+r.t)}</td><td>${ZA(+r.d)}</td><td>${String(r.g).replace(/[^0-9.\/]/g,'')}</td></tr>`).join('')}</table>`;
function dayanBasla(){const K='dekadas-kayit',es=localStorage.getItem(K),st=window.setTimeout;
 // sahne, kayıttan açılan son bölüm gibi kurulur; hikâye kaydı olduğu gibi geri konur
 window.setTimeout=(f,ms,...a)=>/HLK|arabaYap|dansci/.test(String(f))?st(f,ms,...a):0;dayanIst=1;
 try{localStorage.setItem(K,JSON.stringify({act:7,me,diff,petals:700,a:{turk:12,koylu:6,spear:12,yenice:12,turkok:12},time:0,stat:{k:0,l:0}}));resume()}finally{window.setTimeout=st;es==null?localStorage.removeItem(K):localStorage.setItem(K,es)}
 dayId=Date.now();stat={k:0,l:0};time=0;petals=diff<1?900:diff>1?550:700;fin=60;dalN=0;let i=0;
 HK.concat('gustavo').forEach((k,j)=>{const h=hero[k];if(!h)return;h.hp=h.max;h.down=0;h.x=h.gx=TX+(j-2)*3;h.z=h.gz=TZ+9;h.a=0;hsh[k].visible=true});
 const g={};for(const u of army())(g[u.sq]=g[u.sq]||[]).push(u);for(const a of Object.values(g)){form(a,TX-15+(i%6)*6,TZ+14+(i/6|0)*5,PI);spot(a);for(const u of a){u.x=u.gx;u.z=u.gz;u.a=u.fa;u.tg=u.ord=null}i++}
 reveal(TX,TZ,KSR+16);pick([hero[me]]);focus=me;drawSkills();cm.x=TX;cm.z=TZ+8;cm.d=52;cm.yaw=0;banner('Dayanma modu',3);say('Haberci','1 dakika sonra ilk dalga geliyor. Surda üç açıklık var. "+" yerlerine kule ve kışla kur, orduyu gruplara böl!')}
function dayanDalga(){dalN++;const b=dalN%5==0,n=Math.min(150,Math.round((14+dalN*5)*(diff<1?.75:diff>1?1.3:1))),tr=Math.min(14,b?3+dalN/5*2:dalN>2?dalN/3|0:0),L=[];for(let i=0;i<tr;i++)L.push('trol');for(let i=0;i<n;i++)L.push(['iskelet','spear','archer','iskelet','cav','spear'][i%6]);
 L.forEach((t,i)=>{const q=ACIK[i%3];queue.push({t,h:1,x:TX+q[0]+R()*12-6,z:TZ+q[1]+R()*7-3.5})});for(let i=queue.length;i-->1;){const j=R()*(i+1)|0;[queue[i],queue[j]]=[queue[j],queue[i]]}
 dalT=55;const od=dalN>1?60+dalN*15:0;petals+=od;for(const q of ACIK)for(let i=0;i<3;i++)ring(TX+q[0]*.8,TZ+q[1]*.8,4+i*3,[0xff3a14,0xffd05a,0xff3a14][i],1.8);
 banner(b?dalN+'. dalga: troller!':dalN+'. dalga',2.5);say('Haberci',od?`${dalN}. dalga geliyor. Dayandığın için ${od} altın kazandın!`:'İlk dalga üç açıklıktan geliyor!');rekYaz()}
function dayanBit(){if(over)return;const w=dalN,en=Math.max(0,...rekL().filter(r=>r.i!=dayId).map(r=>r.w));rekYaz();over=true;banner('Kent düştü!',3);snd(60,2.4,.18,'sawtooth',30);sel.clear();closeP();
 setTimeout(()=>{if(!over)return;$('hud').hidden=true;$('end').hidden=false;$('endT').textContent=w>en&&w?'Yeni rekor!':'Dayanma bitti';$('endP').textContent=`${w}. dalgaya kadar dayandın. ${dkS(time)} sürede ${stat.k} iskelet yendin.`;$('rekorS').innerHTML=rekL().length?rekTab():'';$('rekorS').hidden=false;if(w>en)chord(523,659,784,1047)},1500)}
$('dayanB2').onclick=()=>{setPause(false);if(dayan)dayanBit()};
if(!phone){const b=document.createElement('button');b.id='dayanB';b.type='button';b.className='big';b.style.cssText='background:#8a2f1d;font-size:19px;min-height:46px';b.textContent='Dayanma modu';b.title='Bitmeyen dalgalar: ne kadar dayanabilirsin?';b.onclick=()=>{aud();dayanBasla()};setTimeout(()=>$('cikM').before(b));
 const r=document.createElement('details');r.innerHTML='<summary>Dayanma rekorları</summary><div></div>';document.querySelector('#intro details').after(r);
 const yaz=()=>{const L=rekL();r.hidden=!L.length;if(L.length){const d=dayId;dayId=0;r.lastChild.innerHTML=rekTab();dayId=d}};new MutationObserver(yaz).observe($('intro'),{attributes:true,attributeFilter:['hidden']});yaz()}
document.querySelector('#intro details ul').insertAdjacentHTML('beforeend','<li>Birlik grupları: birlik seçip Shift ile 8, 9 ya da 0 tuşuna bas, grup olur. Sonra o tuş grubu seçer, iki kez basarsan harita da oraya gider.</li><li>Seviyeler: kahramanlar yakınlarında düşman öldükçe seviye atlar, en çok 10. Kendi yendikleri daha çok kazandırır. Her seviyede can ve vuruş %3, yetenekler %5 güçlenir.</li><li>Dayanma modu: ana menüden açılır. Eski kentte dalgalar hiç bitmez ve hep güçlenir. Her dalga altın kazandırır, düşen kahraman 45 saniyede döner. Kentte savunan kimse kalmayınca biter, en iyi 5 sonuç saklanır.</li><li>Ses ve müzik düzeyi, Duraklat ekranındaki çubuklardan ayarlanır.</li>');
// ekranın her tazelenişinde: seviye rozetleri, gruplar, dayanma yazısı
function ekUi(){$('heroes').querySelectorAll('.sv').forEach(e=>{const h=hero[e.parentNode.dataset.k],t=h&&!h.away?String(h.sv||1):'';if(e.textContent!=t)e.textContent=t});
 const h=hero[focus];if(h){const n=h.sv||1;kartEl.querySelector('.sev span').textContent=n<SVM?n+'. seviye':'En üst seviye';kartEl.querySelector('.sev s u').style.width=(n<SVM?100*Math.min(1,(h.xp||0)/xpG(n)):100)+'%'}
 grupGor();if(dayan){$('obj').textContent=phase==8?'İlk dalgaya '+dkS(Math.max(0,fin))+'. Kenti güçlendir':`Dalga ${dalN} · ${U.filter(u=>u.team&&!u.b).length+queue.length} iskelet · Kentte ${kentte().length} savunucu`;$('go').textContent='Bekleme, başlat'}}
window.ek={grupYap,grupSec,dayanBasla,dayanBit,dersBasla,xpVer,svAl,ekSes,rekL,xpG,get ders(){return ders},get dayan(){return dayan},get AU(){return AU}};
// ---------- ahşap çit ve büyük kapı: sivri kütükler, halat bağları, payandalar, fenerli ve kuru kafalı direkler, iki gözcü kulesi
const CK=['#8a5a32','#7a4c28','#936338','#6e4526'],CD='#5b3420',HL2='#d9bd84',DMR='#3a3338';for(const c of [...CK,CD,'#a8743f','#6b4022'])AHS.add(c);
const isikM=new T.MeshBasicMaterial({color:0xffb648});let isikT=null;
function cicekler(o,x,y,z,n,r){for(let i=0;i<n;i++){const a=i/n*6.283;o.push([S(r*.42,6),i%3==2?'#e8397d':i%3?'#ffb52e':'#ff8a00',x+Math.cos(a)*r,y+Math.sin(a)*r,z])}}
function kafacik(o,x,y,z,r,t=1){o.push([new T.SphereGeometry(r,12,9).scale(1,.98,.9),'#f3e6cc',x,y,z],[B(r*1.1,r*.6,r*.9),'#e4d3b0',x,y-r*.85,z+t*r*.12]);for(const s of [-1,1])o.push([S(r*.27,7),'#33113d',x+s*r*.38,y+r*.02,z+t*r*.78]);o.push([new T.ConeGeometry(r*.12,r*.3,4),'#33113d',x,y-r*.36,z+t*r*.86]);for(let i=-2;i<3;i++)o.push([B(r*.13,r*.32,r*.08),'#fffaf0',x+i*r*.18,y-r*.82,z+t*r*.62])}
function citYap(){const o=[],is=[],SW=W+36,yz=x=>{const q=Math.max(0,Math.abs(x)-W-4);return Math.min(13,q*.32)*(1+.5*Math.sin(x*.13)*Math.cos(WZ*.17))},G0=GW+4.1;
 const oy=x=>yz(x)-.5*(Math.abs(x)>W+4);
 // 3D çit parçaları yan yana dizilir, her ekte kuru kafalı ve fenerli direk durur; çit dağın içine kadar girer
 for(const s of [-1,1]){const n=Math.ceil((SW-G0)/6.4);for(let i=0;i<n;i++){const a=G0+i*6.4,b=a+6.4,ya=oy(s*a),yb=oy(s*b),x=s*a,bk=i%2;nes('cit',s*(a+b)/2,WZ,(i%3==1)*PI,[(hyp(6.4,yb-ya)+.25)/1.78,3.35,4.6],['#ffffff','#efe2d2','#fff4e4'][i%3],scene,(ya+yb)/2-.1,(i%3==1?-1:1)*s*Math.atan2(yb-ya,6.4));
   if(a<W+14&&i)nes('direk',x,WZ,0,bk?[2.5,3.7,2.5]:[3.2,4.3,3.2],'#ffffff',scene,ya)}
  for(let i=0;i<16;i++){const x=s*(W+8+i*1.6+hs1(i,s,1)*1.5),z=WZ+(i%2?1:-1)*(1.6+hs1(i,s,2)*3.2);nes('kaya',x,z,i*2,1.2+hs1(i,s,3)*1.9,'#e2b8a4',scene,yz(x)-.5)}
  // kapının iki yanında gözcü kulesi
  nes('gozcu',s*(GW+3),WZ,0,[6.2,7.2,6.2]);
  // kanadın dayandığı kalın söve: kapıyla kule arasında boşluk kalmaz
  o.push([B(1.5,9.4,1.1),'#6b4427',s*(GW+.6),4.7,WZ]);for(const y of [1.6,4.8,8])o.push([B(1.6,.4,1.2),DMR,s*(GW+.6),y,WZ])}
 for(const t of [0,PI])nes('kanat',0,WZ+(t?-.95:.95),t,2,'#ffffff',scene,9);
 // kapının üstünde kemer kirişi, ortada büyük kuru kafa, sarkan kağıt süsler
 o.push([C(.42,.42,GW*2+1.6,9),'#6e4526',0,10.5,WZ,0,0,PI/2],[C(.3,.3,GW*2+1.6,8),CD,0,9.6,WZ,0,0,PI/2]);for(let i=-5;i<6;i++)if(i)o.push([C(.52,.52,.3,9),HL2,i*2,10.5,WZ,0,0,PI/2]);
 for(let i=-9;i<10;i++)if(Math.abs(i)>2)o.push([B(.85,.8+.18*(i&1),.05),['#e8397d','#17b5ae','#ffb52e','#7a4bd0'][(i+20)%4],i*1.08,8.95-.09*(i&1),WZ+.1,0,0,(i%3)*.05]);
 const m=doku(o,2);m.matrixAutoUpdate=false;scene.add(m);}
// iki kanat: kalın kalaslar, demir kuşaklar ve perçinler, çapraz destek, kuru kafalı tokmak
function kapiYap(){const R1=[];for(const s of [-1,1]){const o=[],n=10,w=(GW+.1)/n;o.push([B(GW+.1,6.3,.2),'#4a2f1c',s*(GW+.1)/2,3.25,0]);if(s>0)for(const t of [-1,1])o.push([B(.62,8.3,.14),'#7d5230',0,4.25,t*.29]);for(let i=0;i<n;i++){const q=w*(i+.5),h=6.7+1.9*(1-q/GW)**1.5;o.push([B(w+.02,h,.42),CK[(i*3+(s>0?1:0))%4],s*q,h/2+.12,0],[new T.ConeGeometry(w*.62,.75,4).scale(1,1,.55),'#a8743f',s*q,h+.45,0,0,PI/4])}
  for(const y of [1.2,3.7,6.1])for(const t of [-1,1]){o.push([B(GW-.4,.5,.12),DMR,s*GW/2,y,t*.27,0,0,0,0,5]);for(let i=0;i<11;i++)o.push([S(.13,6),'#8d8288',s*(.55+i*.98),y,t*.36,0,0,0,0,5])}
  for(const t of [-1,1])o.push([B(10.6,.46,.2),CD,s*GW/2,2.45,t*.3,0,0,s*.225],[B(10.6,.46,.2),CD,s*GW/2,4.9,t*.3,0,0,-s*.225]);
  const m=doku(o,2),y=yapGeo('kanat');for(const t of [-1,1]){const q=golge(new T.Mesh(y.g,y.m));q.scale.setScalar(2.1);q.position.set(s*5.5,1.9,t*.85);q.rotation.y=t<0?PI:0;m.add(q)}R1.push(m)}return R1}// ---------- tam ekran
if(document.fullscreenEnabled&&!phone){const tamD=()=>!!document.fullscreenElement,tamB=['opts','play'].map(k=>{const b=document.createElement('button');b.className=k=='play'?'big tamE':'tamE';b.onclick=()=>{b.blur();const s=tamD()?document.exitFullscreen():document.documentElement.requestFullscreen();if(s&&s.catch)s.catch(()=>{})};if(k=='play'){b.style.cssText='background:#6b3a78;margin-top:8px;font-size:19px;min-height:46px';$('cont').after(b)}else $('opts').append(b);return b});
// F11 ile acilan tam ekrani sayfa kapatamaz: o durumda dugmeler gizlenir
const tamY=()=>{const f11=!tamD()&&matchMedia('(display-mode: fullscreen)').matches;for(const b of tamB){b.textContent=tamD()?'Tam ekrandan çık':'Tam ekran';b.hidden=f11}};document.addEventListener('fullscreenchange',tamY);addEventListener('resize',tamY);tamY()}
// ---------- oyundan cikis: pencereyi kapatir; tarayici izin vermezse veda ekrani kalir
let cikti=false;
if(!phone){const v=document.createElement('div');v.id='veda';v.hidden=true;v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');v.setAttribute('aria-label','Oyundan çıktın');
v.style.cssText='position:fixed;inset:0;z-index:9;place-items:center;padding:16px;background:#250b2e';
v.innerHTML='<div class="card" style="text-align:center"><h2 style="margin:0 0 8px;font:800 34px/1.1 \'Baloo 2\',Impact,sans-serif">Görüşürüz!</h2><p id="vedaP"></p><button class="big" id="vedaD">Ana menüye dön</button></div>';document.body.append(v);
const cik=()=>{cikti=paused=true;if(ac)ac.suspend();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});$('vedaP').textContent='Oyun kapandı, bu pencereyi kapatabilirsin.'+(saved()?' Kaldığın yer kayıtlı.':'');v.hidden=false;v.style.display='grid';$('vedaD').focus();window.close()};
$('vedaD').onclick=()=>{cikti=paused=false;v.hidden=true;v.style.display='none';aud();$('end').hidden=true;intro()};
const yap=id=>{const b=document.createElement('button');b.id=id;b.type='button';b.className='big';b.textContent='Oyundan çık';b.style.cssText='background:#6b3a78;font-size:19px;min-height:46px';b.onclick=cik;return b};
const r=document.createElement('div'),tm=document.querySelector('.tamE.big');r.style.cssText='display:flex;gap:8px;margin-top:8px';$('cont').after(r);if(tm){tm.style.marginTop=0;r.append(tm)}r.append(yap('cikM'));
const e=yap('cikS');e.style.marginTop='8px';$('again').after(e)}
// ---------- anlık kayıt: o saniyedeki bütün askerler, binalar, düşmanlar ve sayaçlar saklanır. Önce o bölümün sahnesi kurulur, sonra kayıt üstüne yazılır
const AK='dekadas-anlik',
 akVar=()=>({stg,cp,caveT,caveS,ct,pulse,joined,st2,gn,gt,kills,SQ,petals,lvl,wave,wt,time,queue,focus,autoDog,nightT,stat,cds,qt,bossDone,income,kabT,ckT,ckB,food,fin,holdT,field,met,foodT,sefer,yariT,yariA,yariS,akin,akinT,akinS,kbT,dalN,dalT,kd,kdB,kdT,capP,sonA,tq,sieT,sieN,kalT,total,kar,halk,gusA,gusAt,sirT,yolT,sqY,sqN,NB,bizden,north,sd}),
 akKoy=g=>{({stg,cp,caveT,caveS,ct,pulse,joined,st2,gn,gt,kills,SQ,petals,lvl,wave,wt,time,queue,focus,autoDog,nightT,stat,cds,qt,bossDone,income,kabT,ckT,ckB,food,fin,holdT,field,met,foodT,sefer,yariT,yariA,yariS,akin,akinT,akinS,kbT,dalN,dalT,kd,kdB,kdT,capP,sonA,tq,sieT,sieN,kalT,total,kar,halk,gusA,gusAt,sirT,yolT,sqY,sqN,NB,bizden,north,sd}=g)},
 akOz=()=>({gate,cave,castle,bdk,gus,boss,kabir,ckapi,kent,kentB,sehK,keep});
function anlikVar(){try{const d=JSON.parse(localStorage.getItem(AK));return d&&d.v==2?d:null}catch(e){return null}}
function anlikYaz(){if(phase<1||over)return false;if(dayan){say('Haberci','Dayanma modunda ara kayıt yok. Rekorun her dalgada kendiliğinden yazılır.');return false}if(partG||sahG||secG||lusB>0||phase==4&&bossDone){say('Haberci','Bu sahne bitince kaydedebilirsin.');return false}
 const no=new Map;U.forEach((a,i)=>no.set(a,i));
 const cev=(v,ic)=>{if(v==null)return null;const t=typeof v;if(t=='number')return Number.isFinite(v)?Math.round(v*1e4)/1e4:null;if(t=='string'||t=='boolean')return v;if(t!='object'||v.isObject3D||v.isMaterial||v.isTexture)return;
  if(!ic&&no.has(v))return{$u:no.get(v)};const p=PL.indexOf(v);if(p>=0)return{$p:p};if(!ic&&'team'in v&&'hp'in v&&'gx'in v)return null;
  if(v instanceof Set)return{$s:[...v].map(q=>cev(q))};if(Array.isArray(v))return v.map(q=>{const r=cev(q);return r===undefined?null:r});
  const o={};for(const k in v)if(k!='m'){const r=cev(v[k]);if(r!==undefined)o[k]=r}return o};
 const oz=akOz(),O={};for(const k in oz)O[k]=!oz[k]?null:no.has(oz[k])?no.get(oz[k]):-1;
 const S=[];for(let i=0;i<seen.length;){let j=i;while(j<seen.length&&seen[j]==seen[i])j++;S.push(seen[i],j-i);i=j}
 const d={v:2,k41:1,ph:phase,me,diff,T:Date.now(),U:U.map(a=>cev(a,1)),O,G:cev(akVar(),1),SH:SH.map(q=>[q.own,q.p]),S,vk:valiK,rb:rub.map(r=>r.visible),cm:[cm.x,cm.z,cm.d,cm.yaw]};
 try{localStorage.setItem(AK,JSON.stringify(d))}catch(e){say('Haberci','Kaydedilemedi: tarayıcının kayıt yeri dolu ya da kapalı.');return false}
 say('Haberci','Oyun tam bu anda kaydedildi. Ana menüden bu ana dönebilirsin.');chord(523,659);return true}
function anlikAc(){const d=anlikVar();if(!d)return false;const eski=localStorage.getItem('dekadas-kayit'),b=d.ph==1?0:d.ph==2&&d.G.st2!='koy'&&d.G.st2!='olu'?2:d.ph<4?3:d.ph==4?4:d.ph<7?5:d.ph==7?6:7,st=window.setTimeout;
 diff=d.diff;me=d.me;window.setTimeout=(f,ms,...a)=>/HLK|arabaYap|dansci/.test(String(f))?st(f,ms,...a):0;
 try{if(b){localStorage.setItem('dekadas-kayit',JSON.stringify({act:b,me,diff,petals:0,a:{},time:0,stat:{k:0,l:0}}));resume()}else start()}
 finally{window.setTimeout=st;eski==null?localStorage.removeItem('dekadas-kayit'):localStorage.setItem('dekadas-kayit',eski)}
 if(!d.k41)for(const q of d.U)if(hyp(q.x-128,q.z-TZ)<56){/* kent sağa taşınmadan önceki kayıt */for(const k of ['x','gx','cx','yx'])if(typeof q[k]=='number')q[k]+=8;if(q.type=='skapi'){q.x=GTX;q.z=GTZ}}
 const B0=U.filter(a=>a.b),oz=akOz(),gus0=gus,L=[];U=[];
 // 1: her kaydın nesnesi bulunur ya da yaratılır, 2: alanlar doldurulur
 for(const q of d.U){let o;if(q.b){const i=B0.findIndex(a=>a.type==q.type&&Math.abs(a.x-q.x)<1&&Math.abs(a.z-q.z)<1);if(i>=0)o=B0.splice(i,1)[0];else{o=building(q.type,q.x,q.z,1,null);U.pop();if(q.type=='pazar'&&q.lv>1){scene.remove(o.m);o.m=pazarM(q.lv);o.m.position.set(q.x,0,q.z);scene.add(o.m)}if(q.gl&&q.p)gucHalka(o)}}
  else o=q.key=='gustavo'?gus0||{}:q.key?hero[q.key]:{};for(const k in o)if(k!='m')delete o[k];L.push(o)}
 for(const a of B0){a.hp=0;if(a.type!='keep')scene.remove(a.m)}
 const ac2=v=>{if(v==null||typeof v!='object')return v;if('$u'in v)return L[v.$u];if('$p'in v)return PL[v.$p];if('$s'in v)return new Set(v.$s.map(ac2));if(Array.isArray(v))return v.map(ac2);const o={};for(const k in v)o[k]=ac2(v[k]);return o};
 d.U.forEach((q,i)=>{const o=L[i];for(const k in q)o[k]=ac2(q[k]);if(o.cd==null)o.cd=0});U=L;for(const p of PL)p.b=null;for(const a of U)if(a.b&&a.p&&a.hp>0)a.p.b=a;
 phase=d.ph;akKoy(ac2(d.G));const oku=k=>d.O[k]==null?null:d.O[k]<0?oz[k]||null:L[d.O[k]];
 gate=oku('gate');cave=oku('cave');castle=oku('castle');bdk=oku('bdk');gus=oku('gus');boss=oku('boss');kabir=oku('kabir');ckapi=oku('ckapi');kent=oku('kent');kentB=oku('kentB');sehK=oku('sehK');keep=oku('keep')||keep;
 if(gus)hero.gustavo=gus;else delete hero.gustavo;
 valiM.visible=melekM.visible=lusM.visible=false;valiSize(d.vk);if(phase==4&&castle&&castle.team){valiM.visible=true;valiM.position.set(KX,9.2,-225.7);valiM.rotation.set(0,0,0)}
 for(const a of U){const m={vali:valiM,melek:melekM,lucifer:lusM}[a.type];if(m&&!a.b){a.m=m;m.visible=true}}
 for(const k of HK)hsh[k].visible=hero[k].hp>0&&!hero[k].away;
 SH.forEach((q,i)=>{[q.own,q.p]=d.SH[i]});rub.forEach((r,i)=>r.visible=d.rb[i]);if(domG)raise();if(kentB){kentB.m.scale.setScalar(kbT>0?.001:1);kbG.visible=kbT<=0}
 {let i=0;for(let j=0;j<d.S.length;j+=2)for(let n=d.S[j+1];n--;i++)seen[i]=shown[i]=d.S[j];etex.needsUpdate=true}
 if(atG&&kar)atG.visible=kar.s!='bekle';if(phase==9)dansHazir();night=nightT;over=paused=false;srb=pend=bek=null;arrows.length=zones.length=lusL.length=YRK.length=0;for(const a of U){a.srb=0;a.ark=a.uz=a.onY=a.okY=null;a.dbk=a.dn=0}sqN={};sqY={};arkL=new Map;
 sel.clear();pick([hero[me]].filter(h=>h.hp>0));[cm.x,cm.z,cm.d,cm.yaw]=d.cm;$('intro').hidden=$('end').hidden=true;$('hud').hidden=false;drawHeroes();drawSkills();banT=0;$('banner').classList.remove('on');say('Haberci','Kaydettiğin an açıldı. Kaldığın yerden devam!');return true}
if(!phone){const c=$('cont'),r=document.createElement('div'),a=document.createElement('button');r.style.cssText='display:flex;gap:8px;margin-top:8px';c.before(r);c.style.marginTop=0;c.style.fontSize='19px';a.id='anlikB';a.type='button';a.className='big';a.style.cssText='background:#ff9d1c;color:#33113d;font-size:19px';r.append(c,a);
 const yaz=()=>{const d=anlikVar();a.hidden=!d;if(d){const s=Math.floor(d.G.time);a.textContent='Kaydettiğin an · '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}};a.onclick=()=>{aud();anlikAc()};new MutationObserver(yaz).observe($('intro'),{attributes:true,attributeFilter:['hidden']});yaz();
 const k=document.createElement('button');k.id='kaydetB';k.type='button';k.textContent='Kaydet (K)';k.style.cssText='background:#ff9d1c;color:#33113d';k.onclick=()=>{setPause(false);anlikYaz()};$('resume').before(k);
 // kaydet ve çık: tam bu anı saklar, ana menüye döner
 const q=document.createElement('button'),Y='Kaydet ve çık';q.id='kaydetCik';q.type='button';q.textContent=Y;q.style.cssText='background:#6b3a78;color:#fff';let qz=0;
 q.onclick=()=>{if(anlikYaz()){setPause(false);for(const id of ['toast','banner'])$(id).classList.remove('on');sayT=banT=0;$('end').hidden=true;intro();setTimeout(()=>a.focus());return}q.textContent=dayan?'Dayanmada kayıt yok':phase<1||over?'Oyun bitti':'Bu sahne bitince kaydedilir';clearTimeout(qz);qz=setTimeout(()=>q.textContent=Y,2600)};k.after(q)}
let last=performance.now(),ut=0,slow=0,low=0;
function loop(n){requestAnimationFrame(loop);const raw=(n-last)/1000,dt=Math.min(.05,Math.max(0,raw));last=n;if(!derH())return;if(paused)return render(0);
 if(raw>.036&&raw<.5)slow++;else slow=Math.max(0,slow-1);if(slow>90&&low<3){slow=0;low++;if(low==1){pr=1;pOl=.72;size()}else if(low==3)sun.castShadow=false}
 if(phase&&!over)sim(dt);if(keys.arrowleft)move(-dt*cm.d,0);if(keys.arrowright)move(dt*cm.d,0);if(keys.arrowup)move(0,-dt*cm.d);if(keys.arrowdown)move(0,dt*cm.d);edge(dt);
 if(sayT>0&&(sayT-=dt)<=0)$('toast').classList.remove('on');if(banT>0&&(banT-=dt)<=0)$('banner').classList.remove('on');
 render(dt);overlay();dersTik(dt);ut-=dt;if(ut<=0&&phase){ut=.2;ui()}}
requestAnimationFrame(loop);
window.oyun={cekBas,cekKim,get tapinak(){return SH},valiYari,get yari(){return[yariA,...yariSay()]},sahne,sahBit,evden,get sahG(){return sahG},emoT,yolT:()=>yolT,get sehK(){return sehK},surR,KSR,get sec(){return secG},get kabir(){return kabir},get ckapi(){return ckapi},lusM,lusCik,get lusB(){return lusB},get kentB(){return kentB},get akin(){return akin},get kent(){return kent},get kar(){return kar},get dalN(){return dalN},anlikYaz,anlikAc,anlikVar,tacoAt,get kentB(){return kentB},guclendir,get castle(){return castle},save,why,yikP,get bek(){return bek},get kd(){return kd},kentte,act7,act8,act9,teslim,TX,TZ,save,get boss(){return boss},set fin(v){fin=v},bizAt:v=>low=v,cam,atis,hat,get flags(){return flags},SH,keepM,get srb(){return srb},boom,ren,get parca(){return pD.length},night:v=>{night=nightT=v},VOZ,vozLoad,get vozN(){return vozN},get gus(){return gus},finish,koyB:()=>koyB(),get fin(){return fin},parti,koyZafer,dansci,DNS,satir,get partG(){return partG},get scene(){return scene},mkAudio,dominate,get paused(){return paused},hsh,valiM,valiSize,HERO,VALI,get capP(){return capP},get st2(){return st2},get stg(){return stg},get cave(){return cave},get gate(){return gate},get joined(){return joined},get me(){return me},edge,reveal,known,scr,cds:()=>cds,aim,sel:()=>sel,sim,act4,act5,act6,resume,fight,render,overlay,ui,building,squad,SP,get U(){return U},set auto(v){autoDog=v},cast,SK,hero,pick,order,army,PL,openP,look,cm,why,get s(){return{phase,wave,wt,petals,lvl,over,time,foes:U.filter(u=>u.team).length,army:army().length,kills:kills.length,queue:queue.length,keep:keep&&keep.hp,stat,fx:fx.length}}};
}