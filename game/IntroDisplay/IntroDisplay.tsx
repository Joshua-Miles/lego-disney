import { Center, Environment, Hud, OrbitControls, OrthographicCamera, PerspectiveCamera } from "@react-three/drei";
import { PerspectiveCameraProps, useFrame, useLoader } from "@react-three/fiber";
import { charactersIndex } from "characters";
import { SinglePlayerDanceDisplay } from "game/DanceDisplay";
import { useGame } from "game/GameContext";
import { ForwardedRef, forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import { opacity } from "react-native-reanimated/lib/typescript/Colors";
import { InputListeners, legoToVector, METERS_PER_PLATE, Minifigure, MinifigureAnimation, ModelObject, Player1, SinglePlayerDanceHud, SinglePlayerDanceHudProps, TrackingLight, Typography, useDance, useHudUnits, useInputListeners, useLatestCallback, useModelObject, useSequence, useSong, useSteps } from "shared";
import { PlayerDance } from "shared/Dance/Dance";
import { Texture, TextureLoader } from "three";

const stage = {
    name: 'stage',
    obj: require('./stage.obj'),
    mtl: require('./stage.mtl')

}

const castleSpec = {
    name: 'castle',
    obj: require('./castle.obj'),
    mtl: require('./castle.mtl')
}


export function IntroDisplay({ canvas }: { canvas: HTMLCanvasElement }) {
    const game = useGame();
    const track = useSong(require('./when-you-wish.mp3'));
    const secondTrack = useSong(require('./fantasmic.mp3'));
    const steps = useSteps(require('./opening.sm'), 'single-expert');
    const dance = useDance(track, steps, 1, () => { }, false);
    const castle = useModelObject(castleSpec)
    const logoRef = useRef<any>(null);
    const titleRef = useRef<any>(null);
    const hud = useHudUnits();
    const [lego] = useLoader(TextureLoader, [
        require('./lego.png').uri,
    ])

    const camera = useRef<CameraRef>(null);

    function onFinished() {
        game.finishIntro()
    }

    const sequence = useSequence({ hasStarted: true, onFinished }, [
        'start',
        'castle',
        'logo'
    ])


    useInputListeners(!game.isIntroFinished, Player1, {
        onStart() {
            if (!sequence.hasPassed('start')) {
                sequence.next();
                track?.playAsync()
                document.body?.requestFullscreen();
            }
        }
    })

    const syncSequenceToTrack = useLatestCallback(async () => {
        const status = await track?.getStatusAsync();
        const secondStatus = await secondTrack?.getStatusAsync();
        if (!status || !status.isLoaded || !secondStatus?.isLoaded) return;
        const pos = status.positionMillis;
        if (sequence.isAt('castle') && pos > 25000) sequence.next();
        if (sequence.isAt('logo') && pos > 30000) sequence.next();
        const fadeDuration = 2000;
        const fadeElapse = pos - 25000;
        const opacity = fadeElapse / fadeDuration;
        if (logoRef.current && titleRef.current) {
            logoRef.current.opacity = opacity;
            titleRef.current.opacity = opacity;
        }
        if (pos > 28000 && !secondStatus?.isPlaying) {
            secondTrack?.playAsync()
        }
    });

    const pauseTrack = useLatestCallback(() => track?.pauseAsync())
    const pauseSecondTrack = useLatestCallback(() => secondTrack?.pauseAsync())

    useEffect(() => {
        // onFinished()
        const interval = setInterval(syncSequenceToTrack, 10);
        return () => {
            clearInterval(interval);
            pauseTrack()
            pauseSecondTrack()
        }
    }, [])

    return (
        <>
            <color attach="background" args={['black']} />
            {sequence.hasPassed('start') &&
                <>
                    <Environment
                        files={require('./skyhdr.hdr')}
                        background
                        backgroundIntensity={.2}
                        backgroundRotation={[0, Math.PI / 2, 0]}
                        environmentRotation={[0, Math.PI / 2, 0]}
                    />
                    <mesh
                        rotation={[-Math.PI / 2, 0, 0]} // Rotate 90 degrees to lay completely flat
                        position={[0, 0, 0]}           // Push down slightly so objects sit on it
                        receiveShadow
                    >
                        <circleGeometry args={[75, 64]} />
                        <meshStandardMaterial color="#265e34" roughness={0.8} />
                    </mesh>
                    <ModelObject
                        source={castleSpec}
                        metersPerStud={20}
                        position={{ studsX: 0, platesY: 0, studsZ: 0, rotationDeg: 0 }}
                    />
                </>
            }
            <Hud>
                {!sequence.hasPassed('start') && <Center>
                    <Typography variant="menu" blinky>
                        Press "Start" to Begin
                    </Typography>
                </Center>}
                {(sequence.hasReached('logo') || game.isIntroFinished) && (
                    <group>
                        <Center top position={[-1, -3.75, 0]}>
                            <mesh position={[-.2, 0, 0]} rotation={[0, 0, 0]} >
                                <boxGeometry args={[2, 2, .1]} />
                                <meshStandardMaterial
                                    map={lego}
                                    transparent
                                    ref={logoRef}
                                    opacity={0}
                                />
                            </mesh>
                            <Typography variant="titleNoOutline" position={[1.5, -0.5, 0]} materialProps={{
                                transparent: true,
                                opacity: 0,
                                ref: titleRef
                            }}>
                                Disney
                            </Typography>
                        </Center>
                    </group>
                )}
                <OrthographicCamera
                    makeDefault
                    position={[0, 0, 10]}
                    zoom={100}
                />
                <ambientLight intensity={1} />
                <directionalLight intensity={6} position={[5, 1, 5]} />;
            </Hud>
            <TrackingCamera
                makeDefault
                ref={camera}
                target={[5, 20, 4.5]}
                position={[3, 20, 4.5]}
                animation={sequence.hasPassed('start') ? animation : null}
                rotation={[0, 0, 0]}
            />
            <TrackingLight />
        </>
    );
}

type Triple = [number, number, number]


type CameraAnimationNode = {
    type: 'linear'
    duration: number;
    target: Triple
    position: Triple
}

class CameraAnimation {
    private startingTarget: Triple;
    private startingPosition: Triple;
    private nodes: CameraAnimationNode[] = [];

    constructor(startingTarget: Triple, startingPosition: Triple) {
        this.startingTarget = startingTarget;
        this.startingPosition = startingPosition;
    }

    moveLinear(duration: number, target: Triple, position: Triple) {
        this.nodes.push({
            type: 'linear',
            duration,
            target,
            position
        })
        return this;
    }

    wait(duration: number) {
        const lastNode = this.nodes[this.nodes.length - 1];
        const target = lastNode?.target ?? this.startingTarget;
        const position = lastNode?.position ?? this.startingPosition;
        this.nodes.push({
            type: 'linear',
            duration,
            target,
            position
        })
        return this;
    }

    getCoordinates(elapsed: number) {
        let target = this.startingTarget;
        let position = this.startingPosition;
        for (let node of this.nodes) {
            if (elapsed < node.duration) {
                const progress = Math.min(elapsed / node.duration, 1);
                target = target.map((a, i) => this.linear(a, node.target[i], progress)) as Triple;
                position = position.map((a, i) => this.linear(a, node.position[i], progress)) as Triple;
                break;
            } else {
                elapsed -= node.duration;
                target = node.target;
                position = node.position;
            }
        }
        return { target, position }
    }

    private linear(a: number, b: number, progress: number) {
        return a + (b - a) * progress;
    }
}

const animation = new CameraAnimation([5, 21, 4.5], [3, 20, 4.5])
    .moveLinear(3000, [5, 21, 4.5], [3, 20, 4.5])
    .moveLinear(2000, [5, 20.5, 4.5], [3, 20, 4.5])
    .moveLinear(7000, [5, 13, 4.5], [-4, 13, 4.5])
    .moveLinear(3000, [5, 10, 4.5], [-1, 10, -2.5])
    .moveLinear(3000, [5, 7, 4.5], [2, 7, -8.5])
    .moveLinear(3000, [5, 5, 4.5], [5, 4, -14.5])
    .moveLinear(3000, [5, 5, 4.5], [5, 4, -22])



type CameraRef = {
    startAnimation(animation: CameraAnimation): void;
}

const TrackingCamera = forwardRef(({ animation, target, ...props }: PerspectiveCameraProps & { makeDefault: boolean, animation?: CameraAnimation | null, target: [number, number, number] }, ref: ForwardedRef<CameraRef>) => {
    const cameraRef = useRef<any>(null);

    function startAnimation(animation: CameraAnimation) {
        animationState.startTime = Date.now();
        animationState.animation = animation;
    }

    useImperativeHandle(ref, () => ({
        startAnimation
    }))

    type AnimationState = {
        startTime: number | null
        animation: CameraAnimation | null
    }

    const { current: animationState } = useRef<AnimationState>({
        startTime: null,
        animation: null
    });

    function animate() {
        if (animationState.startTime === null || animationState.animation === null) {
            cameraRef.current.lookAt(...target)
            return;
        }
        const now = Date.now();
        const elapsed = now - animationState.startTime;
        const next = animationState.animation.getCoordinates(elapsed)
        cameraRef.current.position.set(...next.position)
        cameraRef.current.lookAt(...next.target)
    }

    useFrame(() => {
        animate()
    })

    useEffect(() => {
        if (animation && animationState.animation !== animation) startAnimation(animation)
    }, [animation])

    return (
        <PerspectiveCamera
            ref={cameraRef}
            {...props}
        />
    )
})
