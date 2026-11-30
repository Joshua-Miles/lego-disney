import { OrbitControls } from "@react-three/drei/native"
import { Canvas, GroupProps, ThreeElements, useFrame, useLoader, useThree } from "@react-three/fiber/native"
import { Character } from "characters"
import { Button, Column } from "designer-m3"
import { ForwardedRef, forwardRef, Ref, useEffect, useMemo, useRef, useState } from "react"
import { Platform } from "react-native"
import { METERS_PER_STUD, ModelObjectModuleSource, TrackingLight, useModelObject } from "shared"
import { Box3, FileLoader, Vector3, Group, Object3DEventMap, TextureLoader, Shape, ExtrudeGeometry, Euler, Plane, FrontSide, PlaneGeometry, MeshBasicMaterial, Mesh, DoubleSide, Quaternion } from "three"
import { MTLLoader } from "three/examples/jsm/loaders/MTLLoader"
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader"

export type AnimationTarget = 'upperBody' | 'head' | 'leftArm' | 'rightArm' | 'leftLeg' | 'rightLeg'

const animationTargets: AnimationTarget[] = ['upperBody', 'head', 'leftArm', 'rightArm', 'leftLeg', 'rightLeg']

export type MinifigureAnimationStep = {
    duration: number;
    movements: {
        target: AnimationTarget;
        to: [number, number, number]
    }[]
}

export type MinifigureAnimation = {
    id: string;
    repeat: boolean;
    steps: MinifigureAnimationStep[];
    resetOnEnd: AnimationTarget[]
}

export type MinifigureProps = Omit<GroupProps, 'animations'> & {
    animations?: (MinifigureAnimation | null)[]
    character: Character
}

class RunningAnimation {
    private getRig: () => Record<AnimationTarget, Group<Object3DEventMap>>
    private animation: MinifigureAnimation;
    private currentStep: number | null;
    private stepStartedAt: number;
    private startPositions: Record<AnimationTarget, [number, number, number]>

    constructor(getRig: () => Record<AnimationTarget, Group<Object3DEventMap>>, animation: MinifigureAnimation) {
        this.getRig = getRig;
        this.animation = animation;
        this.currentStep = 0;
        this.stepStartedAt = Date.now();
        this.startPositions = this.getStartPosition();
    }

    get id() {
        return this.animation.id;
    }

    public animate() {
        if (this.currentStep === null) return;
        const currentStep = this.animation.steps[this.currentStep];
        const timeElapsed = Date.now() - this.stepStartedAt;
        const percentComplete = timeElapsed / currentStep.duration;
        if (percentComplete >= 1) {
            this.stepStartedAt = Date.now();
            this.currentStep = this.currentStep + 1;
            this.startPositions = this.getStartPosition();
            if (this.currentStep === this.animation.steps.length) {
                if (this.animation.repeat) {
                    this.currentStep = 0;
                } else {
                    this.currentStep = null
                }
            }
            return
        }
        for (let movement of currentStep.movements) {
            const rotation = movement.to.map((to, i) => {
                const from = this.startPositions[movement.target][i]
                const amountMoved = (to - from) * percentComplete;
                return from + amountMoved;
            })
            this.getRig()[movement.target].setRotationFromEuler(new Euler(...rotation))
        }
    }

    public reset() {
        const start = new Euler(0, 0, 0)
        for (let animationTarget of this.animation.resetOnEnd) {
            this.getRig()[animationTarget].setRotationFromEuler(start)
        }
    }

    private getStartPosition() {
        const startPositions: Partial<Record<AnimationTarget, [number, number, number]>> = {};
        for (let animationTarget of animationTargets) {
            const { x, y, z } = this.getRig()[animationTarget].rotation;
            startPositions[animationTarget] = [x, y, z];
        }
        return startPositions as Record<AnimationTarget, [number, number, number]>;
    }


}

class AnimationManager {
    private getRig: () => Record<AnimationTarget, Group<Object3DEventMap>>
    private animations: RunningAnimation[] = [];

    constructor(getRig: () => Record<AnimationTarget, Group<Object3DEventMap>>) {
        this.getRig = getRig;
    }

    public setAnimations(animations: MinifigureAnimation[]) {
        for (let setAnimation of animations) {
            const match = this.animations.find(runningAnimation => runningAnimation.id === setAnimation.id);
            if (!match) this.startAnimation(setAnimation);
        }
        for (let runningAnimation of this.animations) {
            const match = animations.find(setAnimation => runningAnimation.id === setAnimation.id);
            if (!match) this.stopAnimation(runningAnimation);
        }
    }

    public animate() {
        for (let runningAnimation of this.animations) {
            runningAnimation.animate();
        }
    }

    private startAnimation(animation: MinifigureAnimation) {
        const runningAnimation = new RunningAnimation(this.getRig, animation);
        this.animations.push(runningAnimation);
    }

    private stopAnimation(animation: RunningAnimation) {
        animation.reset();
        const index = this.animations.indexOf(animation);
        this.animations.splice(index, 1);
    }
}

export const Minifigure = forwardRef(({ animations = [], character, ...props }: MinifigureProps, ref: Ref<Group<Object3DEventMap>>) => {
    const upperBody = useRef<Group<Object3DEventMap>>(null);
    const head = useRef<Group<Object3DEventMap>>(null);
    const leftArm = useRef<Group<Object3DEventMap>>(null);
    const rightArm = useRef<Group<Object3DEventMap>>(null);
    const leftLeg = useRef<Group<Object3DEventMap>>(null);
    const rightLeg = useRef<Group<Object3DEventMap>>(null);

    const rig: () => Record<AnimationTarget, Group<Object3DEventMap>> = () => ({
        upperBody: upperBody.current as Group<Object3DEventMap>,
        head: head.current as Group<Object3DEventMap>,
        leftArm: leftArm.current as Group<Object3DEventMap>,
        rightArm: rightArm.current as Group<Object3DEventMap>,
        leftLeg: leftLeg.current as Group<Object3DEventMap>,
        rightLeg: rightLeg.current as Group<Object3DEventMap>,
    })

    const { current: animationManager } = useRef<AnimationManager>(new AnimationManager(rig));

    useEffect(() => {
        animationManager.setAnimations(animations.filter(animation => animation !== null))
    }, animations)

    useFrame(({ clock }) => {
        animationManager.animate();
    })

    return (
        <group scale={0.5} {...props} ref={ref}>
            <group ref={upperBody} position={[0, 0.85, 0]}>
                <group ref={head} position={[0, 2.5, 0]} rotation={[0, 0, 0]}>
                    {character.hair && <CharacterPiece source={character.hair} position={character.hair.position ?? [0, 0, 0]} />}
                    <CharacterPiece source={character.head} position={character.head.position ?? [0, .05, 0]} />
                    {character.face && <Face source={character.face} />}
                </group>
                <CharacterPiece source={character.torso} position={[0, 1.35, 0]} />
                {character.bodyWear && <CharacterPiece source={character.bodyWear} position={character.bodyWear.position ?? [0, 0, 0]} />}
                <group ref={leftArm} position={character.leftArm.position ?? [.95, 1.45, 0]} rotation={[0, 0, 0]}>
                    <CharacterPiece source={character.leftArm} position={ [.01, -.4, -.1]} />
                    {character.leftHand && <CharacterPiece source={character.leftHand} position={[.35, -.9, -.5]} />}
                </group>
                <group ref={rightArm} position={character.rightArm.position ??  [-.95, 1.45, 0]} rotation={[0, 0, 0]}>
                    <CharacterPiece source={character.rightArm} position={[-.01, -.4, -.1]} />
                    {character.rightHand && <CharacterPiece source={character.rightHand} position={[-.35, -.9, -.5]} />}
                </group>
                {character.waist && <CharacterPiece source={character.waist} position={[0, 0, 0]} />}
            </group>
            <group ref={leftLeg} position={character.leftLeg.position ?? [.55, .5, 0]}>
                <CharacterPiece source={character.leftLeg} position={[0, -.5, -.05]} />
            </group>
            <group ref={rightLeg} position={character.rightLeg.position ?? [-.55, .5, 0]} >
                <CharacterPiece source={character.rightLeg} position={[0, -.5, -.05]} />
            </group>
        </group>
    )
})

type MinifigureAvatarProps = MinifigureProps & {
    disabled?: boolean;
    ringColor?: string;
}


export function MinifigureAvatar({ animations, character, disabled = false, ringColor = "blue", ...props }: MinifigureAvatarProps) {
    const upperBody = useRef<Group<Object3DEventMap>>(null);
    const head = useRef<Group<Object3DEventMap>>(null);
    const leftArm = useRef<Group<Object3DEventMap>>(null);
    const rightArm = useRef<Group<Object3DEventMap>>(null);

    const clippingPlanes = useMemo(() => [
        new Plane(new Vector3(0, 1, 0), 0),
        new Plane(new Vector3(0, 1, 0), 0),
        new Plane(new Vector3(0, 1, 0), 0),
        new Plane(new Vector3(0, 1, 0), 0)
    ], [])

    const floor1 = useRef<Mesh>(null);
    const floor2 = useRef<Mesh>(null);
    const floor3 = useRef<Mesh>(null);
    const floor4 = useRef<Mesh>(null);

    useFrame(() => {
        [floor1, floor2, floor3, floor4].forEach((floor, i) => {
            if (floor.current) {
                const meshPosition = new Vector3();
                const meshQuaternion = new Quaternion();
                floor.current.getWorldPosition(meshPosition);
                floor.current.getWorldQuaternion(meshQuaternion)
                const planeNormal = new Vector3(0, 0, i < 2 ? -1 : 1);
                planeNormal.applyQuaternion(meshQuaternion);
                clippingPlanes[i].setFromNormalAndCoplanarPoint(planeNormal, meshPosition);
            }
        })
    })

    return (
        <>
            <group scale={1} {...props}>
                <group ref={upperBody} position={[0, 0.85, 0]}>
                    <group ref={head} position={[0, 2.5, 0]} rotation={[0, 0, 0]}>
                        {character.hair && <CharacterPiece source={character.hair} position={character.hair.position ?? [0, 0, 0]} clippingPlanes={clippingPlanes} />}
                        <CharacterPiece source={character.head} position={character.head.position ?? [0, .05, 0]} clippingPlanes={clippingPlanes} />
                        {character.face && <Face source={character.face} />}
                    </group>
                    <CharacterPiece source={character.torso} position={[0, 1.35, 0]} clippingPlanes={clippingPlanes} />
                    {character.bodyWear && <CharacterPiece source={character.bodyWear} position={character.bodyWear.position ?? [0, 0, 0]} clippingPlanes={clippingPlanes} />}
                    <group ref={leftArm} position={[.95, 1.45, 0]} rotation={[0, 0, 0]}>
                        <CharacterPiece source={character.leftArm} position={[.01, -.4, -.1]} clippingPlanes={clippingPlanes} />
                    </group>
                    <group ref={rightArm} position={[-.95, 1.45, 0]} rotation={[0, 0, 0]}>
                        <CharacterPiece source={character.rightArm} position={[-.01, -.4, -.1]} clippingPlanes={clippingPlanes} />
                    </group>
                </group>


                <mesh ref={floor1} position={[0, 1.8, 0]} rotation={[Math.PI / 2, Math.PI / 8, 0]} visible={true}>
                    <planeGeometry args={[.5, .5]} />
                    <meshBasicMaterial color="blue" side={DoubleSide} />
                </mesh>
                <mesh ref={floor2} position={[0, 1.8, 0]} rotation={[Math.PI / 2, -(Math.PI / 8), 0]} visible={true}>
                    <planeGeometry args={[.5, .5]} />
                    <meshBasicMaterial color="blue" side={DoubleSide} />
                </mesh>
                <mesh ref={floor3} position={[0, 4.65, 0]} rotation={[Math.PI / 2, (Math.PI / 8), 0]} visible={true}>
                    <planeGeometry args={[.5, .5]} />
                    <meshBasicMaterial color="blue" side={DoubleSide} />
                </mesh>
                <mesh ref={floor4} position={[0, 4.65, 0]} rotation={[Math.PI / 2, -(Math.PI / 8), 0]} visible={true}>
                    <planeGeometry args={[.5, .5]} />
                    <meshBasicMaterial color="blue" side={DoubleSide} />
                </mesh>

                <mesh position={[0, 3.2, -1]} rotation={[Math.PI, 0, 0]}>
                    <ringGeometry args={[1.3, 1.5, 40]} />
                    <meshBasicMaterial color={ringColor} />
                </mesh>

                {disabled && (
                    <mesh position={[0, 3.2, -1]} rotation={[Math.PI, 0, 0]} >
                        <circleGeometry args={[1.3, 40]} />
                        <meshBasicMaterial color="gray" transparent opacity={0.5} />
                    </mesh>
                )}
            </group>
        </>
    )
}

type FaceProps = {
    source: string
}

function asset(asset: any) {
    if (Platform.OS === 'web') {
        return asset.uri
    } else {
        return asset;
    }
}

function Face({ source }: FaceProps) {
    const [one] = useLoader(TextureLoader, [
        asset(source),
    ])

    return (
        <mesh rotation={[0, 0, 0]} position={[0, 0, -.05]}>
            <cylinderGeometry args={[
                .65,
                .65,
                1,
                10,

            ]} />
            <meshBasicMaterial attach="material-0" map={one} transparent />
        </mesh>
    )
}

type CharacterPieceProps = {
    source: ModelObjectModuleSource
    position: [number, number, number]
    rotation?: [number, number, number]
    clippingPlanes?: Plane[]
}

const CharacterPiece = forwardRef(({ source, position, rotation, clippingPlanes }: CharacterPieceProps, ref: ForwardedRef<Group<Object3DEventMap>>) => {
    const { object, center } = useModelObject(source)

    useEffect(() => {
        if (object && clippingPlanes) {
            object.traverse(child => {
                child.castShadow = true;
                if (child.type == 'Mesh') {
                    // @ts-ignore
                    child.material.clippingPlanes = clippingPlanes;
                    // @ts-ignore
                    child.material.clipShadows = true;
                    // @ts-ignore
                    child.material.side = FrontSide;

                    // @ts-ignore
                    if (Array.isArray(child.material)) {
                        // @ts-ignore
                        child.material.forEach(material => {
                            material.clippingPlanes = clippingPlanes;
                            // @ts-ignore
                            material.clipShadows = true;
                            // @ts-ignore
                            material.side = FrontSide;
                        })
                    }
                }
            })
        }
    }, [object])

    if (!object || !center) return null;

    const [x, y, z] = position;
    return (
        <primitive
            ref={ref}
            scale={0.05}
            object={object}
            rotation={rotation}
            position={[
                -center.x * 0.05 + x,
                -center.y * 0.05 + y,
                -center.z * 0.05 + z
            ]}

        >
        </primitive>
    )
})
