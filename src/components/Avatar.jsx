import * as THREE from "three";
import React, { useEffect, useRef, useState } from "react";
import { useFBX, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { SkeletonUtils } from "three/examples/jsm/Addons.js";
import { useConversationManager } from "../context/ConversationContext";

function Avatar(props) {
  const { isSmallUI } = useConversationManager();
  const { animation } = props; // Default animation key
  const group = useRef();
  const mixer = useRef(null); // Animation mixer
  const actions = useRef({});
  const currentAction = useRef(null);
  useGLTF.preload("/models/ModelNew.glb");
  // Load the GLTF model
  const { scene } = useGLTF("/models/ModelNew.glb");
  const clonedScene = React.useMemo(() => SkeletonUtils.clone(scene), [scene]);
  // Load animations dynamically
  const animationsData = [
    { key: "Standing", file: "/animations/idle-sardar.fbx" },
    { key: "Talking", file: "/animations/Talking-sardar.fbx" },
    { key: "Listening", file: "/animations/ThinkingSardar.fbx" },
    { key: "Thinking", file: "/animations/ProcessingSardar.fbx" },
  ];

  // Load all animations into a map
  const loadedAnimations = useRef({});
  animationsData.forEach(({ key, file }) => {
    const { animations } = useFBX(file);
    animations[0].name = key; // Ensure unique names
    loadedAnimations.current[key] = animations[0];
  });

  // Initialize animation mixer and actions
  useEffect(() => {
    if (!clonedScene) return;

    // Create mixer and initialize actions
    mixer.current = new THREE.AnimationMixer(clonedScene);
    Object.keys(loadedAnimations.current).forEach((key) => {
      actions.current[key] = mixer.current.clipAction(
        loadedAnimations.current[key]
      );
      actions.current[key].enabled = true; // Ensure actions are active
      actions.current[key].clampWhenFinished = true; // Stop at last frame when done
    });

    // Play the default animation immediately
    if (actions.current["Standing"]) {
      console.log("Playing default animation");
      const standingAction = actions.current["Standing"];
      standingAction.play();
      standingAction.time = 0; // Ensure the action starts at frame 0
      mixer.current.update(0); // Force update to apply the pose immediately
      currentAction.current = "Standing";
    }

    return () => {
      // Cleanup mixer on unmount
      mixer.current?.stopAllAction();
      mixer.current = null;
    };
  }, [clonedScene]);

  // Handle animation changes
  useEffect(() => {
    if (!animation || !actions.current[animation]) return;

    // Skip if the new animation is the same as the current one
    if (currentAction.current === animation) {
      console.log("Animation is the same; skipping.");
      return;
    }

    // Transition to the new animation
    if (currentAction.current) {
      console.log("Fading out current animation:", currentAction.current);
      actions.current[currentAction.current].fadeOut(0.5);
    }

    console.log("Playing new animation:", animation);
    const nextAction = actions.current[animation];
    nextAction.reset().fadeIn(0.3).play();
    currentAction.current = animation;
  }, [animation]);

  // Update the mixer each frame
  useFrame((_, delta) => {
    mixer.current?.update(delta);
  });

  const scale = 1.1;

  return (
    <group
      ref={group}
      {...props}
      dispose={null}
      scale={[2.52 * scale, 2.4 * scale, 2.52 * scale]} // Adjust scale
      position={[0, -2.6, -5.2]} // Adjust position
    >
      {scene && <primitive object={clonedScene} />}
    </group>
  );
}

const MemoizedAvatar = React.memo(Avatar);

export { MemoizedAvatar as Avatar };
