import React, { useRef, useState, Suspense, Component, ErrorInfo } from 'react';
import { Canvas, useFrame, ThreeEvent } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowLeft, X, ChevronRight, Zap, Monitor } from 'lucide-react';
import * as THREE from 'three';

/* ─────────────────────────────────────────
   ERROR BOUNDARY — catches WebGL failures
───────────────────────────────────────── */
class CanvasErrorBoundary extends Component<{ children: React.ReactNode; fallback: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.warn('3D canvas error:', error.message); }
  render() { return this.state.hasError ? this.props.fallback : this.props.children; }
}

const COLOR = '#ff6b6b';

/* ─────────────────────────────────────────
   WebGL DETECTION
───────────────────────────────────────── */
function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/* ─────────────────────────────────────────
   DATA — body parts, facts, organ colours
───────────────────────────────────────── */
export type BodyPartId = 'brain' | 'heart' | 'lungs' | 'liver' | 'stomach' | 'kidneys' | 'spine' | 'muscles' | 'skeleton';

interface BodyPart {
  id: BodyPartId;
  name: string;
  color: string;
  position: [number, number, number];
  desc: string;
  facts: string[];
}

const PARTS: BodyPart[] = [
  {
    id: 'brain',
    name: 'Brain',
    color: '#ff9ff3',
    position: [0, 1.72, 0.05],
    desc: 'The brain is the command center of the nervous system. It receives signals, processes information, and sends instructions that control thought, memory, movement, and every bodily function.',
    facts: ['~86 billion neurons', 'Consumes 20% of body energy', '75% water', 'Processes info at 268 mph', '100 trillion synaptic connections'],
  },
  {
    id: 'heart',
    name: 'Heart',
    color: '#ff4757',
    position: [-0.15, 0.9, 0.22],
    desc: 'The heart is a muscular pump that circulates blood through the body. It beats 100,000 times per day, pushing blood through 60,000 miles of blood vessels.',
    facts: ['~100,000 beats/day', 'Pumps 5 L/min at rest', 'Size of your fist', '4 chambers', 'Generates own electrical signal'],
  },
  {
    id: 'lungs',
    name: 'Lungs',
    color: '#70a1ff',
    position: [0.3, 0.88, 0.12],
    desc: 'The lungs are the primary organs of the respiratory system. They facilitate gas exchange — taking in oxygen and expelling carbon dioxide with every breath.',
    facts: ['Surface area of a tennis court', '~2,400 km of airways', 'Right lung is larger', '20,000 breaths/day', 'Float on water'],
  },
  {
    id: 'liver',
    name: 'Liver',
    color: '#ffa502',
    position: [0.28, 0.45, 0.15],
    desc: 'The liver is the largest internal organ, performing over 500 vital functions including detoxification, protein synthesis, and producing biochemicals needed for digestion.',
    facts: ['500+ functions', 'Largest internal organ (1.5 kg)', 'Can regenerate itself', 'Produces bile', 'Filters 1.7 L blood/min'],
  },
  {
    id: 'stomach',
    name: 'Stomach',
    color: '#eccc68',
    position: [-0.15, 0.38, 0.2],
    desc: 'The stomach is a muscular organ that uses acid and enzymes to break down food. It can expand to hold up to 4 liters and uses peristalsis to churn food into a paste called chyme.',
    facts: ['Holds up to 4 L', 'pH 1.5–3.5 (very acidic)', 'Lining renews every 3 days', 'Peristalsis churns food', 'Can digest in 4–5 hours'],
  },
  {
    id: 'kidneys',
    name: 'Kidneys',
    color: '#ff6b81',
    position: [-0.3, 0.15, -0.12],
    desc: 'The kidneys are bean-shaped organs that filter blood, removing waste and excess fluids as urine. They also regulate blood pressure, electrolyte balance, and red blood cell production.',
    facts: ['Filter ~200 L blood/day', 'Each has ~1 million nephrons', 'Regulate blood pH', 'Produce erythropoietin', 'You can live with one'],
  },
  {
    id: 'spine',
    name: 'Spine',
    color: '#a29bfe',
    position: [0, 0.4, -0.2],
    desc: 'The spinal column is made of 33 vertebrae and protects the spinal cord — the body\'s main nerve highway. It provides structural support and enables movement.',
    facts: ['33 vertebrae', '31 spinal nerve pairs', 'Absorbs 10× body weight', 'Spinal cord = 45 cm long', '40–50% flexibility lost with age'],
  },
  {
    id: 'muscles',
    name: 'Muscles',
    color: '#fd9644',
    position: [0.62, 0.6, 0],
    desc: 'Skeletal muscles enable movement by contracting and relaxing. The body has over 600 muscles, ranging from the tiny stapedius in the ear to the large gluteus maximus.',
    facts: ['600+ muscles in the body', '40% of body weight', 'Gluteus maximus is largest', 'Stapedius is smallest (1 mm)', 'Can only pull, never push'],
  },
  {
    id: 'skeleton',
    name: 'Skeleton',
    color: '#f1f2f6',
    position: [0, -0.6, 0.1],
    desc: 'The skeletal system consists of 206 bones that support the body, protect organs, enable movement, store minerals, and produce blood cells in the bone marrow.',
    facts: ['206 bones (adults)', 'Born with ~270', '50% of bones in hands & feet', 'Bone is stronger than steel (per weight)', 'Renews completely every 10 years'],
  },
];

/* ─────────────────────────────────────────
   HUMAN BODY — built from primitives
───────────────────────────────────────── */
function HumanBody() {
  const bodyMat = new THREE.MeshStandardMaterial({ color: '#c8a882', roughness: 0.8, metalness: 0.1 });
  const boneMat = new THREE.MeshStandardMaterial({ color: '#e8e0d0', roughness: 0.6 });

  return (
    <group>
      {/* Head */}
      <mesh position={[0, 1.72, 0]} material={bodyMat}>
        <sphereGeometry args={[0.18, 32, 32]} />
      </mesh>
      {/* Neck */}
      <mesh position={[0, 1.5, 0]} material={bodyMat}>
        <cylinderGeometry args={[0.07, 0.08, 0.2, 16]} />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 0.9, 0]} material={bodyMat}>
        <capsuleGeometry args={[0.22, 0.7, 8, 16]} />
      </mesh>
      {/* Pelvis */}
      <mesh position={[0, 0.3, 0]} material={bodyMat}>
        <capsuleGeometry args={[0.19, 0.2, 8, 16]} />
      </mesh>

      {/* Left Upper Arm */}
      <mesh position={[-0.38, 1.0, 0]} rotation={[0, 0, 0.3]} material={bodyMat}>
        <capsuleGeometry args={[0.065, 0.32, 8, 12]} />
      </mesh>
      {/* Left Forearm */}
      <mesh position={[-0.5, 0.65, 0]} rotation={[0, 0, 0.15]} material={bodyMat}>
        <capsuleGeometry args={[0.055, 0.3, 8, 12]} />
      </mesh>
      {/* Left Hand */}
      <mesh position={[-0.55, 0.38, 0]} material={bodyMat}>
        <sphereGeometry args={[0.065, 16, 16]} />
      </mesh>

      {/* Right Upper Arm */}
      <mesh position={[0.38, 1.0, 0]} rotation={[0, 0, -0.3]} material={bodyMat}>
        <capsuleGeometry args={[0.065, 0.32, 8, 12]} />
      </mesh>
      {/* Right Forearm */}
      <mesh position={[0.5, 0.65, 0]} rotation={[0, 0, -0.15]} material={bodyMat}>
        <capsuleGeometry args={[0.055, 0.3, 8, 12]} />
      </mesh>
      {/* Right Hand */}
      <mesh position={[0.55, 0.38, 0]} material={bodyMat}>
        <sphereGeometry args={[0.065, 16, 16]} />
      </mesh>

      {/* Left Upper Leg */}
      <mesh position={[-0.14, -0.18, 0]} rotation={[0, 0, 0.05]} material={bodyMat}>
        <capsuleGeometry args={[0.1, 0.45, 8, 12]} />
      </mesh>
      {/* Left Lower Leg */}
      <mesh position={[-0.15, -0.68, 0]} material={bodyMat}>
        <capsuleGeometry args={[0.07, 0.42, 8, 12]} />
      </mesh>
      {/* Left Foot */}
      <mesh position={[-0.15, -0.96, 0.06]} material={bodyMat}>
        <capsuleGeometry args={[0.055, 0.12, 8, 12]} />
      </mesh>

      {/* Right Upper Leg */}
      <mesh position={[0.14, -0.18, 0]} rotation={[0, 0, -0.05]} material={bodyMat}>
        <capsuleGeometry args={[0.1, 0.45, 8, 12]} />
      </mesh>
      {/* Right Lower Leg */}
      <mesh position={[0.15, -0.68, 0]} material={bodyMat}>
        <capsuleGeometry args={[0.07, 0.42, 8, 12]} />
      </mesh>
      {/* Right Foot */}
      <mesh position={[0.15, -0.96, 0.06]} material={bodyMat}>
        <capsuleGeometry args={[0.055, 0.12, 8, 12]} />
      </mesh>
    </group>
  );
}

/* ─────────────────────────────────────────
   HOTSPOT — pulsing clickable orb
───────────────────────────────────────── */
function Hotspot({ part, active, onClick }: { part: BodyPart; active: boolean; onClick: () => void }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.scale.setScalar(1 + Math.sin(t * 3 + part.position[1]) * 0.12);
    }
    if (ringRef.current) {
      const s = 1 + ((t * 0.8) % 1) * 1.5;
      ringRef.current.scale.setScalar(s);
      const mat = ringRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.max(0, 1 - ((t * 0.8) % 1));
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onClick();
  };

  return (
    <group position={part.position}>
      {/* Pulsing ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[0.05, 0.008, 8, 32]} />
        <meshBasicMaterial color={part.color} transparent opacity={0.6} />
      </mesh>

      {/* Main orb */}
      <mesh ref={meshRef} onClick={handleClick}>
        <sphereGeometry args={[0.038, 16, 16]} />
        <meshStandardMaterial
          color={part.color}
          emissive={part.color}
          emissiveIntensity={active ? 1.5 : 0.7}
          roughness={0.1}
          metalness={0.3}
        />
      </mesh>

      {/* Label */}
      <Html
        position={[0.08, 0, 0]}
        style={{ pointerEvents: 'none' }}
        distanceFactor={3}
        occlude
      >
        <div style={{
          background: active ? part.color : 'rgba(0,0,0,0.7)',
          color: active ? '#050e1a' : part.color,
          padding: '2px 8px',
          borderRadius: '999px',
          fontSize: '10px',
          fontWeight: 'bold',
          whiteSpace: 'nowrap',
          border: `1px solid ${part.color}`,
          letterSpacing: '0.05em',
        }}>
          {part.name}
        </div>
      </Html>
    </group>
  );
}

/* ─────────────────────────────────────────
   ORGAN 3D MODELS — mini canvas previews
───────────────────────────────────────── */
function BrainModel() {
  const ref = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => { if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.5; });
  return (
    <group ref={ref}>
      <mesh position={[0, 0.05, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#ff9ff3" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0]} scale={[1, 0.85, 1]}>
        <sphereGeometry args={[0.52, 16, 16]} />
        <meshStandardMaterial color="#e084d9" roughness={0.8} wireframe />
      </mesh>
      {[...Array(6)].map((_, i) => (
        <mesh key={i} position={[Math.cos(i * 1.05) * 0.45, Math.sin(i * 0.7) * 0.2, Math.sin(i * 1.05) * 0.45]}>
          <torusGeometry args={[0.1, 0.025, 6, 12]} />
          <meshStandardMaterial color="#e084d9" roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function HeartModel() {
  const ref = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    if (ref.current) {
      const beat = 1 + Math.abs(Math.sin(clock.getElapsedTime() * 2)) * 0.12;
      ref.current.scale.setScalar(beat);
    }
  });
  return (
    <group ref={ref}>
      <mesh position={[-0.18, 0.1, 0]} rotation={[0, 0, 0.4]}>
        <sphereGeometry args={[0.3, 24, 24]} />
        <meshStandardMaterial color="#ff4757" emissive="#ff1a1a" emissiveIntensity={0.3} roughness={0.3} />
      </mesh>
      <mesh position={[0.18, 0.1, 0]} rotation={[0, 0, -0.4]}>
        <sphereGeometry args={[0.3, 24, 24]} />
        <meshStandardMaterial color="#ff4757" emissive="#ff1a1a" emissiveIntensity={0.3} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.18, 0]} rotation={[0, 0, Math.PI / 4]} scale={[1.05, 1, 1]}>
        <coneGeometry args={[0.38, 0.55, 24]} />
        <meshStandardMaterial color="#e84393" emissive="#cc0055" emissiveIntensity={0.2} roughness={0.3} />
      </mesh>
    </group>
  );
}

function LungsModel() {
  const ref = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    if (ref.current) {
      const breathe = 1 + Math.sin(clock.getElapsedTime() * 1.2) * 0.06;
      ref.current.scale.setScalar(breathe);
    }
  });
  return (
    <group ref={ref}>
      <mesh position={[-0.32, 0, 0]} scale={[0.8, 1.4, 0.6]}>
        <sphereGeometry args={[0.32, 24, 24]} />
        <meshStandardMaterial color="#70a1ff" emissive="#4488ff" emissiveIntensity={0.2} roughness={0.5} />
      </mesh>
      <mesh position={[0.32, 0.05, 0]} scale={[0.9, 1.5, 0.6]}>
        <sphereGeometry args={[0.32, 24, 24]} />
        <meshStandardMaterial color="#70a1ff" emissive="#4488ff" emissiveIntensity={0.2} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.25, 12]} />
        <meshStandardMaterial color="#c0c0c0" roughness={0.4} />
      </mesh>
    </group>
  );
}

function LiverModel() {
  const ref = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => { if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.4; });
  return (
    <group ref={ref}>
      <mesh scale={[1.4, 0.7, 1.0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#ffa502" roughness={0.7} />
      </mesh>
      <mesh position={[0.15, -0.1, 0.2]} scale={[0.6, 0.5, 0.6]}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial color="#c8840a" roughness={0.7} />
      </mesh>
    </group>
  );
}

function StomachModel() {
  const ref = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.3;
      const gurgle = 1 + Math.sin(clock.getElapsedTime() * 0.8) * 0.04;
      ref.current.scale.setScalar(gurgle);
    }
  });
  return (
    <group ref={ref}>
      <mesh scale={[1.3, 1.0, 0.85]}>
        <sphereGeometry args={[0.38, 32, 32]} />
        <meshStandardMaterial color="#eccc68" roughness={0.6} />
      </mesh>
      <mesh position={[-0.28, 0.18, 0]} scale={[0.5, 0.4, 0.5]}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial color="#d4b855" roughness={0.7} />
      </mesh>
    </group>
  );
}

function KidneysModel() {
  const ref = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => { if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.4; });
  return (
    <group ref={ref}>
      <mesh position={[-0.3, 0, 0]} scale={[0.7, 1.2, 0.55]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial color="#ff6b81" roughness={0.6} />
      </mesh>
      <mesh position={[0.3, 0, 0]} scale={[0.7, 1.2, 0.55]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial color="#ff6b81" roughness={0.6} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.025, 0.025, 0.55, 8]} />
        <meshStandardMaterial color="#c0c0c0" roughness={0.4} />
      </mesh>
    </group>
  );
}

function SpineModel() {
  const ref = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => { if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.4; });
  const vertebrae = 12;
  return (
    <group ref={ref}>
      {[...Array(vertebrae)].map((_, i) => {
        const y = (vertebrae / 2 - i) * 0.1;
        return (
          <group key={i} position={[0, y, 0]}>
            <mesh>
              <cylinderGeometry args={[0.1, 0.1, 0.07, 12]} />
              <meshStandardMaterial color="#f1f2f6" roughness={0.5} />
            </mesh>
            <mesh position={[0, 0.005, -0.1]} rotation={[0.3, 0, 0]}>
              <boxGeometry args={[0.04, 0.06, 0.12]} />
              <meshStandardMaterial color="#d4d4d4" roughness={0.5} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function MusclesModel() {
  const ref = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.4;
      const flex = 1 + Math.sin(clock.getElapsedTime() * 1.5) * 0.05;
      ref.current.children.forEach(c => c.scale.setScalar(flex));
    }
  });
  const fibers = 7;
  return (
    <group ref={ref}>
      {[...Array(fibers)].map((_, i) => {
        const angle = (i / fibers) * Math.PI * 2;
        const r = i === 0 ? 0 : 0.25;
        return (
          <mesh key={i} position={[Math.cos(angle) * r, 0, Math.sin(angle) * r]}>
            <capsuleGeometry args={[0.07, 0.7, 8, 12]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#fd9644' : '#e07a30'} roughness={0.5} />
          </mesh>
        );
      })}
    </group>
  );
}

function SkeletonModel() {
  const ref = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => { if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.35; });
  return (
    <group ref={ref} scale={0.85}>
      {/* Skull */}
      <mesh position={[0, 0.82, 0]}>
        <sphereGeometry args={[0.18, 20, 20]} />
        <meshStandardMaterial color="#f0ece0" roughness={0.5} wireframe />
      </mesh>
      {/* Spine */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.75, 8]} />
        <meshStandardMaterial color="#f0ece0" roughness={0.5} />
      </mesh>
      {/* Rib cage */}
      {[0, 1, 2, 3].map(i => (
        <mesh key={i} position={[0, 0.6 - i * 0.1, 0]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.22 - i * 0.01, 0.018, 6, 20, Math.PI]} />
          <meshStandardMaterial color="#f0ece0" roughness={0.5} />
        </mesh>
      ))}
      {[0, 1, 2, 3].map(i => (
        <mesh key={i + 4} position={[0, 0.6 - i * 0.1, 0]} rotation={[0, Math.PI, 0]}>
          <torusGeometry args={[0.22 - i * 0.01, 0.018, 6, 20, Math.PI]} />
          <meshStandardMaterial color="#f0ece0" roughness={0.5} />
        </mesh>
      ))}
      {/* Pelvis */}
      <mesh position={[0, -0.08, 0]} scale={[1, 0.6, 0.7]}>
        <torusGeometry args={[0.2, 0.05, 8, 24]} />
        <meshStandardMaterial color="#f0ece0" roughness={0.5} />
      </mesh>
      {/* Femur bones */}
      <mesh position={[-0.13, -0.42, 0]}>
        <capsuleGeometry args={[0.04, 0.4, 6, 10]} />
        <meshStandardMaterial color="#f0ece0" roughness={0.5} />
      </mesh>
      <mesh position={[0.13, -0.42, 0]}>
        <capsuleGeometry args={[0.04, 0.4, 6, 10]} />
        <meshStandardMaterial color="#f0ece0" roughness={0.5} />
      </mesh>
    </group>
  );
}

const ORGAN_MODELS: Record<BodyPartId, React.FC> = {
  brain: BrainModel,
  heart: HeartModel,
  lungs: LungsModel,
  liver: LiverModel,
  stomach: StomachModel,
  kidneys: KidneysModel,
  spine: SpineModel,
  muscles: MusclesModel,
  skeleton: SkeletonModel,
};

/* ─────────────────────────────────────────
   ORGAN MINI VIEWER — inline canvas
───────────────────────────────────────── */
function OrganViewer({ partId }: { partId: BodyPartId }) {
  const Model = ORGAN_MODELS[partId];
  return (
    <Canvas camera={{ position: [0, 0, 2], fov: 45 }} style={{ width: '100%', height: '100%' }} gl={{ antialias: true }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[2, 2, 2]} intensity={1.5} />
      <pointLight position={[-2, -1, -2]} intensity={0.5} color="#8888ff" />
      <Suspense fallback={null}>
        <Model />
        <OrbitControls enableZoom={false} autoRotate={false} />
      </Suspense>
    </Canvas>
  );
}

/* ─────────────────────────────────────────
   MAIN SCENE
───────────────────────────────────────── */
function Scene({ onSelect, selected }: { onSelect: (p: BodyPart | null) => void; selected: BodyPart | null }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 4, 3]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-3, 2, -3]} intensity={0.6} color="#8888ff" />
      <pointLight position={[0, -3, 2]} intensity={0.3} color="#ff8888" />

      <Suspense fallback={null}>
        <HumanBody />
        {PARTS.map(p => (
          <Hotspot
            key={p.id}
            part={p}
            active={selected?.id === p.id}
            onClick={() => onSelect(selected?.id === p.id ? null : p)}
          />
        ))}
        <OrbitControls
          enablePan={false}
          minDistance={2}
          maxDistance={5}
          target={[0, 0.4, 0]}
        />
      </Suspense>
    </>
  );
}

/* ─────────────────────────────────────────
   PAGE
───────────────────────────────────────── */
export default function HumanBodyZone() {
  const [selected, setSelected] = useState<BodyPart | null>(null);
  const [showOrgan, setShowOrgan] = useState(false);
  const webglAvailable = isWebGLAvailable();

  const handleSelect = (p: BodyPart | null) => {
    setSelected(p);
    setShowOrgan(false);
    setTimeout(() => p && setShowOrgan(true), 100);
  };

  return (
    <motion.div
      className="w-screen h-screen bg-[#050a14] relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Nav */}
      <div className="absolute top-0 left-0 p-6 z-50 flex items-center gap-4">
        <Link href="/">
          <motion.div whileHover={{ scale: 1.1 }} className="cursor-pointer p-2 rounded-full border border-red-400/30 text-red-400">
            <ArrowLeft />
          </motion.div>
        </Link>
        <div className="flex gap-2 text-sm tracking-wider font-mono">
          <span className="text-slate-500">UNIVERSE</span>
          <span className="text-slate-600">/</span>
          <span className="text-red-400 font-bold">HUMAN BODY 3D</span>
        </div>
      </div>

      {/* Instruction */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <p className="text-xs text-slate-500 font-mono tracking-widest">
          CLICK AN ORB TO EXPLORE · DRAG TO ROTATE · SCROLL TO ZOOM
        </p>
      </motion.div>

      {/* Main 3D Canvas */}
      {webglAvailable ? (
        <CanvasErrorBoundary fallback={
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
            <Monitor className="w-16 h-16 text-red-400/50 mb-4" />
            <p className="text-slate-400 text-lg font-bold mb-2">WebGL Error</p>
            <p className="text-slate-600 text-sm text-center max-w-xs">The 3D engine encountered an error. Try refreshing the page.</p>
          </div>
        }>
          <Canvas
            camera={{ position: [0, 0.5, 3.5], fov: 45 }}
            style={{ width: '100%', height: '100%' }}
            gl={{ antialias: true, alpha: false, powerPreference: 'default' }}
            onCreated={({ gl }) => { gl.setClearColor('#050a14'); }}
          >
            <color attach="background" args={['#050a14']} />
            <fog attach="fog" args={['#050a14', 6, 14]} />
            <Scene onSelect={handleSelect} selected={selected} />
          </Canvas>
        </CanvasErrorBoundary>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 gap-4">
          <Monitor className="w-20 h-20 text-red-400/40" />
          <div className="text-center max-w-sm">
            <p className="text-white text-xl font-bold mb-2">3D View Requires WebGL</p>
            <p className="text-slate-500 text-sm leading-relaxed">
              Your current environment doesn't support WebGL. Open BioVerse in Chrome or Firefox with GPU hardware acceleration enabled to experience the 3D human body explorer.
            </p>
          </div>
          <p className="text-slate-600 text-xs font-mono">← Use the list on the left to explore body parts</p>
        </div>
      )}

      {/* Info Panel */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key={selected.id}
            className="absolute top-0 right-0 h-full w-full sm:w-[420px] z-40 flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
          >
            <div className="h-full bg-black/80 backdrop-blur-2xl border-l border-white/10 flex flex-col overflow-hidden">
              {/* Header */}
              <div className="p-6 border-b border-white/10">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="text-xs font-mono tracking-widest mb-1" style={{ color: selected.color }}>
                      ANATOMY
                    </div>
                    <h2 className="text-3xl font-bold text-white">{selected.name}</h2>
                  </div>
                  <button onClick={() => setSelected(null)} className="p-2 rounded-full border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-colors mt-1">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 3D Organ Model */}
              <div className="mx-6 mt-6 rounded-2xl overflow-hidden border border-white/10 relative" style={{ height: 220, background: `radial-gradient(circle, ${selected.color}15 0%, #050a14 70%)` }}>
                <AnimatePresence>
                  {showOrgan && (
                    <motion.div className="w-full h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
                      {webglAvailable ? (
                        <CanvasErrorBoundary fallback={
                          <div className="w-full h-full flex items-center justify-center">
                            <p className="text-xs text-slate-500">3D preview unavailable</p>
                          </div>
                        }>
                          <OrganViewer partId={selected.id} />
                        </CanvasErrorBoundary>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center flex-col gap-2">
                          <div className="w-16 h-16 rounded-full border-2 flex items-center justify-center" style={{ borderColor: selected.color, color: selected.color }}>
                            <span className="text-3xl">
                              {selected.id === 'brain' ? '🧠' : selected.id === 'heart' ? '❤️' : selected.id === 'lungs' ? '🫁' : selected.id === 'liver' ? '🟠' : selected.id === 'stomach' ? '🟡' : selected.id === 'kidneys' ? '🩷' : selected.id === 'spine' ? '🦴' : selected.id === 'muscles' ? '💪' : '🦷'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500">WebGL needed for 3D model</p>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className="absolute bottom-2 right-4 text-[10px] text-slate-600 font-mono">DRAG TO ROTATE</div>
              </div>

              {/* Description */}
              <div className="px-6 pt-5">
                <p className="text-slate-300 text-sm leading-relaxed">{selected.desc}</p>
              </div>

              {/* Key Facts */}
              <div className="px-6 pt-5 pb-6 flex-1 overflow-y-auto">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-4 h-4" style={{ color: selected.color }} />
                  <span className="text-sm font-bold" style={{ color: selected.color }}>Key Facts</span>
                </div>
                <div className="flex flex-col gap-2">
                  {selected.facts.map((f, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07 }}
                      className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10 text-sm"
                    >
                      <ChevronRight className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: selected.color }} />
                      <span className="text-slate-300">{f}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Part list (collapsed, shows on desktop when nothing selected) */}
      <AnimatePresence>
        {!selected && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2"
          >
            <p className="text-[10px] font-mono text-slate-600 tracking-widest mb-1">BODY PARTS</p>
            {PARTS.map(p => (
              <button
                key={p.id}
                onClick={() => handleSelect(p)}
                className="flex items-center gap-2 px-3 py-2 rounded-full border border-white/10 bg-black/40 backdrop-blur text-xs font-bold hover:border-white/30 transition-all"
                style={{ color: p.color }}
              >
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: p.color }} />
                {p.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
