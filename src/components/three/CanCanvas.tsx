"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import gsap from "gsap";
import { Product } from "@/data/products";

interface CanCanvasProps {
  product: Product;
  scrollRotation?: number;
  scrollRotationRef?: React.RefObject<number>;
  className?: string;
  gltfUrl?: string;
  interactive?: boolean;
  tiltZ?: number;
  /** Direction of the latest flavor switch (+1 next, -1 prev) */
  switchDirection?: number;
  /** Incremented each time a flavor switch happens */
  switchTick?: number;
  /** Enable hero entrance rotation/spring and mousemove quickTo parallax */
  enableHeroChoreography?: boolean;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outer: number,
  inner: number,
  fill: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = (i * Math.PI) / 4;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

function createCanLabelTexture(product: Product): THREE.CanvasTexture {
  const width = 1024;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  // Base label color
  ctx.fillStyle = product.backdrop;
  ctx.fillRect(0, 0, width, height);

  // Subtle vertical satin warmth gradient
  const bgGrad = ctx.createLinearGradient(0, 0, width, 0);
  bgGrad.addColorStop(0, "rgba(255,255,255,0.06)");
  bgGrad.addColorStop(0.25, "rgba(0,0,0,0.03)");
  bgGrad.addColorStop(0.5, "rgba(255,255,255,0.08)");
  bgGrad.addColorStop(0.75, "rgba(0,0,0,0.03)");
  bgGrad.addColorStop(1, "rgba(255,255,255,0.06)");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Saturated top collar band
  ctx.fillStyle = product.accent;
  ctx.fillRect(0, 0, width, 86);
  ctx.save();
  ctx.fillStyle = "#fef7e6";
  ctx.font = "700 22px 'Plus Jakarta Sans', Arial, sans-serif";
  ctx.textBaseline = "middle";
  const ringText = product.canRingText.repeat(3);
  ctx.fillText(ringText, -12, 46);
  ctx.restore();

  // Flavor-specific flat editorial illustrations (wrapped around both sides)
  const drawIllustrations = (offsetX: number) => {
    ctx.save();
    ctx.translate(offsetX, 0);

    if (product.slug === "sour-apple" || product.slug === "candy-box") {
      // Apple wedges & sour rings
      const apples = [
        { x: 112, y: 260, r: 42, rot: -0.4 },
        { x: 392, y: 520, r: 48, rot: 0.35 },
        { x: 120, y: 740, r: 40, rot: 0.5 },
      ];
      apples.forEach((a) => {
        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.rot);
        ctx.fillStyle = "#195e1c";
        ctx.beginPath();
        ctx.arc(0, 0, a.r, 0, Math.PI, false);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#eef9dd";
        ctx.beginPath();
        ctx.arc(0, 0, a.r * 0.78, 0, Math.PI, false);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });

      // Green gummy rings
      const rings = [
        { x: 382, y: 260, r: 30 },
        { x: 96, y: 495, r: 28 },
        { x: 388, y: 760, r: 32 },
      ];
      rings.forEach((ring) => {
        ctx.save();
        ctx.strokeStyle = "#195e1c";
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = "#d9f4b3";
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });
      drawFourPointStar(ctx, 130, 380, 22, 6, "#fef7e6");
      drawFourPointStar(ctx, 375, 640, 26, 7, "#ffd372");
      drawFourPointStar(ctx, 415, 375, 16, 4, "#fef7e6");
    } else if (product.slug === "peach-ring") {
      // Coral peach rings
      const rings = [
        { x: 112, y: 255, r: 36, rot: 0.2 },
        { x: 392, y: 380, r: 34, rot: -0.3 },
        { x: 108, y: 635, r: 38, rot: -0.2 },
        { x: 398, y: 735, r: 32, rot: 0.4 },
      ];
      rings.forEach((ring) => {
        ctx.save();
        ctx.translate(ring.x, ring.y);
        ctx.rotate(ring.rot);
        ctx.strokeStyle = "#f15b40";
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = "#ffb17a";
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(0, 0, ring.r, -Math.PI * 0.2, Math.PI * 0.9);
        ctx.stroke();
        ctx.restore();
      });
      // Sunburst dots & stars
      drawFourPointStar(ctx, 404, 235, 24, 6, "#fef7e6");
      drawFourPointStar(ctx, 102, 470, 22, 6, "#fef7e6");
      drawFourPointStar(ctx, 388, 560, 28, 7, "#f15b40");
      ctx.fillStyle = "#fef7e6";
      for (const [bx, by, br] of [
        [142, 345, 9],
        [365, 650, 10],
        [135, 760, 8],
      ]) {
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (product.slug === "cotton-candy") {
      // Fluffy clouds + cotton candy tufts
      const clouds = [
        { x: 112, y: 310, s: 1.0 },
        { x: 392, y: 580, s: 1.05 },
        { x: 115, y: 740, s: 0.9 },
      ];
      clouds.forEach((c) => {
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.scale(c.s, c.s);
        ctx.fillStyle = "#fef7e6";
        ctx.beginPath();
        ctx.arc(-20, 4, 20, 0, Math.PI * 2);
        ctx.arc(0, -10, 24, 0, Math.PI * 2);
        ctx.arc(22, 4, 19, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#e72f63";
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.restore();
      });

      // Swirl cones
      const cones = [
        { x: 392, y: 270, rot: 0.35 },
        { x: 105, y: 545, rot: -0.3 },
      ];
      cones.forEach((c) => {
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.fillStyle = "#fef7e6";
        ctx.fillRect(-5, 16, 10, 48);
        ctx.fillStyle = "#e72f63";
        ctx.beginPath();
        ctx.arc(0, 0, 32, 0, Math.PI * 2);
        ctx.arc(0, -24, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffd3e3";
        ctx.beginPath();
        ctx.arc(-8, -8, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      drawFourPointStar(ctx, 130, 210, 18, 5, "#e72f63");
      drawFourPointStar(ctx, 376, 435, 22, 6, "#fef7e6");
      drawFourPointStar(ctx, 385, 765, 20, 5, "#e72f63");
    } else if (product.slug === "blue-raspberry") {
      // Sour-belt ribbons
      const drawRibbon = (rx: number, ry: number, rot: number) => {
        ctx.save();
        ctx.translate(rx, ry);
        ctx.rotate(rot);
        ctx.strokeStyle = "#2b3d73";
        ctx.lineWidth = 22;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-40, -10);
        ctx.bezierCurveTo(-15, -35, 15, 35, 42, -8);
        ctx.stroke();
        ctx.strokeStyle = "#fef7e6";
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.restore();
      };
      drawRibbon(112, 270, 0.2);
      drawRibbon(392, 520, -0.35);
      drawRibbon(115, 710, -0.2);

      // Berries
      const berries = [
        { x: 392, y: 265 },
        { x: 105, y: 505 },
        { x: 396, y: 745 },
      ];
      berries.forEach((b) => {
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.fillStyle = "#2b3d73";
        for (const [dx, dy] of [
          [-14, -8],
          [14, -8],
          [0, -18],
          [-12, 10],
          [12, 10],
          [0, 18],
          [0, 0],
        ]) {
          ctx.beginPath();
          ctx.arc(dx, dy, 12, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = "#88c1f8";
        ctx.beginPath();
        ctx.arc(-6, -4, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Lightning bolts
      ctx.fillStyle = "#fef7e6";
      for (const [lx, ly] of [
        [135, 385],
        [375, 635],
      ]) {
        ctx.beginPath();
        ctx.moveTo(lx + 8, ly - 24);
        ctx.lineTo(lx - 10, ly + 2);
        ctx.lineTo(lx + 2, ly + 2);
        ctx.lineTo(lx - 8, ly + 24);
        ctx.lineTo(lx + 12, ly - 4);
        ctx.lineTo(lx, ly - 4);
        ctx.closePath();
        ctx.fill();
      }
    }

    ctx.restore();
  };

  drawIllustrations(0);
  drawIllustrations(512);

  // Subtle floating bubbles
  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 18; i++) {
    const bx = ((i * 197 + 45) % 980) + 20;
    const by = ((i * 131 + 140) % 720) + 120;
    const br = (i % 3) * 5 + 7;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Draw bold vertical CANDRYNKS wordmark on Front (center x=256) and Back (center x=768)
  const drawFace = (centerX: number, isBack: boolean) => {
    // Vertical brand wordmark
    ctx.save();
    ctx.translate(centerX, 492);
    ctx.rotate(-Math.PI / 2);
    ctx.font = "900 112px 'Plus Jakarta Sans', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(0,0,0,0.06)";
    ctx.fillText("CANDRYNKS", 3, 4);
    ctx.fillStyle = "#fefcf6";
    ctx.fillText("CANDRYNKS", 0, 0);
    ctx.restore();

    if (!isBack) {
      // Pill badge
      ctx.save();
      drawRoundedRect(ctx, centerX - 96, 822, 192, 34, 17);
      ctx.fillStyle = "#fef7e6";
      ctx.fill();
      ctx.fillStyle = product.accent;
      ctx.font = "700 16px 'Plus Jakarta Sans', Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("CANDY SODA", centerX, 840);

      // Flavor Name
      ctx.fillStyle = "#0e0e0e";
      ctx.font = "800 32px 'Plus Jakarta Sans', Arial, sans-serif";
      ctx.fillText(product.name.toUpperCase(), centerX, 892);

      // Volume
      ctx.font = "600 22px 'Plus Jakarta Sans', Arial, sans-serif";
      ctx.fillStyle = product.accent;
      ctx.fillText("355 ML  •  " + product.calories + " CAL", centerX, 928);
      ctx.restore();
    } else {
      // Minimal nutrition stamp & mini barcode on back
      ctx.save();
      drawRoundedRect(ctx, centerX - 78, 825, 156, 98, 12);
      ctx.fillStyle = "#fef7e6";
      ctx.fill();
      ctx.strokeStyle = "#0e0e0e";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Barcode lines
      ctx.fillStyle = "#0e0e0e";
      for (let b = 0; b < 24; b++) {
        const bw = b % 3 === 0 ? 4 : b % 2 === 0 ? 2 : 3;
        ctx.fillRect(centerX - 58 + b * 4.9, 842, bw, 48);
      }
      ctx.font = "600 13px 'Plus Jakarta Sans', Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("0 84210 35501 8", centerX, 908);
      ctx.restore();
    }
  };

  drawFace(256, false);
  drawFace(768, true);

  // Bottom metallic band trim
  ctx.fillStyle = product.accent;
  ctx.fillRect(0, 998, width, 26);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.wrapS = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

export function CanCanvas({
  product,
  scrollRotation = 0,
  scrollRotationRef: externalScrollRef,
  className = "",
  gltfUrl = "/assets/3d/candrynks-can.glb",
  interactive = true,
  tiltZ = 0,
  switchDirection = 1,
  switchTick = 0,
  enableHeroChoreography = false,
}: CanCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const latestProductRef = useRef(product);
  latestProductRef.current = product;
  const mouseGroupRef = useRef<THREE.Group | null>(null);
  const introGroupRef = useRef<THREE.Group | null>(null);
  const switchSpinRef = useRef<{ rotY: number; posX: number; rotZ: number }>({
    rotY: 0,
    posX: 0,
    rotZ: 0,
  });
  const gltfReadyRef = useRef(false);
  const maxAnisoRef = useRef(8);
  const scrollRotRef = useRef(scrollRotation);
  const currentScrollRotRef = useRef(scrollRotation);
  const dragRotRef = useRef(0);
  const velRef = useRef(0);
  const initialMountRef = useRef(true);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    scrollRotRef.current = scrollRotation;
  }, [scrollRotation]);

  // Swap high-resolution 2048x2048 label texture smoothly when product changes.
  // When triggered by a hero flavor switch, anticipate + spin + swing and swap texture at 0.3s.
  useEffect(() => {
    const mat = labelMatRef.current;
    const isSwitch = !initialMountRef.current && switchTick > 0;
    initialMountRef.current = false;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cancelled = false;
    let swapCall: gsap.core.Tween | null = null;
    let spinTl: gsap.core.Timeline | null = null;

    const applyTexture = () => {
      if (cancelled || !labelMatRef.current) return;
      const targetMat = labelMatRef.current;
      const loader = new THREE.TextureLoader();
      const texUrl = `/assets/3d/textures/label-${product.slug}.png`;

      loader.load(
        texUrl,
        (nextMap) => {
          if (cancelled) {
            nextMap.dispose();
            return;
          }
          nextMap.colorSpace = THREE.SRGBColorSpace;
          nextMap.flipY = !gltfReadyRef.current;
          nextMap.wrapS = THREE.RepeatWrapping;
          nextMap.anisotropy = maxAnisoRef.current;
          nextMap.needsUpdate = true;
          const oldMap = targetMat.map;
          targetMat.map = nextMap;
          targetMat.needsUpdate = true;
          if (oldMap) oldMap.dispose();
        },
        undefined,
        () => {
          if (cancelled) return;
          const oldMap = targetMat.map;
          const fallbackMap = createCanLabelTexture(product);
          fallbackMap.flipY = !gltfReadyRef.current;
          targetMat.map = fallbackMap;
          targetMat.needsUpdate = true;
          if (oldMap) oldMap.dispose();
        }
      );
    };

    if (isSwitch && enableHeroChoreography && !prefersReduced) {
      const dir = switchDirection >= 0 ? 1 : -1;
      const state = switchSpinRef.current;
      gsap.killTweensOf(state);

      spinTl = gsap.timeline();
      spinTl
        .to(
          state,
          {
            rotY: `-=${0.25 * dir * Math.PI * 2}`,
            rotZ: -0.08 * dir,
            duration: 0.26,
            ease: "power2.in",
          },
          0
        )
        .to(
          state,
          {
            rotY: `+=${1.25 * dir * Math.PI * 2}`,
            rotZ: 0,
            duration: 1.15,
            ease: "elastic.out(0.5, 0.45)",
          },
          0.26
        )
        .to(
          state,
          {
            posX: -0.65 * dir,
            duration: 0.24,
            yoyo: true,
            repeat: 1,
            ease: "power1.inOut",
          },
          0.1
        );

      swapCall = gsap.delayedCall(0.26, applyTexture);
    } else if (mat) {
      applyTexture();
    }

    return () => {
      cancelled = true;
      swapCall?.kill();
      spinTl?.kill();
    };
  }, [product, switchTick, switchDirection, enableHeroChoreography]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 560;
    maxAnisoRef.current = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // PBR Studio lighting via RoomEnvironment + HDR bright window card reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const keyCardMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(2.6, 2.45, 2.2),
      toneMapped: false,
    });
    const keyCard = new THREE.Mesh(new THREE.PlaneGeometry(5, 8), keyCardMat);
    keyCard.position.set(-5.5, 2.5, 5.0);
    keyCard.lookAt(0, 0, 0);
    roomEnv.add(keyCard);
    const rimCardMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(1.9, 2.1, 2.4),
      toneMapped: false,
    });
    const rimCard = new THREE.Mesh(new THREE.PlaneGeometry(4, 7), rimCardMat);
    rimCard.position.set(5.5, 2.0, -3.5);
    rimCard.lookAt(0, 0, 0);
    roomEnv.add(rimCard);
    const envTarget = pmrem.fromScene(roomEnv, 0.03);
    scene.environment = envTarget.texture;
    keyCard.geometry.dispose();
    keyCardMat.dispose();
    rimCard.geometry.dispose();
    rimCardMat.dispose();
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 8.8);

    // Three-point studio light rig
    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.8);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.35);
    rimLight.position.set(-5, 3, -3);
    scene.add(rimLight);

    const fillLight = new THREE.HemisphereLight(0xffffff, 0xfef7e6, 0.72);
    scene.add(fillLight);

    const groupMouse = new THREE.Group();
    scene.add(groupMouse);
    mouseGroupRef.current = groupMouse;

    const introGroup = new THREE.Group();
    groupMouse.add(introGroup);
    introGroupRef.current = introGroup;

    const canGroup = new THREE.Group();
    introGroup.add(canGroup);

    const disposables: Array<{ dispose: () => void }> = [];

    const aluminumMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color().setRGB(0.91, 0.92, 0.93, THREE.LinearSRGBColorSpace),
      metalness: 1.0,
      roughness: 0.22,
      envMap: envTarget.texture,
      envMapIntensity: 1.0,
    });
    const aluminumTopMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color().setRGB(0.86, 0.87, 0.89, THREE.LinearSRGBColorSpace),
      metalness: 1.0,
      roughness: 0.26,
      envMap: envTarget.texture,
      envMapIntensity: 0.95,
    });
    const darkTabMat = new THREE.MeshStandardMaterial({
      color: 0x35373b,
      metalness: 0.85,
      roughness: 0.4,
      envMap: envTarget.texture,
      envMapIntensity: 0.9,
    });
    disposables.push(aluminumMat, aluminumTopMat, darkTabMat);

    const buildProceduralFallback = () => {
      gltfReadyRef.current = false;
      const bodyGeo = new THREE.CylinderGeometry(0.66, 0.66, 2.94, 64, 1, true);
      const initialTex = createCanLabelTexture(product);
      const labelMat = new THREE.MeshStandardMaterial({
        map: initialTex,
        metalness: 0.14,
        roughness: 0.36,
      });
      labelMatRef.current = labelMat;
      disposables.push(bodyGeo, labelMat, initialTex);

      const bodyMesh = new THREE.Mesh(bodyGeo, labelMat);
      bodyMesh.rotation.y = -Math.PI * 0.5;
      canGroup.add(bodyMesh);

      const neckPoints = [
        new THREE.Vector2(0.66, 1.47),
        new THREE.Vector2(0.655, 1.54),
        new THREE.Vector2(0.59, 1.66),
        new THREE.Vector2(0.555, 1.71),
        new THREE.Vector2(0.595, 1.735),
        new THREE.Vector2(0.595, 1.785),
        new THREE.Vector2(0.555, 1.795),
        new THREE.Vector2(0.535, 1.76),
        new THREE.Vector2(0.515, 1.725),
        new THREE.Vector2(0.0, 1.725),
      ];
      const neckGeo = new THREE.LatheGeometry(neckPoints, 64);
      canGroup.add(new THREE.Mesh(neckGeo, aluminumMat));
      disposables.push(neckGeo);

      const basePoints = [
        new THREE.Vector2(0.0, -1.62),
        new THREE.Vector2(0.46, -1.64),
        new THREE.Vector2(0.525, -1.735),
        new THREE.Vector2(0.555, -1.735),
        new THREE.Vector2(0.61, -1.62),
        new THREE.Vector2(0.66, -1.47),
      ];
      const baseGeo = new THREE.LatheGeometry(basePoints, 64);
      canGroup.add(new THREE.Mesh(baseGeo, aluminumMat));
      disposables.push(baseGeo);

      const tabGroup = new THREE.Group();
      tabGroup.position.set(0, 1.738, 0);
      const scoreGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.01, 24);
      const scoreMesh = new THREE.Mesh(scoreGeo, darkTabMat);
      scoreMesh.position.set(0, 0.002, 0.21);
      scoreMesh.scale.set(1.0, 1.0, 1.35);
      tabGroup.add(scoreMesh);
      const rivetGeo = new THREE.CylinderGeometry(0.055, 0.06, 0.03, 18);
      const rivetMesh = new THREE.Mesh(rivetGeo, aluminumTopMat);
      rivetMesh.position.set(0, 0.015, 0);
      tabGroup.add(rivetMesh);
      const tabRingGeo = new THREE.TorusGeometry(0.125, 0.022, 10, 24);
      const tabRingMesh = new THREE.Mesh(tabRingGeo, aluminumTopMat);
      tabRingMesh.rotation.x = Math.PI / 2;
      tabRingMesh.position.set(0, 0.024, -0.14);
      tabRingMesh.scale.set(0.95, 1.25, 1);
      tabGroup.add(tabRingMesh);
      disposables.push(scoreGeo, rivetGeo, tabRingGeo);
      canGroup.add(tabGroup);
    };

    if (gltfUrl) {
      let disposed = false;
      const loader = new GLTFLoader();
      loader.load(
        gltfUrl,
        (gltf) => {
          if (disposed) return;
          gltfReadyRef.current = true;
          gltf.scene.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
              const mesh = child as THREE.Mesh;
              const mat = mesh.material as THREE.MeshStandardMaterial;
              if (mat && mat.isMeshStandardMaterial) {
                mat.envMap = envTarget.texture;
                if (mesh.name === "CanBody") {
                  mat.envMapIntensity = 0.72;
                  labelMatRef.current = mat;
                  // Immediately apply latest active product label texture
                  const texLoader = new THREE.TextureLoader();
                  texLoader.load(
                    `/assets/3d/textures/label-${latestProductRef.current.slug}.png`,
                    (t) => {
                      if (disposed) {
                        t.dispose();
                        return;
                      }
                      t.colorSpace = THREE.SRGBColorSpace;
                      t.flipY = false;
                      t.wrapS = THREE.RepeatWrapping;
                      t.anisotropy = maxAnisoRef.current;
                      t.needsUpdate = true;
                      const prev = mat.map;
                      mat.map = t;
                      mat.needsUpdate = true;
                      if (prev) prev.dispose();
                    }
                  );
                } else {
                  mat.envMapIntensity = 1.0;
                }
                mat.needsUpdate = true;
              }
            }
          });
          canGroup.add(gltf.scene);
        },
        undefined,
        () => {
          if (!disposed) buildProceduralFallback();
        }
      );
      disposables.push({
        dispose: () => {
          disposed = true;
        },
      });
    } else {
      buildProceduralFallback();
    }

    // Soft grounded shadow plane underneath
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext("2d")!;
    const sGrad = sCtx.createRadialGradient(128, 128, 12, 128, 128, 118);
    sGrad.addColorStop(0, "rgba(14,14,14,0.28)");
    sGrad.addColorStop(0.5, "rgba(14,14,14,0.12)");
    sGrad.addColorStop(1, "rgba(14,14,14,0)");
    sCtx.fillStyle = sGrad;
    sCtx.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowGeo = new THREE.PlaneGeometry(2.3, 1.15);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0, -1.96, 0);
    scene.add(shadowMesh);
    disposables.push(shadowTex, shadowGeo, shadowMat);

    // Interactive pointer drag to spin
    let isDragging = false;
    let lastX = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return;
      isDragging = true;
      lastX = e.clientX;
      velRef.current = 0;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging || !interactive) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      velRef.current = dx * 0.012;
      dragRotRef.current += velRef.current;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.style.cursor = interactive ? "grab" : "default";
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let isVisible = true;
    const clock = new THREE.Clock();
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Hero entrance rotation + mousemove quickTo parallax (exact spec)
    let cleanupMouseMove = () => {};
    let introTween: gsap.core.Tween | null = null;

    if (enableHeroChoreography && !prefersReduced) {
      introGroup.rotation.set(Math.PI * 0.3, Math.PI * 2, Math.PI * 0.2);
      introTween = gsap.to(introGroup.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 1.1,
        delay: 0.3,
        ease: "power2.out",
      });

      const qPosX = gsap.quickTo(groupMouse.position, "x", { duration: 0.6, ease: "power3" });
      const qPosY = gsap.quickTo(groupMouse.position, "y", { duration: 0.6, ease: "power3" });
      const qRotY = gsap.quickTo(groupMouse.rotation, "y", { duration: 0.6, ease: "power3" });
      const qRotX = gsap.quickTo(groupMouse.rotation, "x", { duration: 0.6, ease: "power3" });
      const qRotZ = gsap.quickTo(groupMouse.rotation, "z", { duration: 0.6, ease: "power3" });

      const onWindowMouseMove = (e: MouseEvent) => {
        if (!isVisible) return;
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        qPosX(nx * 0.55);
        qPosY(-ny * 0.65);
        qRotY(nx / 2);
        qRotX((ny * Math.PI) / 12);
        qRotZ(nx / 10);
      };

      window.addEventListener("mousemove", onWindowMouseMove, { passive: true });
      cleanupMouseMove = () => window.removeEventListener("mousemove", onWindowMouseMove);
    }

    const animate = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging) {
        dragRotRef.current += velRef.current;
        velRef.current *= 0.94;
      }

      const targetScroll = externalScrollRef ? externalScrollRef.current : scrollRotRef.current;
      // Smoothly interpolate toward target scroll rotation (zero React re-renders)
      currentScrollRotRef.current += (targetScroll - currentScrollRotRef.current) * 0.14;

      const hoverAmp = prefersReduced ? 0 : 1;
      canGroup.rotation.y =
        dragRotRef.current +
        currentScrollRotRef.current +
        switchSpinRef.current.rotY +
        Math.sin(t * 0.72) * 0.12 * hoverAmp;
      canGroup.rotation.x = Math.sin(t * 0.55) * 0.03 * hoverAmp + 0.05;
      canGroup.rotation.z =
        tiltZ + switchSpinRef.current.rotZ + Math.cos(t * 0.6) * 0.02 * hoverAmp;
      canGroup.position.x = switchSpinRef.current.posX;
      canGroup.position.y = Math.sin(t * 1.1) * 0.06 * hoverAmp;

      const shadowScale = 1 - Math.sin(t * 1.1) * 0.04 * hoverAmp;
      shadowMesh.scale.set(shadowScale, shadowScale, 1);

      renderer.render(scene, camera);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) {
          animate();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      cleanupMouseMove();
      introTween?.kill();
      resizeObserver.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      mouseGroupRef.current = null;
      introGroupRef.current = null;
      labelMatRef.current = null;
      disposables.forEach((d) => d.dispose());
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
    // Intentionally recreate WebGL scene only when gltfUrl or interactive toggles
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gltfUrl, interactive, tiltZ, enableHeroChoreography]);

  if (webglFailed) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <img
          src={product.images[0]}
          alt={`${product.name} candy soda can`}
          className="h-full w-auto object-contain rounded-2xl"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative select-none touch-pan-y ${className}`}
      role="img"
      aria-label={`Interactive 3D ${product.name} candrynks can. Drag to rotate.`}
    />
  );
}
