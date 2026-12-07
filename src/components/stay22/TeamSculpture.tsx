"use client";

import { useEffect, useRef } from "react";

export type Sculpture = "orbit" | "lattice" | "plates" | "wave" | "gears";
type Point = { x: number; y: number; z: number };
type Bead = Point & { start: boolean; group: number };
const tau = Math.PI * 2;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const point = (x: number, y: number, z: number): Point => ({ x, y, z });

function makeModel(shape: Sculpture) {
  const beads: Bead[] = [];
  function stroke(count: number, sample: (f: number) => Point, group = 0) {
    for (let i = 0; i <= count; i++) beads.push({ ...sample(i / count), start: i === 0, group });
  }

  if (shape === "orbit") {
    // Three thick ribbons crossing in different orbital planes.
    for (let ring = 0; ring < 3; ring++) {
      const a = ring * Math.PI / 3, b = .65 + ring * .42;
      for (const radius of [.84, .875, .91]) {
        stroke(80, f => {
          const x = radius * Math.cos(tau*f), y = radius * Math.sin(tau*f);
          return point(x*Math.cos(a) - y*Math.cos(b)*Math.sin(a),
            x*Math.sin(a) + y*Math.cos(b)*Math.cos(a), y*Math.sin(b));
        }, ring);
      }
    }
  } else if (shape === "lattice") {
    for (let shell = 0; shell < 3; shell++) {
      const r = .63 - shell*.145;
      for (const a of [-r,r]) for (const b of [-r,r]) {
        stroke(18, f => point(mix(-r,r,f),a,b), shell);
        stroke(18, f => point(a,mix(-r,r,f),b), shell);
        stroke(18, f => point(a,b,mix(-r,r,f)), shell);
      }
    }
  } else if (shape === "plates") {
    for (let layer=0; layer<6; layer++) {
      const y = (layer-2.5)*.208;
      for (const edge of [-.025,.025]) stroke(76, f => {
        const a = tau*f;
        // A superellipse gives each plate subtly machined corners.
        const x = Math.cos(a), z = Math.sin(a);
        return point(Math.sign(x)*Math.abs(x)**.4*.68, y+edge, Math.sign(z)*Math.abs(z)**.4*.56);
      }, layer);
    }
  } else if (shape === "wave") {
    for (let row=0; row<19; row++) {
      const z=(row/18-.5)*1.3;
      stroke(32, f => point((f-.5)*1.65,0,z),row);
    }
  } else {
    for (let gear=0; gear<2; gear++) {
      const radius = gear ? .39 : .52, teeth = gear ? 9 : 12;
      for (const z of [-.09,.09]) {
        stroke(teeth*8, f => {
          const a=f*tau, tooth=Math.round(f*teeth*8)%8;
          const r=radius*(tooth>=2 && tooth<=5 ? 1 : .80);
          return point(r*Math.cos(a),r*Math.sin(a),z);
        },gear);
        stroke(48,f=>point(radius*.36*Math.cos(f*tau),radius*.36*Math.sin(f*tau),z),gear);
      }
      for (let spoke=0; spoke<6; spoke++) {
        const a=spoke*tau/6;
        stroke(8,f=>point(radius*mix(.36,.81,f)*Math.cos(a),radius*mix(.36,.81,f)*Math.sin(a),.09),gear);
      }
    }
  }
  return beads;
}

function initialTargets(initials: string, count: number) {
  const mask = document.createElement("canvas");
  mask.width = 180; mask.height = 100;
  const ctx = mask.getContext("2d")!;
  ctx.font = "bold 84px Arial, sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(initials,90,53);
  const alpha = ctx.getImageData(0,0,180,100).data;
  const samples: Point[] = [];
  // Read down the letters in order so the strands settle into legible strokes.
  for (let x=0;x<180;x+=2) for (let y=0;y<100;y+=2) {
    if (alpha[(y*180+x)*4+3]>128) samples.push(point((x-90)/65,(50-y)/65,0));
  }
  return Array.from({ length:count },(_,i)=>samples[Math.floor(i*samples.length/count)] ?? point(0,0,0));
}

export function TeamSculpture({ shape, initials, selected, color }: {
  shape: Sculpture; initials: string; selected: boolean; color: string;
}) {
  const surface = useRef<HTMLCanvasElement>(null);
  const target = useRef(selected);
  const refresh = useRef<() => void>(()=>{});

  useEffect(() => { target.current = selected; refresh.current(); }, [selected]);

  useEffect(() => {
    const canvas = surface.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const button = canvas.parentElement!;
    const model = makeModel(shape), letters = initialTargets(initials, model.length);
    const projected = model.map((_,i)=>({ x:0, y:0, z:0, i }));
    const sorted = [...projected];
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0, height = 0, visible = false, frame = 0;
    let previous = 0, time = 0, morph = Number(target.current);
    let aimX = 0, aimY = 0, tiltX = 0, tiltY = 0;

    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    }
    function draw(now: number) {
      frame = 0;
      if (!visible || !width || !height) return;
      if (!motion.matches && previous && now-previous<30) { schedule(); return; }
      const dt = previous ? Math.min(.07,(now-previous)/1000) : .034;
      previous = now;
      if (!motion.matches) time += dt;
      const blend = motion.matches ? 1 : 1-Math.exp(-dt*6.5);
      morph = mix(morph,Number(target.current),blend);
      if (Math.abs(morph-Number(target.current))<.002) morph=Number(target.current);
      tiltX = mix(tiltX,aimX,blend); tiltY = mix(tiltY,aimY,blend);
      const phase = morph*morph*(3-2*morph);
      const lift = Math.sin(phase*Math.PI);
      const yaw = (shape==="gears" ? -.22 : .50) + Math.sin(time*.42)*.34 + tiltX*.36;
      const pitch = (shape==="plates" ? .41 : shape==="wave" ? .47 : .24) + tiltY*.21;
      const cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch);
      const scale=Math.min(width*.395,height*.415);
      ctx!.clearRect(0,0,width,height);
      model.forEach((p,i)=>{
        let {x,y,z}=p;
        if (shape==="gears") {
          const a=p.group ? -time*.48*4/3 + .22 : time*.48;
          const c=Math.cos(a),s=Math.sin(a);
          x=p.x*c-p.y*s+(p.group ? .43 : -.365);
          y=p.x*s+p.y*c+(p.group ? -.19 : .13);
        } else if (shape==="lattice") {
          const a=p.group*(.24+.19*Math.sin(time*.6)),c=Math.cos(a),s=Math.sin(a);
          x=p.x*c-p.z*s; z=p.x*s+p.z*c;
        } else if (shape==="plates") {
          const a=(p.group-2.5)*Math.sin(time*.7)*.13,c=Math.cos(a),s=Math.sin(a);
          x=p.x*c-p.z*s;z=p.x*s+p.z*c;
        } else if (shape==="wave") {
          y=.30*Math.sin(3.9*x-2.3*z+time*1.25)+.13*Math.cos(4.7*z+time*.7);
        }
        const rx=x*cy+z*sy, rz=z*cy-x*sy, ry=y*cx-rz*sx;
        const depth=mix(y*sx+rz*cx,0,phase)+lift*.19*Math.cos(i*.045);
        const perspective=3.7/(3.7-depth);
        projected[i].x=width*.5+(mix(rx,letters[i].x,phase)+lift*.16*Math.sin(i*.04))*scale*perspective;
        projected[i].y=height*.49-(mix(ry,letters[i].y,phase)+lift*.18*Math.cos(i*.031))*scale*perspective;
        projected[i].z=depth;
      });
      // Fine filaments join only points on the same machined contour.
      ctx!.strokeStyle=color;
      ctx!.globalAlpha=.53*(1-phase);
      ctx!.lineWidth=.92;
      ctx!.beginPath();
      projected.forEach(({x,y,i})=>{ if (model[i].start) ctx!.moveTo(x,y); else ctx!.lineTo(x,y); });
      ctx!.stroke();
      sorted.sort((a,b)=>a.z-b.z);
      ctx!.fillStyle=color;
      for (const p of sorted) {
        const light=Math.max(0,Math.min(1,.55+p.z*.52));
        const r=(.55+light*.89+phase*.34)*Math.min(1.15,width/210);
        ctx!.globalAlpha=.17+light*.70+phase*.10;
        ctx!.fillRect(p.x-r*.5,p.y-r*.5,r*1.3,r);
      }
      ctx!.globalAlpha=1;
      canvas!.dataset.drawn="true";
      if (!motion.matches && (!target.current || morph!==1)) schedule();
    }
    function size() {
      width=button.clientWidth; height=button.clientHeight;
      const ratio=Math.min(devicePixelRatio || 1,2);
      canvas!.width=Math.round(width*ratio); canvas!.height=Math.round(height*ratio);
      ctx!.setTransform(ratio,0,0,ratio,0,0); schedule();
    }
    function move(e: PointerEvent) {
      if(e.pointerType!=="mouse" || motion.matches) return;
      const rect=button.getBoundingClientRect();
      aimX=(e.clientX-rect.left)/rect.width*2-1; aimY=(e.clientY-rect.top)/rect.height*2-1;
      button.style.setProperty("--glow-x",`${(aimX+1)*50}%`); schedule();
    }
    function leave(){ aimX=0;aimY=0;button.style.removeProperty("--glow-x");schedule(); }
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting; previous=0;
      if(visible) schedule(); else { cancelAnimationFrame(frame);frame=0; }
    });
    const resize=new ResizeObserver(size);
    observer.observe(button); resize.observe(button); size();
    refresh.current=schedule;
    button.addEventListener("pointermove",move); button.addEventListener("pointerleave",leave);
    motion.addEventListener("change",leave);
    return ()=>{
      observer.disconnect();resize.disconnect();cancelAnimationFrame(frame);
      button.removeEventListener("pointermove",move);button.removeEventListener("pointerleave",leave);
      motion.removeEventListener("change",leave);refresh.current=()=>{};
    };
  }, [shape,initials,color]);
  return <canvas ref={surface} className="rs-team-canvas" aria-hidden="true" />;
}
