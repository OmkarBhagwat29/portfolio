import { Canvas } from "@react-three/fiber";
import React, { ReactNode } from "react";
import { WebGLShadowMap } from "three";

const HSSWrapper = ({ children }: { children: ReactNode }) => {
  return (
    <Canvas
      camera={{
        fov: 45,
        far: 3000,
        near: 0.5,
        position: [10, 20, 50],
      }}
      gl={{
        antialias: false, // Disable antialiasing for better performance
        powerPreference: "high-performance", // Hint to the browser for high performance
        pixelRatio: 0.75,
      }}
      performance={{
        min: 0.5, // Minimum scaling of 3D content
        max: 1, // Maximum scaling
        // frames: 1, // Optional: Target frame rate (experiment)
      }}
    >
      {children}
    </Canvas>
  );
};

export default HSSWrapper;
