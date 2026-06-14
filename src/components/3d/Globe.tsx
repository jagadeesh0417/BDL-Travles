'use client';
import { useEffect, useRef } from 'react';

interface Point { x: number; y: number; z: number; }

function project(lat: number, lng: number, r: number): Point {
  const phi = (90 - lat) * Math.PI / 180;
  const theta = lng * Math.PI / 180;
  return {
    x: r * Math.sin(phi) * Math.cos(theta),
    y: r * Math.cos(phi),
    z: r * Math.sin(phi) * Math.sin(theta),
  };
}

function rotateY(p: Point, angle: number): Point {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return { x: p.x * cos + p.z * sin, y: p.y, z: -p.x * sin + p.z * cos };
}

export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let rotation = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.parentElement?.clientWidth || window.innerWidth;
      const h = canvas.parentElement?.clientHeight || window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.scale(dpr, dpr);
      return { w, h };
    };

    const continentPoints = [
      // North America
      { lat: 48, lng: -100 }, { lat: 45, lng: -93 }, { lat: 42, lng: -83 },
      { lat: 35, lng: -80 }, { lat: 30, lng: -82 }, { lat: 25, lng: -80 },
      { lat: 20, lng: -86 }, { lat: 22, lng: -97 }, { lat: 28, lng: -96 },
      { lat: 32, lng: -106 }, { lat: 37, lng: -112 }, { lat: 42, lng: -112 },
      { lat: 46, lng: -104 }, { lat: 48, lng: -100 },
      // South America
      { lat: 10, lng: -75 }, { lat: 5, lng: -77 }, { lat: 0, lng: -78 },
      { lat: -5, lng: -80 }, { lat: -10, lng: -75 }, { lat: -15, lng: -77 },
      { lat: -20, lng: -70 }, { lat: -25, lng: -68 }, { lat: -30, lng: -70 },
      { lat: -35, lng: -55 }, { lat: -15, lng: -39 }, { lat: -5, lng: -35 },
      { lat: 0, lng: -50 }, { lat: 5, lng: -60 }, { lat: 10, lng: -68 },
      { lat: 10, lng: -75 },
      // Europe
      { lat: 55, lng: -10 }, { lat: 52, lng: -5 }, { lat: 45, lng: 0 },
      { lat: 42, lng: 3 }, { lat: 40, lng: 0 }, { lat: 37, lng: -5 },
      { lat: 40, lng: -8 }, { lat: 43, lng: -8 }, { lat: 48, lng: -5 },
      { lat: 55, lng: -10 },
      // Africa
      { lat: 35, lng: -5 }, { lat: 30, lng: 0 }, { lat: 25, lng: 0 },
      { lat: 20, lng: -5 }, { lat: 15, lng: -10 }, { lat: 10, lng: -10 },
      { lat: 5, lng: 0 }, { lat: 0, lng: 10 }, { lat: -5, lng: 12 },
      { lat: -10, lng: 15 }, { lat: -15, lng: 15 }, { lat: -20, lng: 18 },
      { lat: -25, lng: 20 }, { lat: -30, lng: 20 }, { lat: -35, lng: 25 },
      { lat: -30, lng: 30 }, { lat: -25, lng: 30 }, { lat: -20, lng: 30 },
      { lat: -15, lng: 35 }, { lat: -10, lng: 40 }, { lat: -5, lng: 42 },
      { lat: 0, lng: 45 }, { lat: 5, lng: 45 }, { lat: 10, lng: 45 },
      { lat: 15, lng: 40 }, { lat: 20, lng: 35 }, { lat: 25, lng: 28 },
      { lat: 30, lng: 20 }, { lat: 35, lng: 10 }, { lat: 35, lng: -5 },
      // India / Asia
      { lat: 35, lng: 70 }, { lat: 30, lng: 78 }, { lat: 25, lng: 82 },
      { lat: 20, lng: 80 }, { lat: 15, lng: 78 }, { lat: 10, lng: 78 },
      { lat: 8, lng: 77 }, { lat: 10, lng: 76 }, { lat: 15, lng: 75 },
      { lat: 20, lng: 73 }, { lat: 22, lng: 72 }, { lat: 22, lng: 70 },
      { lat: 25, lng: 68 }, { lat: 30, lng: 68 }, { lat: 35, lng: 70 },
      // Australia
      { lat: -15, lng: 130 }, { lat: -20, lng: 120 }, { lat: -25, lng: 115 },
      { lat: -30, lng: 115 }, { lat: -35, lng: 120 }, { lat: -35, lng: 130 },
      { lat: -30, lng: 140 }, { lat: -25, lng: 145 }, { lat: -20, lng: 145 },
      { lat: -15, lng: 140 }, { lat: -15, lng: 130 },
    ];

    const flightPaths = [
      { from: { lat: 17, lng: 78 }, to: { lat: 40, lng: -74 } },
      { from: { lat: 13, lng: 80 }, to: { lat: 51, lng: 0 } },
      { from: { lat: 19, lng: 73 }, to: { lat: 28, lng: 82 } },
      { from: { lat: 12, lng: 77 }, to: { lat: -33, lng: 151 } },
      { from: { lat: 17, lng: 78 }, to: { lat: 1, lng: 104 } },
      { from: { lat: 13, lng: 80 }, to: { lat: 25, lng: 55 } },
    ];

    let stars: { x: number; y: number; size: number; alpha: number }[] = [];

    const animate = () => {
      const { w, h } = resize();
      const cx = w / 2;
      const cy = h / 2;
      const r = Math.min(w, h) * 0.22;

      ctx.clearRect(0, 0, w, h);
      rotation += 0.003;

      // Stars background
      if (stars.length === 0) {
        for (let i = 0; i < 150; i++) {
          stars.push({
            x: Math.random() * w,
            y: Math.random() * h,
            size: Math.random() * 1.8 + 0.3,
            alpha: Math.random() * 0.6 + 0.2,
          });
        }
      }

      stars.forEach((s) => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.alpha * (0.8 + 0.2 * Math.sin(Date.now() * 0.001 + s.x))})`;
        ctx.fill();
      });

      // Globe glow
      const glow = ctx.createRadialGradient(cx, cy, r * 0.8, cx, cy, r * 1.8);
      glow.addColorStop(0, 'rgba(14,165,233,0.08)');
      glow.addColorStop(0.5, 'rgba(14,165,233,0.03)');
      glow.addColorStop(1, 'rgba(14,165,233,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Globe sphere
      const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
      grad.addColorStop(0, '#0EA5E9');
      grad.addColorStop(0.3, '#0284C7');
      grad.addColorStop(0.6, '#0369A1');
      grad.addColorStop(0.85, '#0A1628');
      grad.addColorStop(1, '#071426');

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Grid lines (latitude)
      ctx.strokeStyle = 'rgba(14,165,233,0.12)';
      ctx.lineWidth = 0.5;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        for (let lng = 0; lng <= 360; lng += 2) {
          const p = rotateY(project(lat, lng, r), rotation);
          if (p.z > 0) {
            const sx = cx + p.x;
            const sy = cy + p.y;
            lng === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
          }
        }
        ctx.stroke();
      }

      // Grid lines (longitude)
      for (let lng = 0; lng < 360; lng += 30) {
        ctx.beginPath();
        for (let lat = -90; lat <= 90; lat += 2) {
          const p = rotateY(project(lat, lng, r), rotation);
          if (p.z > 0) {
            const sx = cx + p.x;
            const sy = cy + p.y;
            lat === -90 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
          }
        }
        ctx.stroke();
      }

      // Continents
      ctx.fillStyle = 'rgba(245,158,11,0.1)';
      ctx.strokeStyle = 'rgba(245,158,11,0.15)';
      ctx.lineWidth = 1;

      const continentPaths: { lat: number; lng: number }[][] = [];
      let currentPath: { lat: number; lng: number }[] = [];
      continentPoints.forEach((pt, i) => {
        currentPath.push(pt);
        if (i > 0 && continentPoints[i - 1].lat === pt.lat && continentPoints[i - 1].lng === pt.lng) {
          // skip duplicates that start new paths
        }
        if (i === continentPoints.length - 1 || 
            (Math.abs(continentPoints[i].lat - continentPoints[(i + 1) % continentPoints.length].lat) > 20 &&
             i < continentPoints.length - 1)) {
          continentPaths.push([...currentPath]);
          currentPath = [];
        }
      });
      if (currentPath.length > 0) continentPaths.push(currentPath);

      continentPaths.forEach((path) => {
        if (path.length < 3) return;
        ctx.beginPath();
        let started = false;
        path.forEach((pt) => {
          const p = rotateY(project(pt.lat, pt.lng, r * 0.98), rotation);
          if (p.z > 0) {
            const sx = cx + p.x;
            const sy = cy + p.y;
            if (!started) { ctx.moveTo(sx, sy); started = true; }
            else ctx.lineTo(sx, sy);
          }
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      // Flight paths
      flightPaths.forEach((fp) => {
        ctx.beginPath();
        let started = false;
        for (let t = 0; t <= 1; t += 0.02) {
          const lat = fp.from.lat + (fp.to.lat - fp.from.lat) * t;
          const lng = fp.from.lng + (fp.to.lng - fp.from.lng) * t;
          const arcR = r * 1.1 + Math.sin(t * Math.PI) * 0.5;
          const p = rotateY(project(lat, lng, arcR), rotation);
          if (p.z > 0) {
            const sx = cx + p.x;
            const sy = cy + p.y;
            if (!started) { ctx.moveTo(sx, sy); started = true; }
            else ctx.lineTo(sx, sy);
          }
        }
        ctx.strokeStyle = 'rgba(14,165,233,0.2)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      // Glow ring
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(14,165,233,0.15)';
      ctx.lineWidth = 1;
      ctx.stroke();

      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animId);
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}
