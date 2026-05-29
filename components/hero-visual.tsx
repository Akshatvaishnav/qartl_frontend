"use client";

import { Float, Line, OrbitControls, Sphere } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import { CreditCard, Radio, WalletCards } from "lucide-react";

function TransactionScene() {
  const nodes: [number, number, number][] = [
    [-1.8, 0.1, 0],
    [0, 1.1, 0],
    [1.8, -0.1, 0],
    [0.3, -1.2, 0],
    [-0.9, -0.8, 0]
  ];

  return (
    <>
      <ambientLight intensity={0.8} />
      <pointLight position={[2.5, 3, 4]} intensity={2} color="#51E5FF" />
      <pointLight position={[-3, -2, 2]} intensity={1.6} color="#62F7B0" />
      <Float speed={1.8} rotationIntensity={0.55} floatIntensity={0.65}>
        <mesh rotation={[0.55, -0.65, 0.16]}>
          <boxGeometry args={[1.8, 0.18, 1.08]} />
          <meshStandardMaterial color="#111827" emissive="#102436" metalness={0.38} roughness={0.28} />
        </mesh>
        <mesh position={[0.15, 0.28, -0.1]} rotation={[0.55, -0.65, 0.16]}>
          <boxGeometry args={[1.05, 0.06, 0.72]} />
          <meshStandardMaterial color="#51E5FF" emissive="#51E5FF" emissiveIntensity={0.42} transparent opacity={0.46} />
        </mesh>
      </Float>
      <Float speed={1.1} floatIntensity={0.38}>
        <mesh position={[-1.6, -0.95, 0.1]} rotation={[0.3, 0.5, 0.2]}>
          <torusGeometry args={[0.48, 0.08, 16, 80]} />
          <meshStandardMaterial color="#62F7B0" emissive="#62F7B0" emissiveIntensity={0.4} metalness={0.25} />
        </mesh>
      </Float>
      {nodes.map((node, index) => (
        <Sphere key={index} args={[0.055, 20, 20]} position={node}>
          <meshStandardMaterial color={index % 2 ? "#62F7B0" : "#51E5FF"} emissive={index % 2 ? "#62F7B0" : "#51E5FF"} emissiveIntensity={1.2} />
        </Sphere>
      ))}
      {nodes.slice(1).map((node, index) => (
        <Line key={index} points={[nodes[0], node]} color={index % 2 ? "#62F7B0" : "#51E5FF"} transparent opacity={0.48} lineWidth={1.6} />
      ))}
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.38} />
    </>
  );
}

export function HeroVisual() {
  return (
    <div className="relative min-h-[520px] overflow-hidden rounded-lg border border-white/10 bg-midnight/60 panel-grid">
      <Canvas camera={{ position: [0, 0, 4.5], fov: 48 }} dpr={[1, 1.35]} gl={{ antialias: true, powerPreference: "high-performance" }} className="absolute inset-0">
        <TransactionScene />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(8,11,16,0.26)_45%,rgba(8,11,16,0.88))]" />
      <motion.div
        className="glass absolute left-6 top-8 w-52 rounded-lg p-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.18em] text-white/50">Live Revenue</span>
          <WalletCards size={18} className="text-mintGlow" />
        </div>
        <p className="text-2xl font-semibold">₹24.8L</p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-4/5 rounded-full bg-mintGlow shadow-mint" />
        </div>
      </motion.div>
      <motion.div
        className="glass absolute bottom-10 right-6 w-56 rounded-lg p-4"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
      >
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-md border border-cyanGlow/30 bg-cyanGlow/12 text-cyanGlow">
            <CreditCard size={22} />
          </span>
          <div>
            <p className="text-sm text-white/55">POS-33 verified</p>
            <p className="text-lg font-semibold">Ledger written</p>
          </div>
        </div>
      </motion.div>
      <motion.div
        className="glass absolute right-10 top-28 rounded-lg px-4 py-3"
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <div className="flex items-center gap-2 text-sm text-white/75">
          <Radio size={16} className="text-goldGlow" />
          RFID band active
        </div>
      </motion.div>
    </div>
  );
}
