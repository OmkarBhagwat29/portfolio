import React, { Suspense, useEffect, useState } from "react";
import LoaderStatus from "../LoaderStatus";

import LoadKiaModels from "./LoadKiaModels";
import { BufferGeometry, Material, Mesh } from "three";
import { GLTF } from "three/examples/jsm/Addons";
import { ObjectMap, useFrame, useThree } from "@react-three/fiber";
import { mergeMeshes } from "@/app/three/libs/ObjectHelper";
import { acceleratedRaycast, computeBoundsTree } from "three-mesh-bvh";

BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;

Mesh.prototype.raycast = acceleratedRaycast;

const LODDisplay = () => {
  const [lowModels, setLowModels] = useState<(GLTF & ObjectMap)[]>([]);
  const [highModels, setHighModels] = useState<(GLTF & ObjectMap)[]>([]);
  const { scene, raycaster } = useThree();
  useEffect(() => {
    if (highModels.length === 0) return;

    //const mergedMeshes: Mesh[] = [];

    raycaster.firstHitOnly = true;

    highModels.forEach((model) => {
      const materials = Object.entries(model.materials).map(
        ([key, obj]) => obj as Material
      );

      console.log(materials);

      const meshes = Object.entries(model.nodes)
        .filter(([key, obj]) => obj instanceof Mesh) // Filter only Mesh instances
        .map(([key, obj]) => {
          const msh = obj as Mesh;
          msh.frustumCulled = true;

          msh.geometry.scale(0.00005, 0.00005, 0.00005);
          msh.geometry.computeBoundsTree();

          return msh;
        }); // Extract the mesh objects (values)

      if (meshes.length > 0) {
        const material = meshes[0].material as Material;
        const mergedMesh = mergeMeshes(meshes, material);

        scene.add(mergedMesh);
        // console.log(mergedMesh);
      }

      console.log(meshes);
    });
  }, [highModels]);

  // useFrame(({ scene, camera }) => {
  //   if (highModels.length === 0) return;

  //   scene.traverse((child) => {
  //     if (child instanceof Mesh && child.geometry.boundsTree) {
  //       const result = child.geometry.boundsTree.closestPointToPoint(
  //         camera.position,
  //         {},
  //         0,
  //         10
  //       );
  //       console.log(result.distance);
  //       if (result.disance > 10) {
  //         child.visible = false;
  //       } else {
  //         child.visible = true;
  //       }
  //     }
  //   });
  // });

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
