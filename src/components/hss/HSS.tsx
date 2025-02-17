"use client";

import React from "react";
import DisplayHSSModel from "./DisplayHSSModel";
import { Three } from "../Three";
import { Box, OrbitControls, Sky } from "@react-three/drei";
import { Perf } from "r3f-perf";
import LightConfiguration from "../LightConfiguration";
import CameraConfigure from "../CameraConfigure";
import RenderConfiguration from "./configurations/RenderConfiguration";

const HSS = () => {
  return (
    <>
      <Three>
        <Perf />
        <Sky />
        <LightConfiguration />
        <CameraConfigure />
        <RenderConfiguration />
        <axesHelper scale={5} />
        <OrbitControls />
        <DisplayHSSModel />
      </Three>
    </>
  );
};

export default HSS;
