import React, { Suspense, useEffect, useState } from "react";
import LoaderStatus from "../LoaderStatus";

import LoadKiaModels from "./LoadKiaModels";
import { Material, Mesh } from "three";
import { GLTF } from "three/examples/jsm/Addons";
import { ObjectMap, useThree } from "@react-three/fiber";
import { mergeMeshes } from "@/app/three/libs/ObjectHelper";

const LODDisplay = () => {
  const [lowModels, setLowModels] = useState<(GLTF & ObjectMap)[]>([]);
  const [highModels, setHighModels] = useState<(GLTF & ObjectMap)[]>([]);
  const { scene } = useThree();
  useEffect(() => {
    if (highModels.length === 0) return;

    //const mergedMeshes: Mesh[] = [];

    highModels.forEach((model) => {
      const materials = Object.entries(model.materials).map(
        ([key, obj]) => obj as Material
      );

      console.log(materials);

      const meshes = Object.entries(model.nodes)
        .filter(([key, obj]) => obj instanceof Mesh) // Filter only Mesh instances
        .map(([key, obj]) => {
          const msh = obj as Mesh;

          msh.geometry.scale(0.00005, 0.00005, 0.00005);
          return msh;
        }); // Extract the mesh objects (values)

      if (meshes.length > 0) {
        const material = meshes[0].material as Material;
        const mergedMesh = mergeMeshes(meshes, material);

        scene.add(mergedMesh);
        console.log(mergedMesh);
      }

      console.log(meshes);
    });
  }, [highModels]);

  return (
    <Suspense fallback={<LoaderStatus />}>
      <LoadKiaModels
        onLowDetailedLoaded={setLowModels}
        onHighDetailedLoaded={setHighModels}
      />
    </Suspense>
  );
};

export default LODDisplay;
