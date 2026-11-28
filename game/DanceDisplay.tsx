import { charactersIndex } from "characters";
import { useEffect, useRef, useState } from "react";
import { AnimationTarget, DanceRoutine, InputListenerSource, legoToVector, Minifigure, MinifigureAnimation, MinifigureAnimationStep, MinifigureProps, Player1, Player2, TrackingLight, useInputListeners } from "shared";
import { useGame } from "./GameContext";
import { Environment, PerspectiveCamera } from "@react-three/drei";
import { loadAladdin, loadBeautyAndTheBeast, loadCoco, loadEncanto, loadFrozen, loadMoana } from "rooms";
import { PerspectiveCameraProps, useFrame } from "@react-three/fiber";
import { Songs } from "songs";
import { Scene } from "three";

type Direction = 'up' | 'down' | 'left' | 'right';

const defaultSinglePlayerPosition = {
    studsX: 0,
    studsZ: 0,
    platesY: 3
}

const defaultPlayer1Position = {
    studsX: -4,
    studsZ: 0,
    platesY: 3
}

const defaultPlayer2Position = {
    studsX: 4,
    studsZ: 0,
    platesY: 3
}

const defaultPositions = {
    singlePlayerPosition: defaultSinglePlayerPosition,
    player1Position: defaultPlayer1Position,
    player2Position: defaultPlayer2Position,
}

const Environments = {
    Moana: {
        color: '#96dce1',
        Room: loadMoana({
            studsX: -40,
            studsZ: -50,
            platesY: 0,
            rotationDeg: 180
        }),
        positions: defaultPositions
    },
    Coco: {
        color: '#e5ebb3',
        Room: loadCoco({
            studsX: -12,
            studsZ: -8,
            platesY: 0,
            rotationDeg: 180
        }),
        positions: defaultPositions
    },
    Aladdin: {
        color: '#bdb087',
        Room: loadAladdin({
            studsX: -23,
            studsZ: -6,
            platesY: 0,
            rotationDeg: 180
        }),
        positions: defaultPositions
    },
    Frozen: {
        color: '#d4f4f6',
        Room: loadFrozen({
            studsX: -20,
            studsZ: -16,
            platesY: 0,
            rotationDeg: 180
        }),
        positions: defaultPositions
    },
    Encanto: {
        color: '#a9e196',
        Room: loadEncanto({
            studsX: -30.5,
            studsZ: -34,
            platesY: 0,
            rotationDeg: 180
        }),
        positions: defaultPositions
    },
    BeautyAndTheBeast: {
        color: '#bda2f8',
        Room: loadBeautyAndTheBeast({
            studsX: -20,
            studsZ: -16,
            platesY: 0,
            rotationDeg: 180
        }),
        positions: defaultPositions
    },
}


function getSelectedAlbum(danceRoutine: DanceRoutine) {
    for (let key in Songs) {
        const album = key as keyof typeof Songs;
        const albumSongs = Object.values(Songs[album]);
        if (albumSongs.includes(danceRoutine)) {
            return album;
        }
    }
    throw new Error('Could not find album for dance routine')
}


export function DanceDisplay() {
    const game = useGame();

    if (!game.selectedDance) {
        throw new Error('Cannot render DanceDisplay without a selected dance routine.');
    }

    const album = getSelectedAlbum(game.selectedDance.routine);

    const Env = Environments[album] as any;

    const RoomDisplay = Env.Room.Interior ?? Env.Room.Display

    return (
        <>
            <color attach="background" args={[Env.color]} />
            {Env.Room && <RoomDisplay />}
            <SinglePlayerDanceDisplay
                inputSource={Player1}
                character={charactersIndex[game.player1Character]}
                position={legoToVector(
                    !game.isPlayer2Connected
                        ? Env.positions.singlePlayerPosition
                        : Env.positions.player1Position
                )}
            />
            {game.isPlayer2Connected &&
                <SinglePlayerDanceDisplay
                    inputSource={Player2}
                    character={charactersIndex[game.player2Character]}
                    position={legoToVector(Env.positions.player2Position)}
                />
            }
            <ambientLight intensity={1} />
            <TrackingLight />
            <TrackingCamera makeDefault />
        </>
    )
}


type SinglePlayerDanceDisplayProps = MinifigureProps & {
    inputSource: InputListenerSource
}

export function SinglePlayerDanceDisplay({ inputSource, ...props }: SinglePlayerDanceDisplayProps) {
    const game = useGame();
    const [animation, setAnimation] = useState<MinifigureAnimation | null>(null)

    const { current: keysPressed } = useRef({
        up: false,
        down: false,
        left: false,
        right: false
    })

    const directions: Direction[] = ['up', 'down', 'left', 'right']

    const getDirectionsPressed = () => directions.filter(direction => keysPressed[direction] === true);

    function updateAnimations() {
        const step: MinifigureAnimationStep = {
            duration: 250,
            movements: []
        }

        const inUse = (target: AnimationTarget) => step.movements.find(movement => movement.target === target);

        const pressed = getDirectionsPressed();

        if (pressed.includes('left')) {
            step.movements.push({
                target: 'leftLeg',
                to: [0, 0, Math.PI / 4]
            })
        }

        if (pressed.includes('right')) {
            step.movements.push({
                target: 'rightLeg',
                to: [0, 0, -(Math.PI / 4)]
            })
        }

        if (pressed.includes('up')) {
            if (!inUse('leftLeg')) {
                step.movements.push({
                    target: 'leftLeg',
                    to: [Math.PI / 4, 0, 0]
                })
            } else if (!inUse('rightLeg')) {
                step.movements.push({
                    target: 'rightLeg',
                    to: [Math.PI / 4, 0, 0]
                })
            }
        }

        if (pressed.includes('down')) {
            if (!inUse('leftLeg')) {
                step.movements.push({
                    target: 'leftLeg',
                    to: [-(Math.PI / 4), 0, 0]
                })
            } else if (!inUse('rightLeg')) {
                step.movements.push({
                    target: 'rightLeg',
                    to: [-(Math.PI / 4), 0, 0]
                })
            }
        }

        if (!inUse('leftLeg')) {
            step.movements.push({
                target: 'leftLeg',
                to: [0, 0, 0]
            })
        }

        if (!inUse('rightLeg')) {
            step.movements.push({
                target: 'rightLeg',
                to: [0, 0, 0]
            })
        }

        setAnimation({ id: `${Date.now()}`, repeat: false, steps: [step], resetOnEnd: [] })
    }

    function handleKeyPress(direction: Direction) {
        keysPressed[direction] = true;
        updateAnimations();
    }

    function handleKeyRelease(direction: Direction) {
        keysPressed[direction] = false;
        updateAnimations();
    }

    useInputListeners(game.isDanceActive || !game.isIntroFinished, inputSource, {
        onUpPressed: () => handleKeyPress('up'),
        onDownPressed: () => handleKeyPress('down'),
        onLeftPressed: () => handleKeyPress('left'),
        onRightPressed: () => handleKeyPress('right'),
        onUpReleased: () => handleKeyRelease('up'),
        onDownReleased: () => handleKeyRelease('down'),
        onLeftReleased: () => handleKeyRelease('left'),
        onRightReleased: () => handleKeyRelease('right'),
    })

    return (
        <Minifigure
            {...props}
            animations={[animation, getSwayingAnimation(85)]}
            rotation={[0, Math.PI, 0]}
        />
    )
}

const beatsToMilliseconds = (beats: number, bpm: number) => beats * (60000 / bpm)

const getSwayingAnimation = (bpm: number): MinifigureAnimation => ({
    id: `swaying.${bpm}`,
    repeat: true,
    steps: [
        {
            duration: beatsToMilliseconds(.5, bpm),
            movements: [
                {
                    target: 'leftArm',
                    to: [0, 0, 0]
                },
                {
                    target: 'rightArm',
                    to: [0, 0, 0]
                }
            ]
        },
        {
            duration: beatsToMilliseconds(.5, bpm),
            movements: [
                {
                    target: 'leftArm',
                    to: [-(Math.PI / 2), 0, 0]
                },
                {
                    target: 'rightArm',
                    to: [(Math.PI / 4), 0, 0]
                }
            ]
        },
        {
            duration: beatsToMilliseconds(1, bpm),
            movements: [
                {
                    target: 'leftArm',
                    to: [(Math.PI / 4), 0, 0]
                },
                {
                    target: 'rightArm',
                    to: [-(Math.PI / 2), 0, 0]
                }
            ]
        },
    ],
    resetOnEnd: [
        'leftArm',
        'rightArm'
    ]
})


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

function TrackingCamera({ ...props }: PerspectiveCameraProps & { makeDefault: boolean }) {
    const cameraRef = useRef<any>(null);

    type AnimationState = {
        startTime: number | null
        animation: CameraAnimation | null
    }

    const { current: animationState } = useRef<AnimationState>({
        startTime: null,
        animation: null
    });

    function startAnimation() {
        animationState.startTime = Date.now();
        animationState.animation = cameraAnimations[Math.floor(Math.random() * cameraAnimations.length)];
    }

    function animate() {
        if (animationState.startTime === null || animationState.animation === null) return;
        const now = Date.now();
        const elapsed = now - animationState.startTime;
        const progress = elapsed / animationState.animation.duration;

        if (progress >= 1) {
            startAnimation();
            return;
        }

        const newPosition = animationState.animation.getCoordinates(progress)
        cameraRef.current.position.set(...newPosition)
        cameraRef.current.lookAt(0, 2, 0)
    }

    useEffect(() => {
        startAnimation()
    }, [])

    useFrame(() => {
        animate()
    })

    return (
        <PerspectiveCamera
            ref={cameraRef}
            {...props}
        />
    )
}