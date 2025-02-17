import { useGLTF } from "@react-three/drei";
import React, { useEffect } from "react";

const LoadModels = ({
  filePaths,
  onLoaded,
}: {
  filePaths: string[];
  onLoaded: (models) => void | undefined;
}) => {
  const models = useGLTF(filePaths, true, false);

  useEffect(() => {
    if (models.length === filePaths.length) {
      onLoaded(models);

      //console.log(models);
    }
  }, [models, onLoaded]);

  return (
    <>
      {models.map((model) => (
        <primitive key={crypto.randomUUID()} object={model.scene} />
      ))}
    </>
  );
};

export default LoadModels;
