import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Instance,
  Instances,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import {
  createMarbleTextures,
  createPvcCeilingTextures,
  createWoodTextures,
  type WoodTone,
} from "@/lib/three/textures";
import type { Variant } from "@/types/domain";

export interface ProductSample3DProps {
  categorySlug: string;
  productSlug: string;
  variant: Variant | null;
  reduceMotion: boolean;
}

const SLAT_COUNT = 9;
const SLAT_X = Array.from(
  { length: SLAT_COUNT },
  (_, i) => -1.04 + (i / (SLAT_COUNT - 1)) * 2.08,
);

const CELL_COUNT = 12;
const CELL_X = Array.from(
  { length: CELL_COUNT },
  (_, i) => -1.1 + (i / (CELL_COUNT - 1)) * 2.2,
);

function detectWoodTone(variant: Variant | null): WoodTone {
  const hay = `${variant?.finish ?? ""} ${variant?.color ?? ""}`.toLowerCase();
  if (hay.includes("teca")) return "teca";
  if (hay.includes("roble")) return "roble";
  if (hay.includes("ceniza") || hay.includes("gris")) return "ceniza";
  return "nogal";
}

function SampleMesh({
  categorySlug,
  productSlug,
  variant,
  reduceMotion,
}: ProductSample3DProps) {
  const holderRef = useRef<THREE.Group>(null);
  const finishText = `${variant?.finish ?? ""} ${variant?.color ?? ""} ${variant?.format ?? ""}`.toLowerCase();
  const isGlossy = finishText.includes("brillante") || finishText.includes("uv");
  const isDarkMarble = finishText.includes("negro") || productSlug.includes("animales");
  const isWarmLed =
    finishText.includes("3000") ||
    finishText.includes("cálido") ||
    finishText.includes("pastel");
  const isSquareLed = finishText.includes("cuadrada");
  const isLargeLed = finishText.includes("24w");
  const isCharcoalWpc = finishText.includes("carbón") || finishText.includes("gris");
  const isWhiteCeiling =
    finishText.includes("blanco") ||
    finishText.includes("estándar") ||
    (!finishText.includes("nogal") && !finishText.includes("roble"));
  const woodTone = detectWoodTone(variant);

  const sampleKind = useMemo(() => {
    if (productSlug.includes("estructura-metalica") || productSlug.includes("perfileria")) {
      return "profile" as const;
    }
    if (productSlug.includes("rollos-decorativos")) return "roll" as const;
    if (productSlug.includes("pegante")) return "adhesive" as const;
    if (categorySlug === "techos-pvc") return "ceiling" as const;
    if (categorySlug === "pisos") {
      return productSlug.includes("remates") ? ("profile" as const) : ("spc" as const);
    }
    if (categorySlug === "iluminacion") return "led" as const;
    if (categorySlug === "accesorios-perfiles") return "profile" as const;
    if (productSlug.includes("marmol") || productSlug.includes("uv") || finishText.includes("mármol")) {
      return "marble" as const;
    }
    return "wpc" as const;
  }, [categorySlug, productSlug, finishText]);

  const textures = useMemo(() => {
    if (sampleKind === "ceiling") {
      if (isWhiteCeiling) {
        return createPvcCeilingTextures({ variant: "blanco", planks: 3 });
      }
      return createWoodTextures({ tone: woodTone, planks: 3, seed: 417 });
    }
    if (sampleKind === "marble") {
      return createMarbleTextures({
        tone: isDarkMarble ? "nero" : "calacatta",
        seed: isDarkMarble ? 709 : 303,
      });
    }
    if (sampleKind === "spc") {
      return createWoodTextures({
        tone: woodTone === "ceniza" ? "ceniza" : "roble",
        planks: 3,
        seed: 541,
      });
    }
    if (sampleKind === "wpc") {
      return createWoodTextures({
        tone: isCharcoalWpc ? "ceniza" : woodTone,
        planks: 0,
        seed: 223,
      });
    }
    return null;
  }, [sampleKind, isWhiteCeiling, isDarkMarble, woodTone, isCharcoalWpc]);

  useEffect(() => {
    return () => {
      textures?.dispose();
    };
  }, [textures]);

  useFrame((state) => {
    if (holderRef.current && !reduceMotion) {
      holderRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 1.3) * 0.035;
    }
  });

  const ledGlow = isWarmLed ? "#FFD699" : "#EEF6FF";
  const ledLight = isWarmLed ? "#FFCA80" : "#DCEBFF";

  return (
    <>
      <color attach="background" args={["#101318"]} />

      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#FFF8EE"
          position={[0, 5, 3]}
          rotation={[Math.PI / 2.2, 0, 0]}
          scale={[6, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#DCEBFF"
          position={[-4, 2, 2]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[4, 4, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.5}
          color="#E86A17"
          position={[4, 0.5, 2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={3}
        />
      </Environment>

      <ambientLight intensity={0.45} />
      <directionalLight
        position={[3.8, 5.5, 4.5]}
        intensity={1.85}
        color="#FFF9F2"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      <group ref={holderRef}>
        {/* ============ MUESTRA: PANEL TECHO PVC 8MM ============ */}
        {sampleKind === "ceiling" && textures && (
          <group rotation={[0.22, -0.45, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[2.55, 0.22, 1.9]} />
              <meshPhysicalMaterial
                map={textures.map}
                bumpMap={textures.bumpMap}
                bumpScale={0.01}
                roughness={isGlossy ? 0.14 : isWhiteCeiling ? 0.36 : 0.46}
                clearcoat={isGlossy ? 0.95 : 0.12}
                clearcoatRoughness={0.08}
              />
            </mesh>
            {/* Alvéolos internos visibles en el corte */}
            <Instances limit={CELL_COUNT}>
              <boxGeometry args={[0.13, 0.12, 0.04]} />
              <meshStandardMaterial color="#1A1E25" roughness={0.85} />
              {CELL_X.map((cx, i) => (
                <Instance key={i} position={[cx, 0, 0.945]} />
              ))}
            </Instances>
            {/* Lengüeta machihembrada lateral */}
            <mesh position={[1.33, -0.02, 0]}>
              <boxGeometry args={[0.12, 0.08, 1.88]} />
              <meshStandardMaterial
                color={isWhiteCeiling ? "#E5E4DF" : "#6D4120"}
                roughness={0.45}
              />
            </mesh>
          </group>
        )}

        {/* ============ MUESTRA: PANEL WPC FLUTED ============ */}
        {sampleKind === "wpc" && textures && (
          <group rotation={[0.08, -0.35, 0]}>
            <mesh position={[0, 0, -0.06]} receiveShadow>
              <boxGeometry args={[2.35, 2.05, 0.08]} />
              <meshStandardMaterial
                color={isCharcoalWpc ? "#22252B" : "#1D130C"}
                roughness={0.9}
              />
            </mesh>
            <Instances limit={SLAT_COUNT} castShadow receiveShadow>
              <boxGeometry args={[0.15, 2.05, 0.18]} />
              <meshStandardMaterial
                color={isCharcoalWpc ? "#484C54" : "#FFFFFF"}
                map={textures.map}
                bumpMap={textures.bumpMap}
                bumpScale={0.018}
                roughness={0.55}
              />
              {SLAT_X.map((xPos, i) => (
                <Instance key={i} position={[xPos, 0, 0.05]} />
              ))}
            </Instances>
          </group>
        )}

        {/* ============ MUESTRA: LÁMINA MÁRMOL UV ALTO BRILLO ============ */}
        {sampleKind === "marble" && textures && (
          <group rotation={[0.06, -0.32, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[2.1, 2.15, 0.09]} />
              <meshPhysicalMaterial
                map={textures.map}
                bumpMap={textures.bumpMap}
                bumpScale={0.004}
                roughness={0.11}
                metalness={0.02}
                clearcoat={1}
                clearcoatRoughness={0.04}
                reflectivity={0.98}
                envMapIntensity={1.65}
              />
            </mesh>
            {/* Remate metálico perimetral sutil */}
            <mesh position={[1.07, 0, 0]}>
              <boxGeometry args={[0.05, 2.17, 0.11]} />
              <meshStandardMaterial
                color="#C68A38"
                metalness={0.9}
                roughness={0.2}
              />
            </mesh>
          </group>
        )}

        {/* ============ MUESTRA: PISO SPC CLIC 4MM + EVA ============ */}
        {sampleKind === "spc" && textures && (
          <group rotation={[0.26, -0.48, 0]}>
            <group position={[-0.14, -0.06, 0.1]}>
              <mesh position={[0, 0.075, 0]} castShadow receiveShadow>
                <boxGeometry args={[2.45, 0.06, 1.55]} />
                <meshStandardMaterial
                  map={textures.map}
                  bumpMap={textures.bumpMap}
                  bumpScale={0.014}
                  roughness={0.38}
                />
              </mesh>
              <mesh position={[0, 0.01, 0]}>
                <boxGeometry args={[2.45, 0.07, 1.55]} />
                <meshStandardMaterial color="#CACBCE" roughness={0.7} />
              </mesh>
              <mesh position={[0, -0.055, 0]}>
                <boxGeometry args={[2.41, 0.06, 1.51]} />
                <meshStandardMaterial color="#181B22" roughness={0.94} />
              </mesh>
            </group>

            <group position={[0.24, 0.25, -0.14]} rotation={[0, 0.1, -0.06]}>
              <mesh position={[0, 0.075, 0]} castShadow receiveShadow>
                <boxGeometry args={[2.15, 0.06, 1.05]} />
                <meshStandardMaterial
                  map={textures.map}
                  bumpMap={textures.bumpMap}
                  bumpScale={0.014}
                  roughness={0.36}
                />
              </mesh>
              <mesh position={[0, 0.01, 0]}>
                <boxGeometry args={[2.15, 0.07, 1.05]} />
                <meshStandardMaterial color="#CFD0D3" roughness={0.7} />
              </mesh>
              <mesh position={[-1.11, 0, 0]}>
                <boxGeometry args={[0.1, 0.045, 1.03]} />
                <meshStandardMaterial color="#E86A17" roughness={0.4} />
              </mesh>
              <mesh position={[0, -0.055, 0]}>
                <boxGeometry args={[2.11, 0.055, 1.01]} />
                <meshStandardMaterial color="#181B22" roughness={0.94} />
              </mesh>
            </group>
          </group>
        )}

        {/* ============ MUESTRA: PANEL LED INCRUSTAR (REDONDA O CUADRADA) ============ */}
        {sampleKind === "led" && (
          <group
            rotation={[0.42, -0.35, 0]}
            scale={isLargeLed ? 1.12 : 0.96}
          >
            {isSquareLed ? (
              <>
                <mesh castShadow>
                  <boxGeometry args={[2.1, 0.12, 2.1]} />
                  <meshStandardMaterial
                    color="#F2F2EE"
                    roughness={0.28}
                    metalness={0.22}
                  />
                </mesh>
                <mesh position={[0, -0.03, 0]}>
                  <boxGeometry args={[1.82, 0.08, 1.82]} />
                  <meshStandardMaterial
                    color={ledGlow}
                    emissive={ledGlow}
                    emissiveIntensity={2.1}
                    toneMapped={false}
                  />
                </mesh>
              </>
            ) : (
              <>
                <mesh castShadow>
                  <cylinderGeometry args={[1.18, 1.18, 0.12, 48]} />
                  <meshStandardMaterial
                    color="#F2F2EE"
                    roughness={0.28}
                    metalness={0.22}
                  />
                </mesh>
                <mesh position={[0, -0.03, 0]}>
                  <cylinderGeometry args={[1.0, 1.0, 0.08, 48]} />
                  <meshStandardMaterial
                    color={ledGlow}
                    emissive={ledGlow}
                    emissiveIntensity={2.1}
                    toneMapped={false}
                  />
                </mesh>
              </>
            )}
            <mesh position={[-1.12, 0.22, 0]} rotation={[0, 0, 0.35]}>
              <boxGeometry args={[0.07, 0.34, 0.15]} />
              <meshStandardMaterial color="#E86A17" roughness={0.35} />
            </mesh>
            <mesh position={[1.12, 0.22, 0]} rotation={[0, 0, -0.35]}>
              <boxGeometry args={[0.07, 0.34, 0.15]} />
              <meshStandardMaterial color="#E86A17" roughness={0.35} />
            </mesh>
            <mesh position={[1.25, 0.12, 0.65]} rotation={[0, -0.4, 0]}>
              <boxGeometry args={[0.64, 0.18, 0.34]} />
              <meshStandardMaterial color="#F5F5F2" roughness={0.42} />
            </mesh>
            <pointLight
              position={[0, -0.6, 0]}
              intensity={3.5}
              distance={5}
              color={ledLight}
            />
          </group>
        )}

        {/* ============ MUESTRA: ROLLOS DECORATIVOS 60×3M ============ */}
        {sampleKind === "roll" && (
          <group rotation={[0.22, -0.45, 0]}>
            <mesh position={[-0.45, 0.15, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.42, 0.42, 1.8, 36]} />
              <meshStandardMaterial
                color={variant?.colorHex ?? "#C8CFD8"}
                metalness={finishText.includes("metal") ? 0.72 : 0.12}
                roughness={finishText.includes("metal") ? 0.24 : 0.45}
              />
            </mesh>
            <mesh position={[0.45, -0.22, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.65, 0.04, 1.8]} />
              <meshStandardMaterial
                color={variant?.colorHex ?? "#C8CFD8"}
                metalness={finishText.includes("metal") ? 0.72 : 0.12}
                roughness={finishText.includes("metal") ? 0.24 : 0.45}
              />
            </mesh>
          </group>
        )}

        {/* ============ MUESTRA: PEGANTE SJ DE MONTAJE ============ */}
        {sampleKind === "adhesive" && (
          <group rotation={[0.25, -0.4, -0.2]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.34, 0.34, 1.85, 32]} />
              <meshStandardMaterial color="#F5F5F2" roughness={0.38} />
            </mesh>
            <mesh position={[0, 0.1, 0]}>
              <cylinderGeometry args={[0.348, 0.348, 0.75, 32]} />
              <meshStandardMaterial color="#E86A17" roughness={0.35} />
            </mesh>
            <mesh position={[0, 1.25, 0]} castShadow>
              <coneGeometry args={[0.16, 0.65, 24]} />
              <meshStandardMaterial color="#262A31" roughness={0.45} />
            </mesh>
          </group>
        )}

        {/* ============ MUESTRA: PERFILES Y CORNISAS ============ */}
        {sampleKind === "profile" && (
          <group rotation={[0.25, -0.5, 0]}>
            {productSlug.includes("alum") ? (
              <>
                {[
                  { z: -0.55, color: "#C68A38" },
                  { z: 0, color: "#1E2128" },
                  { z: 0.55, color: "#C8CFD8" },
                ].map((bar) => (
                  <group key={bar.color} position={[0, 0, bar.z]}>
                    <mesh castShadow>
                      <boxGeometry args={[2.6, 0.07, 0.22]} />
                      <meshStandardMaterial
                        color={bar.color}
                        metalness={0.88}
                        roughness={0.22}
                      />
                    </mesh>
                    <mesh position={[0, -0.1, 0]} castShadow>
                      <boxGeometry args={[2.6, 0.16, 0.06]} />
                      <meshStandardMaterial
                        color={bar.color}
                        metalness={0.88}
                        roughness={0.22}
                      />
                    </mesh>
                  </group>
                ))}
              </>
            ) : (
              <group>
                <mesh castShadow receiveShadow>
                  <boxGeometry args={[2.65, 0.34, 0.36]} />
                  <meshStandardMaterial
                    color={variant?.colorHex ?? "#F4F4F2"}
                    roughness={0.38}
                  />
                </mesh>
                <mesh position={[0, 0.18, -0.06]} castShadow>
                  <boxGeometry args={[2.65, 0.16, 0.22]} />
                  <meshStandardMaterial
                    color={variant?.colorHex ?? "#F4F4F2"}
                    roughness={0.38}
                  />
                </mesh>
              </group>
            )}
          </group>
        )}
      </group>

      <ContactShadows
        position={[0, -1.28, 0]}
        opacity={0.5}
        scale={6.5}
        blur={2.4}
        far={4}
        frames={1}
      />

      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.65}
        autoRotate={!reduceMotion}
        autoRotateSpeed={1.1}
      />
    </>
  );
}

export default function ProductSample3D(props: ProductSample3DProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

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

  return (
    <div
      ref={wrapperRef}
      className="h-full w-full cursor-grab active:cursor-grabbing"
      role="img"
      aria-label="Muestra 3D interactiva del material seleccionado. Arrastra para girar 360 grados."
    >
      <Canvas
        shadows="percentage"
        dpr={[1, 1.5]}
        frameloop={inView ? "always" : "never"}
        camera={{ position: [0.2, 0.65, 4.35], fov: 36, near: 0.1, far: 30 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: false,
        }}
      >
        <SampleMesh {...props} />
      </Canvas>
    </div>
  );
}
