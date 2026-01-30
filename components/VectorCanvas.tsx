'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { startDrawing, addPointToLine, finishDrawing } from '@/store/slices/editorSlice';
import { useRef } from 'react';
import * as THREE from 'three';

function VectorLines() {
  const lines = useSelector((state: RootState) => state.editor.lines);
  const currentLine = useSelector((state: RootState) => state.editor.currentLine);
  const selectedColor = useSelector((state: RootState) => state.editor.selectedColor);
  const isDrawing = useSelector((state: RootState) => state.editor.isDrawing);

  return (
    <>
      {/* Render completed lines */}
      {lines.map((line) => (
        <line key={line.id}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={line.points.length}
              array={new Float32Array(line.points.flat())}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color={line.color} linewidth={2} />
        </line>
      ))}

      {/* Render current drawing line */}
      {isDrawing && currentLine.length > 0 && (
        <line>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={currentLine.length}
              array={new Float32Array(currentLine.flat())}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color={selectedColor} linewidth={2} />
        </line>
      )}
    </>
  );
}

function DrawingPlane() {
  const dispatch = useDispatch();
  const isDrawing = useSelector((state: RootState) => state.editor.isDrawing);
  const planeRef = useRef<THREE.Mesh>(null);

  const handleClick = (event: any) => {
    event.stopPropagation();
    const point = event.point;
    const position: [number, number, number] = [point.x, point.y, point.z];

    if (!isDrawing) {
      dispatch(startDrawing(position));
    } else {
      dispatch(addPointToLine(position));
    }
  };

  return (
    <mesh
      ref={planeRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0, 0]}
      onClick={handleClick}
    >
      <planeGeometry args={[1000, 1000]} />
      <meshBasicMaterial visible={false} />
    </mesh>
  );
}

export default function VectorCanvas() {
  const dispatch = useDispatch();
  const isDrawing = useSelector((state: RootState) => state.editor.isDrawing);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === 'Escape') {
      if (isDrawing) {
        dispatch(finishDrawing());
      }
    }
  };

  return (
    <div
      className="h-full w-full bg-darkBg"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <Canvas
        camera={{ position: [10, 10, 10], fov: 75 }}
        gl={{ antialias: true }}
      >
        {/* Ambient light */}
        <ambientLight intensity={0.5} />

        {/* Grid */}
        <Grid
          args={[100, 100]}
          cellSize={1}
          cellThickness={0.5}
          cellColor="#39FF14"
          sectionSize={10}
          sectionThickness={1}
          sectionColor="#39FF14"
          fadeDistance={50}
          fadeStrength={1}
          infiniteGrid
        />

        {/* Origin marker */}
        <mesh position={[0, 0.01, 0]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshBasicMaterial color="#FF0040" />
        </mesh>

        {/* Drawing plane */}
        <DrawingPlane />

        {/* Vector lines */}
        <VectorLines />

        {/* Orbit controls with right-click rotation and wheel zoom */}
        <OrbitControls
          makeDefault
          enableRotate={true}
          enablePan={true}
          enableZoom={true}
          mouseButtons={{
            LEFT: undefined,
            MIDDLE: THREE.MOUSE.DOLLY,
            RIGHT: THREE.MOUSE.ROTATE,
          }}
        />
      </Canvas>

      {/* Instructions overlay */}
      <div className="absolute top-4 left-4 bg-darkPanel/90 p-4 rounded border border-neonGreen/30 text-sm space-y-1">
        <p className="text-neonGreen font-semibold">Controls:</p>
        <p className="text-gray-300">Left Click: Draw points</p>
        <p className="text-gray-300">Right Click + Drag: Rotate camera</p>
        <p className="text-gray-300">Mouse Wheel: Zoom</p>
        <p className="text-gray-300">Enter/Esc: Finish line</p>
      </div>
    </div>
  );
}
