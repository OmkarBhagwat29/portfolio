import { useGLTF } from "@react-three/drei";
import React, { FC, useEffect } from "react";

// Remove unused variable
// const chunkLowUrls = [
//   //panelModel,
//   //   "/models/glb/kia/low-details/kia_1.glb",
//   //   "/models/glb/kia/low-details/kia_2.glb",
//   //   "/models/glb/kia/low-details/kia_3.glb",
// ];

const chunkHightUrls = [
  "/models/glb/kia/high-details/kia_1.glb",
  "/models/glb/kia/high-details/kia_2.glb",
  "/models/glb/kia/high-details/kia_3.glb",
];

interface LoadKiaModelsProps {
  onHighDetailedLoaded: (models) => void;
}

const LoadKiaModels: FC<LoadKiaModelsProps> = ({ onHighDetailedLoaded }) => {
  // Load models with caching and progressive loading
  const highModels = useGLTF(chunkHightUrls, true, true);

  useEffect(() => {
    if (highModels.length === chunkHightUrls.length) {
      //scale down models

      //   highModels.forEach((model) => {
      //     model.scene.scale.set(0.00005, 0.00005, 0.00005);
      //   });

      onHighDetailedLoaded(highModels);

      // console.log(highModels);
    }

    //console.log(lowModels);
  }, [highModels, onHighDetailedLoaded]);

  return <></>;
};

export default LoadKiaModels;
