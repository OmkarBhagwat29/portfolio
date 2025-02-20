import { useThree } from "@react-three/fiber";
import React, { useEffect } from "react";
import { Vector3 } from "three";

const CameraConfigure = () => {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(20, 20, 20);

    camera.near = 0.01;
    camera.far = 500;
  }, [camera]);

  return <></>;
};

export default CameraConfigure;
