"use client";

import React from "react";
import { Three } from "../Three";
import { Perf } from "r3f-perf";
import { OrbitControls, Sky } from "@react-three/drei";
import DisplayKIAModel from "./DisplayKIAModel";
import LightConfiguration from "../LightConfiguration";

const KIA = () => {
  return (
    <Three>
      <Perf />
      <Sky />
      <LightConfiguration />
      <axesHelper scale={5} />
      <OrbitControls />
      <DisplayKIAModel />
    </Three>
  );
};

export default KIA;
