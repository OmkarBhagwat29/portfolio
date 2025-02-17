import React, { Suspense, useEffect, useRef, useState } from "react";

import LoadModels from "../LoadModels";
import LoaderStatus from "../LoaderStatus";
import { GLTF } from "three/examples/jsm/Addons";
import { Box3, MeshStandardMaterial, Vector3 } from "three";
import { ObjectMap, useThree } from "@react-three/fiber";
import { Box } from "@react-three/drei";
import { configureMaterial } from "./configurations/materialConfig";

const basePath = `/models/glb/hss`;

const filePaths = [
  `${basePath}/windows_hss.glb`,
  // `${basePath}/ceiling_hss.glb`,
  //`${basePath}/generic_hss.glb`,
  // `${basePath}/struc_1_hss.glb`,
  // `${basePath}/struc_2_hss.glb`,
  //`${basePath}/w_revit.glb`,
];

const DisplayHSSModel = () => {
  const [models, setModels] = useState<(GLTF & ObjectMap)[]>([]);
  const { scene } = useThree();

  const materialsRef = useRef<MeshStandardMaterial[]>([]);

  useEffect(() => {
    if (models.length === 0) return;

    models.forEach((model) => {
      Object.entries(model.materials).forEach(([key, material]) => {
        if (
          material instanceof MeshStandardMaterial &&
          !materialsRef.current.includes(material)
        ) {
          configureMaterial(material);

          materialsRef.current.push(material);
        }
      });

      // const bbox = new Box3().setFromObject(model.scene);
      // const center = new Vector3();
      // bbox.getCenter(center);
      // model.scene.position.sub(center);
    });
    console.log(models);

    console.log(materialsRef);
  }, [models]);

  return (
    <>
      <Suspense fallback={<LoaderStatus />}>
        <Box position={[0, 10, 0]} />
        <LoadModels
          filePaths={filePaths}
          onLoaded={(models) => {
            setModels(models);
          }}
        />
      </Suspense>
    </>
  );
};

export default DisplayHSSModel;
