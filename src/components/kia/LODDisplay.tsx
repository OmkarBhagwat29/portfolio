import React, { Suspense, useEffect, useState, useMemo } from "react";
import LoaderStatus from "../loading/LoaderStatus";

import LoadKiaModels from "./LoadKiaModels";
import { BufferGeometry, Material, Mesh } from "three";
import { GLTF } from "three/examples/jsm/Addons";
import { ObjectMap, useThree } from "@react-three/fiber";
import { mergeMeshes } from "@/components/k_temp/three/libs/ObjectHelper";
import { acceleratedRaycast, computeBoundsTree } from "three-mesh-bvh";

BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;

Mesh.prototype.raycast = acceleratedRaycast;

const LODDisplay = () => {
  const [highModels, setHighModels] = useState<(GLTF & ObjectMap)[]>([]);
  const { scene, raycaster } = useThree();

  // Memoize the mesh processing to avoid unnecessary recalculations
  const processedMeshes = useMemo(() => {
    if (highModels.length === 0) return [];

    return highModels
      .map((model) => {
        const meshes = Object.entries(model.nodes)
          .filter(([key, obj]) => obj instanceof Mesh)
          .map(([key, obj]) => {
            const msh = obj as Mesh;
            msh.frustumCulled = true;
            msh.geometry.scale(0.00005, 0.00005, 0.00005);
            msh.geometry.computeBoundsTree();
            return msh;
          });

        if (meshes.length > 0) {
          const material = meshes[0].material as Material;
          return mergeMeshes(meshes, material);
        }
        return null;
      })
      .filter(Boolean);
  }, [highModels]);

  useEffect(() => {
    if (processedMeshes.length === 0) return;

    raycaster.firstHitOnly = true;

    // Add all processed meshes to the scene at once
    processedMeshes.forEach((mesh) => {
      if (mesh) scene.add(mesh);
    });
  }, [processedMeshes, scene, raycaster]);

  return (
    <Suspense fallback={<LoaderStatus />}>
      <LoadKiaModels onHighDetailedLoaded={setHighModels} />
    </Suspense>
  );
};

export default LODDisplay;
