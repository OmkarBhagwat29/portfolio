import { r3f } from "@/helpers/global";
import { Preload } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React from "react";

const Scene = ({ ...props }) => {
  return (
    <Canvas {...props}>
      <r3f.Out />
      <Preload all />
    </Canvas>
  );
};

export default Scene;
