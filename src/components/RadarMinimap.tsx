import { useEffect, useRef } from 'react';
import { SURROUNDING_VILLAGES } from '../game/villagesData';

export interface MinimapSnapshot {
  playerX: number;
  playerZ: number;
  playerYaw: number;
  playerFloor: 0 | 1 | 2;
  scooterX: number;
  scooterZ: number;
  riding: boolean;
  mission?: { x: number; z: number; floor: 0 | 1 | 2 } | null;
  stars: Array<{ x: number; z: number; collected: boolean }>;
  vehicles: Array<{ x: number; z: number; isPolice: boolean }>;
}

interface RadarMinimapProps {
  dataRef: React.MutableRefObject<MinimapSnapshot>;
  onTapMap?: () => void;
}

/**
 * GTA / Vice City style Live Radar Minimap (solid dark canvas, zero backdrop-blur).
 */
export function RadarMinimap({ dataRef, onTapMap }: RadarMinimapProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const W = 132;
    const H = 132;
    const scale = 0.48; // shows ~275m world span cleanly!

    const draw = () => {
      const s = dataRef.current;
      ctx.clearRect(0, 0, W, H);

      // Background turf
      ctx.fillStyle = '#14261C';
      ctx.fillRect(0, 0, W, H);

      // Subtle radar rings
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      [26, 48].forEach((r) => {
        ctx.beginPath();
        ctx.arc(W / 2, H / 2, r, 0, Math.PI * 2);
        ctx.stroke();
      });

      const toX = (wx: number) => W / 2 + (wx - s.playerX) * scale;
      const toY = (wz: number) => H / 2 + (wz - s.playerZ) * scale;

      // Exterior Highway & Ring Roads (ZERO roads cross the college!)
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(toX(-135), toY(34));
      ctx.lineTo(toX(135), toY(34));
      ctx.stroke();

      ctx.lineWidth = 2.8;
      const segs: Array<[number, number, number, number]> = [
        [-78, 34, -78, -56],
        [-78, 18, -102, 18],
        [-78, -56, -82, -82],
        [78, 34, 78, 4],
        [78, 4, 108, 4],
        [-42, 34, -66, 98],
        [48, 34, 86, 92],
      ];
      for (const [x1, z1, x2, z2] of segs) {
        ctx.beginPath();
        ctx.moveTo(toX(x1), toY(z1));
        ctx.lineTo(toX(x2), toY(z2));
        ctx.stroke();
      }

      // Grand Walled Campus Plaza
      ctx.fillStyle = '#475569';
      ctx.fillRect(toX(-60), toY(-36), 120 * scale, 65 * scale);
      ctx.strokeStyle = '#E3D7C1';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(toX(-60), toY(-36), 120 * scale, 64.4 * scale);

      // True U-Shaped 3-Storey NCTE College Building footprint!
      ctx.fillStyle = '#B45309';
      ctx.fillRect(toX(-28), toY(-33), 56 * scale, 13 * scale);  // North Block
      ctx.fillRect(toX(-28), toY(-20), 14 * scale, 14 * scale);  // West Wing
      ctx.fillRect(toX(14), toY(-20), 14 * scale, 14 * scale);   // East Wing

      // Sports Court (Far West)
      ctx.fillStyle = '#15803D';
      ctx.fillRect(toX(-54), toY(-9), 20 * scale, 14 * scale);

      // Parking Shed
      ctx.fillStyle = '#0D9488';
      ctx.fillRect(toX(-21), toY(19.5), 12 * scale, 6.2 * scale);

      // Hostel & Canteen
      ctx.fillStyle = '#92400E';
      ctx.fillRect(toX(38.5), toY(-7.5), 15 * scale, 11 * scale);
      ctx.fillStyle = '#C2410C';
      ctx.fillRect(toX(-47), toY(14.5), 10 * scale, 7 * scale);

      // Saraswati Statue & National Flag
      ctx.fillStyle = '#F472B6';
      ctx.beginPath();
      ctx.arc(toX(-20), toY(18), 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FF9933';
      ctx.beginPath();
      ctx.arc(toX(20), toY(18), 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Villages
      for (const v of SURROUNDING_VILLAGES) {
        ctx.fillStyle = '#E2E8F0';
        ctx.beginPath();
        ctx.arc(toX(v.x), toY(v.z), 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Moving road vehicles & flashing police cars
      for (const v of s.vehicles) {
        ctx.fillStyle = v.isPolice ? '#3B82F6' : '#CBD5E1';
        ctx.fillRect(toX(v.x) - 2, toY(v.z) - 1.5, 4, 3);
      }

      // Uncollected Golden Knowledge Stars
      for (const st of s.stars) {
        if (st.collected) continue;
        const sx = Math.max(8, Math.min(W - 8, toX(st.x)));
        const sy = Math.max(8, Math.min(H - 8, toY(st.z)));
        ctx.fillStyle = '#FDE047';
        ctx.beginPath();
        ctx.arc(sx, sy, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Scooter icon
      if (!s.riding) {
        const bx = Math.max(8, Math.min(W - 8, toX(s.scooterX)));
        const by = Math.max(8, Math.min(H - 8, toY(s.scooterZ)));
        ctx.fillStyle = '#2DD4BF';
        ctx.fillRect(bx - 2.5, by - 2.5, 5, 5);
      }

      // Active Mission Beacon (clamped to radar edge if far away so you never lose track!)
      if (s.mission) {
        const rawX = toX(s.mission.x);
        const rawY = toY(s.mission.z);
        const dx = rawX - W / 2;
        const dy = rawY - H / 2;
        const dist = Math.hypot(dx, dy);
        const maxR = W / 2 - 9;
        const mx = dist > maxR ? W / 2 + (dx / dist) * maxR : rawX;
        const my = dist > maxR ? H / 2 + (dy / dist) * maxR : rawY;
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.arc(mx, my, 4.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#141C24';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Player rotating direction arrow at exact center
      ctx.save();
      ctx.translate(W / 2, H / 2);
      ctx.rotate(-s.playerYaw + Math.PI);
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(0, -6.5);
      ctx.lineTo(4.5, 5);
      ctx.lineTo(0, 2.5);
      ctx.lineTo(-4.5, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // North marker
      ctx.fillStyle = '#FDE047';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('N', W / 2, 11);

      // Live Floor Badge (updates every frame directly on canvas!)
      ctx.fillStyle = 'rgba(19,32,45,0.92)';
      ctx.fillRect(W - 26, H - 17, 22, 13);
      ctx.fillStyle = '#FDE68A';
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(s.playerFloor === 0 ? 'GF' : `${s.playerFloor}F`, W - 6, H - 7);

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [dataRef]);

  return (
    <button
      type="button"
      onClick={onTapMap}
      title="Campus Radar Map"
      className="relative hidden sm:block w-[132px] h-[132px] rounded-2xl overflow-hidden border-2 border-[#D9A441]/85 bg-[#13202D] shadow-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047]"
    >
      <canvas ref={canvasRef} width={132} height={132} className="block w-full h-full" />
    </button>
  );
}
