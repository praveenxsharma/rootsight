import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { FaqEntry } from "./FaqRotor";

const turn = 2 * Math.PI / 3;
const panelWidth = 3.68;
const panelZ = 1.23;

function wrap(ctx: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? line + " " + word : word;
    if (line && ctx.measureText(next).width > width) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  lines.push(line);
  return lines;
}

// Typeset in screen pixels, then oversample the result for the angled reading surface.
function printFace(entry: FaqEntry, width: number, height: number, photo: HTMLImageElement) {
  const paper = document.createElement("canvas");
  paper.width = Math.ceil(width * 2.5);
  paper.height = Math.ceil(height * 2.5);
  const ink = paper.getContext("2d")!;
  ink.scale(2.5, 2.5);
  ink.fillStyle = "#f8eedc";
  ink.fillRect(0, 0, width, height);
  const margin = Math.max(13, width * .055);
  const withPrint = width > 405 && photo.naturalWidth > 0;
  const printWidth = withPrint ? width * .20 : 0;
  if (withPrint) {
    ink.save();
    ink.beginPath();
    ink.rect(width - printWidth, 0, printWidth, height);
    ink.clip();
    const scale = Math.max(printWidth / photo.naturalWidth, height / photo.naturalHeight);
    const dw = photo.naturalWidth * scale, dh = photo.naturalHeight * scale;
    ink.filter = "grayscale(1) sepia(.45)";
    ink.drawImage(photo, width - (printWidth + dw) / 2, (height - dh) / 2, dw, dh);
    ink.restore();
  }
  const textWidth = width - printWidth - margin * 2;
  let font = Math.min(39, Math.max(23, width * .085));
  let body = Math.min(18, Math.max(15.5, width * .039));
  let titleLines: string[], bodyLines: string[], total: number;
  do {
    ink.font = `${font}px Exposure, Georgia, serif`;
    titleLines = wrap(ink, entry.question, textWidth);
    ink.font = `${body}px Arial, sans-serif`;
    bodyLines = wrap(ink, entry.answer, textWidth);
    total = titleLines.length * font * 1.02 + body * .85 + bodyLines.length * body * 1.38;
    if (total <= height - margin * 1.5 || font <= 18) break;
    font -= .75;
    body -= .18;
  } while (true);
  let y = (height - total) / 2;
  ink.textBaseline = "top";
  ink.font = `${font}px Exposure, Georgia, serif`;
  ink.fillStyle = "#271d2c";
  for (const line of titleLines) { ink.fillText(line, margin, y); y += font * 1.02; }
  y += body * .85;
  ink.font = `${body}px Arial, sans-serif`;
  ink.fillStyle = "#413945";
  for (const line of bodyLines) { ink.fillText(line, margin, y); y += body * 1.38; }
  return paper;
}

// Each bevelled triangular plate is shared by the three faces of the drum.
function triangularPlate() {
  const shape = new THREE.Shape();
  shape.moveTo(-2.01, -1.17);
  shape.lineTo(2.01, -1.17);
  shape.quadraticCurveTo(2.06, -1.17, 2.035, -1.12);
  shape.lineTo(.045, 2.31);
  shape.quadraticCurveTo(0, 2.39, -.045, 2.31);
  shape.lineTo(-2.035, -1.12);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: .065, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: .035, bevelThickness: .026,
  });
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

export function createFaqRotor(host: HTMLDivElement, entries: FaqEntry[], initial: number,
  onSelect: (index: number) => void, visible: () => boolean, onReady: (ready: boolean) => void) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera();
  const environment = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const reflection = pmrem.fromScene(environment, .035);
  scene.environment = reflection.texture;
  environment.dispose();
  pmrem.dispose();
  const body = new THREE.MeshStandardMaterial({ color: 0x3c3143, roughness: .31, metalness: .76 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xd6a768, roughness: .24, metalness: .88 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xbdb3c5, roughness: .28, metalness: .94 });
  const black = new THREE.MeshStandardMaterial({ color: 0x29232f, roughness: .52, metalness: .55 });
  // A brushed finish breaks up the large planar reflections on the instrument lid.
  const brushed = document.createElement("canvas");
  brushed.width = 256; brushed.height = 256;
  const brush = brushed.getContext("2d")!;
  const sheen = brush.createLinearGradient(0, 0, 245, 190);
  sheen.addColorStop(0, "#443b48"); sheen.addColorStop(.45, "#918591");
  sheen.addColorStop(.64, "#645967"); sheen.addColorStop(1, "#403845");
  brush.fillStyle = sheen; brush.fillRect(0,0,256,256);
  for (let line=0; line<256; line++) {
    brush.fillStyle = line % 5 ? "rgba(13,10,17,.06)" : "rgba(255,240,220,.08)";
    brush.fillRect(0,line,256,1);
  }
  const grain = new THREE.CanvasTexture(brushed);
  grain.colorSpace = THREE.SRGBColorSpace;
  const graphite = new THREE.MeshStandardMaterial({ map:grain, metalness:.58, roughness:.38 });
  const hub = new THREE.Group(), rotor = new THREE.Group(), dial = new THREE.Group();
  scene.add(hub); hub.add(rotor, dial);
  const mesh = (parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material) => {
    const part = new THREE.Mesh(geometry, material);
    parent.add(part);
    return part;
  };
  const disk = (parent: THREE.Object3D, radius: number, height: number, material: THREE.Material) =>
    mesh(parent, new THREE.CylinderGeometry(radius, radius, height, 80), material);
  const plates = triangularPlate();
  const top = mesh(rotor, plates, gold), bottom = mesh(rotor, plates, gold);
  const coverGeometry = plates.clone();
  const uv = coverGeometry.getAttribute("uv");
  const xyz = coverGeometry.getAttribute("position");
  for (let i=0; i<uv.count; i++) uv.setXY(i, (xyz.getX(i)+2.12)/4.24, (xyz.getZ(i)+2.39)/3.62);
  const cover = mesh(rotor,coverGeometry,graphite);
  cover.scale.set(.975,.7,.975);
  const mountDisk = disk(hub,1.46,.052,graphite);
  const shaft = disk(hub, .31, .5, steel);
  const stand = disk(hub, 1.56, .20, body);
  const foot = disk(hub, 1.42, .075, black);
  const lip = disk(hub, 1.57, .033, gold);
  const lid = disk(dial, .84, .09, body);
  const bezel = disk(dial, .63, .10, gold);
  const cap = disk(dial, .48, .11, black);
  bezel.position.y = .025; cap.position.y = .049; lid.position.y = -.01;
  const marker = mesh(dial, new THREE.BoxGeometry(.042,.022,.31), gold);
  marker.position.set(0,.112,.24);
  // Radial machining marks catch the light as the counter dial turns.
  const teeth = new THREE.InstancedMesh(new THREE.BoxGeometry(.016,.018,.095), steel, 48);
  const mark = new THREE.Object3D();
  for (let i = 0; i < 48; i++) {
    const angle = i * 2 * Math.PI / 48;
    mark.position.set(Math.sin(angle)*.735,.049,Math.cos(angle)*.735);
    mark.rotation.y = angle; mark.updateMatrix(); teeth.setMatrixAt(i,mark.matrix);
  }
  dial.add(teeth);

  // A pair of gimbals carries an amber optic above the dial.
  const opticalHead = new THREE.Group();
  dial.add(opticalHead);
  opticalHead.position.y = .34;
  const outerRing = mesh(opticalHead,new THREE.TorusGeometry(.51,.028,12,80),steel);
  const innerRing = mesh(opticalHead,new THREE.TorusGeometry(.40,.025,12,72),gold);
  const opticMaterial = new THREE.MeshPhysicalMaterial({
    color:0xffad39, metalness:.33, roughness:.16, clearcoat:1, clearcoatRoughness:.08
  });
  const optic = mesh(opticalHead,new THREE.SphereGeometry(.205,32,24),opticMaterial);
  optic.scale.set(1,.82,1);
  const pins = [[-1.77,.99],[1.77,.99],[0,-2.04]].map(([x,z]) => {
    const pin = disk(rotor,.055,.045,steel);
    pin.position.set(x,0,z);
    return pin;
  });

  const photos = entries.map(entry => {
    const img = new Image(); img.src = entry.photo; return img;
  });
  const sides = entries.map((_, i) => {
    const side = new THREE.Group(); rotor.add(side); side.rotation.y = turn*i;
    const casing = mesh(side, new THREE.BoxGeometry(3.99, 1, .095), body);
    casing.position.z = 1.165;
    const surround = mesh(side, new THREE.BoxGeometry(panelWidth+.085,1,.04), black);
    surround.position.z = 1.218;
    const face = new THREE.MeshBasicMaterial({ toneMapped: false });
    const screen = mesh(side, new THREE.PlaneGeometry(panelWidth,1), face);
    screen.position.z = panelZ+.012;
    const rail = mesh(side, new THREE.CylinderGeometry(.048,.048,1,12), steel);
    rail.position.set(1.985,0,1.12);
    return { casing,surround,face,screen,rail };
  });
  scene.add(new THREE.HemisphereLight(0xfff4dc,0x584561,1.65));
  const key = new THREE.DirectionalLight(0xffe0ac,3.0);
  key.position.set(-3,6,4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xbaa6ff,2.6);
  rim.position.set(4,2,-3); scene.add(rim);
  host.appendChild(renderer.domElement);

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let target = -initial*turn, angle = target + (reduced.matches ? 0 : .58);
  let pitch = 0, yaw = 0, aimX = 0, aimY = 0;
  let frame = 0, last = 0, lost = false, dead = false, idleTime = 0;
  let drag: { id: number; x: number; y: number; angle: number; moved: boolean } | null = null;
  let presented = false;
  let panelHeight = 2;
  let lift = 0;
  function render() {
    if (!frame && !dead && !lost && visible()) frame = requestAnimationFrame(draw);
  }
  function draw(time: number) {
    frame = 0;
    if (!visible() || lost || dead) { last = 0; return; }
    const dt = last ? Math.min((time-last)/1000,.05) : .016;
    last = time; idleTime += dt;
    const blend = reduced.matches ? 1 : 1-Math.exp(-9*dt);
    angle += (target-angle)*blend;
    yaw += (aimX-yaw)*blend; pitch += (aimY-pitch)*blend;
    rotor.rotation.y = angle;
    dial.rotation.y = -angle*.55;
    // The spindle lifts the cartridge during each turn and seats it as the face aligns.
    const travel = Math.min(1,Math.abs(target-angle)*1.65);
    lift += ((reduced.matches ? 0 : travel)-lift)*blend;
    rotor.position.y = lift*.17;
    dial.position.y = panelHeight/2+.10+lift*.34;
    cover.position.y = panelHeight/2+.075+lift*.10;
    outerRing.rotation.set(.82,-.5+angle*.7,.48);
    innerRing.rotation.set(-.73,.62-angle*.9,-.32);
    opticalHead.rotation.y = reduced.matches ? 0 : Math.sin(idleTime*.50)*.31;
    hub.rotation.set(reduced.matches ? 0 : pitch*.033, reduced.matches ? 0 : yaw*.075, 0);
    hub.position.y = reduced.matches ? 0 : Math.sin(idleTime*.8)*.022;
    renderer.render(scene,camera);
    if (!presented) { presented = true; onReady(true); }
    // Idle motion is deliberately slow and stops entirely when the FAQ is offscreen.
    if (!reduced.matches) render();
  }
  function resize() {
    if (dead || lost) return;
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    const aspect = w/h;
    const span = 4.94;
    panelHeight = Math.max(1.85,Math.min(3.66,span/aspect-1.45));
    const half = panelHeight/2;
    camera.left = -span/2; camera.right = span/2;
    camera.top = span/aspect/2; camera.bottom = -camera.top;
    camera.near = .1; camera.far = 60;
    camera.zoom = .9;
    camera.position.set(1.55,2.8,13);
    camera.lookAt(0,.04,0); camera.updateProjectionMatrix();
    renderer.setSize(w,h,false);
    top.position.y = half; bottom.position.y = -half-.065;
    dial.position.y = half+.10;
    cover.position.y = half+.075;
    for (const pin of pins) pin.position.y = half+.144;
    mountDisk.position.y = -half-.36;
    shaft.position.y = -half-.23;
    stand.position.y = -half-.48;
    lip.position.y = -half-.39;
    foot.position.y = -half-.61;
    sides.forEach(({casing,surround,face,screen,rail},i) => {
      casing.scale.y = panelHeight;
      rail.scale.y = panelHeight+.03;
      surround.scale.y = panelHeight-.11;
      screen.scale.y = panelHeight-.19;
      const map = new THREE.CanvasTexture(printFace(entries[i],panelWidth*w/span*camera.zoom,(panelHeight-.19)*w/span*camera.zoom,photos[i]));
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = Math.min(8,renderer.capabilities.getMaxAnisotropy());
      face.map?.dispose(); face.map = map; face.needsUpdate = true;
    });
    render();
  }
  function select(index: number) {
    const next = -index*turn;
    target += Math.atan2(Math.sin(next-target),Math.cos(next-target));
    render();
  }
  function pointerDown(e: PointerEvent) {
    if (!e.isPrimary || e.button !== 0 || drag) return;
    drag = { id:e.pointerId,x:e.clientX,y:e.clientY,angle,moved:false };
  }
  function pointerMove(e: PointerEvent) {
    if (!e.isPrimary) return;
    const rect = host.getBoundingClientRect();
    aimX = (e.clientX-rect.left)/rect.width*2-1; aimY = (e.clientY-rect.top)/rect.height*2-1;
    if (drag?.id === e.pointerId) {
      const dx = e.clientX-drag.x, dy = e.clientY-drag.y;
      if (!drag.moved && Math.abs(dy)>8 && Math.abs(dy)>Math.abs(dx)) { drag = null; return; }
      if (Math.abs(dx)>6 || drag.moved) {
        drag.moved = true; host.setPointerCapture(e.pointerId);
        target = drag.angle + dx/rect.width*turn*1.65;
      }
    }
    render();
  }
  function finish(e: PointerEvent) {
    if (drag?.id !== e.pointerId) return;
    const moved = drag.moved;
    drag = null;
    if (host.hasPointerCapture(e.pointerId)) host.releasePointerCapture(e.pointerId);
    if (moved) {
      const step = Math.round(-target/turn);
      const index = ((step%entries.length)+entries.length)%entries.length;
      select(index); onSelect(index);
    }
  }
  function leave() { aimX=0; aimY=0; if (drag && !drag.moved) drag=null; render(); }
  function contextLost(e: Event) { e.preventDefault(); lost=true; presented=false; onReady(false); }
  function contextRestored() { lost=false; resize(); }
  const observer = new ResizeObserver(resize); observer.observe(host);
  for (const img of photos) img.onload = resize;
  document.fonts.ready.then(() => { if (!dead) resize(); });
  reduced.addEventListener("change", render);
  host.addEventListener("pointerdown",pointerDown); host.addEventListener("pointermove",pointerMove);
  host.addEventListener("pointerup",finish); host.addEventListener("pointercancel",finish);
  host.addEventListener("pointerleave",leave);
  renderer.domElement.addEventListener("webglcontextlost",contextLost);
  renderer.domElement.addEventListener("webglcontextrestored",contextRestored);
  resize();
  return { select, render, dispose() {
    dead=true; cancelAnimationFrame(frame); observer.disconnect();
    reduced.removeEventListener("change",render);
    host.removeEventListener("pointerdown",pointerDown); host.removeEventListener("pointermove",pointerMove);
    host.removeEventListener("pointerup",finish); host.removeEventListener("pointercancel",finish);
    host.removeEventListener("pointerleave",leave);
    renderer.domElement.removeEventListener("webglcontextlost",contextLost);
    renderer.domElement.removeEventListener("webglcontextrestored",contextRestored);
    photos.forEach(img=>{ img.onload=null; });
    const geometries = new Set<THREE.BufferGeometry>();
    scene.traverse(obj=>{ if(obj instanceof THREE.Mesh) geometries.add(obj.geometry); });
    geometries.forEach(geometry=>geometry.dispose()); teeth.dispose();
    sides.forEach(({face})=>{face.map?.dispose(); face.dispose();});
    grain.dispose();
    [body,gold,steel,black,graphite,opticMaterial].forEach(material=>material.dispose());
    reflection.dispose(); renderer.dispose(); renderer.domElement.remove();
  }};
}
