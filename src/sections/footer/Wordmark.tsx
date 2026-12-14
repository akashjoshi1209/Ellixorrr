"use client";

import { useEffect, useRef } from "react";

const vertex = `#version 300 es
in vec2 position;out vec2 uv;void main(){uv=position*.5+.5;gl_Position=vec4(position,0,1);}`;

const fragment = `#version 300 es
precision highp float;
in vec2 uv;out vec4 color;
uniform sampler2D shape;
uniform vec2 size;
uniform float mouseX;
uniform float clock;
uniform vec4 motes[16];
float random(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float hairlines(vec2 p){
 vec2 grid=p*28.;vec2 tile=floor(grid);float a=random(tile);vec2 q=fract(grid)-.5;
 float line=1.-smoothstep(.005,.024,abs(q.y-q.x*.37));
 return line*(1.-smoothstep(.1,.45,abs(q.x)))*step(.8,a);
}
float profile(vec2 p){vec4 v=texture(shape,p*vec2(.375,.375*511./193.)+.5);float m=max(min(v.r,v.g),min(max(v.r,v.g),v.b));m=mix(.5+(v.a-.5)*.5,m,v.a);return (.5-m)*.444444;}
float distanceToWord(vec3 p){vec2 d=vec2(profile(p.xy),abs(p.z)-.04)+.0092;return max(max(d.x,d.y)-.0092,(d.x+d.y-.0092)*.7071068);}
vec3 normalAt(vec3 p){float e=.002;return normalize(vec3(distanceToWord(p+vec3(e,0,0))-distanceToWord(p-vec3(e,0,0)),distanceToWord(p+vec3(0,e,0))-distanceToWord(p-vec3(0,0,e)),distanceToWord(p+vec3(0,0,e))-distanceToWord(p-vec3(0,0,e))));}
void main(){
vec2 center=vec2(.4990618,.172);float ratio=size.x/size.y;
vec3 ray=normalize(vec3((uv-center)*vec2(ratio,1.)*.17632698,.5));
vec3 origin=vec3(0,0,-4.25/3.02);float travel=0.;bool hit=false;vec3 p;
for(int i=0;i<100;i++){p=origin+ray*travel;float d=distanceToWord(p);if(d<.00045){hit=true;break;}travel+=max(d*.9,.00015);if(travel>2.)break;}
vec3 c=vec3(16./255.);
if(hit){
vec3 n=normalAt(p);vec3 lamp=normalize(vec3((.502476+mouseX-.5-center.x)*ratio,1.435088-center.y,1.56));
vec2 cell=floor(p.xy*1100.);float seed=random(cell);float scratch=step(.996,seed)*(.5+.5*sin(seed*90.));
float groove=sin(p.x*1000.+floor(p.y*620.)*19.)*step(.98,random(floor(p.xy*vec2(140.,620.))));
n=normalize(n+vec3(groove*.045,scratch*.11,0));
float diffuse=pow(dot(n,lamp)*.5+.5,2.);
vec3 initial=normalize(vec3(-.53,.68,-.51));vec3 axis=cross(initial,lamp);float cosine=dot(initial,lamp);vec3 skyDirection=vec3(0,1,0)+cross(axis,vec3(0,1,0))+cross(axis,cross(axis,vec3(0,1,0)))/(1.+cosine);
float sky=.08+.20*(dot(n,skyDirection)*.5+.5);
float ao=.4+.6*clamp(distanceToWord(p+n*.2)*5.,0.,1.);
float sheen=pow(max(dot(reflect(ray,n),lamp),0.),8.)*.12;
c=vec3(((diffuse*.85+sky)*ao+sheen)*.52);
float fleck=step(.997,random(floor(p.xy*400.)));
float thin=hairlines(p.xy)+hairlines(mat2(.71,.71,-.71,.71)*p.xy*1.7);
c+=vec3(fleck*.12+thin*.026)*(0.5+max(dot(n,lamp),0.));
c+=scratch*.04;
for(int i=0;i<16;i++){vec4 m=motes[i];if(m.w>0.){vec2 delta=(uv-m.xy)*vec2(ratio,1.);float r=dot(delta,delta);c+=vec3(.7,.8,1.)*m.w*.0015/(r+.0015)*.4;}}
}
for(int i=0;i<16;i++){vec4 m=motes[i];if(m.w>0.){vec2 delta=(uv-m.xy)*size;float radius=dot(delta,delta);float core=2.3/(radius+2.3);float cross=1./(delta.x*delta.x*15.+delta.y*delta.y*.3+1.)+1./(delta.x*delta.x*.3+delta.y*delta.y*15.+1.);vec3 tone=i%3==0?vec3(.8,.87,1.):(i%3==1?vec3(1.,.86,.84):vec3(1.,.96,.86));c+=tone*m.w*(core*core+core*.12+cross*.25);}
color=vec4(c+(random(gl_FragCoord.xy)-.5)/255.,1.);
}`;

export default function Wordmark() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2", { alpha: false, antialias: true });
    if (!gl) return;

    const compile = (type: number, code: string) => {
      const s = gl.createShader(type);
      if (!s) throw Error("Failed to create shader");
      gl.shaderSource(s, code);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
        throw Error(gl.getShaderInfoLog(s) || "Shader compile error");
      return s;
    };

    const program = gl.createProgram();
    if (!program) throw Error("Failed to create program");

    const vertexShader = compile(gl.VERTEX_SHADER, vertex);
    const fragmentShader = compile(gl.FRAGMENT_SHADER, fragment);
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw Error(gl.getProgramInfoLog(program) || "Program link error");
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const loc = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    let ready = false;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        img
      );
      ready = true;
    };
    img.src =
      "https://assets.21st.dev/42nd/studio/cea3b7e89c13ba16a6911c20f86f90dfaf596172ab27d0f13613118084579cf8/assets/wordmark-sdf.png";

    const uniforms = Object.fromEntries(
      ["size", "mouseX", "clock", "motes"].map((k) => [
        k,
        gl.getUniformLocation(program, k),
      ])
    );

    let target = 0.5;
    let mx = 0.5;
    let lastX: number | null = null;
    let lastY = 0;
    let emission = 0;
    let next = 0;
    const particles = Array.from({ length: 16 }, () => ({
      age: 5,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
    }));

    const move = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      target = e.clientX / r.width;
      const x = e.clientX / r.width;
      const y = 1 - (e.clientY - r.top) / r.height;
      if (lastX !== null && y >= 0 && y < 0.65) {
        const t = Math.max(0, Math.min(1, (y - 0.35) / 0.65));
        const low = 1 - t * t * (3 - 2 * t);
        emission +=
          Math.hypot((x - lastX) * (r.width / r.height), y - lastY) *
          2.5 *
          low *
          low;
        while (emission >= 1) {
          emission--;
          const p = particles[(next++ % 16)];
          Object.assign(p, {
            x,
            y,
            age: 0,
            vx: (x - lastX) * 2 + (Math.random() - 0.5) * 0.015,
            vy: 0.015 + Math.random() * 0.02,
          });
        }
      }
      lastX = x;
      lastY = y;
    };

    window.addEventListener("pointermove", move);

    let frame: number;
    let prev = performance.now();

    const draw = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      const r = canvas.getBoundingClientRect();
      const dpr = 1.5;
      if (
        canvas.width !== Math.round(r.width * dpr) ||
        canvas.height !== Math.round(r.height * dpr)
      ) {
        canvas.width = Math.round(r.width * dpr);
        canvas.height = Math.round(r.height * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
      mx += (target - mx) * (1 - Math.exp(-dt * 9));
      const values = new Float32Array(64);
      particles.forEach((p, i) => {
        p.age += dt;
        if (p.age < 4.5) {
          p.vx += (Math.sin(p.age * 2.4 + i) * 0.025 - p.vx) * dt * 3;
          p.vy += (-0.17 - p.vy) * dt * 1.4;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          const fade =
            Math.min(1, p.age / 0.3) *
            Math.min(1, (4.5 - p.age) / 1.5) *
            Math.min(1, Math.max(0, p.y / 0.05));
          values.set(
            [p.x, p.y, 0, fade * (0.45 + 0.55 * Math.pow(Math.sin(p.age * 8 + i), 2))],
            i * 4
          );
        }
      });
      if (ready) {
        gl.uniform2f(uniforms.size, canvas.width, canvas.height);
        gl.uniform1f(uniforms.mouseX, mx);
        gl.uniform1f(uniforms.clock, now / 1000);
        gl.uniform4fv(uniforms.motes, values);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      gl.deleteProgram(program);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return (
    <div className="wordmark" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}