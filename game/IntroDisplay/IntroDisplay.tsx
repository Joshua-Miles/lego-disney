import { Center, Environment, Hud, OrbitControls, OrthographicCamera, PerspectiveCamera } from "@react-three/drei";
import { PerspectiveCameraProps, useFrame, useLoader } from "@react-three/fiber";
import { charactersIndex } from "characters";
import { SinglePlayerDanceDisplay } from "game/DanceDisplay";
import { useGame } from "game/GameContext";
import { ForwardedRef, forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import { InputListeners, legoToVector, Minifigure, MinifigureAnimation, ModelObject, Player1, SinglePlayerDanceHud, SinglePlayerDanceHudProps, TrackingLight, Typography, useDance, useHudUnits, useInputListeners, useLatestCallback, useModelObject, useSequence, useSong, useSteps } from "shared";
import { PlayerDance } from "shared/Dance/Dance";
import { Texture, TextureLoader } from "three";

const stage = {
    name: 'stage',
    obj: require('./stage.obj'),
    mtl: require('./stage.mtl')

}

const showLEGOLogo: CameraAnimation = {
    duration: 1500,
    getCoordinates: p => ([
        -12 * p,
        9,
        12 - (24 * p)
    ])
}

const showSmallAppsLogo: CameraAnimation = {
    duration: 1000,
    getCoordinates: p => ([
        -12 + (24 * p),
        9,
        -12
    ])
}

const showTaylor: CameraAnimation = {
    duration: 1500,
    getCoordinates: p => ([
        12 - (12 * p),
        9,
        -12 + (24 * p)
    ])
}

export function IntroDisplay({ canvas }: { canvas: HTMLCanvasElement }) {
    const game = useGame();
    const track = useSong(require('./opening.mp3'));
    const steps = useSteps(require('./opening.sm'), 'single-expert');
    const dance = useDance(track, steps, 1, () => { }, false);
    const stageObj = useModelObject(stage)

    const camera = useRef<CameraRef>(null);

    function onFinished() {
        game.finishIntro()
    }

    const video = useMemo(() => {
        const video = document.createElement('video');
        video.src = require('./stage-build.mp4')
        Object.assign(video.style, {
            display: 'none',
            position: 'absolute',
            top: '0px',
            width: '100vw',
            height: '100vh'
        })
        document.body.append(video);
        return video;
    }, [])

    const sequence = useSequence({ hasStarted: true, onFinished }, [
        'start',
        'letTheGamesBegin',
        'becky',
        'spacer',
        'cat',
        'spacer2',
        'beginBuild',
        'endBuild',
        'stageIn',
        'danceIn',
        'showLEGOLogo',
        'showSmallAppsLogo',
        'taylorIn',
        'cameraAngle1',
        'cameraAngle2'
    ])

    const allOtherStages = {
        start: null,
        letTheGamesBegin: null,
        becky: null,
        spacer: null,
        cat: null,
        spacer2: null,
        beginBuild: null,
        endBuild: null,
        stageIn: null,
        danceIn: null,
        showLEGOLogo: null,
        showSmallAppsLogo: null,
        taylorIn: null,
        cameraAngle1: null,
        cameraAngle2: null
    }

    useInputListeners(!game.isIntroFinished, Player1, {
        onStart() {
            if (!sequence.hasPassed('start')) {
                sequence.next();
                track?.playAsync()
                document.body?.requestFullscreen();
            }
            if (sequence.hasPassed('letTheGamesBegin') && game.slots.length > 0) {
                track?.setPositionAsync(97000)
                sequence.jumpTo('cameraAngle1')
                game.finishIntro();
            }
        }
    })

    const syncSequenceToTrack = useLatestCallback(async () => {
        const status = await track?.getStatusAsync();
        if (!status || !status.isLoaded) return;
        const pos = status.positionMillis;
        if (sequence.isAt('letTheGamesBegin') && pos > 6000) sequence.next();
        if (sequence.isAt('becky') && pos > 12000) sequence.next();
        if (sequence.isAt('spacer') && pos > 16000) sequence.next();
        if (sequence.isAt('cat') && pos > 22000) sequence.next();
        if (sequence.isAt('spacer2') && pos > 26000) sequence.next();
        if (sequence.isAt('beginBuild') && pos > 35000) sequence.next();
        if (sequence.isAt('endBuild') && pos > 41000) sequence.next();
        if (sequence.isAt('stageIn') && pos > 46000) sequence.next();
        if (sequence.isAt('danceIn') && pos > 49500) sequence.next();
        if (sequence.isAt('showLEGOLogo') && pos > 57500) sequence.next();
        if (sequence.isAt('showSmallAppsLogo') && pos > 65000) sequence.next();
        if (sequence.isAt('taylorIn') && pos > 75000) sequence.next();
        if (sequence.isAt('cameraAngle1') && pos > 85000) sequence.next();
        if (sequence.isAt('cameraAngle2') && pos > 97000) sequence.next();
    });

    const pauseTrack = useLatestCallback(() => track?.pauseAsync())

    useEffect(() => {
        const interval = setInterval(syncSequenceToTrack, 10);
        return () => {
            clearInterval(interval);
            pauseTrack()
        }
    }, [])

    useEffect(() => {
        if (sequence.hasReached('beginBuild') && !game.isIntroFinished) {
            video.style.display = 'block';
            video.play();
        }
    }, [sequence.hasReached('beginBuild')])

    useEffect(() => {
        if (sequence.hasReached('endBuild')) {
            video.style.display = 'none';
        }
    }, [sequence.hasReached('endBuild')])

    const [lego, smallApps, becky, cat, brainAlive] = useLoader(TextureLoader, [
        require('./lego.png').uri,
        require('./small-apps.png').uri,
        require('./becky.png').uri,
        require('./cat.png').uri,
        require('./brain-alive.png').uri,
    ])

    return (
        <>
            <color attach="background" args={['black']} />
            {stageObj.object &&
                <primitive
                    visible={sequence.hasReached('endBuild')}
                    scale={0.5 / 20}
                    object={stageObj.object}
                    rotation={[0, -(Math.PI * .75), 0]}
                    position={legoToVector({
                        studsX: 0,
                        studsZ: 0,
                        platesY: 0
                    })}
                />}
            <mesh position={[-2.5, 4, -3.54]} rotation={[0, -(Math.PI * .75), 0]} visible={sequence.hasReached('endBuild')}>
                <boxGeometry args={[5, 5, 0.5]} />
                <meshStandardMaterial map={lego} />
            </mesh>
            <mesh position={[3.4, 4, -3.4]} rotation={[0, (Math.PI * .75), 0]} visible={sequence.hasReached('endBuild')}>
                <boxGeometry args={[5, 5, 0.5]} />
                <meshStandardMaterial map={smallApps} />
            </mesh>
            <group visible={sequence.hasReached('taylorIn') ? true : false}>
                <SinglePlayerDanceDisplay
                    inputSource={Player1}
                    character={charactersIndex['mickey']}
                    position={legoToVector({
                        platesY: 2,
                        studsX: 0,
                        studsZ: 0
                    })}
                />
            </group>
            <Hud>
                {!sequence.hasPassed('start') && <Center>
                    <Typography variant="menu" blinky>
                        Press "Start" to Begin
                    </Typography>
                </Center>}
                <IntroHudImage map={sequence.select({
                    ...allOtherStages,
                    becky,
                    cat,
                    endBuild: brainAlive,
                })} />
                <IntroDanceHud
                    visible={sequence.hasReached('danceIn')}
                    dance={dance.getPlayer(0)}
                    showFeedback={false}
                />
                {sequence.isAt('becky') && game.slots.length > 0 &&
                    <SkipMessage />
                }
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
                position={[0, 9, 12]}
                animation={sequence.select({
                    ...allOtherStages,
                    showLEGOLogo: showLEGOLogo,
                    showSmallAppsLogo: showSmallAppsLogo,
                    taylorIn: showTaylor,
                    cameraAngle1: rPan,
                    cameraAngle2: zoomOut,
                })}
                rotation={[0, 0, 0]}
            />
            <TrackingLight />
        </>
    );
}

function IntroDanceHud(props: SinglePlayerDanceHudProps) {
    const hud = useHudUnits();
    const getListeners = (player: PlayerDance): InputListeners => ({
        onUpPressed: () => player.update(player => player.handleInputPress('up')),
        onUpReleased: () => player.update(player => player.handleInputRelease('up')),
        onDownPressed: () => player.update(player => player.handleInputPress('down')),
        onDownReleased: () => player.update(player => player.handleInputRelease('down')),
        onLeftPressed: () => player.update(player => player.handleInputPress('left')),
        onLeftReleased: () => player.update(player => player.handleInputRelease('left')),
        onRightPressed: () => player.update(player => player.handleInputPress('right')),
        onRightReleased: () => player.update(player => player.handleInputRelease('right')),
    })

    useInputListeners(true, Player1, getListeners(props.dance));
    return (
        <SinglePlayerDanceHud
            scale={hud.width / 20}
            rotation={[0, 0.2, 0]}
            position={[hud.w(8), hud.h(15), 0]}
            {...props}
        />
    )
}


function IntroHudImage({ map }: { map: Texture | null, }) {
    const hud = useHudUnits();
    if (!map) return null;
    return (
        <mesh position={[0, 0, 0]} rotation={[Math.PI, 0, 0]}>
            <boxGeometry args={[hud.dw(70), hud.dh(100), .1]} />
            <meshStandardMaterial map={map} />
        </mesh>
    )
}

function SkipMessage() {
    const hud = useHudUnits();
    return (
        <Center position={[hud.w(95), hud.h(95), 0]} top left>
            <Typography variant="menu">Press "Start" to Skip</Typography>
        </Center>
    )
}

type CameraAnimation = {
    duration: number;
    getCoordinates: (position: number) => [number, number, number];
}

const rPan: CameraAnimation = {
    duration: 10000,
    getCoordinates: progress => [
        0 + (5 * progress),
        10,
        6
    ]
}

const lUp: CameraAnimation = {
    duration: 10000,
    getCoordinates: progress => [
        -5,
        5 + (2 * progress),
        6
    ]
}

const rUp: CameraAnimation = {
    duration: 10000,
    getCoordinates: progress => [
        5,
        5 + (2 * progress),
        6
    ]
}

const zoomOut: CameraAnimation = {
    duration: 10000,
    getCoordinates: progress => [
        0,
        5,
        6 + (progress * 10)
    ]
}

const cameraAnimations: CameraAnimation[] = [
    rPan,
    zoomOut,
    lUp,
    rUp
]

type CameraRef = {
    startAnimation(animation: CameraAnimation): void;
}

const TrackingCamera = forwardRef(({ animation, ...props }: PerspectiveCameraProps & { makeDefault: boolean, animation?: CameraAnimation | null }, ref: ForwardedRef<CameraRef>) => {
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
            cameraRef.current.lookAt(0, 2, 0)
            return;
        }
        const now = Date.now();
        const elapsed = now - animationState.startTime;
        const progress = Math.min(elapsed / animationState.animation.duration, 1);
        const newPosition = animationState.animation.getCoordinates(progress)
        cameraRef.current.position.set(...newPosition)
        cameraRef.current.lookAt(0, 0, 0)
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
