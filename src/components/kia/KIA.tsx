"use client";

import React from "react";
import { Three } from "../three/Three";
import { Perf } from "r3f-perf";
import { OrbitControls, Sky } from "@react-three/drei";
import DisplayKIAModel from "./DisplayKIAModel";
import LightConfiguration from "../three/LightConfiguration";
import KiaImages from "./KiaImages";

const KIA = () => {
  return (
    <>
      <KiaImages />
      <Three>
        <Perf />
        <Sky />
        <LightConfiguration />
        <axesHelper scale={5} />
        <OrbitControls />
        <DisplayKIAModel />
      </Three>
    </>
  );
};

export default KIA;
