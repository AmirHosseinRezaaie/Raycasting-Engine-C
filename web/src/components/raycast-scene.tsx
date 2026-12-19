"use client";

import { useEffect, useRef } from "react";

export type RenderSettings = {
  fov: number;
  rays: number;
  speed: number;
  shading: boolean;
  minimap: boolean;
};

type Props = {
  stage: number;
  theme: "dark" | "light";
  settings: RenderSettings;
  interactive?: boolean;
  className?: string;
};

const MAP = [
  "111111111111111111111111",
  "100000000000100000000001",
  "101110111110101011011101",
  "101000100010001001010001",
  "101010101010101111010101",
  "101110001011101000010101",
  "100010111000100011010101",
  "101010100010101001000101",
  "101000101110101111110101",
  "101110101000101000010101",
  "100010101011100011010101",
  "111010101000101001010101",
  "111010101110101111010101",
  "100010100010101000000101",
  "101110111010101011110101",
  "101000001000100001000101",
  "101011101111101111010101",
  "101000100010101000010101",
  "101110111000101011010101",
  "100000001110100001010101",
  "101110100010101111010001",
  "101010111010001001011101",
  "100000000000100011000001",
  "111111111111111111111111",
];

type Player = { x: number; y: number; angle: number };
type Hit = { distance: number; side: number; x: number; y: number };

const isWall = (x: number, y: number) => {
  const cellX = Math.floor(x);
  const cellY = Math.floor(y);
  return cellX < 0 || cellY < 0 || cellX >= 24 || cellY >= 24 || MAP[cellY][cellX] === "1";
};

function castRay(player: Player, rayX: number, rayY: number): Hit {
  let mapX = Math.floor(player.x);
  let mapY = Math.floor(player.y);
  const deltaX = rayX === 0 ? 1e30 : Math.abs(1 / rayX);
  const deltaY = rayY === 0 ? 1e30 : Math.abs(1 / rayY);
  let stepX: number;
  let stepY: number;
  let sideX: number;
  let sideY: number;

  if (rayX < 0) {
    stepX = -1;
    sideX = (player.x - mapX) * deltaX;
  } else {
    stepX = 1;
    sideX = (mapX + 1 - player.x) * deltaX;
  }
  if (rayY < 0) {
    stepY = -1;
    sideY = (player.y - mapY) * deltaY;
  } else {
    stepY = 1;
    sideY = (mapY + 1 - player.y) * deltaY;
  }

  let side = 0;
  for (let depth = 0; depth < 64; depth += 1) {
    if (sideX < sideY) {
      sideX += deltaX;
      mapX += stepX;
      side = 0;
    } else {
      sideY += deltaY;
      mapY += stepY;
      side = 1;
    }
    if (mapX < 0 || mapY < 0 || mapX >= 24 || mapY >= 24) break;
    if (MAP[mapY][mapX] === "1") {
      const distance = Math.max(0.08, side === 0 ? sideX - deltaX : sideY - deltaY);
      return { distance, side, x: mapX, y: mapY };
    }
  }
  return { distance: 16, side: 0, x: mapX, y: mapY };
}

function drawMap(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  player: Player,
  stage: number,
  theme: "dark" | "light",
  settings: RenderSettings,
) {
  const dark = theme === "dark";
  const size = Math.min((width * 0.68) / 24, (height * 0.76) / 24);
  const originX = (width - size * 24) / 2;
  const originY = (height - size * 24) / 2;
  ctx.fillStyle = dark ? "#111b1b" : "#e9eee2";
  ctx.fillRect(0, 0, width, height);

  for (let y = 0; y < 24; y += 1) {
    for (let x = 0; x < 24; x += 1) {
      const wall = MAP[y][x] === "1";
      ctx.fillStyle = wall ? (dark ? "#61735d" : "#788b70") : dark ? "#1c2927" : "#f9fbf4";
      ctx.fillRect(originX + x * size + 1, originY + y * size + 1, size - 2, size - 2);
      ctx.strokeStyle = dark ? "rgba(185,207,167,.11)" : "rgba(43,72,48,.13)";
      ctx.lineWidth = 1;
      ctx.strokeRect(originX + x * size, originY + y * size, size, size);
    }
  }

  const direction = [Math.cos(player.angle), Math.sin(player.angle)];
  const centerX = originX + player.x * size;
  const centerY = originY + player.y * size;
  if (stage >= 2) {
    const rayCount = stage === 2 ? 11 : 5;
    const planeScale = Math.tan((settings.fov * Math.PI) / 360);
    for (let i = 0; i < rayCount; i += 1) {
      const cameraX = (i / Math.max(1, rayCount - 1)) * 2 - 1;
      const rayX = direction[0] - direction[1] * cameraX * planeScale;
      const rayY = direction[1] + direction[0] * cameraX * planeScale;
      const hit = castRay(player, rayX, rayY);
      const endX = centerX + rayX * hit.distance * size;
      const endY = centerY + rayY * hit.distance * size;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(endX, endY);
      ctx.strokeStyle = stage === 2 ? "rgba(190,239,111,.76)" : "rgba(238,171,94,.48)";
      ctx.lineWidth = stage === 2 ? 1.8 : 1;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(endX, endY, stage === 2 ? 3 : 2, 0, Math.PI * 2);
      ctx.fillStyle = "#edaa5b";
      ctx.fill();
    }
  } else {
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX + direction[0] * size * 3, centerY + direction[1] * size * 3);
    ctx.strokeStyle = "#b8ef71";
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(centerX, centerY, Math.max(5, size * 0.22), 0, Math.PI * 2);
  ctx.fillStyle = "#b8ef71";
  ctx.shadowColor = "rgba(184,239,113,.65)";
  ctx.shadowBlur = 18;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = dark ? "#e8f0df" : "#263523";
  ctx.font = "600 12px Vazirmatn, sans-serif";
  ctx.fillText("PLAYER", originX, originY - 16);
  ctx.fillStyle = dark ? "rgba(230,239,220,.58)" : "rgba(38,53,35,.58)";
  ctx.font = "11px Vazirmatn, sans-serif";
  ctx.fillText("24 × 24 GRID MAP", originX + size * 24 - 112, originY + size * 24 + 24);
}

function drawWorld(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  player: Player,
  stage: number,
  theme: "dark" | "light",
  settings: RenderSettings,
) {
  const dark = theme === "dark";
  const sky = ctx.createLinearGradient(0, 0, 0, height / 2);
  sky.addColorStop(0, dark ? "#172b2b" : "#c9dcd0");
  sky.addColorStop(1, dark ? "#283a36" : "#edf1e8");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height / 2);
  const ground = ctx.createLinearGradient(0, height / 2, 0, height);
  ground.addColorStop(0, dark ? "#26342c" : "#a5b18c");
  ground.addColorStop(1, dark ? "#111a17" : "#d8dfc9");
  ctx.fillStyle = ground;
  ctx.fillRect(0, height / 2, width, height / 2);

  for (let line = 1; line <= 8; line += 1) {
    const y = height / 2 + (line * line * height) / 145;
    ctx.strokeStyle = dark ? "rgba(190,215,166,.075)" : "rgba(54,82,47,.12)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  const directionX = Math.cos(player.angle);
  const directionY = Math.sin(player.angle);
  const planeScale = Math.tan((settings.fov * Math.PI) / 360);
  const rayCount = Math.max(48, Math.min(360, settings.rays));
  const stripeWidth = width / rayCount + 1;

  for (let ray = 0; ray < rayCount; ray += 1) {
    const cameraX = (2 * ray) / rayCount - 1;
    const rayX = directionX - directionY * cameraX * planeScale;
    const rayY = directionY + directionX * cameraX * planeScale;
    const hit = castRay(player, rayX, rayY);
    const correctedDistance = Math.max(0.12, hit.distance);
    const wallHeight = Math.min(height * 2, height / correctedDistance);
    const top = (height - wallHeight) / 2;
    let brightness = settings.shading ? Math.max(0.28, 1 / (1 + correctedDistance * 0.12)) : 1;
    if (hit.side === 1) brightness *= 0.76;
    const base = dark ? [157, 181, 111] : [88, 112, 64];
    const red = Math.round(base[0] * brightness);
    const green = Math.round(base[1] * brightness);
    const blue = Math.round(base[2] * brightness);
    ctx.fillStyle = `rgb(${red}, ${green}, ${blue})`;
    ctx.fillRect((ray / rayCount) * width, top, stripeWidth, wallHeight);
    if (settings.shading && ray % 2 === 0) {
      ctx.fillStyle = "rgba(15,24,19,.12)";
      ctx.fillRect((ray / rayCount) * width, top, Math.max(1, stripeWidth * 0.15), wallHeight);
    }
  }

  ctx.strokeStyle = dark ? "rgba(230,242,219,.58)" : "rgba(25,42,29,.55)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 7, height / 2);
  ctx.lineTo(width / 2 + 7, height / 2);
  ctx.moveTo(width / 2, height / 2 - 7);
  ctx.lineTo(width / 2, height / 2 + 7);
  ctx.stroke();

  if (settings.minimap) {
    const mini = Math.min(4.5, width / 160);
    const x0 = width - mini * 24 - 18;
    const y0 = 18;
    ctx.fillStyle = dark ? "rgba(8,15,14,.78)" : "rgba(248,250,242,.86)";
    ctx.fillRect(x0 - 8, y0 - 8, mini * 24 + 16, mini * 24 + 16);
    for (let y = 0; y < 24; y += 1) {
      for (let x = 0; x < 24; x += 1) {
        ctx.fillStyle = MAP[y][x] === "1" ? (dark ? "#9ba98c" : "#66785d") : dark ? "#27342d" : "#e1e8d8";
        ctx.fillRect(x0 + x * mini, y0 + y * mini, mini - 1, mini - 1);
      }
    }
    ctx.fillStyle = "#b8ef71";
    ctx.beginPath();
    ctx.arc(x0 + player.x * mini, y0 + player.y * mini, 2.8, 0, Math.PI * 2);
    ctx.fill();
  }

  if (stage === 3) {
    const sample = castRay(player, directionX, directionY);
    const panelWidth = Math.min(190, width * 0.29);
    const panelX = 18;
    const panelY = 18;
    ctx.fillStyle = dark ? "rgba(9,17,15,.78)" : "rgba(250,251,245,.88)";
    ctx.fillRect(panelX, panelY, panelWidth, 86);
    ctx.fillStyle = dark ? "#b8ef71" : "#527b32";
    ctx.font = "600 11px Vazirmatn, sans-serif";
    ctx.fillText("PERPENDICULAR DISTANCE", panelX + 12, panelY + 21);
    ctx.fillStyle = dark ? "#f1f5e9" : "#1f2c20";
    ctx.font = "700 24px Vazirmatn, sans-serif";
    ctx.fillText(sample.distance.toFixed(2), panelX + 12, panelY + 52);
    ctx.fillStyle = dark ? "rgba(230,239,220,.55)" : "rgba(31,44,32,.58)";
    ctx.font = "10px Vazirmatn, sans-serif";
    ctx.fillText("WALL HIT → PROJECTED STRIPE", panelX + 12, panelY + 72);
  }
}

function render(
  canvas: HTMLCanvasElement,
  player: Player,
  stage: number,
  theme: "dark" | "light",
  settings: RenderSettings,
) {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(320, canvas.clientWidth);
  const height = Math.max(220, canvas.clientHeight);
  const pixelWidth = Math.floor(width * ratio);
  const pixelHeight = Math.floor(height * ratio);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  if (stage === 0 || stage === 1 || stage === 2) {
    drawMap(ctx, width, height, player, stage, theme, settings);
  } else {
    drawWorld(ctx, width, height, player, stage, theme, settings);
  }
}

export function RaycastScene({ stage, theme, settings, interactive = false, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const playerRef = useRef<Player>({ x: 22, y: 12, angle: Math.PI });
  const keysRef = useRef(new Set<string>());
  const settingsRef = useRef(settings);
  const stageRef = useRef(stage);
  const themeRef = useRef(theme);

  useEffect(() => { settingsRef.current = settings; }, [settings]);
  useEffect(() => { stageRef.current = stage; }, [stage]);
  useEffect(() => { themeRef.current = theme; }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let frame = 0;
    let last = 0;
    const tick = (time: number) => {
      const delta = Math.min(0.04, last ? (time - last) / 1000 : 0);
      last = time;
      const player = playerRef.current;
      const keys = keysRef.current;
      const active = interactive && stageRef.current === 5;
      if (active) {
        const speed = settingsRef.current.speed * delta * 2.2;
        const turn = delta * 1.9;
        if (keys.has("ArrowLeft")) player.angle -= turn;
        if (keys.has("ArrowRight")) player.angle += turn;
        const forward = Number(keys.has("w") || keys.has("W")) - Number(keys.has("s") || keys.has("S"));
        const strafe = Number(keys.has("d") || keys.has("D")) - Number(keys.has("a") || keys.has("A"));
        const nextX = player.x + (Math.cos(player.angle) * forward - Math.sin(player.angle) * strafe) * speed;
        const nextY = player.y + (Math.sin(player.angle) * forward + Math.cos(player.angle) * strafe) * speed;
        if (!isWall(nextX, player.y)) player.x = nextX;
        if (!isWall(player.x, nextY)) player.y = nextY;
      }
      render(canvas, player, stageRef.current, themeRef.current, settingsRef.current);
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    const observer = new ResizeObserver(() => render(canvas, playerRef.current, stageRef.current, themeRef.current, settingsRef.current));
    observer.observe(canvas);
    return () => { window.cancelAnimationFrame(frame); observer.disconnect(); };
  }, [interactive]);

  useEffect(() => {
    if (!interactive) return;
    const keys = keysRef.current;
    const down = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "BUTTON", "SELECT"].includes(target.tagName)) return;
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "w", "a", "s", "d", "W", "A", "S", "D"].includes(event.key)) {
        event.preventDefault();
        keys.add(event.key);
      }
    };
    const up = (event: KeyboardEvent) => keys.delete(event.key);
    const blur = () => keys.clear();
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
      keys.clear();
    };
  }, [interactive]);

  return (
    <div className={`raycast-canvas-wrap ${className}`}>
      <canvas ref={canvasRef} className="raycast-canvas" aria-label="Interactive raycasting engine visualization" />
      {interactive && <div className="canvas-crosshair-hint" aria-hidden="true">⌖</div>}
    </div>
  );
}
