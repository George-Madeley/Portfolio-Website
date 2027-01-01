"use client";

import {
  Bvh,
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import { Canvas, ThreeEvent, useThree } from "@react-three/fiber";
import { ComponentRef, useEffect, useMemo, useRef } from "react";
import {
  AnimationMixer,
  Box3,
  Group,
  LoopOnce,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  Spherical,
  Vector3,
} from "three";

/** Lets the buttons around the scene move its camera */
export interface ModelSceneControls {
  reset: () => void;
  /** Turns the view, in radians */
  rotate: (sideways: number, upwards: number) => void;
  zoom: (factor: number) => void;
}

interface ModelSceneProps {
  controlsRef: React.RefObject<ModelSceneControls | null>;
  isInteractive: boolean;
  isRotating: boolean;
  isVisible: boolean;
  onContextLost: () => void;
  onPartChange: (part: string | null) => void;
  onReady: (hasExplodedView: boolean) => void;
  /** How far apart the parts are, from 0 (assembled) to 1 (exploded) */
  progress: number;
  src: string;
}

/** Seconds into the "explode" animation at which the parts are fully apart */
const EXPLODED_TIME = 2;
/** Width of the model at the centre of the scene */
const MODEL_SIZE = 3.4;

/**
 * Files name their parts "Label|material". Names without a bar are left over
 * from modelling, so are not shown.
 */
function getPartLabel(object: Object3D | null): string | null {
  for (let node = object; node; node = node.parent) {
    const name: unknown = node.userData.name ?? node.name;
    if (typeof name === "string" && name.includes("|")) {
      return name.split("|")[0];
    }
  }
  return null;
}

function setHighlight(root: Object3D, part: string | null) {
  root.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    const material = object.material as MeshStandardMaterial;
    const isHighlighted = part !== null && getPartLabel(object) === part;
    material.emissive.set(isHighlighted ? "#00b3a1" : "#000000");
    material.emissiveIntensity = isHighlighted ? 0.35 : 0;
  });
}

/** Forgets a model, so that it is downloaded again after a failure */
export function clearModel(src: string) {
  useGLTF.clear(src);
}

type ModelProps = Pick<
  ModelSceneProps,
  "onPartChange" | "onReady" | "progress" | "src"
>;

function Model({ onPartChange, onReady, progress, src }: ModelProps) {
  const groupRef = useRef<Group>(null);
  const partRef = useRef<string | null>(null);
  const { animations, scene } = useGLTF(src, false, false);

  const { assembled, exploded, model, setTime } = useMemo(() => {
    // Cloned with its materials, as the loaded file is cached between pages
    const model = scene.clone(true);
    model.traverse((object) => {
      if (object instanceof Mesh) object.material = object.material.clone();
    });

    const mixer = new AnimationMixer(model);
    const clip = animations.find(({ name }) => name === "explode");
    if (clip) {
      const action = mixer.clipAction(clip).setLoop(LoopOnce, 1);
      action.clampWhenFinished = true;
      action.play();
    }
    const setTime = (time: number) => mixer.setTime(time);

    const measure = (time: number) => {
      setTime(time);
      model.updateMatrixWorld(true);
      const box = new Box3().setFromObject(model);
      const size = box.getSize(new Vector3());
      return {
        center: box.getCenter(new Vector3()),
        size: Math.max(size.x, size.y * 1.25, size.z),
      };
    };
    return {
      assembled: measure(0),
      exploded: clip ? measure(EXPLODED_TIME) : null,
      model,
      setTime,
    };
  }, [animations, scene]);

  useEffect(() => onReady(exploded !== null), [exploded, onReady]);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    setTime(progress * EXPLODED_TIME);
    // Shrinks as the parts spread, so the whole model stays in the frame
    const end = exploded ?? assembled;
    const size = assembled.size + (end.size - assembled.size) * progress;
    const center = assembled.center.clone().lerp(end.center, progress);
    const scale = MODEL_SIZE / size;
    group.scale.setScalar(scale);
    group.position.copy(center.multiplyScalar(-scale));
  }, [assembled, exploded, progress, setTime]);

  const changePart = (part: string | null) => {
    if (part === partRef.current) return;
    partRef.current = part;
    setHighlight(model, part);
    onPartChange(part);
  };

  return (
    <Bvh firstHitOnly>
      <group
        onPointerMove={(event: ThreeEvent<PointerEvent>) => {
          event.stopPropagation();
          changePart(getPartLabel(event.object));
        }}
        onPointerOut={() => changePart(null)}
        ref={groupRef}
      >
        <primitive object={model} />
      </group>
    </Bvh>
  );
}

type CameraProps = Pick<
  ModelSceneProps,
  "controlsRef" | "isInteractive" | "isRotating"
>;

function Camera({ controlsRef, isInteractive, isRotating }: CameraProps) {
  const orbitRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const camera = useThree((state) => state.camera);

  useEffect(() => {
    controlsRef.current = {
      reset: () => orbitRef.current?.reset(),
      rotate: (sideways, upwards) => {
        const angle = new Spherical().setFromVector3(camera.position);
        angle.theta += sideways;
        angle.phi = Math.min(
          Math.PI * 0.9,
          Math.max(0.05, angle.phi - upwards)
        );
        camera.position.setFromSpherical(angle);
      },
      zoom: (factor) => {
        const distance = camera.position.length() * factor;
        camera.position.setLength(Math.min(12, Math.max(2, distance)));
      },
    };
    return () => {
      controlsRef.current = null;
    };
  }, [camera, controlsRef]);

  return (
    <OrbitControls
      autoRotate={isRotating}
      autoRotateSpeed={1}
      enablePan={false}
      // The wheel scrolls the page until the visitor has clicked the model
      enableZoom={isInteractive}
      makeDefault
      maxDistance={12}
      maxPolarAngle={Math.PI * 0.9}
      minDistance={2}
      ref={orbitRef}
    />
  );
}

export default function ModelScene({
  controlsRef,
  isInteractive,
  isRotating,
  isVisible,
  onContextLost,
  ...model
}: ModelSceneProps) {
  return (
    <Canvas
      camera={{ fov: 35, position: [3.6, 2.6, 5] }}
      dpr={[1, 2]}
      frameloop={isVisible ? "always" : "never"}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", onContextLost);
      }}
    >
      {/* Drawn here rather than downloaded, so needs no other files */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={3}
          position={[0, 6, 0]}
          rotation-x={Math.PI / 2}
          scale={[10, 10, 1]}
        />
        <Lightformer intensity={2} position={[6, 2, 4]} scale={[4, 6, 1]} />
        <Lightformer intensity={1.2} position={[-6, 2, 2]} scale={[4, 6, 1]} />
        <Lightformer intensity={1} position={[0, 2, -7]} scale={[10, 4, 1]} />
      </Environment>
      <ambientLight intensity={0.5} />
      <directionalLight intensity={1.6} position={[4, 7, 5]} />
      <Model {...model} key={model.src} />
      <ContactShadows
        blur={2.4}
        far={4}
        opacity={0.45}
        position={[0, -1.5, 0]}
        resolution={512}
        scale={9}
      />
      <Camera
        controlsRef={controlsRef}
        isInteractive={isInteractive}
        isRotating={isRotating}
      />
    </Canvas>
  );
}
