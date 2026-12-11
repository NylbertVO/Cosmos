import { useMemo } from "react";
import { Line } from "@react-three/drei";

export function OrbitPath({ radius, highlighted }: { radius: number; highlighted: boolean }) {
  const points = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 256; i++) {
      const a = (i / 256) * Math.PI * 2;
      pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
    }
    return pts;
  }, [radius]);
  return (
    <Line
      points={points}
      color={highlighted ? "#9fb4ff" : "#5d6aa8"}
      lineWidth={highlighted ? 1.6 : 1}
      transparent
      opacity={highlighted ? 0.75 : 0.28}
      raycast={() => null}
    />
  );
}
