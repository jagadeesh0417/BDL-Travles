'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createVehicle(group: THREE.Group, type: 'bus' | 'suv' | 'sedan' | 'traveller') {
  const bodyColor = type === 'suv' ? '#111827' : '#F8FAFC';
  const glassColor = type === 'suv' ? '#64748B' : '#94A3B8';
  const chromeColor = '#CBD5E1';
  const accentColor = '#D97706';

  let w = 2.8, h = 0.6, d = 1.4, roofH = 0.12, glassW = 0.5, glassH = 0.3;
  let wheelPositions: [number, number, number][] = [[0.9, 0.1, 0.75], [0.9, 0.1, -0.75], [-0.7, 0.1, 0.75], [-0.7, 0.1, -0.75]];
  let wheelR = 0.18, wheelT = 0.15;

  if (type === 'bus') { w = 4.5; h = 1.3; d = 2; roofH = 0.15; glassW = 0.6; glassH = 0.5;
    wheelPositions = [[1.4, 0.2, 1.15], [1.4, 0.2, -1.15], [0, 0.2, 1.15], [0, 0.2, -1.15], [-1.4, 0.2, 1.15], [-1.4, 0.2, -1.15]];
    wheelR = 0.25; wheelT = 0.2;
  } else if (type === 'traveller') { w = 3.2; h = 0.9; d = 1.6; roofH = 0.15; glassW = 0.5; glassH = 0.4;
    wheelPositions = [[1.1, 0.1, 0.85], [1.1, 0.1, -0.85], [-0.9, 0.1, 0.85], [-0.9, 0.1, -0.85]];
    wheelR = 0.2; wheelT = 0.16;
  }

  // Shadow plane
  const shadowGeo = new THREE.PlaneGeometry(w + 0.5, d + 0.5);
  const shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.06 });
  const shadow = new THREE.Mesh(shadowGeo, shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  const yOffset = type === 'bus' ? -1.2 : type === 'traveller' ? -0.7 : type === 'suv' ? -0.6 : -0.45;
  shadow.position.y = yOffset;
  group.add(shadow);

  // Body
  const bodyGeo = new THREE.BoxGeometry(w, h, d);
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: bodyColor, metalness: 0.1, roughness: 0.3,
    clearcoat: type === 'sedan' ? 0.9 : type === 'suv' ? 0.8 : 0.4,
    clearcoatRoughness: 0.3,
    envMapIntensity: type === 'sedan' ? 2 : 1,
  });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.position.y = type === 'bus' ? 0.8 : type === 'traveller' ? 0.55 : type === 'suv' ? 0.5 : 0.35;
  group.add(body);

  // Roof
  const roofGeo = new THREE.BoxGeometry(w * (type === 'bus' ? 0.93 : type === 'traveller' ? 0.94 : 0.79), roofH, d * (type === 'bus' ? 0.93 : 0.9));
  const roofMat = new THREE.MeshPhysicalMaterial({
    color: '#FFFFFF', metalness: 0.05, roughness: 0.2, clearcoat: 0.6,
  });
  const roof = new THREE.Mesh(roofGeo, roofMat);
  roof.position.y = type === 'bus' ? 1.5 : type === 'traveller' ? 1.0 : type === 'suv' ? 0.9 : 0.7;
  group.add(roof);

  // Windshield
  const windshieldMat = new THREE.MeshPhysicalMaterial({
    color: glassColor, metalness: 0.8, roughness: 0.1,
    transparent: true, opacity: 0.5, envMapIntensity: 2,
  });
  const winGeo = new THREE.PlaneGeometry(0.12, type === 'bus' ? 1 : type === 'traveller' ? 0.65 : 0.55);
  const win = new THREE.Mesh(winGeo, windshieldMat);
  win.position.set(w / 2 + 0.01, type === 'bus' ? 1.1 : type === 'traveller' ? 0.75 : 0.5, 0);
  win.rotation.z = type === 'bus' ? 0.2 : type === 'traveller' ? 0.25 : 0.35;
  group.add(win);

  // Rear window
  if (type === 'sedan') {
    const rearWin = win.clone();
    rearWin.position.x = -w / 2 - 0.01;
    rearWin.rotation.z = -0.35;
    group.add(rearWin);
  }

  // Side windows
  const sideWinMat = new THREE.MeshPhysicalMaterial({
    color: glassColor, metalness: 0.9, roughness: 0.1,
    transparent: true, opacity: 0.4, envMapIntensity: 3,
  });
  let windowXs: number[];
  let windowY: number, windowZ: number;
  if (type === 'bus') {
    windowXs = [-1.2, -0.4, 0.4, 1.2]; windowY = 1.2; windowZ = 1.01;
  } else if (type === 'traveller') {
    windowXs = [-0.8, 0, 0.8]; windowY = 0.85; windowZ = 0.81;
  } else if (type === 'suv') {
    windowXs = [-0.5, 0.5]; windowY = 0.75; windowZ = 0.81;
  } else {
    windowXs = [-0.3, 0.6]; windowY = 0.55; windowZ = 0.71;
  }

  windowXs.forEach((x) => {
    const sw = new THREE.Mesh(new THREE.PlaneGeometry(glassW, glassH), sideWinMat);
    sw.position.set(x, windowY, windowZ);
    group.add(sw);
    const sw2 = sw.clone();
    sw2.position.z = -windowZ;
    group.add(sw2);
  });

  // Gold stripe
  const stripeMat = new THREE.MeshBasicMaterial({ color: accentColor });
  const stripeWidth = type === 'bus' ? 3.5 : type === 'traveller' ? 2.6 : type === 'suv' ? 2.2 : 1.8;
  const stripe = new THREE.Mesh(new THREE.PlaneGeometry(stripeWidth, 0.04), stripeMat);
  const stripeY = type === 'bus' ? 0.5 : type === 'traveller' ? 0.5 : type === 'suv' ? 0.35 : 0.35;
  stripe.position.set(0, stripeY, d / 2 + 0.01);
  group.add(stripe);
  const stripe2 = stripe.clone();
  stripe2.position.z = -(d / 2 + 0.01);
  group.add(stripe2);

  // Headlights
  const lightMat = new THREE.MeshPhysicalMaterial({
    color: '#FFFFFF', emissive: '#FFFFFF', emissiveIntensity: 0.3,
    metalness: 0.9, roughness: 0.1,
  });
  const lightGeo = new THREE.SphereGeometry(type === 'bus' ? 0.1 : 0.08, 8, 8);
  const l1 = new THREE.Mesh(lightGeo, lightMat);
  l1.position.set(type === 'bus' ? 2.25 : 1.48, type === 'bus' ? 0.7 : 0.5, type === 'bus' ? 0.65 : 0.55);
  group.add(l1);
  const l2 = l1.clone();
  l2.position.z = type === 'bus' ? -0.65 : -0.55;
  group.add(l2);

  // Taillights
  const tailMat = new THREE.MeshPhysicalMaterial({
    color: '#DC2626', emissive: '#DC2626', emissiveIntensity: 0.2,
  });
  const tailGeo = new THREE.SphereGeometry(type === 'bus' ? 0.08 : 0.05, 8, 8);
  const t1 = new THREE.Mesh(tailGeo, tailMat);
  t1.position.set(type === 'bus' ? -2.25 : -1.38, type === 'bus' ? 0.7 : 0.35, type === 'bus' ? 0.65 : 0.5);
  group.add(t1);
  const t2 = t1.clone();
  t2.position.z = type === 'bus' ? -0.65 : -0.5;
  group.add(t2);

  // A-pillar (bus specific)
  if (type === 'bus') {
    const pillarMat = new THREE.MeshPhysicalMaterial({
      color: '#E5E7EB', metalness: 0.6, roughness: 0.3,
    });
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.4, 1.8), pillarMat);
    pillar.position.set(2.3, 0.4, 0);
    group.add(pillar);
  }

  // Wheels
  const wheelMat = new THREE.MeshPhysicalMaterial({ color: '#1F2937', metalness: 0.3, roughness: 0.7 });
  const hubMat = new THREE.MeshPhysicalMaterial({ color: chromeColor, metalness: 0.9, roughness: 0.1 });
  const wheelGroup = new THREE.Group();
  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(wheelR, wheelR, wheelT, 16), wheelMat);
  wheel.rotation.z = Math.PI / 2;
  wheelGroup.add(wheel);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.6, wheelR * 0.6, wheelT + 0.01, 8), hubMat);
  hub.rotation.z = Math.PI / 2;
  wheelGroup.add(hub);

  wheelPositions.forEach((pos) => {
    const wg = wheelGroup.clone();
    wg.position.set(pos[0], pos[1], pos[2]);
    group.add(wg);
  });
}

export default function VehicleScene({ scrollOffset = 0 }: { scrollOffset?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
    camera.position.set(0, 4, 8);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.outputColorSpace = 'srgb';
    (renderer as any).toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambient);
    const dir1 = new THREE.DirectionalLight(0xffffff, 1.2);
    dir1.position.set(8, 12, 4);
    scene.add(dir1);
    const dir2 = new THREE.DirectionalLight(0xD97706, 0.4);
    dir2.position.set(-4, 6, -4);
    scene.add(dir2);
    const hemi = new THREE.HemisphereLight(0xFFFFFF, 0xE5E7EB, 0.3);
    scene.add(hemi);

    // Vehicles
    const vehicles: THREE.Group[] = [];
    const configs = [
      { pos: [2.5, -0.5, 0], rot: [0, -0.15, 0], scale: 0.7, type: 'bus' as const },
      { pos: [-2.8, -0.3, 1.2], rot: [0, 0.2, 0], scale: 0.9, type: 'suv' as const },
      { pos: [-1.5, -0.4, -1.5], rot: [0, 0.4, 0], scale: 0.85, type: 'sedan' as const },
      { pos: [4.0, -0.2, -0.8], rot: [0, -0.2, 0], scale: 0.75, type: 'traveller' as const },
    ];

    configs.forEach((cfg) => {
      const group = new THREE.Group();
      createVehicle(group, cfg.type);
      group.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      group.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
      group.scale.set(cfg.scale, cfg.scale, cfg.scale);
      scene.add(group);
      vehicles.push(group);
    });

    // Animation
    let startTime = Date.now();
    let animId: number;

    const animate = () => {
      const elapsed = (Date.now() - startTime) / 1000;
      const so = scrollOffset || 0;

      vehicles.forEach((v, i) => {
        const offsets = [{ y: 0.6, x: 0.4 }, { y: 0.5, x: 0.3 }, { y: 0.55, x: 0.35 }, { y: 0.45, x: 0.25 }];
        const o = offsets[i];
        v.position.y = configs[i].pos[1] + Math.sin(elapsed * o.y + i * 1.5) * 0.07;
        v.position.x = configs[i].pos[0] + Math.sin(elapsed * o.x + i * 1.5) * 0.03 + so * (i === 0 ? 0.15 : i === 1 ? 0.1 : i === 2 ? 0.12 : 0.08);

        if (so > 0.1 && i === 0) {
          v.rotation.x = -so * 0.08;
        }
      });

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      scene.clear();
    };
  }, [scrollOffset]);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}
