import { Character } from "characters";
import { useGame } from "game/GameContext";
import { useEffect, useRef, useState } from "react";
import { InputListenerSource, LegoCoordinate, legoToVector, METERS_PER_PLATE, METERS_PER_STUD, Minifigure, MinifigureAnimation, Player1, useInputListeners, useLatestCallback } from "shared";
import { Group, Object3DEventMap } from "three";


const FRAMES_PER_SECOND = 1000 / 60;
type Direction = 'up' | 'down' | 'left' | 'right';


export type PlayableCharacterProps = {
    character: Character
    position: LegoCoordinate
    onMove: (position: LegoCoordinate, formerPosition: LegoCoordinate) => any;
    inputSource: InputListenerSource
}

export function PlayableCharacter({ character: skin, position, onMove, inputSource }: PlayableCharacterProps) {
    const game = useGame();
    const [direction, setDirection] = useState<Direction | null>(null)

    const { current: keysPressed } = useRef({
        up: false,
        down: false,
        left: false,
        right: false
    })

    const character = useRef<Group<Object3DEventMap>>(null);

    const directions: Direction[] = ['up', 'down', 'left', 'right']

    const getNextDirectionPressed = () => directions.find(dirction => keysPressed[dirction] === true) ?? null;

    function handleKeyPress(direction: Direction) {
        keysPressed[direction] = true;
        setDirection(direction)
    }

    function handleKeyRelease(direction: Direction) {
        keysPressed[direction] = false;
        setDirection(getNextDirectionPressed());
    }

    useInputListeners(game.isOverworldActive, inputSource, {
        onUpPressed: () => handleKeyPress('up'),
        onUpReleased: () => handleKeyRelease('up'),
        onDownPressed: () => handleKeyPress('down'),
        onDownReleased: () => handleKeyRelease('down'),
        onLeftPressed: () => handleKeyPress('left'),
        onLeftReleased: () => handleKeyRelease('left'),
        onRightPressed: () => handleKeyPress('right'),
        onRightReleased: () => handleKeyRelease('right'),
    })

    const rotations: Record<Direction, [number, number, number]> = {
        up: [0, 0, 0],
        down: [0, Math.PI, 0],
        left: [0, Math.PI / 2, 0],
        right: [0, Math.PI * 1.5, 0],
    }

    const speed = 0.05

    const handleFrame = useLatestCallback(() => {
        if (!character.current) return;
        let { x, y, z } = character.current.position;
        if (!direction) return;
        switch (direction) {
            case 'up':
                z -= speed;
                break;
            case 'down':
                z += speed;
                break;
            case 'left':
                x -= speed;
                break;
            case 'right':
                x += speed;
                break;
        }
        const studsX = x / METERS_PER_STUD
        const studsZ = z / METERS_PER_STUD
        const platesY = y / METERS_PER_PLATE;
        const newPosition = { studsX, studsZ, platesY }
        const formerPosition = position;
        onMove(newPosition, formerPosition)
    })

    useEffect(() => {
        const interval = setInterval(handleFrame, FRAMES_PER_SECOND)
        return () => clearInterval(interval)
    }, [])


    return (
        <Minifigure
            position={legoToVector(position)}
            ref={character}
            character={skin}
            animations={[direction ? walking : null]}
            rotation={direction ? rotations[direction] : [0, Math.PI, 0]}
        />
    )
}


const walking: MinifigureAnimation = {
    id: 'walking',
    repeat: true,
    steps: [
        {
            duration: 250,
            movements: [
                {
                    target: 'leftLeg',
                    to: [Math.PI / 2, 0, 0]
                },
                {
                    target: 'rightLeg',
                    to: [-(Math.PI / 2), 0, 0]
                },
                {
                    target: 'rightArm',
                    to: [Math.PI / 2, 0, 0]
                },
                {
                    target: 'leftArm',
                    to: [-(Math.PI / 2), 0, 0]
                },
                {
                    target: 'head',
                    to: [0, Math.PI / 8, 0]
                }
            ]
        },
        {
            duration: 250,
            movements: [
                {
                    target: 'leftLeg',
                    to: [0, 0, 0]
                },
                {
                    target: 'rightLeg',
                    to: [0, 0, 0]
                },
                {
                    target: 'rightArm',
                    to: [0, 0, 0]
                },
                {
                    target: 'leftArm',
                    to: [0, 0, 0]
                },
                {
                    target: 'head',
                    to: [0, 0, 0]
                }
            ]
        },
        {
            duration: 250,
            movements: [
                {
                    target: 'rightLeg',
                    to: [Math.PI / 2, 0, 0]
                },
                {
                    target: 'leftLeg',
                    to: [-(Math.PI / 2), 0, 0]
                },
                {
                    target: 'leftArm',
                    to: [Math.PI / 2, 0, 0]
                },
                {
                    target: 'rightArm',
                    to: [-(Math.PI / 2), 0, 0]
                },
                {
                    target: 'head',
                    to: [0, -(Math.PI / 8), 0]
                }
            ]
        },
        {
            duration: 250,
            movements: [
                {
                    target: 'rightLeg',
                    to: [0, 0, 0]
                },
                {
                    target: 'leftLeg',
                    to: [0, 0, 0]
                },
                {
                    target: 'leftArm',
                    to: [0, 0, 0]
                },
                {
                    target: 'rightArm',
                    to: [0, 0, 0]
                },
                {
                    target: 'head',
                    to: [0, 0, 0]
                }
            ]
        },
    ],
    resetOnEnd: [
        'rightLeg',
        'leftLeg',
        'rightArm',
        'leftArm',
        'head'
    ]
}
