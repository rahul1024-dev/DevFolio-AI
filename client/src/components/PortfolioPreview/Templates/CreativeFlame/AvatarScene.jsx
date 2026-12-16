
import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";

const skinColors = {
  light: "#f4d0b0",
  "medium-light": "#deb08a",
  medium: "#bc855c",
  "medium-dark": "#925d3c",
  dark: "#603b29",
};

function Shape({
  position,
  scale,
  color,
  rotation = [0, 0, 0],
}) {
  return (
    <mesh
      position={position}
      scale={scale}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <sphereGeometry args={[1, 48, 32]} />
      <meshStandardMaterial
        color={color}
        roughness={0.65}
      />
    </mesh>
  );
}

function Character({ config }) {
  const characterRef = useRef();

  const skin = skinColors[config.skinTone]
    || skinColors.medium;

  const hair = "#211711";

  const outfitColors = {
    hoodie: "#15151c",
    casual: "#d5d5d5",
    formal: "#263448",
  };

  const outfit = outfitColors[config.outfit]
    || outfitColors.hoodie;

  const female = config.character === "female";

  useFrame((state, delta) => {
    if (!characterRef.current) return;

    const smooth = 1 - Math.exp(-5 * delta);

    characterRef.current.rotation.y +=
      (state.pointer.x * 0.35 -
        characterRef.current.rotation.y) * smooth;

    characterRef.current.rotation.x +=
      (-state.pointer.y * 0.12 -
        characterRef.current.rotation.x) * smooth;
  });

  return (
    <group ref={characterRef} position={[0, -1.7, 0]}>

      {/* Upper Body */}

      <Shape
        position={[0, 0.85, 0]}
        scale={[0.85, 0.48, 0.75]}
        color={outfit}
      />

      {[-1, 1].map((side) => (
        <Shape
          key={side}
          position={[side * 0.72, 1, 0]}
          scale={[0.36, 0.4, 0.5]}
          color={outfit}
        />
      ))}

      {/* Neck */}

      <Shape
        position={[0, 1.65, 0]}
        scale={[0.25, 0.35, 0.25]}
        color={skin}
      />

      {/* Hoodie Collar */}

      {config.outfit === "hoodie" && (
        <Shape
          position={[0, 1.45, -0.12]}
          scale={[0.52, 0.3, 0.36]}
          color={outfit}
        />
      )}

      {/* Head */}

      <Shape
        position={[0, 2.5, 0]}
        scale={[female ? 0.69 : 0.75, 0.85, 0.63]}
        color={skin}
      />

      {/* Ears */}

      {[-1, 1].map((side) => (
        <Shape
          key={side}
          position={[side * 0.72, 2.45, 0]}
          scale={[0.15, 0.23, 0.14]}
          color={skin}
        />
      ))}

      {/* Eyes */}

      {[-1, 1].map((side) => (
        <group key={side}>

          <Shape
            position={[side * 0.29, 2.6, 0.53]}
            scale={[0.21, 0.24, 0.13]}
            color="#fffaf4"
          />

          <Shape
            position={[side * 0.29, 2.6, 0.65]}
            scale={[0.11, 0.13, 0.055]}
            color="#573522"
          />

          <Shape
            position={[side * 0.29, 2.6, 0.695]}
            scale={[0.063, 0.08, 0.03]}
            color="#101010"
          />

          <Shape
            position={[
              side * 0.29 - 0.025,
              2.65,
              0.72,
            ]}
            scale={[0.023, 0.025, 0.015]}
            color="#ffffff"
          />

          {/* Eyebrows */}

          <Shape
            position={[side * 0.29, 2.93, 0.53]}
            scale={[0.2, 0.045, 0.065]}
            rotation={[0, 0, side * -0.12]}
            color={hair}
          />

        </group>
      ))}

      {/* Nose */}

      <Shape
        position={[0, 2.35, 0.59]}
        scale={[0.12, 0.16, 0.17]}
        color={skin}
      />

      {/* Lips */}

      <Shape
        position={[0, 2.12, 0.55]}
        scale={[0.19, 0.045, 0.065]}
        color="#8e5146"
      />

      {/* Hair */}

      {config.hair !== "bald" && (
        <group>

          <Shape
            position={[0, 3.03, -0.07]}
            scale={[0.75, 0.39, 0.61]}
            color={hair}
          />

          {Array.from({
            length: config.hair === "curly" ? 12 : 7,
          }).map((_, i, items) => (
            <Shape
              key={i}
              position={[
                -0.5 + (i / (items.length - 1)),
                3.24,
                0.15,
              ]}
              scale={
                config.hair === "curly"
                  ? [0.18, 0.18, 0.18]
                  : [0.19, 0.23, 0.35]
              }
              rotation={[0, 0, -0.25]}
              color={hair}
            />
          ))}

          {config.hair === "long" && (
            <Shape
              position={[0, 2.3, -0.35]}
              scale={[0.77, 1.05, 0.35]}
              color={hair}
            />
          )}

        </group>
      )}

      {/* Facial Hair */}

      {["beard", "stubble"].includes(
        config.facialHair
      ) && (
        <Shape
          position={[0, 1.99, 0.32]}
          scale={[
            0.47,
            config.facialHair === "beard"
              ? 0.28
              : 0.12,
            0.26,
          ]}
          color={
            config.facialHair === "beard"
              ? hair
              : "#604333"
          }
        />
      )}

      {["moustache", "beard"].includes(
        config.facialHair
      ) && (
        <group>
          {[-1, 1].map((side) => (
            <Shape
              key={side}
              position={[side * 0.1, 2.23, 0.65]}
              scale={[0.13, 0.045, 0.045]}
              color={hair}
            />
          ))}
        </group>
      )}

      {/* Glasses */}

      {config.glasses === "classic" && (
        <group>
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * 0.29, 2.6, 0.75]}
            >
              <torusGeometry
                args={[0.23, 0.025, 16, 64]}
              />
              <meshStandardMaterial color="#151515" />
            </mesh>
          ))}

          <mesh position={[0, 2.62, 0.75]}>
            <boxGeometry args={[0.15, 0.035, 0.035]} />
            <meshStandardMaterial color="#151515" />
          </mesh>
        </group>
      )}

    </group>
  );
}

export default function AvatarScene({
  avatarConfig = {},
  profileImage,
}) {
  const config = {
    mode: "none",
    character: "male",
    hair: "short",
    facialHair: "none",
    skinTone: "medium",
    glasses: "none",
    outfit: "hoodie",
    ...avatarConfig,
  };

  if (config.mode === "none") {
    return null;
  }

  if (config.mode === "photo") {
    return profileImage ? (
      <img
        src={profileImage}
        alt="Profile"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
        }}
      />
    ) : null;
  }

  return (
    <div
      style={{
        width: "100%",
        height: "440px",
        position: "relative",
        background: "transparent",
      }}
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{
          position: [0, 0.1, 5.8],
          fov: 42,
        }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.4} />

        <directionalLight
          position={[3, 5, 5]}
          intensity={3}
          castShadow
        />

        <pointLight
          position={[-3, 2, -2]}
          color="#ff6940"
          intensity={18}
        />

        <pointLight
          position={[3, 1, 2]}
          color="#719cff"
          intensity={5}
        />

        <Suspense fallback={null}>
          <Character config={config} />

          <ContactShadows
            position={[0, -1.65, 0]}
            opacity={0.4}
            scale={5}
            blur={2.5}
            far={4}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
