/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useMemo, FC, useState } from "react";
import { LoadingManager } from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three/examples/jsm/Addons.js";

interface GLTFBinaryLoaderProps {
  loadingManager?: LoadingManager;
  glbFile: string;
  useDraco: boolean;
  addToScene?: boolean;
  onModelLoad: (gltf: GLTF) => void;
}

const GLTFBinaryLoader: FC<GLTFBinaryLoaderProps> = ({
  loadingManager,
  glbFile,
  useDraco,
  addToScene = false,
  onModelLoad,
}) => {
  const [model, setModel] = useState<GLTF | undefined>(undefined);
  const loader = useMemo(() => {
    const loader = new GLTFLoader(loadingManager);

    if (useDraco) {
      const dracoLoader = new DRACOLoader(loadingManager);
      dracoLoader.setDecoderPath("/draco/");

      const cpuCores = navigator.hardwareConcurrency || 4; // Default to 4 if unavailable
      console.log(`Setting DRACO worker limit to: ${cpuCores}`);

      dracoLoader.setWorkerLimit(cpuCores);
      loader.setDRACOLoader(dracoLoader);
    }
    return loader;
  }, [loadingManager, glbFile]);

  useEffect(() => {
    const loadModel = async () => {
      try {
        const model = await loader.loadAsync(glbFile, () => {
          console.log("loading");
        });

        // console.log(model);
        onModelLoad(model);
        setModel(model);
      } catch (error) {
        throw error;
      }
    };

    loadModel();
  }, [glbFile]);

  return <>{model && addToScene && <primitive object={model.scene} />}</>;
};

// GLTFBinaryLoader.displayName = "LoadGltfModel";

export default GLTFBinaryLoader;
