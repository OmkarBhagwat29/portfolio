"use client";

import React from "react";
import DisplayHSSModel from "./DisplayHSSModel";
import { Three } from "../three/Three";
import { OrbitControls, Sky } from "@react-three/drei";
import { Perf } from "r3f-perf";
import LightConfiguration from "../three/LightConfiguration";
import CameraConfigure from "../three/CameraConfigure";
import RenderConfiguration from "./configurations/RenderConfiguration";
import MediaPanel from "./ui/MediaPanel";

const HSS = () => {
  return (
    <>
      <MediaPanel />
      <Three>
        <Perf />
        <Sky />
        <LightConfiguration />
        <CameraConfigure />
        <RenderConfiguration />
        <axesHelper scale={5} />
        <OrbitControls enableDamping={false} />
        <DisplayHSSModel />
      </Three>
    </>
  );
};

export default HSS;
