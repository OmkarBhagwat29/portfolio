import OrbitControls from "@/app/three/Components/Controls/OrbitControl";
import GLTFBinaryLoader from "@/app/three/Components/Loaders/GLTFBinaryLoader";
import { useFrame, useThree } from "@react-three/fiber";

import React, { useEffect, useRef, useState } from "react";
import {
  BufferGeometry,
  Group,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Vector3,
} from "three";

import { GLTF } from "three/examples/jsm/Addons";
import Stats from "three/examples/jsm/libs/stats.module.js";

import {
  computeBoundsTree,
  disposeBoundsTree,
  acceleratedRaycast,
  MeshBVH,
  MeshBVHHelper,
  MeshBVHOptions,
  CENTER,
  HitPointInfo,
} from "three-mesh-bvh";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils";
import { Box } from "@react-three/drei";

BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
BufferGeometry.prototype.disposeBoundsTree = disposeBoundsTree;
Mesh.prototype.raycast = acceleratedRaycast;

const basePath = `/models/glb/hss`;
const filePaths = [
  `${basePath}/windows_hss.glb`,
  // `${basePath}/ceiling_hss.glb`,
  `${basePath}/generic_hss.glb`,
  // `${basePath}/struc_1_hss.glb`,
  // `${basePath}/struc_2_hss.glb`,
  // `${basePath}/w_revit.glb`,
];

const DisplayHSSModel = () => {
  const [models, setModels] = useState<GLTF[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [bvh, setBvh] = useState<MeshBVH | null>(null); // Store the BVH
  const allMeshes = useRef<Mesh[]>([]);

  const { scene } = useThree();

  const target = useRef<Mesh | null>(null);

  // Add Stats panel
  useEffect(() => {
    const statsInstance = new Stats();
    document.body.appendChild(statsInstance.dom);
    setStats(statsInstance);

    return () => {
      statsInstance.dom.remove();
      setStats(null);
    };
  }, []);

  // Dispose models properly when unmounting
  useEffect(() => {
    if (models.length === filePaths.length && target.current) {
      console.log(models.map((m) => m.scene));

      target.current?.geometry.computeBoundsTree();
      console.log(target);
      // Do something when all models are loaded
    }

    return () => {};
  }, [models]);

  const distanceResult: HitPointInfo = {
    // No initial values needed
    point: new Vector3(), // Initialize the point as a new Vector3
    distance: 0, // No need to initialize distance
    faceIndex: 0, // No need to initialize faceIndex
  };
  // Efficient Stats update
  useFrame(({ camera, scene }) => {
    if (models.length !== filePaths.length) return;

    //const cameraWorldPosition = camera.position;

    //console.log("camera position ->", cameraWorldPosition);

    const minDistance = 0;
    const maxDistance = 500;

    scene.traverse((child) => {
      if (child instanceof Mesh) {
        const result = child.geometry.boundsTree.closestPointToPoint(
          camera.position,
          distanceResult,
          minDistance,
          maxDistance
        );

        if (result && result.distance < maxDistance) {
          child.visible = true;
        } else {
          child.visible = false;
        }
      }
    });
    // models.forEach((model) =>
    //   model.scene.traverse((child) => {
    //     if (child instanceof Mesh) {

    //       if (result && result.distance < maxDistance) {
    //         child.visible = true;
    //       } else {
    //         child.visible = false;
    //       }
    //     }
    //   })
    // );

    stats?.update();
  });

  const options: MeshBVHOptions = {
    strategy: CENTER,
    maxDepth: 20, // Limit the tree depth to 20
    maxLeafTris: 20, // Max triangles per leaf node
    verbose: false,
  };
  // Handle model loading
  const handleModelLoad = (gltf: GLTF) => {
    setModels((prev) => [...prev, gltf]); // Keeps immutability

    // Optimize loaded models:
    gltf.scene.traverse((object) => {
      if (object instanceof Mesh) {
        object.castShadow = false; // Only cast shadows if needed
        object.receiveShadow = false; // Only receive shadows if needed

        // Material optimization (example - customize as needed):
        if (object.material instanceof MeshStandardMaterial) {
          object.material.metalness = 0; // Example: Adjust material properties
          object.material.roughness = 1;

          // If you have textures, consider optimizing them (e.g., KTX2, lower resolution)
        }

        const mBv = object.geometry.computeBoundsTree(options);
        object.geometry.computeBoundingSphere();

        //scene.add(bvh);
      }
      object.matrixAutoUpdate = false; // Uncomment if your objects are static
    });
  };

  return (
    <>
      <Box
        ref={target}
        position={[70, 18, -20]}
        material={new MeshStandardMaterial({ color: "red" })}
      />

      <ambientLight />
      <directionalLight position={[5, 5, 5]} intensity={3} />

      <OrbitControls />

      <axesHelper scale={5} />

      {filePaths.map((path, index) => (
        <GLTFBinaryLoader
          key={index}
          glbFile={path}
          useDraco={true}
          onModelLoad={handleModelLoad}
          addToScene={true}
        />
      ))}
    </>
  );
};

export default DisplayHSSModel;
