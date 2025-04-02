import React from "react";

const LightConfiguration = () => {
  return (
    <>
      <ambientLight intensity={3} />
      <directionalLight intensity={3} position={[10, 10, -30]} />
      <directionalLight intensity={3} position={[-10, 10, 30]} />
    </>
  );
};

export default LightConfiguration;
