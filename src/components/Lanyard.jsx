import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, extend, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';
import { PROFILE } from '../data/portfolioData';
import { assetUrl } from '../lib/assets';

extend({ MeshLineGeometry, MeshLineMaterial });

function drawRoundedRectPath(ctx, x, y, w, h, r) {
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

function createFrontBadgeTexture() {
  const cw = 1024;
  const ch = 1440;
  const scale = 1.5;
  const canvas = document.createElement('canvas');
  canvas.width = cw * scale;
  canvas.height = ch * scale;
  const ctx = canvas.getContext('2d');

  const paintBase = (portraitImg) => {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const bg = ctx.createLinearGradient(0, 0, cw, ch);
    bg.addColorStop(0, '#10214b');
    bg.addColorStop(0.55, '#081229');
    bg.addColorStop(1, '#040915');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cw, ch);

    // Subtle radial highlight
    const glow = ctx.createRadialGradient(cw * 0.25, ch * 0.15, 20, cw * 0.25, ch * 0.15, 620);
    glow.addColorStop(0, 'rgba(59, 130, 246, 0.28)');
    glow.addColorStop(1, 'rgba(59, 130, 246, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, cw, ch);

    ctx.strokeStyle = 'rgba(96, 165, 250, 0.52)';
    ctx.lineWidth = 10;
    drawRoundedRectPath(ctx, 22, 22, cw - 44, ch - 44, 54);
    ctx.stroke();

    // Top lanyard punch-slot graphic
    ctx.fillStyle = '#03060f';
    drawRoundedRectPath(ctx, cw / 2 - 86, 56, 172, 28, 14);
    ctx.fill();

    // Role pill text
    ctx.fillStyle = '#60a5fa';
    ctx.font = '700 40px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(PROFILE.roleBadge, cw / 2, 160);

    // Portrait frame
    const pw = 680;
    const ph = 810;
    const px = (cw - pw) / 2;
    const py = 205;

    ctx.save();
    drawRoundedRectPath(ctx, px, py, pw, ph, 40);
    ctx.fillStyle = '#0d1832';
    ctx.fill();
    ctx.clip();

    if (portraitImg && portraitImg.naturalWidth > 0) {
      const ir = portraitImg.naturalWidth / portraitImg.naturalHeight;
      const tr = pw / ph;
      let sw = portraitImg.naturalWidth;
      let sh = portraitImg.naturalHeight;
      let sx = 0;
      let sy = 0;
      if (ir > tr) {
        sw = sh * tr;
        sx = (portraitImg.naturalWidth - sw) / 2;
      } else {
        sh = sw / tr;
        sy = (portraitImg.naturalHeight - sh) / 2;
      }
      ctx.drawImage(portraitImg, sx, sy, sw, sh, px, py, pw, ph);
    } else {
      ctx.fillStyle = '#2563eb';
      ctx.font = '800 180px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('SE', cw / 2, py + ph / 2 + 60);
    }
    ctx.restore();

    ctx.strokeStyle = 'rgba(147, 197, 253, 0.35)';
    ctx.lineWidth = 5;
    drawRoundedRectPath(ctx, px, py, pw, ph, 40);
    ctx.stroke();

    // Metadata typography
    ctx.fillStyle = '#93c5fd';
    ctx.font = '600 38px "JetBrains Mono", monospace';
    ctx.fillText(PROFILE.department, cw / 2, 1105);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 94px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(PROFILE.name.toUpperCase(), cw / 2, 1215);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 34px "JetBrains Mono", monospace';
    ctx.fillText(`${PROFILE.locationUpper} • PORTFOLIO`, cw / 2, 1300);

    // Bottom accent bar
    const barGrad = ctx.createLinearGradient(180, 0, cw - 180, 0);
    barGrad.addColorStop(0, 'rgba(37, 99, 235, 0)');
    barGrad.addColorStop(0.5, '#3b82f6');
    barGrad.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = barGrad;
    ctx.fillRect(180, 1352, cw - 360, 8);
  };

  paintBase(null);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;

  let loadedPortrait = null;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    loadedPortrait = img;
    paintBase(img);
    texture.needsUpdate = true;
  };
  img.src = assetUrl('/images/ID2.png');

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    document.fonts.ready.then(() => {
      paintBase(loadedPortrait);
      texture.needsUpdate = true;
    });
  }

  return texture;
}

function createBackBadgeTexture() {
  const cw = 1024;
  const ch = 1440;
  const scale = 1.5;
  const canvas = document.createElement('canvas');
  canvas.width = cw * scale;
  canvas.height = ch * scale;
  const ctx = canvas.getContext('2d');

  const paintBack = () => {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const bg = ctx.createLinearGradient(0, 0, cw, ch);
    bg.addColorStop(0, '#09142e');
    bg.addColorStop(1, '#040814');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cw, ch);

    ctx.strokeStyle = 'rgba(96, 165, 250, 0.48)';
    ctx.lineWidth = 10;
    drawRoundedRectPath(ctx, 22, 22, cw - 44, ch - 44, 54);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#3b82f6';
    ctx.font = '700 84px "JetBrains Mono", monospace';
    ctx.fillText(`>_ ${PROFILE.brand}`, cw / 2, 540);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 46px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('3D Creative & Software Portfolio', cw / 2, 640);

    ctx.fillStyle = '#93c5fd';
    ctx.font = '500 38px "JetBrains Mono", monospace';
    const lines = [
      'React • Vite • Three.js • Rapier',
      'Python • Java • C# (.NET) • SQL',
      `Telegram: ${PROFILE.telegramHandle}`,
    ];
    lines.forEach((line, idx) => {
      ctx.fillText(line, cw / 2, 790 + idx * 74);
    });
  };

  paintBack();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    document.fonts.ready.then(() => {
      paintBack();
      texture.needsUpdate = true;
    });
  }

  return texture;
}

function createStrapTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#090d18';
  ctx.fillRect(0, 0, 1024, 160);

  ctx.fillStyle = 'rgba(59, 130, 246, 0.55)';
  ctx.fillRect(0, 12, 1024, 5);
  ctx.fillRect(0, 143, 1024, 5);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 50px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SOKUN EN   ✦   PORTFOLIO   ✦', 512, 82);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function Band({ maxSpeed = 50, minSpeed = 10 }) {
  const band = useRef(null);
  const fixed = useRef(null);
  const j1 = useRef(null);
  const j2 = useRef(null);
  const j3 = useRef(null);
  const card = useRef(null);

  const vec = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const rot = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);

  const { size } = useThree();
  const resolution = useMemo(() => new THREE.Vector2(size.width, size.height), [size.width, size.height]);

  const [dragged, setDragged] = useState(false);
  const [hovered, setHovered] = useState(false);

  const frontTexture = useMemo(() => createFrontBadgeTexture(), []);
  const backTexture = useMemo(() => createBackBadgeTexture(), []);
  const strapTexture = useMemo(() => createStrapTexture(), []);

  const cardBodyGeometry = useMemo(() => {
    const w = 1.6;
    const h = 2.25;
    const r = 0.12;
    const x0 = -w / 2;
    const y0 = -h / 2;
    const shape = new THREE.Shape();
    shape.moveTo(x0 + r, y0);
    shape.lineTo(x0 + w - r, y0);
    shape.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r);
    shape.lineTo(x0 + w, y0 + h - r);
    shape.quadraticCurveTo(x0 + w, y0 + h, x0 + w - r, y0 + h);
    shape.lineTo(x0 + r, y0 + h);
    shape.quadraticCurveTo(x0, y0 + h, x0, y0 + h - r);
    shape.lineTo(x0, y0 + r);
    shape.quadraticCurveTo(x0, y0, x0 + r, y0);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.045,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 3,
    });
    geo.translate(0, 0, -0.0225);
    return geo;
  }, []);

  const curve = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
    ]);
    c.curveType = 'chordal';
    return c;
  }, []);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.45, 0]]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab';
      return () => {
        document.body.style.cursor = 'auto';
      };
    }
    return undefined;
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    if (!fixed.current || !j1.current || !j2.current || !j3.current || !card.current || !band.current) {
      return;
    }

    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
      card.current.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z,
      });
    }

    [j1, j2].forEach((ref) => {
      if (!ref.current.lerped) {
        ref.current.lerped = new THREE.Vector3().copy(ref.current.translation());
      }
      const dist = Math.max(0.1, Math.min(1, ref.current.lerped.distanceTo(ref.current.translation())));
      ref.current.lerped.lerp(
        ref.current.translation(),
        Math.min(1, delta * (minSpeed + dist * (maxSpeed - minSpeed)))
      );
    });

    curve.points[0].copy(j3.current.translation());
    curve.points[1].copy(j2.current.lerped);
    curve.points[2].copy(j1.current.lerped);
    curve.points[3].copy(fixed.current.translation());
    band.current.geometry.setPoints(curve.getPoints(32));

    ang.copy(card.current.angvel());
    rot.copy(card.current.rotation());
    card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z }, true);
  });

  const segmentProps = {
    type: 'dynamic',
    canSleep: true,
    colliders: false,
    angularDamping: 4,
    linearDamping: 4,
  };

  return (
    <>
      <group position={[0, 4.35, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.0, 0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>

        <RigidBody
          position={[2.0, 0, 0]}
          ref={card}
          {...segmentProps}
          type={dragged ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider args={[0.8, 1.125, 0.03]} />
          <group
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onPointerUp={(e) => {
              e.target.releasePointerCapture?.(e.pointerId);
              setDragged(false);
            }}
            onPointerDown={(e) => {
              e.stopPropagation();
              e.target.setPointerCapture?.(e.pointerId);
              setDragged(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current.translation())));
            }}
          >
            {/* Card Body */}
            <mesh geometry={cardBodyGeometry}>
              <meshPhysicalMaterial
                color="#0b1530"
                clearcoat={1}
                clearcoatRoughness={0.16}
                roughness={0.32}
                metalness={0.25}
              />
            </mesh>

            {/* Glossy Front Face */}
            <mesh position={[0, 0, 0.037]}>
              <planeGeometry args={[1.54, 2.18]} />
              <meshPhysicalMaterial
                map={frontTexture}
                clearcoat={1}
                clearcoatRoughness={0.14}
                roughness={0.28}
                metalness={0.08}
              />
            </mesh>

            {/* Glossy Back Face */}
            <mesh position={[0, 0, -0.037]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[1.54, 2.18]} />
              <meshPhysicalMaterial
                map={backTexture}
                clearcoat={1}
                clearcoatRoughness={0.14}
                roughness={0.28}
                metalness={0.08}
              />
            </mesh>

            {/* Metallic Clamp & D-Ring */}
            <mesh position={[0, 1.17, 0]}>
              <boxGeometry args={[0.36, 0.22, 0.09]} />
              <meshStandardMaterial color="#dbe4f0" metalness={0.88} roughness={0.2} />
            </mesh>
            <mesh position={[0, 1.36, 0]}>
              <torusGeometry args={[0.13, 0.028, 14, 28]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.18} />
            </mesh>
          </group>
        </RigidBody>
      </group>

      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          color="white"
          depthTest={false}
          resolution={resolution}
          useMap={1}
          map={strapTexture}
          repeat={new THREE.Vector2(-3, 1)}
          lineWidth={0.85}
        />
      </mesh>
    </>
  );
}

function CssFallbackLanyard() {
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return undefined;

    let dragging = false;
    let angle = 0.55;
    let vel = 0;
    let spin = 0;
    let lastX = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const onDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      el.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e) => {
      if (!dragging) return;
      const rect = el.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      angle = Math.max(-0.85, Math.min(0.85, (e.clientX - center) / 240));
      vel = 0;
      spin = Math.max(-0.6, Math.min(0.6, spin + (e.clientX - lastX) * 0.004));
      lastX = e.clientX;
    };
    const onUp = () => {
      dragging = false;
    };

    const loop = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.033);
      lastTime = now;
      if (!dragging) {
        vel += (-24 * Math.sin(angle) - 1.5 * vel) * dt;
        angle += vel * dt;
        spin *= 0.96;
      }
      el.style.transform = `rotateZ(${(angle * 57.3).toFixed(2)}deg) rotateY(${(spin * 42).toFixed(2)}deg)`;
      rafId = requestAnimationFrame(loop);
    };

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
    };
  }, []);

  return (
    <div className="lanyard-fallback">
      <div className="fb-strap" aria-hidden="true" />
      <div className="fb-card" ref={cardRef}>
        <div className="fb-clip" aria-hidden="true" />
        <div className="fb-role">{PROFILE.roleBadge}</div>
        <img src={assetUrl('/images/ID2.png')} alt="Sokun En ID portrait" width="400" height="480" />
        <div className="fb-meta">
          <span className="fb-major">{PROFILE.department}</span>
          <strong className="fb-name">{PROFILE.name.toUpperCase()}</strong>
          <span className="fb-loc">{PROFILE.locationUpper}</span>
        </div>
      </div>
    </div>
  );
}

class LanyardErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <CssFallbackLanyard />;
    }
    return this.props.children;
  }
}

export default function Lanyard() {
  return (
    <div className="lanyard-stage" id="lanyardStage">
      <img
        src={assetUrl('/images/ID2.png')}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="sr-preload-img"
      />
      <LanyardErrorBoundary>
        <div className="lanyard-canvas-wrap">
          <Canvas
            camera={{ position: [0, 0, 8.8], fov: 25 }}
            dpr={[1, 2]}
            gl={{ alpha: true, antialias: true }}
          >
            <ambientLight intensity={Math.PI * 0.55} />
            <directionalLight position={[3, 5, 6]} intensity={1.2} color="#bfdbfe" />
            <pointLight position={[-4, -1, 4]} intensity={1.5} color="#2563eb" />
            <Suspense fallback={null}>
              <Physics interpolate gravity={[0, -40, 0]} timeStep={1 / 60}>
                <Band />
              </Physics>
              <Environment resolution={256} frames={1} blur={0.75}>
                <Lightformer
                  intensity={2}
                  color="white"
                  position={[0, -1, 5]}
                  rotation={[0, 0, Math.PI / 3]}
                  scale={[100, 0.1, 1]}
                />
                <Lightformer
                  intensity={3}
                  color="#93c5fd"
                  position={[-1, -1, 1]}
                  rotation={[0, 0, Math.PI / 3]}
                  scale={[100, 0.1, 1]}
                />
                <Lightformer
                  intensity={4}
                  color="white"
                  position={[1, 1, 1]}
                  rotation={[0, 0, Math.PI / 3]}
                  scale={[100, 0.1, 1]}
                />
              </Environment>
            </Suspense>
          </Canvas>
        </div>
      </LanyardErrorBoundary>
      <span className="lanyard-hint">Grab &amp; drag 3D physics ID badge</span>
    </div>
  );
}
