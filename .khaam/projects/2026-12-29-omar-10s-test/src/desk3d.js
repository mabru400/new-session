/* One wooden desk in real perspective: the ten-dinar note, his photograph, the leather notebook with the map.
   Desk(canvas, { tex: {name: <img>}, paths, times }) → { draw(t) }. Every frame is a function of t alone. Units are centimetres. */
(function () {
  "use strict";
  var sin = Math.sin, cos = Math.cos, PI = Math.PI, abs = Math.abs, min = Math.min, max = Math.max, pow = Math.pow, exp = Math.exp;
  function cl(x, a, b) { return min(max(x, a === undefined ? 0 : a), b === undefined ? 1 : b); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function ss(a, b, x) { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }
  function s5(a, b, x) { x = cl((x - a) / (b - a)); return x * x * x * (x * (x * 6 - 15) + 10); }
  function out3(a, b, x) { x = cl((x - a) / (b - a)); return 1 - pow(1 - x, 3); }
  function in2(a, b, x) { x = cl((x - a) / (b - a)); return x * x; }
  function ring(t, w, k) { return t < 0 ? 0 : exp(-t * k) * sin(t * w); }              // a bounce that dies out
  function rad(d) { return d * PI / 180; }
  function nrm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function crs(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function mul(a, b) { var o = new Float32Array(16); for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) { var s = 0; for (var k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; }
  function look(e, t, up) { var z = nrm([e[0] - t[0], e[1] - t[1], e[2] - t[2]]), x = nrm(crs(up, z)), y = crs(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]); }

  var COMMON = "#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n";
  var VS = COMMON + "layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 u;uniform mat4 uVP;uniform mat4 uSM;out vec3 vP;out vec3 vN;out vec2 vU;out vec3 vS;out float vZ;" +
    "void main(){vP=p;vN=n;vU=u;gl_Position=uVP*vec4(p,1.);vec4 s=uSM*vec4(p,1.);vS=s.xyz*.5+.5;vZ=gl_Position.w;}";
  var SHF = COMMON + "in vec2 vU;uniform int uKind;uniform sampler2D uA;void main(){if(uKind==10&&texture(uA,vU).a<.5)discard;}";
  var FS = COMMON + `
in vec3 vP;in vec3 vN;in vec2 vU;in vec3 vS;in float vZ;out vec4 o;
uniform int uKind;uniform vec3 uEye,uL,uPool;uniform float uPoolR,uT,uDive,uAlpha,uMix;uniform sampler2D uShadow,uA,uB,uC,uD,uE,uF;
uniform vec4 uRect[4];uniform vec4 uRectB[4];uniform vec4 uGlass;uniform vec4 uGr[16];uniform vec4 uBox;uniform float uSpan;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
const vec2 PD[12]=vec2[12](vec2(-.326,-.406),vec2(-.840,-.074),vec2(-.696,.457),vec2(-.203,.621),vec2(.962,-.195),vec2(.473,-.480),vec2(.519,.767),vec2(.185,-.893),vec2(.507,.064),vec2(.896,.412),vec2(-.322,-.933),vec2(-.792,-.598));
// a soft shadow whose edge widens with the height of what casts it (cm: uSpan across the map, 120 deep)
float shadow(float bias){vec3 s=vS;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.)return 1.;float b=0.,n=0.,z=s.z-bias;
  for(int i=0;i<12;i++){float d=texture(uShadow,s.xy+PD[i]*(1.9/uSpan)).r;if(d<z){b+=d;n+=1.;}}
  if(n<.5)return 1.;float h=(z-b/n)*120.;float r=clamp(.035+h*.115,.03,2.4)/uSpan;float a=0.;
  for(int i=0;i<12;i++){vec2 q=PD[i]*r;a+=step(z,texture(uShadow,s.xy+q).r)+step(z,texture(uShadow,s.xy-q.yx*vec2(1.,-1.)*.62).r);}
  return a/24.;}
vec3 bump(vec3 N,vec2 g){return normalize(N+vec3(-g.x,0.,-g.y));}
vec3 inkC(float g){return g>10.5&&g<11.5||g>7.5&&g<8.5||g>9.5&&g<10.5?vec3(.745,.196,.022):vec3(.063,.024,.007);}
// ink with its own drawing order: rgb = coverage, order, group; uGr[g] = start, length, fade, amount
float inkA(vec4 k,out float g,out float wet){g=floor(k.b*255./16.);vec4 q=uGr[int(g)];float a=(uT-q.x)/max(q.y,1e-3);float on=q.z>0.?smoothstep(0.,1.,(uT-q.x)/q.z):smoothstep(-.012,.022,a-k.g);wet=q.z>0.?0.:(1.-smoothstep(0.,.55,uT-q.x-k.g*q.y));return k.r*on*q.w;}
void main(){
  vec3 N=normalize(vN),V=normalize(uEye-vP);if(dot(N,V)<0.)N=-N;vec3 alb=vec3(.5);float sp=.04,sh=24.,al=uAlpha,neutral=0.,ao=1.;vec3 add=vec3(0.);float bias=.0022;
  if(uKind==0){                                  // the table: planks, their own grain, a groove between them
    float pw=9.4,id=floor(vP.x/pw),x=vP.x-id*pw;vec2 uv=vec2(vP.x+h1(id)*41.,vP.z*(h1(id+9.)<.5?1.:-1.)+h1(id+3.)*87.)/vec2(27.,54.);
    vec3 w=texture(uA,uv).rgb;float e=.0009;vec2 g=vec2(texture(uA,uv+vec2(e,0.)).b-w.b,texture(uA,uv+vec2(0.,e)).b-w.b)*1.5;
    float ed=min(x,pw-x),gr=smoothstep(.0,.13,ed);float bev=(1.-smoothstep(.05,.34,ed))*(x<pw*.5?-1.:1.);
    float tn=w.r+(vn(vP.xz*vec2(34.,3.))-.5)*.07+(h1(id+17.)-.5)*.16;
    alb=mix(vec3(.050,.0185,.0070),vec3(.225,.092,.034),smoothstep(.04,.80,tn));alb*=1.-.45*w.g;alb*=mix(.12,1.,gr);
    N=bump(N,g+vec2(bev*.55,0.));sp=.16*(1.-w.g)*gr;sh=34.;
    for(int i=0;i<4;i++){vec4 r=uRect[i],b=uRectB[i];if(b.w<=0.)continue;vec2 q=vP.xz-r.xy;q=vec2(q.x*b.x+q.y*b.y,-q.x*b.y+q.y*b.x);vec2 d=abs(q)-r.zw;float ds=length(max(d,0.))+min(max(d.x,d.y),0.);ao*=1.-b.w*exp(-max(ds,0.)/b.z);}
    float gd=length(vP.xz-uGlass.xy);ao*=1.-.5*exp(-max(gd-uGlass.z,0.)/.7);
    vec2 cq=vP.xz-uGlass.xy-vec2(2.9,2.6);float ca=dot(cq,normalize(vec2(1.,.9))),cb=dot(cq,normalize(vec2(-.9,1.)));add+=uGlass.w*vec3(.62,.105,.018)*exp(-ca*ca/7.-cb*cb/2.6)*(.65+.7*vn(cq*1.7))*.42;}
  else if(uKind==1){                             // the note: the picture he sent, its colours untouched
    alb=texture(uA,vU).rgb;neutral=1.;vec4 k=texture(uB,vU);float g,wt;float a=inkA(k,g,wt);float oa=a*.94;alb=mix(alb,vec3(.745,.196,.022),oa);sp=.012+.10*wt*a;sh=60.;}
  else if(uKind==2){alb=texture(uA,vU).rgb*vec3(.985,.95,.885);neutral=1.;sp=.05;sh=70.;}
  else if(uKind==3){alb=texture(uA,vU).rgb*vec3(1.,.95,.86);neutral=1.;sp=.012;}
  else if(uKind==4){                             // the page: paper, the land's wash, then the ink in the order it is drawn
    vec2 c=vU*vec2(14.,20.);vec2 b=(c-uBox.xy)/uBox.zw;bool in2=b.x>0.&&b.x<1.&&b.y>0.&&b.y<1.;alb=texture(uA,vU).rgb*vec3(.80,.785,.76);
    float fb=vn(c*vec2(70.,210.))*.5+vn(c*vec2(190.,60.))*.5;alb*=1.+(fb-.5)*.075*uDive;N=bump(N,(vec2(vn(c*46.),vn(c*46.+7.))-.5)*(.05+.16*uDive));
    vec4 k=texture(uB,vU);vec3 l=texture(uC,vU).rgb;if(in2)l=mix(l,texture(uF,b).rgb,uDive*smoothstep(0.,.04,min(min(b.x,1.-b.x),min(b.y,1.-b.y))));float edg=smoothstep(0.,1.,l.g);vec3 wash=vec3(.86,.655,.385)*(1.+.13*(vn(c*2.1)-.5))*mix(.80,1.03,edg);
    float lw=uGr[0].w*smoothstep(0.,1.,(uT-uGr[0].x)/uGr[0].y);alb=mix(alb,alb*wash*1.10,l.r*lw);vec3 sea=vec3(.80,.93,.96);alb=mix(alb,alb*sea,(1.-l.r)*(1.-smoothstep(0.,.8,l.b))*lw*step(c.y,9.2)*.8*step(.02,l.b));
    float g,wt;float a=inkA(k,g,wt);
    if(in2){vec4 kb=texture(uD,b);float gb,wb;float ab=inkA(kb,gb,wb);bool top=g>3.5;float m=uDive*smoothstep(0.,.04,min(min(b.x,1.-b.x),min(b.y,1.-b.y)));if(!top){a=mix(a,ab,m);if(m>.5){g=gb;wt=wb;}}}
    alb=mix(alb,inkC(g)*(g>2.5&&g<3.5?vec3(1.3,2.4,4.6):vec3(1.)),a*.96);float w2=wt*a;
    if(in2){vec4 km=texture(uE,b);float gm,wm;float am=inkA(km,gm,wm);alb=mix(alb,inkC(gm),am*.95);w2=max(w2,wm*am);}
    sp=.010+.16*w2;sh=mix(18.,90.,w2);}
  else if(uKind==5||uKind==12){                  // leather, the name pressed in gold
    alb=texture(uA,vU).rgb;vec3 q=texture(uB,vU).rgb;float e=.0011;vec2 g=vec2(texture(uB,vU+vec2(e,0.)).r-q.r,texture(uB,vU+vec2(0.,e)).r-q.r)*2.3;N=bump(N,g);sp=mix(.10,.62,q.g);sh=mix(20.,46.,q.g);if(uKind==12){alb=vec3(.115,.040,.013);sp=.08;}}
  else if(uKind==6){float f=vn(vU*vec2(150.,210.))*.5+vn(vU*vec2(18.,26.))*.5;alb=vec3(.62,.47,.29)*(1.+.12*(f-.5));sp=.01;}   // the paper lining inside the cover
  else if(uKind==7){float f=vn(vec2(vU.x*9.,vU.y*150.));alb=mix(vec3(.42,.32,.19),vec3(.80,.70,.50),f);sp=.01;}               // the pages' edges
  else if(uKind==8){                             // the tea: deep red with the lamp behind it, foam on top
    float y=vU.y;float back=pow(clamp(dot(normalize(vec3(N.x,0.,N.z)),normalize(vec3(-uL.x,0.,-uL.z)))*.5+.5,0.,1.),2.2);alb=mix(vec3(.085,.012,.004),vec3(.36,.050,.010),back);add=vec3(.55,.085,.012)*back*(.20+.5*y);
    float fm=smoothstep(.735,.765,y+.018*sin(vU.x*25.)+.01*sin(vU.x*61.));vec2 tq=(vP.xz-uGlass.xy);float rr=length(tq)/2.45;float bb=0.,ed2=0.;for(int k=0;k<3;k++){float sc=k==0?3.1:k==1?6.3:12.5;vec2 gp=tq*sc+float(k)*7.3,ip=floor(gp);float dm=9.,dn=9.;for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){vec2 cc=ip+vec2(a,b);vec2 pp=cc+vec2(h2(cc+1.7),h2(cc+9.1));float dd=length(gp-pp);if(dd<dm){dn=dm;dm=dd;}else dn=min(dn,dd);}ed2+=(1.-smoothstep(0.,.16,dn-dm))*(k==0?.30:k==1?.34:.36);bb+=smoothstep(.34,.05,dm)*.33;}float th=smoothstep(-.05,.55,rr+.30*(vn(tq*1.5+3.)-.5)+.12*(vn(tq*5.)-.5));vec3 froth=mix(vec3(.50,.25,.10),vec3(.84,.68,.47),th)*(.74+.34*ed2+.22*bb);alb=mix(alb,froth,fm);add*=1.-fm;sp=mix(.32,.03+.22*bb*step(.8,bb),fm);sh=60.;}
  else if(uKind==9){float y=vU.y;bool nib=y<.115;bool band=(y>.115&&y<.150)||(y>.60&&y<.625)||y>.985;alb=nib||band?vec3(.62,.40,.115):vec3(.0085,.017,.040);sp=nib||band?.75:.42;sh=nib||band?38.:85.;if(nib){alb*=.75+.25*step(.022,abs(fract(vU.x+.02)-.5)*2.*y/.115);}}
  else if(uKind==10){vec4 c=texture(uA,vU);al*=c.a;alb=c.rgb*vec3(.80,.82,.86);sp=.010;bias=.006;}
  else if(uKind==11){alb=vec3(.82,.74,.54)*(.93+.12*vn(vU*vec2(40.,9.)));al*=.62*smoothstep(0.,.03,vU.x+.012*sin(vU.y*60.))*smoothstep(0.,.03,1.-vU.x+.012*sin(vU.y*53.));sp=.09;sh=50.;}
  else if(uKind==13){float f=pow(1.-clamp(dot(N,V),0.,1.),2.6)*mix(.16,1.,smoothstep(.50,.64,vU.y));vec3 H=normalize(uL+V);float s=pow(max(dot(N,H),0.),150.)*2.2+pow(max(dot(N,normalize(V+normalize(vec3(.8,.7,.2)))),0.),60.)*.35;o=vec4(vec3(1.,.93,.82)*(f*.34+s),vZ);return;}
  float nl=max(dot(N,uL),0.),fl=max(uL.y,.01);float s=shadow(bias);float pd=length(vP.xz-uPool.xz)/uPoolR;float pool=mix(.085,1.,exp(-pd*pd*1.15));
  if(neutral>.5){float k=mix(1.,nl/fl,.55)*mix(.52,1.,s)*mix(.86,1.,pool);vec3 H=normalize(uL+V);o=vec4(alb*k+vec3(1.)*sp*pow(max(dot(N,H),0.),sh)*s,uMix>.5?al:vZ);return;}
  vec3 amb=mix(vec3(.17,.155,.17),vec3(.30,.25,.21),N.y*.5+.5);vec3 key=vec3(1.42,1.20,.94);vec3 H=normalize(uL+V);
  vec3 c=alb*(amb*ao*mix(.45,1.,pool)+key*nl*s*pool*mix(1.,ao,.35))+key*sp*pow(max(dot(N,H),0.),sh)*s*pool+add*mix(.3,1.,pool);
  o=vec4(c,uMix>.5?al:vZ);}`;
  var QV = COMMON + "out vec2 v;void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));v=p;gl_Position=vec4(p*2.-1.,0.,1.);}";
  // the lens: a gather blur by the distance from the focus
  var LENS = COMMON + `in vec2 v;out vec4 o;uniform sampler2D uC;uniform vec2 uR;uniform float uF,uK,uW,uN,uA0;
float coc(float z){return clamp((1.-uF/z)*uK,-uK*.9,uK);}
void main(){vec4 c=texture(uC,v);float a=abs(coc(c.a));vec3 s=c.rgb;float w=1.;float R=0.;for(int i=0;i<6;i++){float th=float(i)*1.0472;R=max(R,abs(coc(texture(uC,v+vec2(cos(th),sin(th))*.7*uK/uR).a)));}R=max(R,a);
 if(R>.6){int nt=int(uN);for(int i=0;i<nt;i++){float r=sqrt((float(i)+.5)/uN)*R,th=float(i)*2.39996+uA0;vec4 q=texture(uC,v+vec2(cos(th),sin(th))*r/uR);float k=abs(coc(q.a));if(q.a>c.a+.4)k=min(k,a);float m=smoothstep(r-1.6,r+.6,k);s+=q.rgb*m;w+=m;}}
 o=vec4(s/w*uW,uW);}`;
  var GRADE = COMMON + `in vec2 v;out vec4 o;uniform sampler2D uC;uniform float uT,uTop;uniform vec2 uR;
float h(vec2 p){p=fract(p*vec2(443.897,441.423)+uT*.37);p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x);}
void main(){vec3 c=texture(uC,v).rgb;vec2 q=(v-vec2(.5,.42))*vec2(.86,1.);float g=1.-.62*smoothstep(.30,.86,length(q));c*=g*(1.-.62*uTop*smoothstep(.60,.80,v.y));c=c/(1.+max(max(max(c.r,c.g),c.b)-.86,0.)*.9);
 vec3 s=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(vec3(.0031308),c));float n=h(v*uR)+h(v*uR+3.7)-1.;s+=n*.020*(1.-.5*dot(s,vec3(.33)));o=vec4(s,1.);}`;

  window.Desk = function (cv, opt) {
    var W = cv.width, HH = cv.height, SS = opt.ss || 1.5, gl = cv.getContext("webgl2", { antialias: false, alpha: false, preserveDrawingBuffer: true }); if (!gl) throw new Error("desk: no WebGL2");
    if (!gl.getExtension("EXT_color_buffer_float") && !gl.getExtension("EXT_color_buffer_half_float")) throw new Error("desk: no float targets");
    var AN = gl.getExtension("EXT_texture_filter_anisotropic"), P = opt.paths, T = opt.times;
    function prog(v, f) { var p = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(function (s) { var o = gl.createShader(s[0]); gl.shaderSource(o, s[1]); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error("desk shader: " + gl.getShaderInfoLog(o)); gl.attachShader(p, o); }); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error("desk link: " + gl.getProgramInfoLog(p)); var L = {}; return { p: p, u: function (n) { return n in L ? L[n] : (L[n] = gl.getUniformLocation(p, n)); } }; }
    var pM = prog(VS, FS), pS = prog(VS, SHF), pL = prog(QV, LENS), pG = prog(QV, GRADE), qv = gl.createVertexArray();
    function target(w, h, depth) { var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, w, h); par(gl.LINEAR, gl.LINEAR, gl.CLAMP_TO_EDGE); var f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); if (depth) { var r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r); } return { t: t, f: f, w: w, h: h }; }
    function par(mi, ma, wr) { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mi); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, ma); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wr); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wr); }
    var full = target(Math.round(W * SS), Math.round(HH * SS), true), half = target(W, HH, true), main = full, acc = target(W, HH, false), SZ = 2048;
    var sT = gl.createTexture(), sF = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, sT); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SZ, SZ); par(gl.NEAREST, gl.NEAREST, gl.CLAMP_TO_EDGE); gl.bindFramebuffer(gl.FRAMEBUFFER, sF); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, sT, 0); gl.drawBuffers([gl.NONE]);
    var LINEAR = { wood: 1, coverh: 1, inkA: 1, inkB: 1, markB: 1, landA: 1, landB: 1, noteink: 1 }, TX = {};
    function load() {                                   // upload once every picture has decoded
      if (TX.ready) return true; for (var n in opt.tex) if (!opt.tex[n].complete || !opt.tex[n].naturalWidth) return false;
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      for (n in opt.tex) { var im = opt.tex[n], t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, LINEAR[n] ? gl.RGBA8 : gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); par(gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR, n === "wood" ? gl.REPEAT : gl.CLAMP_TO_EDGE); if (AN) gl.texParameterf(gl.TEXTURE_2D, AN.TEXTURE_MAX_ANISOTROPY_EXT, 8); TX[n] = t; }
      TX.ready = 1; return true;
    }
    // ---- meshes: a grid through f(u, v) → [x, y, z]; its normals come from its own shape
    function grid(nx, ny, f, uv, old) {
      var N = (nx + 1) * (ny + 1), a = new Float32Array(N * 8), q = [], i, j, k;
      for (j = 0; j <= ny; j++) for (i = 0; i <= nx; i++) q.push(f(i / nx, j / ny));
      for (j = 0; j <= ny; j++) for (i = 0; i <= nx; i++) {
        k = j * (nx + 1) + i; var l = q[k - (i > 0 ? 1 : 0)], r = q[k + (i < nx ? 1 : 0)], d = q[k - (j > 0 ? nx + 1 : 0)], u = q[k + (j < ny ? nx + 1 : 0)], c = q[k];
        var n = nrm(crs([u[0] - d[0], u[1] - d[1], u[2] - d[2]], [r[0] - l[0], r[1] - l[1], r[2] - l[2]])), t = uv ? uv(i / nx, j / ny) : [i / nx, j / ny]; a.set([c[0], c[1], c[2], n[0], n[1], n[2], t[0], t[1]], k * 8);
      }
      var m = old || { vao: gl.createVertexArray(), b: gl.createBuffer(), e: gl.createBuffer(), n: 0 }; gl.bindVertexArray(m.vao); gl.bindBuffer(gl.ARRAY_BUFFER, m.b); gl.bufferData(gl.ARRAY_BUFFER, a, gl.DYNAMIC_DRAW);
      if (!m.n) { var e = new Uint16Array(nx * ny * 6), z = 0; for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { k = j * (nx + 1) + i; e.set([k, k + nx + 1, k + 1, k + 1, k + nx + 1, k + nx + 2], z); z += 6; } gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, e, gl.STATIC_DRAW); m.n = z; [3, 3, 2].forEach(function (s, x) { gl.enableVertexAttribArray(x); gl.vertexAttribPointer(x, s, gl.FLOAT, false, 32, [0, 12, 24][x]); }); }
      return m;
    }
    function place(x, z, r) { var c = cos(r), s = sin(r); return function (a, y, b) { return [x + a * c - b * s, y, z + a * s + b * c]; }; }
    function lathe(at, pr, seg) { return function (u, v) { var i = min(pr.length - 1.0001, v * (pr.length - 1)), k = Math.floor(i), f = i - k, r = lerp(pr[k][0], pr[k + 1][0], f), y = lerp(pr[k][1], pr[k + 1][1], f), a = u * 2 * PI; return at(r * cos(a), y, r * sin(a)); }; }

    // ---- where things lie
    var NW = 15.6, NH = NW * 743 / 1500, PW = 11.4, PH = PW * 1826 / 1360, BK = [-63, 1.2], BR = rad(1.6), BY = 1.75, PX = -31.5, PZ = .3, PR = rad(-3.2), GX = [-6.5, 10.9], LD = nrm([-.50, .80, -.42]);
    var bk = place(BK[0], BK[1], BR), pageAt = function (x, y, lift) { return bk(x - 7, BY + .02 + (lift || 0), y - 10); };
    var M = {}, D = [];
    M.table = grid(2, 2, function (u, v) { return [lerp(-150, 90, u), 0, lerp(-110, 90, v)]; });
    var gA = function (x, y, z) { return [GX[0] + x, y, GX[1] + z]; }, GP = [[0, .25], [2.0, .25], [2.08, .4], [2.14, 1.2], [2.24, 2.6], [2.40, 4.2], [2.48, 5.0], [2.3, 5.14], [1.5, 5.2], [0, 5.22]], GO = [[2.25, 0], [2.3, .15], [2.30, 1.2], [2.40, 2.6], [2.56, 4.2], [2.68, 5.3], [2.76, 6.1], [2.70, 6.16], [2.62, 6.08], [2.55, 5.3]];
    M.tea = grid(48, 36, lathe(gA, GP)); M.glass = grid(56, 36, lathe(gA, GO));
    var box = function (x0, x1, y0, y1, z0, z1) { return [[function (u, v) { return bk(lerp(x0, x1, u), lerp(y0, y1, v), z1); }], [function (u, v) { return bk(x0, lerp(y0, y1, v), lerp(z0, z1, u)); }], [function (u, v) { return bk(x1, lerp(y0, y1, v), lerp(z0, z1, u)); }], [function (u, v) { return bk(lerp(x0, x1, u), lerp(y0, y1, v), z0); }]].map(function (f) { return grid(4, 2, f[0]); }); };
    M.block = box(-7, 7, .22, BY, -10, 10); M.base = box(-7.45, 7.5, 0, .22, -10.4, 10.4); M.baseTop = grid(2, 2, function (u, v) { return bk(lerp(-7.45, 7.5, u), .22, lerp(-10.4, 10.4, v)); });
    M.page = grid(28, 8, function (u, v) { return bk(lerp(-7, 7, u), BY - .16 * exp(-(1 - u) * 14 / 1.0) + .05 * sin(u * PI), lerp(-10, 10, v)); });
    M.spine = grid(10, 2, function (u, v) { var a = lerp(-PI / 2, PI / 2, u); return bk(7.35 + .55 * cos(a), .98 + .98 * sin(a), lerp(-10.4, 10.4, v)); });
    var Pn = [[.004, 0], [.022, .05], [.05, .28], [.11, .75], [.17, 1.2], [.20, 1.45], [.24, 1.5], [.36, 1.6], [.42, 2.4], [.46, 4.5], [.47, 7.4], [.50, 7.5], [.50, 7.8], [.47, 7.9], [.45, 10], [.40, 11.8], [.30, 12.4], [.02, 12.55]];
    function pen(tip, dir, roll) { var y = nrm(dir), x = nrm(crs(y, [0, 0, 1])), z = crs(x, y); M.pen = grid(20, 68, function (u, v) { var s = v * (Pn.length - 1), k = min(Pn.length - 2, Math.floor(s)), f = s - k, r = lerp(Pn[k][0], Pn[k + 1][0], f), h = lerp(Pn[k][1], Pn[k + 1][1], f), a = u * 2 * PI + roll, c = r * cos(a), d = r * sin(a); return [tip[0] + x[0] * c + y[0] * h + z[0] * d, tip[1] + x[1] * c + y[1] * h + z[1] * d, tip[2] + x[2] * c + y[2] * h + z[2] * d]; }, function (u, v) { var s = v * (Pn.length - 1), k = min(Pn.length - 2, Math.floor(s)); return [u, lerp(Pn[k][1], Pn[k + 1][1], s - k) / 12.55]; }, M.pen); }
    function along(p, k) { k = cl(k) * (p.length - 1); var i = min(p.length - 2, Math.floor(k)), f = k - i; return [lerp(p[i][0], p[i + 1][0], f), lerp(p[i][1], p[i + 1][1], f)]; }

    // ---- the camera: slow shots, and an eased travel between one and the next
    function shot(t) {
      var a = t / 2.5, b = (t - 2.4) / 2.4, c = (t - 4.7) / 2.8, d = (t - 7.6) / 2.4, J = P.J, B = P.T, m = [(J[0] * .52 + B[0] * .48), (J[1] + B[1]) / 2 + .04], pa = pageAt(m[0], m[1]), pg = pageAt(6.75, 11.2);
      return [
        { x: lerp(-.25, .1, a), y: 0, z: .15, d: lerp(59.5, 54.5, a), tilt: lerp(27, 20, a), yaw: lerp(-5, 3, a), roll: lerp(-1.4, .3, a), k: 13, sy: -.215 },
        { x: PX + lerp(.1, -.1, b), y: 0, z: PZ + .3, d: lerp(51.5, 44.5, b), tilt: lerp(22, 15, b), yaw: lerp(6, -3, b), roll: lerp(1.2, -.4, b), k: 12, sy: -.27 },
        { x: pg[0], y: BY, z: pg[2] + lerp(-.6, .2, c), d: lerp(56, 51.5, c), tilt: lerp(23, 16, c), yaw: lerp(-6, 1, c), roll: lerp(-1, .2, c), k: 13, sy: -.30 },
        { x: pa[0], y: BY, z: pa[2], d: lerp(9.0, 7.7, d), tilt: lerp(33, 25, d), yaw: lerp(9, -3, d), roll: lerp(1.5, -.5, d), k: 30, sy: -.21 }];
    }
    var CUT = [[2.18, 2.78], [4.50, 5.22], [7.36, 8.30]];
    function camera(t) {
      var S = shot(t), c = S[0]; CUT.forEach(function (q, i) { var e = s5(q[0], q[1], t), n = S[i + 1], o = {}; for (var k in c) o[k] = k === "d" ? exp(lerp(Math.log(c[k]), Math.log(n[k]), e)) : lerp(c[k], n[k], e); if (i < 2) { o.d += 9 * sin(PI * e); o.roll += (i ? 2 : -2) * sin(PI * e); } c = o; });
      var ti = rad(c.tilt), y = rad(c.yaw), eye = [c.x + c.d * sin(ti) * sin(y), c.y + c.d * cos(ti), c.z + c.d * sin(ti) * cos(y)], r = rad(c.roll), V = look(eye, [c.x, c.y, c.z], nrm([sin(r), .0001, -cos(r)]));
      var f = 1 / Math.tan(rad(17)), n = c.d * .08, F = c.d * 5 + 40, Pj = new Float32Array([f * HH / W, 0, 0, 0, 0, f, 0, 0, 0, -c.sy, -(F + n) / (F - n), -1, 0, 0, -2 * F * n / (F - n), 0]); c.eye = eye; c.vp = mul(Pj, V); return c;
    }
    function busy(t) { var n = 1; CUT.forEach(function (q) { if (t > q[0] + .04 && t < q[1] - .04) n = max(n, 14); }); if (t > T.photo - .06 && t < T.photo + .36) n = max(n, 10); if (t > T.open && t < T.open + .75) n = max(n, 9); if (t > T.tag - .14 && t < T.tag + .05) n = max(n, 9); return n; }

    // ---- the action, moment by moment
    function build(t) {
      D = []; function add(m, k, tx, o) { o = o || {}; D.push({ m: m, k: k, t: tx || [], cast: o.cast !== false, b: o.b || 0, a: o.a === undefined ? 1 : o.a }); }
      add(M.table, 0, ["wood"], { cast: false });
      var near = t < 3.0, mid = t > 1.9 && t < 5.4, book = t > 4.2;
      if (near) {
        // Fudool's paw comes in, pats the corner of the note (it lies flat under it, then springs up again)
        var inn = out3(.22, .66, t) * (1 - in2(1.92, 2.3, t)), pat = in2(.70, .84, t) * (1 - ss(1.70, 1.95, t)), hit = t - .84, nt = place(0, 0, rad(-3)), up = .95 * (1 - .93 * pat) + .22 * ring(t - 1.92, 24, 7), lf = .55 + .05 * sin(t * 1.4);
        M.note = grid(56, 28, function (u, v) { var x = (u - .5) * NW, z = (v - .5) * NH, c = pow(cl((x / NW + .5 - .58) / .42), 2.2) * cl(.35 + v * .75), l = pow(cl((.22 - u) / .22), 2) * cl(1.05 - v * .8); return nt(x - c * up * .16, .07 + c * up + l * lf + .035 * (1 + sin(u * 7 + .6)) * sin(v * 3.1), z); }, null, M.note); add(M.note, 1, ["note", "noteink"]);
        if (inn > .001) { var py = lerp(3.6, .30, pat) + .28 * ring(hit, 30, 9), pp = place(lerp(17, 5.95, inn), lerp(12, 3.35, inn), rad(33 + 3 * pat)); M.paw = grid(30, 12, function (u, v) { var x = u * 11.4 - 1.1, a = cl(1 - u * 2.4); return pp(x, py * (1 - .15 * u) + 1.2 * u * u + .55 * sin(v * PI) - .18 * a * pat, (v - .5) * 4.95); }, null, M.paw); add(M.paw, 10, ["paw"], { b: 1 }); }
        add(M.tea, 8); add(M.glass, 13, [], { cast: false, b: 2 }); pen([3.4, .47, 13.6], [.93, .015, -.31], .4); add(M.pen, 9);
      }
      if (mid) {
        // his photograph falls onto the table, flexes and settles; two strips of tape; then the paper name
        var f = cl((t - T.photo) / .38), h = 30 * (1 - f * f), la = t - T.photo - .38, w = la > 0 ? 1.25 * exp(-la * 6.5) * cos(la * 25) : 1.5 * f, set = ss(0, .9, la), pt = place(PX + lerp(2.6, 0, out3(0, 1, f)) - .25 * (1 - exp(-max(la, 0) * 9)) + .25, PZ - lerp(3.2, 0, f), PR + rad(lerp(17, 0, out3(0, 1, f)))), pin = ss(T.tape1, T.tape1 + .08, t), pin2 = ss(T.tape2, T.tape2 + .08, t);
        var py2 = function (u, v) { var cL = pow(cl((.34 - u) / .34), 2) * pow(cl((.4 - v) / .4), 1.5), cR = pow(cl((u - .66) / .34), 2) * pow(cl((.4 - v) / .4), 1.5), b = pow(cl((v - .72) / .28), 2) * (.35 + .65 * u); return max(.03, .05 + h * (1 + .22 * (v - .5)) + abs(w) * (w > 0 ? 4 * pow(u - .5, 2) : 1 - 4 * pow(u - .5, 2)) * .8 + cL * .7 * (1 - pin) + cR * .7 * (1 - pin2) + b * .5 * lerp(.4, 1, set) * cl(1.25 - u * 2.2)); };
        M.photo = grid(36, 44, function (u, v) { return pt((u - .5) * PW, py2(u, v), (v - .5) * PH); }, null, M.photo); if (t > T.photo - .01) add(M.photo, 2, ["photo"]);
        [[-1, T.tape1, -39], [1, T.tape2, 37]].forEach(function (q, i) { if (t < q[1] - .12) return; var k = in2(q[1] - .12, q[1], t), tp = place(PX + cos(PR) * q[0] * PW * .455 + sin(PR) * PH * .455, PZ + sin(PR) * q[0] * PW * .455 - cos(PR) * PH * .455, PR + rad(q[2])); M["tape" + i] = grid(10, 3, function (u, v) { return tp((u - .5) * 4.3, .13 + (1 - k) * (5 + 2 * u) + .03 * sin(u * 9), (v - .5) * 1.35); }, null, M["tape" + i]); add(M["tape" + i], 11, [], { b: 1, a: k }); });
        if (t > T.tag - .15) { var g = in2(T.tag - .15, T.tag, t), gl2 = t - T.tag, tg = place(PX + 2.5, PZ + 7.15, rad(-5 + 9 * (1 - g))); M.tag = grid(26, 8, function (u, v) { return tg((u - .5) * 7.6, .30 + 17 * (1 - g) + pow(abs(u - .5) * 2, 3) * (.34 + .5 * exp(-max(gl2, 0) * 8) * cos(max(gl2, 0) * 30)) + .10 * v, (v - .5) * 2.5); }, null, M.tag); add(M.tag, 3, ["tag"]); }
      }
      if (book) {
        M.block.forEach(function (m) { add(m, 7); }); M.base.forEach(function (m) { add(m, 12, ["cover", "coverh"]); }); add(M.baseTop, 12, ["cover", "coverh"]); add(M.spine, 12, ["cover", "coverh"]); add(M.page, 4, ["page", "inkA", "landA", "inkB", "markB", "landB"]);
        // the cover opens on its spine (an Arabic book: the spine is on the right), and a fly leaf follows it
        var A = function (t0, len) { return PI * .985 * s5(t0, t0 + len, t); }, a1 = A(T.open, .72), a2 = A(T.open + .10, .80);
        var leaf = function (a, len, half, th, bend) { return function (u, v) { var n = 12, x = 0, y = 0, s = u * len / n, i, an; for (i = 0; i < n; i++) { an = a + bend * sin(a) * ((i + .5) / n * u - .15); x -= cos(an) * s; y += sin(an) * s; } var e = a + bend * sin(a) * (u - .15); return bk(7.3 + x + sin(e) * th, max(.10, 1.86 + y + cos(e) * th - .0 * u), lerp(-half, half, v)); }; };
        var dn = function (f, a) { return function (u, v) { var q = f(u, v); q[1] = max(q[1], .06) - 1.55 * ss(PI * .8, PI, a) * cl(u * 5); q[1] = max(q[1], .12); return q; }; };
        M.cvO = grid(20, 6, dn(leaf(a1, 14.8, 10.4, .20, -.16), a1), function (u, v) { return [1 - u, v]; }, M.cvO); M.cvI = grid(20, 6, dn(leaf(a1, 14.7, 10.3, .02, -.16), a1), null, M.cvI); add(M.cvO, 5, ["cover", "coverh"]); add(M.cvI, 6);
        if (a1 > .02) { M.fly = grid(28, 6, dn(leaf(a2, 13.9, 9.95, -.02, .95), a2), null, M.fly); add(M.fly, 6); }
        // the pen writes the year, underlines it, rings the village and runs the dotted road to Tobruk
        var hov = function (p, up) { return pageAt(p[0], p[1], up); }, off = [15.5, 15.5], pos, up = 0, Yk = (t - T.year) / T.yearLen, Y = P.year, dirv = ss(7.3, 8.1, t);
        if (t < T.year) { pos = [lerp(off[0], Y[0][0][0], s5(T.year - .55, T.year, t)), lerp(off[1], Y[0][0][1], s5(T.year - .55, T.year, t))]; up = .25 + 3 * (1 - s5(T.year - .5, T.year, t)); }
        else if (Yk < 1) { var q = Yk * 4, i = min(3, Math.floor(q)), fr = (q - i) / .86; if (fr <= 1) pos = along(Y[i], fr); else { var z = (fr - 1) / (1 / .86 - 1), e2 = Y[i][Y[i].length - 1], nx = i < 3 ? Y[i + 1][0] : P.under[0]; pos = [lerp(e2[0], nx[0], ss(0, 1, z)), lerp(e2[1], nx[1], ss(0, 1, z))]; up = .7 * sin(PI * z); } }
        else if (t < T.under) { pos = P.under[0]; up = .5 * sin(PI * cl((t - T.year - T.yearLen) / (T.under - T.year - T.yearLen))); }
        else if (t < T.under + T.underLen) pos = along(P.under, (t - T.under) / T.underLen);
        else if (t < T.ring) { var a0 = P.under[P.under.length - 1], k3 = s5(T.under + T.underLen, T.ring, t); pos = [lerp(a0[0], P.ring[0][0], k3), lerp(a0[1], P.ring[0][1], k3)]; up = 2.6 * sin(PI * k3) * (1 - .4 * k3); }
        else if (t < T.ring + T.ringLen) pos = along(P.ring, (t - T.ring) / T.ringLen);
        else if (t < T.link) { var r1 = P.ring[P.ring.length - 1], k4 = ss(T.ring + T.ringLen, T.link, t); pos = [lerp(r1[0], P.link[0][0], k4), lerp(r1[1], P.link[0][1], k4)]; up = .22 * sin(PI * k4); }
        else if (t < T.link + T.linkLen) pos = along(P.link, (t - T.link) / T.linkLen);
        else { var k5 = s5(T.link + T.linkLen, T.link + T.linkLen + .5, t), le = P.link[P.link.length - 1]; pos = [lerp(le[0], le[0] + 2.4, k5), le[1] - 1.8 * k5]; up = 3.2 * k5; }
        if (t > T.year - .55) { pen(hov(pos, up), [lerp(.62, .46, dirv) + .03 * sin(t * 9), .78, lerp(.40, -.44, dirv) + .03 * cos(t * 7)], .5); add(M.pen, 9); }
      }
    }
    function gr(t) {      // the ink groups: start, length, fade (0 = drawn along its line), amount
      var g = []; for (var i = 0; i < 16; i++) g.push([99, 1, 0, 1]); if (t < 3) { g[1] = [T.nring1, .46, 0, 1]; g[2] = [T.nring2, .42, 0, 1]; return g; }
      var o = T.open + .30; g[0] = [o, .8, 0, 1]; g[1] = [o - .05, .85, 0, 1]; g[2] = [o + .25, .75, 0, .8]; g[3] = [o + .35, .8, 0, .85]; g[4] = [o + .75, 1, .45, .85]; g[5] = [o + .85, 1, .4, .85]; g[6] = [o + .65, 1, .5, .75]; g[7] = [T.year, T.yearLen, 0, 1]; g[8] = [T.under, T.underLen, 0, 1];
      g[10] = [T.ring - .28, 1, .14, 1]; g[11] = [T.ring, T.ringLen, 0, 1]; g[12] = [T.ring + .10, 1, .28, 1]; g[13] = [T.link, T.linkLen, 0, 1]; g[14] = [T.tobruk - .06, 1, .10, 1]; g[15] = [T.tobruk, 1, .24, 1]; return g;
    }
    function bindT(u, tex) { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, tex); }
    function sub(t, weight, j) {
      var c = camera(t); main = j ? half : full; if (j) for (var q = 0; q < 4; q++) { c.vp[q * 4] += j[0] * 2 / W * c.vp[q * 4 + 3]; c.vp[q * 4 + 1] += j[1] * 2 / HH * c.vp[q * 4 + 3]; } build(t); var sp = min(96, max(24, c.d * 1.15)), ctr = [c.x, c.y, c.z], Lm = look([ctr[0] + LD[0] * 60, ctr[1] + LD[1] * 60, ctr[2] + LD[2] * 60], ctr, [0, 0, -1]), hs = sp / 2, SM = mul(new Float32Array([1 / hs, 0, 0, 0, 0, 1 / hs, 0, 0, 0, 0, -2 / 120, 0, 0, 0, -1, 1]), Lm);
      gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, sF); gl.viewport(0, 0, SZ, SZ); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(pS.p); gl.uniformMatrix4fv(pS.u("uVP"), false, SM); gl.uniformMatrix4fv(pS.u("uSM"), false, SM); gl.uniform1i(pS.u("uA"), 0);
      D.forEach(function (d) { if (!d.cast || d.k === 11) return; gl.uniform1i(pS.u("uKind"), d.k); if (d.k === 10) bindT(0, TX.paw); gl.bindVertexArray(d.m.vao); gl.drawElements(gl.TRIANGLES, d.m.n, gl.UNSIGNED_SHORT, 0); });
      gl.bindFramebuffer(gl.FRAMEBUFFER, main.f); gl.viewport(0, 0, main.w, main.h); gl.clearColor(.01, .005, .003, 60); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); var U = pM.u; gl.useProgram(pM.p);
      gl.uniformMatrix4fv(U("uVP"), false, c.vp); gl.uniformMatrix4fv(U("uSM"), false, SM); gl.uniform3fv(U("uEye"), c.eye); gl.uniform3fv(U("uL"), LD); gl.uniform1f(U("uSpan"), sp); var wide = cl((c.d - 9) / 30); gl.uniform3f(U("uPool"), c.x - 2.5 * wide, 0, c.z + lerp(.35, 1.5, wide)); gl.uniform1f(U("uPoolR"), lerp(1.75, 17.5, pow(wide, .8))); gl.uniform1f(U("uT"), t); gl.uniform1f(U("uDive"), ss(7.55, 8.1, t));
      var rc = [[0, 0, NW / 2, NH / 2, rad(-3), .5, t < 3 ? .42 : 0], [PX, PZ, PW / 2, PH / 2, PR, .6, t > T.photo + .3 ? .5 * ss(T.photo + .3, T.photo + .45, t) : 0], [BK[0], BK[1], 7.5, 10.4, BR, 1.1, .62], [bk(7.5 + 7.5, 0, 0)[0], bk(15, 0, 0)[2], 7.3, 10.4, BR, .8, .5 * ss(T.open + .6, T.open + .75, t)]];
      gl.uniform4fv(U("uRect"), [].concat.apply([], rc.map(function (r) { return r.slice(0, 4); }))); gl.uniform4fv(U("uRectB"), [].concat.apply([], rc.map(function (r) { return [cos(r[4]), sin(r[4]), r[5], r[6]]; }))); gl.uniform4f(U("uGlass"), GX[0], GX[1], 2.3, t < 3 ? 1 : 0); gl.uniform4fv(U("uGr"), [].concat.apply([], gr(t))); gl.uniform4fv(U("uBox"), P.box);
      ["uShadow", "uA", "uB", "uC", "uD", "uE", "uF"].forEach(function (n, i) { gl.uniform1i(U(n), i); }); bindT(0, sT);
      D.slice().sort(function (a, b) { return a.b - b.b; }).forEach(function (d) { if (d.b) { gl.enable(gl.BLEND); gl.blendFuncSeparate(d.b === 2 ? gl.ONE : gl.SRC_ALPHA, d.b === 2 ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.depthMask(false); } else { gl.disable(gl.BLEND); gl.depthMask(true); } gl.uniform1i(U("uKind"), d.k); gl.uniform1f(U("uAlpha"), d.a); gl.uniform1f(U("uMix"), d.b ? 1 : 0); d.t.forEach(function (n, i) { bindT(1 + i, TX[n]); }); gl.bindVertexArray(d.m.vao); gl.drawElements(gl.TRIANGLES, d.m.n, gl.UNSIGNED_SHORT, 0); });
      gl.depthMask(true); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.bindFramebuffer(gl.FRAMEBUFFER, acc.f); gl.viewport(0, 0, W, HH); gl.useProgram(pL.p); bindT(0, main.t); gl.uniform1i(pL.u("uC"), 0); gl.uniform2f(pL.u("uR"), W, HH); gl.uniform1f(pL.u("uF"), c.d); gl.uniform1f(pL.u("uK"), c.k * 2.2); gl.uniform1f(pL.u("uW"), weight); gl.uniform1f(pL.u("uN"), j ? 12 : 44); gl.uniform1f(pL.u("uA0"), j ? j[2] : 0); gl.bindVertexArray(qv); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.BLEND);
    }
    function draw(t) {
      if (!load()) return false; var n = opt.fast ? 1 : busy(t), i; gl.bindFramebuffer(gl.FRAMEBUFFER, acc.f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      for (i = 0; i < n; i++) sub(max(0, t + (n > 1 ? ((i + .5) / n - .5) * (1 / 30) * .55 : 0)), 1 / n, n > 1 ? [(i * .618034) % 1 - .5, (i * .754878) % 1 - .5, i * 1.7] : null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, HH); gl.useProgram(pG.p); bindT(0, acc.t); gl.uniform1i(pG.u("uC"), 0); gl.uniform1f(pG.u("uT"), Math.round(t * 30) % 97); gl.uniform1f(pG.u("uTop"), ss(7.6, 8.2, t)); gl.uniform2f(pG.u("uR"), W, HH); gl.bindVertexArray(qv); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.finish(); return true;
    }
    return { draw: draw, camera: camera, gl: gl };
  };
})();
