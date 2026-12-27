import { calm, token } from './state';

/** A black hole seen almost edge-on. Light paths are integrated around a Schwarzschild hole, so the disc behind it bends over and under the shadow. */
const SHADER = `precision highp float;
uniform vec2 C; uniform float D, T, Rim, H; uniform vec3 Ember, Flame, Glow, White, RimC;
float h1(float n){return fract(sin(n*127.1)*43758.5453);} float h2(float a,float b){return fract(sin(a*127.1+b*311.7)*43758.5453);}
float row(float i,float a,float n,float w){float x=fract(a/6.28318+h1(i)+T*w*(.6+.8*h1(i+9.)))*n,k=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h2(i,k),h2(i,mod(k+1.,n)),f);}
float fil(float r,float a,float w,float n,float s){float x=r/w,i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(row(i,a,n,s),row(i+1.,a,n,s),f);}
vec3 heat(float v){vec3 c=mix(vec3(0.),Ember,smoothstep(0.,.22,v));c=mix(c,Flame,smoothstep(.15,.55,v));c=mix(c,Glow,smoothstep(.5,1.05,v));return mix(c,White,smoothstep(1.,1.9,v));}
void main(){
  vec2 p=gl_FragCoord.xy/D-C; float r=length(p),a=atan(p.y,p.x); vec4 o=vec4(0.);
  float k=2.598/H, reach=H*2.5;
  // the orbits: a dim, cool part of the disc that carries the names
  if(r<Rim+60.){
    float inside=smoothstep(Rim+1.,Rim-1.5,r), beam=1.+.5*cos(a-.7);
    float g=.55*fil(r,a,2.2,7.,.012)+.45*fil(r,a,9.,5.,.008);
    float e=(.44*exp(-(r-H*1.6)/(H*.62))+.034+.05*smoothstep(Rim-26.,Rim,r))*beam*smoothstep(H*1.1,H*1.9,r)*inside;
    float rim=exp(-abs(r-Rim)*1.1)*.75*beam+exp(-abs(r-Rim)/9.)*.14*beam;
    vec3 c=heat(pow(g,1.7)*e*2.1)+RimC*rim*smoothstep(-2.2,-.9,-abs(a-.7)+.35);
    o=vec4(c,max(.86*inside,clamp(rim,0.,1.)*.6));
  }
  if(r<reach){
    float roll=.42; vec2 q=vec2(p.x*cos(roll)+p.y*sin(roll),-p.x*sin(roll)+p.y*cos(roll))*k;
    vec3 x=vec3(q,14.),v=vec3(0.,0.,-1.),n=normalize(vec3(0.,.985,.172)),hv=cross(x,v); float hh=dot(hv,hv),al=0.; vec3 c=vec3(0.); bool in_=false; float hits=0.;
    for(int i=0;i<150;i++){
      float d=length(x); if(d<1.){in_=true;break;} if(d>15.&&v.z<0.&&x.z<0.)break; if(x.z<-9.)break;
      float dt=clamp(.16*(d-.75),.035,1.1); v+=-1.5*hh*x/pow(d,5.)*dt; vec3 y=x+v*dt; float s0=dot(x,n),s1=dot(y,n);
      if(s0*s1<0.&&hits<2.){hits+=1.;vec3 w=mix(x,y,s0/(s0-s1)); float u=length(w);
        if(u>2.3&&u<6.2){vec3 t=normalize(cross(n,w)); float b=atan(dot(w,cross(n,vec3(1.,0.,0.))),w.x),be=.62/sqrt(u-.6);
          float m=.5*fil(u,b,.07,9.,.05/u*3.)+.5*fil(u,b,.3,6.,.04/u*3.); float dop=pow(1./(1.-be*dot(t,-normalize(v))),3.);
          float I=pow(2.9/u,1.5)*smoothstep(2.3,3.,u)*smoothstep(6.2,4.1,u)*(.35+1.35*m)*dop*1.25, op=clamp(I*1.1,0.,.94);
          c+=(1.-al)*heat(I)*op; al+=(1.-al)*op;}}
      x=y;
    }
    float f=smoothstep(reach,reach*.8,r);
    if(in_){ o.rgb=mix(o.rgb,vec3(0.),1.); o.a=1.; }
    float ph=exp(-pow((r-H*1.012)/.9,2.))*.8*(1.-al); o.rgb=o.rgb*(1.-al*f)+c*f+mix(Glow,White,.25)*ph; o.a=max(o.a,max(al*f,ph));
  }
  float h0=h2(gl_FragCoord.x,gl_FragCoord.y); o.rgb+=(h0-.5)*.012*o.a;
  gl_FragColor=vec4(clamp(o.rgb,0.,1.),clamp(max(o.a,max(o.r,max(o.g,o.b))),0.,1.));
}`;

export interface Look { size: number; x: number; y: number; rim: number; hole: number }

/** Draws the hole and its disc on a square canvas. `get` gives the size of the canvas, the middle of the hole from its lower left corner, and the radius of the rim and of the shadow. */
export function blackHole(canvas: HTMLCanvasElement, get: () => Look) {
  const g = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!g) { canvas.classList.add('flat'); return () => {}; }
  const shader = (type: number, text: string) => {
    const s = g.createShader(type)!;
    g.shaderSource(s, text); g.compileShader(s);
    if (!g.getShaderParameter(s, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(s));
    return s;
  };
  const program = g.createProgram();
  g.attachShader(program, shader(g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  g.attachShader(program, shader(g.FRAGMENT_SHADER, SHADER));
  g.linkProgram(program); g.useProgram(program);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  const at = g.getAttribLocation(program, 'a');
  g.enableVertexAttribArray(at); g.vertexAttribPointer(at, 2, g.FLOAT, false, 0, 0);
  const u = (name: string) => g.getUniformLocation(program, name);
  const [C, D, T, RIM, H] = ['C', 'D', 'T', 'Rim', 'H'].map(u);
  for (const [name, color] of Object.entries({ Ember: 'hole-ember', Flame: 'hole-flame', Glow: 'chosen-fill', White: 'hole-white', RimC: 'chosen' })) {
    const n = parseInt(token(color).slice(1), 16);
    g.uniform3f(u(name), (n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
  }

  // The disc turns while someone is there to see it: it rests out of view, and after a minute without a sign of life.
  const REST = 60_000;
  let rim = 0, last = 0, frame = 0, seen = true, alive = performance.now(), before = '';
  function draw(now: number) {
    const { size, x, y, rim: goal, hole } = get();
    if (now - last < 30) { frame = requestAnimationFrame(draw); return; }
    const dt = Math.min(0.1, (now - last) / 1000), d = Math.min(2, devicePixelRatio || 1), px = Math.round(size * d);
    last = now;
    if (canvas.width !== px && px) { canvas.width = canvas.height = px; g!.viewport(0, 0, px, px); rim ||= goal; }
    rim = calm.matches || Math.abs(goal - rim) < 0.2 ? goal : rim + (goal - rim) * (1 - Math.exp(-dt * 7));
    const now_ = calm.matches ? `${px} ${rim} ${x} ${y} ${hole}` : '';
    if (px && (!now_ || now_ !== before)) {
      before = now_;
      g!.uniform2f(C, x, y); g!.uniform1f(D, d); g!.uniform1f(T, calm.matches ? 20 : 20 + now / 1000); g!.uniform1f(RIM, rim); g!.uniform1f(H, hole);
      g!.drawArrays(g!.TRIANGLES, 0, 3);
    }
    frame = seen && (rim !== goal || (!calm.matches && now - alive < REST)) ? requestAnimationFrame(draw) : 0;
  }
  const wake = () => { alive = performance.now(); if (!frame && seen) frame = requestAnimationFrame(draw); };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(canvas);
  for (const sign of ['pointermove', 'pointerdown', 'keydown', 'scroll', 'focus']) addEventListener(sign, wake, { passive: true, capture: true });
  canvas.addEventListener('webglcontextlost', () => canvas.classList.add('flat'));
  wake();
  return wake;
}
