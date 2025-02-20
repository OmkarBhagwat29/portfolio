import { useGLTF } from "@react-three/drei";
import React, { useEffect, useState } from "react";

const BatchLoadKIA = () => {
  const [files, setFiles] = useState<string[]>([]);
  useEffect(() => {
    const getFiles = async () => {
      const filesRes = await fetch("/api/models/kia", { method: "GET" });
      if (filesRes.ok) {
        const filesNames = await filesRes.json();
        //console.log(filesNames);
        if (filesNames && filesNames.length > 0) {
          //mkae full path
          const filePaths = filesNames.map(
            (name) => `/models/glb/kia/standard-panels/${name}`
          );

          setFiles(filePaths);
        }
      }
    };

    getFiles();
  }, []);

  const models = useGLTF(files, true, true);

  if (models.length === files.length) {
    console.log(models);
    models.forEach((model) => model.scene.scale.set(0.00005, 0.00005, 0.00005));
  }

  return (
    <>

      {models.map((m) => (
        <primitive key={m.scene.id} object={m.scene} />
      ))}
    </>
  );
};

export default BatchLoadKIA;
