import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Instance,
  Instances,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import {
  createMarbleTextures,
  createPvcCeilingTextures,
  createWoodTextures,
} from "@/lib/three/textures";
import {
  SHOWROOM_PRESETS,
  type LedKelvin,
  type ShowroomPreset,
  type ShowroomPresetId,
  type ShowroomZoneId,
} from "@/lib/three/presets";

const ZONE_VIEWS: Record<
  ShowroomZoneId,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  all: { pos: [3.6, 2.05, 4.35], target: [0.0, 0.12, 0.0] },
  techos: { pos: [2.5, 0.85, 3.3], target: [0.0, 1.05, -0.35] },
  paredes: { pos: [0.55, 0.28, 3.65], target: [0.05, 0.15, -0.95] },
  led: { pos: [2.15, 0.72, 3.15], target: [0.0, 0.82, -0.55] },
  pisos: { pos: [2.75, 1.7, 3.1], target: [0.0, -0.82, 0.25] },
};

const SLAT_COUNT = 16;
const SLAT_X_POSITIONS = Array.from({ length: SLAT_COUNT }, (_, i) => {
  const start = 0.22;
  const end = 1.88;
  return start + (i / (SLAT_COUNT - 1)) * (end - start);
});

interface SceneProps {
  activeZone: ShowroomZoneId;
  preset: ShowroomPreset;
  ledKelvin: LedKelvin;
  reduceMotion: boolean;
  onSelectZone?: (zone: ShowroomZoneId) => void;
}

function ShowroomDiorama({
  activeZone,
  preset,
  ledKelvin,
  reduceMotion,
  interactiveTouch,
  onSelectZone,
}: SceneProps & { interactiveTouch: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const userDragging = useRef(false);
  const isTransitioning = useRef(false);
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const { camera } = useThree();

  useEffect(() => {
    isTransitioning.current = true;
  }, [activeZone]);

  // Texturas PBR procedurales con limpieza automática en unmount o cambio de acabado
  const textures = useMemo(() => {
    const ceiling = createPvcCeilingTextures({
      variant: preset.ceiling,
      planks: 6,
    });
    const wpc = createWoodTextures({
      tone: preset.wpc,
      planks: 0,
      repeatX: 1,
      repeatY: 2,
      seed: 211,
    });
    const marble = createMarbleTextures({
      tone: preset.marble,
      seed: preset.marble === "nero" ? 709 : 303,
    });
    const floor = createWoodTextures({
      tone: preset.floor,
      planks: 5,
      repeatX: 2,
      repeatY: 2,
      seed: 519,
    });
    return { ceiling, wpc, marble, floor };
  }, [preset]);

  useEffect(() => {
    return () => {
      textures.ceiling.dispose();
      textures.wpc.dispose();
      textures.marble.dispose();
      textures.floor.dispose();
    };
  }, [textures]);

  const isWarm = ledKelvin === "3000K";
  const ledColor = isWarm ? "#FFD6A0" : "#E8F3FF";
  const ledEmissive = isWarm ? "#FFC878" : "#F2F8FF";
  const accentStripColor = isWarm ? "#E86A17" : "#7EC4FF";

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);

    // Transición suave SOLO al elegir una zona; respeta el ángulo que el usuario rote manualmente
    if (isTransitioning.current && !userDragging.current) {
      const view = ZONE_VIEWS[activeZone];
      desiredPos.set(view.pos[0], view.pos[1], view.pos[2]);
      desiredTarget.set(view.target[0], view.target[1], view.target[2]);

      const lerpAlpha = reduceMotion ? 0.35 : 1 - Math.exp(-safeDelta * 4.8);
      camera.position.lerp(desiredPos, lerpAlpha);

      if (controlsRef.current) {
        controlsRef.current.target.lerp(desiredTarget, lerpAlpha);
        controlsRef.current.update();
      }

      if (camera.position.distanceTo(desiredPos) < 0.02) {
        isTransitioning.current = false;
      }
    }

    // Respiración arquitectónica muy sutil sobre el módulo completo
    if (rootRef.current && !reduceMotion) {
      const t = state.clock.elapsedTime;
      rootRef.current.position.y = Math.sin(t * 0.9) * 0.025;
    }
  });

  const isFocused = (zone: Exclude<ShowroomZoneId, "all">) =>
    activeZone === "all" || activeZone === zone;

  return (
    <>
      <color attach="background" args={["#0C0E12"]} />

      {/* Iluminación de estudio arquitectónico sin descargas HDR externas */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color={ledColor}
          position={[0, 5, 2]}
          rotation={[Math.PI / 2.2, 0, 0]}
          scale={[8, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#FFFFFF"
          position={[-5, 2, 3]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[5, 4, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.3}
          color="#E86A17"
          position={[5, 1.5, 2]}
          rotation={[0, -Math.PI / 2.5, 0]}
          scale={3.5}
        />
      </Environment>

      <ambientLight intensity={0.35} color={isWarm ? "#FFF4E4" : "#EDF5FF"} />

      <directionalLight
        position={[4.5, 6.2, 5.2]}
        intensity={1.75}
        color="#FFF9F2"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={18}
        shadow-camera-left={-3.5}
        shadow-camera-right={3.5}
        shadow-camera-top={3.5}
        shadow-camera-bottom={-3.5}
        shadow-bias={-0.0004}
      />

      {/* Luces LED reales dentro del módulo */}
      <pointLight
        position={[-0.75, 1.05, -0.25]}
        intensity={isFocused("led") ? 3.4 : 2.1}
        distance={6}
        decay={2}
        color={ledColor}
      />
      <pointLight
        position={[0.85, 1.05, -0.25]}
        intensity={isFocused("led") ? 3.4 : 2.1}
        distance={6}
        decay={2}
        color={ledColor}
      />
      <pointLight
        position={[0.14, 0.15, -0.75]}
        intensity={isFocused("led") ? 2.1 : 1.1}
        distance={3.2}
        decay={2}
        color={accentStripColor}
      />

      <group ref={rootRef} position={[0, 0, 0]}>
        {/* ESTRUCTURA BASE (corte arquitectónico oscuro) */}
        <mesh position={[0, -1.19, 0]} receiveShadow>
          <boxGeometry args={[4.26, 0.14, 2.76]} />
          <meshStandardMaterial
            color="#15181E"
            roughness={0.78}
            metalness={0.18}
          />
        </mesh>
        <mesh position={[0, 0.14, -1.32]} receiveShadow>
          <boxGeometry args={[4.26, 2.66, 0.14]} />
          <meshStandardMaterial
            color="#15181E"
            roughness={0.78}
            metalness={0.18}
          />
        </mesh>
        {/* Muro lateral izquierdo de corte */}
        <mesh position={[-2.06, 0.14, -0.02]} receiveShadow>
          <boxGeometry args={[0.14, 2.66, 2.72]} />
          <meshStandardMaterial
            color="#1A1E26"
            roughness={0.72}
            metalness={0.12}
          />
        </mesh>

        {/* ================= ZONA: PISOS SPC CLIC 4MM ================= */}
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectZone?.("pisos");
          }}
        >
          <mesh position={[0.04, -1.09, 0.04]} receiveShadow>
            <boxGeometry args={[4.02, 0.06, 2.52]} />
            <meshStandardMaterial
              map={textures.floor.map}
              bumpMap={textures.floor.bumpMap}
              bumpScale={0.012}
              roughness={0.4}
              metalness={0.04}
              envMapIntensity={0.85}
            />
          </mesh>
          {/* Zócalo perimetral carbon */}
          <mesh position={[0.04, -0.99, -1.19]} castShadow receiveShadow>
            <boxGeometry args={[4.0, 0.14, 0.05]} />
            <meshStandardMaterial
              color="#14161A"
              roughness={0.5}
              metalness={0.2}
            />
          </mesh>
          <mesh position={[-1.96, -0.99, 0.04]} castShadow receiveShadow>
            <boxGeometry args={[0.05, 0.14, 2.5]} />
            <meshStandardMaterial
              color="#14161A"
              roughness={0.5}
              metalness={0.2}
            />
          </mesh>
        </group>

        {/* ================= ZONA: PAREDES MÁRMOL UV + WPC FLUTED ================= */}
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectZone?.("paredes");
          }}
        >
          {/* Lámina PVC Mármol UV 1.22 × 2.44 m (alto brillo clearcoat) */}
          <mesh position={[-0.95, 0.12, -1.19]} castShadow receiveShadow>
            <boxGeometry args={[2.02, 2.18, 0.045]} />
            <meshPhysicalMaterial
              map={textures.marble.map}
              bumpMap={textures.marble.bumpMap}
              bumpScale={0.004}
              roughness={0.14}
              metalness={0.02}
              clearcoat={1}
              clearcoatRoughness={0.06}
              reflectivity={0.95}
              envMapIntensity={1.45}
            />
          </mesh>

          {/* Perfilería T en aluminio anodizado */}
          <mesh position={[0.09, 0.12, -1.165]} castShadow>
            <boxGeometry args={[0.045, 2.18, 0.05]} />
            <meshStandardMaterial
              color={preset.trimColor}
              metalness={0.88}
              roughness={0.22}
            />
          </mesh>

          {/* Fondo acústico oscuro detrás de listones WPC */}
          <mesh position={[1.06, 0.12, -1.21]} receiveShadow>
            <boxGeometry args={[1.84, 2.18, 0.035]} />
            <meshStandardMaterial color="#18120E" roughness={0.92} />
          </mesh>

          {/* Listones WPC Fluted 3D reales en 1 solo draw call (InstancedMesh) */}
          <Instances limit={SLAT_COUNT} castShadow receiveShadow>
            <boxGeometry args={[0.068, 2.18, 0.072]} />
            <meshStandardMaterial
              map={textures.wpc.map}
              bumpMap={textures.wpc.bumpMap}
              bumpScale={0.015}
              roughness={0.58}
              metalness={0.04}
              envMapIntensity={0.65}
            />
            {SLAT_X_POSITIONS.map((xPos, idx) => (
              <Instance key={idx} position={[xPos, 0.12, -1.16]} />
            ))}
          </Instances>

          {/* Consola arquitectónica flotante minimalista para escala espacial */}
          <mesh position={[-0.1, -0.58, -0.96]} castShadow receiveShadow>
            <boxGeometry args={[2.55, 0.18, 0.42]} />
            <meshStandardMaterial
              color="#1A1D24"
              roughness={0.45}
              metalness={0.18}
            />
          </mesh>
          <mesh position={[-0.1, -0.485, -0.96]}>
            <boxGeometry args={[2.55, 0.016, 0.42]} />
            <meshStandardMaterial
              color={preset.trimColor}
              metalness={0.85}
              roughness={0.25}
            />
          </mesh>
        </group>

        {/* ================= ZONA: TECHOS EN PVC 8MM + CORNISA ================= */}
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectZone?.("techos");
          }}
        >
          {/* Estructura superior de soporte */}
          <mesh position={[0, 1.38, -0.02]}>
            <boxGeometry args={[4.26, 0.12, 2.72]} />
            <meshStandardMaterial
              color="#15181E"
              roughness={0.8}
              metalness={0.18}
            />
          </mesh>
          {/* Plafón machihembrado en PVC */}
          <mesh position={[0.04, 1.28, 0.04]} receiveShadow>
            <boxGeometry args={[4.02, 0.07, 2.52]} />
            <meshStandardMaterial
              map={textures.ceiling.map}
              bumpMap={textures.ceiling.bumpMap}
              bumpScale={0.01}
              roughness={preset.ceiling === "blanco" ? 0.34 : 0.48}
              metalness={0.03}
            />
          </mesh>
          {/* Cornisa perimetral PVC */}
          <mesh position={[0.04, 1.22, -1.17]}>
            <boxGeometry args={[4.02, 0.09, 0.09]} />
            <meshStandardMaterial
              color={preset.ceiling === "blanco" ? "#F1F0EC" : "#5D3518"}
              roughness={0.42}
            />
          </mesh>
          <mesh position={[-1.94, 1.22, 0.04]}>
            <boxGeometry args={[0.09, 0.09, 2.52]} />
            <meshStandardMaterial
              color={preset.ceiling === "blanco" ? "#F1F0EC" : "#5D3518"}
              roughness={0.42}
            />
          </mesh>
        </group>

        {/* ================= ZONA: ILUMINACIÓN LED INTEGRADA ================= */}
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectZone?.("led");
          }}
        >
          {/* Panel LED redondo incrustado izquierdo */}
          <group position={[-0.78, 1.235, 0.05]}>
            <mesh>
              <cylinderGeometry args={[0.25, 0.25, 0.022, 32]} />
              <meshStandardMaterial
                color="#ECECE9"
                roughness={0.3}
                metalness={0.2}
              />
            </mesh>
            <mesh position={[0, -0.008, 0]}>
              <cylinderGeometry args={[0.2, 0.2, 0.012, 32]} />
              <meshStandardMaterial
                color={ledEmissive}
                emissive={ledEmissive}
                emissiveIntensity={2.1}
                toneMapped={false}
              />
            </mesh>
          </group>

          {/* Panel LED redondo incrustado derecho */}
          <group position={[0.88, 1.235, 0.05]}>
            <mesh>
              <cylinderGeometry args={[0.25, 0.25, 0.022, 32]} />
              <meshStandardMaterial
                color="#ECECE9"
                roughness={0.3}
                metalness={0.2}
              />
            </mesh>
            <mesh position={[0, -0.008, 0]}>
              <cylinderGeometry args={[0.2, 0.2, 0.012, 32]} />
              <meshStandardMaterial
                color={ledEmissive}
                emissive={ledEmissive}
                emissiveIntensity={2.1}
                toneMapped={false}
              />
            </mesh>
          </group>

          {/* Perfil lineal LED vertical entre Mármol UV y WPC */}
          <mesh position={[0.145, 0.12, -1.14]}>
            <boxGeometry args={[0.028, 2.16, 0.032]} />
            <meshStandardMaterial
              color={accentStripColor}
              emissive={accentStripColor}
              emissiveIntensity={2.4}
              toneMapped={false}
            />
          </mesh>

          {/* Foseado LED superior horizontal */}
          <mesh position={[0.04, 1.185, -1.11]}>
            <boxGeometry args={[3.9, 0.022, 0.025]} />
            <meshStandardMaterial
              color={ledEmissive}
              emissive={ledEmissive}
              emissiveIntensity={1.9}
              toneMapped={false}
            />
          </mesh>
        </group>
      </group>

      <ContactShadows
        position={[0, -1.32, 0]}
        opacity={0.55}
        scale={9}
        blur={2.4}
        far={4}
        frames={1}
      />

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enabled={interactiveTouch}
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.55}
        minAzimuthAngle={-Math.PI / 5.5}
        maxAzimuthAngle={Math.PI / 2.8}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.92}
        onStart={() => {
          userDragging.current = true;
          isTransitioning.current = false;
        }}
        onEnd={() => {
          userDragging.current = false;
        }}
      />
    </>
  );
}

export interface HeroShowroom3DProps {
  activeZone: ShowroomZoneId;
  presetId: ShowroomPresetId;
  ledKelvin: LedKelvin;
  reduceMotion: boolean;
  interactiveTouch?: boolean;
  onSelectZone?: (zone: ShowroomZoneId) => void;
}

export default function HeroShowroom3D({
  activeZone,
  presetId,
  ledKelvin,
  reduceMotion,
  interactiveTouch = true,
  onSelectZone,
}: HeroShowroom3DProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(
    () => typeof document === "undefined" || document.visibilityState === "visible",
  );

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const preset = SHOWROOM_PRESETS[presetId];
  const shouldAnimate = inView && tabVisible;

  return (
    <div
      ref={wrapperRef}
      className={
        interactiveTouch
          ? "h-full w-full cursor-grab active:cursor-grabbing"
          : "h-full w-full touch-pan-y"
      }
      style={interactiveTouch ? undefined : { touchAction: "pan-y" }}
      aria-label="Showroom 3D interactivo de materiales PVC JC CASTOR. Arrastra para rotar el ángulo."
      role="img"
    >
      <Canvas
        shadows="percentage"
        dpr={[1, 1.5]}
        frameloop={reduceMotion ? "demand" : shouldAnimate ? "always" : "never"}
        camera={{ position: [3.6, 2.05, 4.35], fov: 36, near: 0.1, far: 40 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: false,
        }}
      >
        <ShowroomDiorama
          activeZone={activeZone}
          preset={preset}
          ledKelvin={ledKelvin}
          reduceMotion={reduceMotion}
          interactiveTouch={interactiveTouch}
          onSelectZone={onSelectZone}
        />
      </Canvas>
    </div>
  );
}
