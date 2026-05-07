import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as random from "maath/random/dist/maath-random.esm";

function Stars() {
  const ref = useRef();

  const sphere = useMemo(() => {
    return random.inSphere(new Float32Array(7000 * 3), { radius: 3 });
  }, []);

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 15;
    ref.current.rotation.y -= delta / 20;
  });

  return (
    <Points ref={ref} positions={sphere} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#8b5cf6"
        size={0.008}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 1] }}>
      <Stars />
    </Canvas>
  );
}