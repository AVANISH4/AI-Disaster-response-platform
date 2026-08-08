import React, { useEffect, useRef } from 'react';

export const GlobeCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let rotation = 0;

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || 500;
      canvas.height = canvas.parentElement?.clientHeight || 500;
    };
    resize();
    window.addEventListener('resize', resize);

    const hotspots = [
      { lat: 0.3, lng: 0.5, label: 'Downtown Flood', color: '#ef4444' },
      { lat: -0.2, lng: 1.2, label: 'Chemical Hazmat', color: '#f97316' },
      { lat: 0.5, lng: 2.1, label: 'Quake Sector 4', color: '#3b82f6' },
      { lat: -0.4, lng: 3.5, label: 'Wildfire Vector', color: '#eab308' },
    ];

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const radius = Math.min(cx, cy) * 0.75;

      // Globe background sphere glow
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.8, cx, cy, radius * 1.2);
      glow.addColorStop(0, 'rgba(239, 68, 68, 0.15)');
      glow.addColorStop(0.5, 'rgba(2, 132, 199, 0.1)');
      glow.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.3, 0, Math.PI * 2);
      ctx.fill();

      // Outer Sphere Border
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Latitude lines
      for (let i = -3; i <= 3; i++) {
        const y = cy + (i * radius) / 4;
        const rx = Math.sqrt(Math.max(0, radius * radius - (y - cy) * (y - cy)));
        ctx.beginPath();
        ctx.ellipse(cx, y, rx, rx * 0.25, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(59, 130, 246, 0.12)';
        ctx.stroke();
      }

      // Longitude lines with rotation
      rotation += 0.006;
      for (let i = 0; i < 8; i++) {
        const angle = rotation + (i * Math.PI) / 4;
        const rx = Math.abs(Math.sin(angle)) * radius;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, radius, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.15)';
        ctx.stroke();
      }

      // Disaster Hotspot Beacons
      hotspots.forEach((hs) => {
        const hAngle = rotation + hs.lng;
        const hx = cx + Math.sin(hAngle) * radius * 0.8;
        const hy = cy + Math.sin(hs.lat) * radius * 0.7;

        // Front vs back visibility
        if (Math.cos(hAngle) > -0.2) {
          // Pulsing Ring
          const pulse = (Math.sin(Date.now() / 200) + 1) * 6 + 4;
          ctx.beginPath();
          ctx.arc(hx, hy, pulse, 0, Math.PI * 2);
          ctx.fillStyle = hs.color + '40';
          ctx.fill();

          // Center Beacon
          ctx.beginPath();
          ctx.arc(hx, hy, 4, 0, Math.PI * 2);
          ctx.fillStyle = hs.color;
          ctx.fill();

          // Label
          ctx.fillStyle = '#f8fafc';
          ctx.font = '10px Inter';
          ctx.fillText(hs.label, hx + 8, hy + 3);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="w-full h-full min-h-[350px] flex items-center justify-center relative">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
};
