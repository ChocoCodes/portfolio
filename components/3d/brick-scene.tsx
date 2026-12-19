'use client';

import { Suspense, useMemo, useState, useRef } from 'react';
import { Canvas, type ThreeElements } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { FiCornerUpLeft, FiPlus } from 'react-icons/fi';
import { Mesh, MeshStandardMaterial, Plane, Vector3 } from 'three';

interface BrickProps {
    position: [
        x: number,
        y: number,
        z: number
    ];
    rotated?: boolean;
    onPointerDown?: ThreeElements['group']['onPointerDown'];
    onPointerMove?: ThreeElements['group']['onPointerMove'];
    onPointerUp?: ThreeElements['group']['onPointerUp'];
    onPointerCancel?: ThreeElements['group']['onPointerCancel'];
    onContextMenu?: ThreeElements['group']['onContextMenu'];
    onPointerOver?: ThreeElements['group']['onPointerOver'];
    onPointerOut?: ThreeElements['group']['onPointerOut'];
    onClick?: ThreeElements['group']['onClick'];
}

type BrickPlacement = {
    x: number;
    layer: number;
    z: number;
    rotated: boolean;
}

function getPlacementLayer(
    bricks: BrickPlacement[],
    x: number,
    z: number,
    rotated: boolean
) {
    const width = rotated ? 2 : 4;
    const depth = rotated ? 4 : 2;

    return bricks.reduce((layer, brick) => {
        const placedWidth = brick.rotated ? 2 : 4;
        const placedDepth = brick.rotated ? 4 : 2;

        const overlaps =
            Math.abs(brick.x - x) < (width + placedWidth) / 2 &&
            Math.abs(brick.z - z) < (depth + placedDepth) / 2;

        return overlaps ? Math.max(layer, brick.layer + 1) : layer;
    }, 0);
}

const MAX_BRICKS = 6;
const STUD_SPACING = 8;
const BRICK_HEIGHT = 9.6;
const ground = new Plane(new Vector3(0, 1, 0), 0);

const brickMaterial = new MeshStandardMaterial({
    color: '#ffc933',
    roughness: 0.32,
    metalness: 0,
});

const Brick = ({ position, rotated = false, ...pointerHandlers }: BrickProps) => {
    const { scene } = useGLTF('/models/2x4brick.glb');
    const model = useMemo(() => {
        const copy = scene.clone();

        copy.traverse(object => {
            if (object instanceof Mesh) {
                object.material = brickMaterial;
            }
        });

        return copy;
    }, [scene]);

    return (
        <group position={ position } { ...pointerHandlers }>
            <group rotation={ [0, rotated ? Math.PI / 2 : 0, 0]}>
                <primitive                     
                    object={model}
                    position={[16, -2.4, 5.6]}
                    rotation={[Math.PI / 2, 0, 0]} 
                />
            </group>
        </group>
    )
}

export const BrickScene = () => {
    const [target, setTarget] = useState({ x: 5, z: 0 });
    const [placedBricks, setPlacedBricks] = useState<BrickPlacement[]>([
        { x: 0, layer: 0, z: 0, rotated: false },
    ]);
    const [rotated, setRotated] = useState(false);
    const [isBrickSelected, setIsBrickSelected] = useState(false);
    const [hasLooseBrick, setHasLooseBrick] = useState(false);
    const pickedUpBrick = useRef<BrickPlacement | null>(null);
    const wasSelectedOnPress = useRef(false);
    const pressStart = useRef<{ x: number; y: number } | null>(null);
    const grabOffset = useRef({ x: 0, z: 0 });
    const isOverLooseBrick = useRef(false);
    const canAddBrick = !hasLooseBrick && placedBricks.length < MAX_BRICKS;

    const GRID_STUDS = 16;

    function clampTarget(x: number, z: number, rotated: boolean) {
        const halfGrid = GRID_STUDS / 2;
        const maxX = halfGrid - (rotated ? 1 : 2);
        const maxZ = halfGrid - (rotated ? 2 : 1);

        return {
            x: Math.max(-maxX, Math.min(maxX, x)),
            z: Math.max(-maxZ, Math.min(maxZ, z)),
        };
    }

    const placeBrick = ({ x, z }: { x: number; z: number }) => {
        setPlacedBricks(bricks => {
            if (bricks.length >= MAX_BRICKS) return bricks;

            const layer = getPlacementLayer(bricks, x, z, rotated);

            return [...bricks, { x, layer, z, rotated }];
        });

        setTarget({ x: 5, z: 0 });
        setIsBrickSelected(false);
        setRotated(false);
        setHasLooseBrick(false);
        pickedUpBrick.current = null;
    };

    const pickUpBrick = (brick: BrickPlacement) => {
        if (hasLooseBrick) return;

        const supportsAnotherBrick = placedBricks.some(other =>
            other.layer === brick.layer + 1 &&
            Math.abs(other.x - brick.x) <
                ((brick.rotated ? 2 : 4) + (other.rotated ? 2 : 4)) / 2 &&
            Math.abs(other.z - brick.z) <
                ((brick.rotated ? 4 : 2) + (other.rotated ? 4 : 2)) / 2
        );

        if (supportsAnotherBrick) return;
        pickedUpBrick.current = brick;

        setPlacedBricks(bricks => bricks.filter(placed => placed !== brick));
        setTarget({ x: brick.x, z: brick.z });
        setRotated(brick.rotated);
        setIsBrickSelected(true);
        setHasLooseBrick(true);
    };

    const undoPlacement = () => {
        setPlacedBricks(bricks => bricks.length > 1 ? bricks.slice(0, -1) : bricks);
    };

    const previewLayer = getPlacementLayer(placedBricks, target.x, target.z, rotated);

    return (
        <div className="relative h-full w-full"
            onContextMenu={event => {
                if (!hasLooseBrick || !isBrickSelected || !isOverLooseBrick.current) return;

                event.preventDefault();
                const nextRotated = !rotated;
                setTarget(current => clampTarget(current.x, current.z, nextRotated));
                setRotated(nextRotated);
            }}
        >
            <Canvas
                camera={{
                    position: [105, 120, 145],
                    fov: 42,
                }}
                frameloop="demand"
                dpr={[1, 1.5]}
                gl={{
                    antialias: true,
                    alpha: true,
                }}
            >
                <hemisphereLight args={['#fff7ef', '#9aa8bf', 1.1]} />
                <directionalLight position={[6, 10, 5]} intensity={2} />
                <directionalLight position={[-5, 3, -4]} intensity={0.65} />
                <gridHelper
                    args={[STUD_SPACING * GRID_STUDS, GRID_STUDS, '#94a3b8', '#cbd5e1']}
                    position={[0, -0.05, 0]}
                />
                <OrbitControls
                    target={[0, 0, 0]}
                    enabled={!isBrickSelected}
                    enablePan={false}
                    enableZoom
                    minDistance={100}
                    maxDistance={200}
                    minPolarAngle={0.15}
                    maxPolarAngle={Math.PI / 2 - 0.15}
                />
                <Suspense fallback={ null }>
                    {placedBricks.map(brick => {
                        const { x, layer, z, rotated } = brick;

                        return (
                            <Brick
                                key={`${x}-${layer}-${z}`}
                                position={[
                                    x * STUD_SPACING,
                                    layer * BRICK_HEIGHT,
                                    z * STUD_SPACING,
                                ]}
                                rotated={rotated}
                                onClick={event => {
                                    event.stopPropagation();
                                    pickUpBrick(brick);
                                }}
                            />
                        );
                    })}
                    {hasLooseBrick && (
                        <Brick
                            position={[
                                target.x * STUD_SPACING,
                                previewLayer * BRICK_HEIGHT,
                                target.z * STUD_SPACING,
                            ]}
                            rotated={ rotated }
                            onPointerDown={event => {
                                if (event.button !== 0) return;

                                event.stopPropagation();
                                wasSelectedOnPress.current = isBrickSelected;
                                setIsBrickSelected(true);
                                pressStart.current = { x: event.clientX, y: event.clientY };

                                const hit = event.ray.intersectPlane(ground, new Vector3());
                                if (!hit) return;

                                grabOffset.current = {
                                    x: target.x * STUD_SPACING - hit.x,
                                    z: target.z * STUD_SPACING - hit.z,
                                };

                                (event.target as Element).setPointerCapture(event.pointerId);
                            }}
                            onPointerMove={event => {
                                if (!(event.target as Element).hasPointerCapture(event.pointerId)) return;

                                const hit = event.ray.intersectPlane(ground, new Vector3());
                                if (!hit) return;

                                setTarget(clampTarget(
                                    Math.round((hit.x + grabOffset.current.x) / STUD_SPACING),
                                    Math.round((hit.z + grabOffset.current.z) / STUD_SPACING),
                                    rotated
                                ));
                            }}
                            onPointerUp={event => {
                                if (event.button !== 0) return;
                                const element = event.target as Element;
                                if (!element.hasPointerCapture(event.pointerId)) return;

                                element.releasePointerCapture(event.pointerId);
                                const start = pressStart.current;
                                pressStart.current = null;

                                if (!start) return;

                                if (Math.hypot(event.clientX - start.x, event.clientY - start.y) < 5) {
                                    if (wasSelectedOnPress.current) {
                                        const original = pickedUpBrick.current;

                                        if (original) {
                                            setPlacedBricks(bricks => [...bricks, original]);
                                            setHasLooseBrick(false);
                                            pickedUpBrick.current = null;
                                        }

                                        setIsBrickSelected(false);
                                    }

                                    return;
                                }

                                const hit = event.ray.intersectPlane(ground, new Vector3());
                                if (!hit) return;

                                placeBrick(clampTarget(
                                    Math.round((hit.x + grabOffset.current.x) / STUD_SPACING),
                                    Math.round((hit.z + grabOffset.current.z) / STUD_SPACING),
                                    rotated
                                ));
                            }}
                            onPointerCancel={event => {
                                (event.target as Element).releasePointerCapture(event.pointerId);
                            }}
                            onPointerOver={() => {
                                isOverLooseBrick.current = true;
                            }}
                            onPointerOut={() => {
                                isOverLooseBrick.current = false;
                            }}
                        />
                    )}
                </Suspense>
            </Canvas>
            <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center gap-x-3 gap-y-2">
                <button
                    type="button"
                    aria-label="Add brick"
                    onClick={ () => setHasLooseBrick(true) }
                    disabled={ !canAddBrick }
                    className="grid size-11 place-items-center rounded-lg border border-accent bg-background text-accent enabled:hover:bg-accent enabled:hover:text-background disabled:opacity-40"
                >
                    <FiPlus aria-hidden="true" className="size-5" />
                </button>
                <button
                    type="button"
                    aria-label="Undo last brick placement"
                    onClick={undoPlacement}
                    disabled={placedBricks.length <= 1}
                    className="grid size-11 place-items-center rounded-lg border border-accent bg-background text-accent enabled:hover:bg-accent enabled:hover:text-background disabled:opacity-40"
                >
                    <FiCornerUpLeft aria-hidden="true" className="size-5" />
                </button>
                <p className="italic font-manrope text-sm leading-snug text-secondary">
                    Inspired by LEGO set 4000044. Six bricks, nearly a billion ways to build.
                </p>
            </div>
        </div>
    )
}