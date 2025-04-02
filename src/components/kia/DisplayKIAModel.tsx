import React from "react";
import LODDisplay from "./LODDisplay";
import { Box } from "@react-three/drei";

const DisplayKIAModel = () => {
  //low = 35
  //heigh = 10

  return (
    <>
      <LODDisplay />
      <Box />
      {/* <BatchLoadKIA /> */}
    </>
  );
};

export default DisplayKIAModel;
