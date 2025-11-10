import {
  Environment,
} from "@react-three/drei";
//import { Avatar } from "./Avatar";

import React from "react";
import { Avatar } from "./Avatar";

const Experience = ({ state = "idle" }) => {
  return (
    <>
      {/* <OrbitControls
        target={[0, 0.7, 0]}
        maxPolarAngle={Math.PI / 2.1}
        minPolarAngle={Math.PI / 3.2}
      /> */}
      {/* <Sky /> */}
      {/* <Background /> */}
      {/* <BackgroundImage /> */}
      <ambientLight color={"#00aaff"} intensity={1} />
      {/* Directional Light (like sunlight) */}
      <directionalLight color={"#fff5e3"} position={[10, 15, 10]} intensity={1} castShadow/>
      <rectAreaLight
        width={2}
        height={2}
        color={"#ffffff"}
        intensity={1}
        position={[-8, 3, 2]} // Soft fill from the side
      />
      <Environment preset="sunset" />
      <group position-y={-1}>
        {/* <ContactShadows
          opacity={0.42}
          scale={10}
          blur={1}
          far={10}
          resolution={256}
          color="#000000"
        /> */}
        
          <Avatar
            animation={
              state === "idle"
                ? "Standing"
                : state === "recording"
                ? "Listening"
                : state === "processing"
                ? "Listening"
                : state === "speaking"
                ? "Talking"
                : "Standing"
            }
          />

        {/* <directionalLight position={[5, 5, 5]} castShadow /> */}
      </group>
    </>
  );
};

const ExperienceMemo = React.memo(Experience);

export { ExperienceMemo as Experience };
