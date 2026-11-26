import { Environment, OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import { Area, LegoCoordinate, legoToVector, METERS_PER_PLATE, METERS_PER_STUD, Minifigure, MinifigureAnimation, ModelObject, PlayableCharacter, Player1, Player2, Record, Space, TrackingLight, useInputListeners, useSoundtrackPlayer } from "shared";
import { Songs } from "songs";
import { useGame } from "./GameContext";
import { charactersIndex } from "characters";
import { PerspectiveCameraProps, useFrame } from "@react-three/fiber";
import { loadCastle, loadMoana, loadCoco, loadAladdin, loadFrozen, loadEncanto, loadBeautyAndTheBeast, Room } from "rooms"

const Castle = loadCastle({
    studsX: -12,
    studsZ: 0,
    platesY: 0,
    rotationDeg: 180
})

const Moana = loadMoana({
    studsX: -15,
    studsZ: 98,
    platesY: 0,
    rotationDeg: 180
})

const Coco = loadCoco({
    studsX: -52,
    studsZ: 98,
    platesY: 0,
    rotationDeg: 180
})

const Aladdin = loadAladdin({
    studsX: 43,
    studsZ: 24,
    platesY: 0,
    rotationDeg: 180
})

const Frozen = loadFrozen({
    studsX: -8,
    studsZ: -8,
    platesY: 0,
    rotationDeg: 180
})

const Encanto = loadEncanto({
    studsX: -54,
    studsZ: 24,
    platesY: 0,
    rotationDeg: 180
})

const BeautyAndTheBeast = loadBeautyAndTheBeast({
    studsX: -36,
    studsZ: -8,
    platesY: 0,
    rotationDeg: 180
})


const areas = [
    Castle,
    Moana,
    Coco,
    Aladdin,
    Frozen,
    Encanto,
    BeautyAndTheBeast
]


export function OverworldDisplay() {
    const game = useGame();
    const audioPlayer = useSoundtrackPlayer();

    const [zoomOut, setZoomOut] = useState(false);

    const floor = game.floor;

    const position = {
        studsX: game.studsX,
        studsZ: game.studsZ,
        platesY: 2
    }

    const [positionPlayer2, setPositionPlayer2] = useState<LegoCoordinate>({
        studsX: position.studsX,
        studsZ: position.studsZ,
        platesY: 2
    })

    function getSpaces() {
        return areas.map(room =>
            game.isRoomUnlocked(room.name)
                ? room.spaces
                : canBeUnlocked(room)
                    ? room.spaces.map((space): Space =>
                        ({ type: 'build', price: (room.name === 'Roof' ? 4 : 1) * 500000, room: room.name, area: space.area })
                    )
                    : []
        ).flat()
    }

    const spaces = getSpaces();

    const withinSpace = (space: Area, position: LegoCoordinate) =>
        space.x1 <= position.studsX && position.studsX <= space.x2
        && space.z1 <= position.studsZ && position.studsZ <= space.z2

    function handleMove(newPosition: LegoCoordinate, formerPosition: LegoCoordinate) {
        if (!spaces.some(space => withinSpace(space.area, newPosition))) {
            return
        }

        const position = newPosition;

        updateHud(floor, position)

        game.setPosition(floor, position)
    }

    function handleMovePlayer2(newPosition: LegoCoordinate, formerPosition: LegoCoordinate) {
        if (!spaces.some(space => withinSpace(space.area, newPosition))) {
            return
        }

        setPositionPlayer2(newPosition)
    }

    function updateHud(floor: number, position: LegoCoordinate) {
        const space =
            getSpaces()
                .find(space => withinSpace(space.area, position) && space.type !== 'empty')

        if (space?.type === 'teleport') {
            game.setHudPrompt({
                type: 'teleport',
                label: space.label
            })
        }

        if (space?.type === 'song') {
            audioPlayer.replace(space.song.song)
            game.setHudPrompt({
                type: 'song',
                routine: space.song
            })
        }

        if (space?.type === 'build') {
            game.setHudPrompt({
                type: 'build',
                room: space.room,
                price: space.price
            })
        }

        if (!space) {
            audioPlayer.pauseAll();
            game.clearHudPrompt();
        }
    }

    useInputListeners(game.isOverworldActive, Player1, {
        onStart: () => {
            game.setPosition(0, { studsX: 0, studsZ: 0 })
        },
        onSelect: () => {
            const space = spaces.find(space => withinSpace(space.area, position) && space.type !== 'empty');
            if (space?.type === 'teleport') {
                const newPosition = {
                    ...position,
                    studsX: space.studsX,
                    studsZ: space.studsZ
                }
                game.setPosition(space.floor, newPosition)
                setPositionPlayer2(newPosition)
                updateHud(space.floor, newPosition)
            }
            if (space?.type === 'song') {
                audioPlayer.pauseAll()
                game.selectSong(space.song, space.characterDrop ?? [])
            }
        },
        onTrianglePressed: () => {
            setZoomOut(true)
        },
        onTriangleReleased: () => {
            setZoomOut(false)
        }
    });

    useInputListeners(game.isOverworldActive && !game.isPlayer2Connected, Player2, {
        onStart() {
            game.joinPlayer2();
            setPositionPlayer2(position)
        }
    })

    const songFloors = areas.map(room => game.isRoomUnlocked(room.name) ? room.spaces.filter(space => space.type === 'song') : []);

    function canBeUnlocked(room: Room) {
        if (areas.includes(room)) {
            return true;
        }
        return false;
    }

    return (
        <>
            <color attach="background" args={['#87ceeb']} />
            <mesh
                rotation={[-Math.PI / 2, 0, 0]} // Rotate 90 degrees to lay completely flat
                position={[0, -1, 0]}           // Push down slightly so objects sit on it
                receiveShadow
            >
                <circleGeometry args={[75, 64]} />
                <meshStandardMaterial color="#3f9b54" roughness={0.8} />
            </mesh>
            {areas.map(Area => {
                if (game.isRoomUnlocked(Area.name)) {
                    return <Area.Display />
                }
                if (canBeUnlocked(Area)) {
                    return <Area.Ghost />
                }
                return null;
            })}
            {songFloors.map((floor, floorIndex) => floor.map(song => (
                <Record
                    song={song.song}
                    position={{
                        studsX: song.area.x1 + ((song.area.x2 - song.area.x1) / 2) - 1,
                        studsZ: song.area.z1 + ((song.area.z2 - song.area.z1) / 2),
                        platesY: floorIndex * 23 + 4
                    }}
                />
            )))}
            <PlayableCharacter
                character={charactersIndex[game.player1Character]}
                inputSource={Player1}
                onMove={handleMove}
                position={{
                    ...position,
                    platesY: floor * 23 + 2
                }}
            />
            {game.isPlayer2Connected && <PlayableCharacter
                character={charactersIndex[game.player2Character]}
                inputSource={Player2}
                onMove={handleMovePlayer2}
                position={{
                    ...positionPlayer2,
                    platesY: floor * 23 + 2
                }}
            />}
            <ambientLight intensity={1} />
            {/* <pointLight
                intensity={50}
                distance={100}
                color="#00de1e"
                position={legoToVector({
                    studsX: 12,
                    studsZ: 16,
                    platesY: 8
                })}
            /> */}
            <TrackingCamera
                makeDefault
                position={
                    [
                        legoToVector(position)[0],
                        !zoomOut
                            ? (floor * 23 + 2) * METERS_PER_PLATE + 7
                            : 35,
                        !zoomOut
                            ? Math.max(legoToVector(position)[2]) + 10.5
                            : 60
                    ]}
                lookAt={(vector) => typeof vector !== 'number' && vector.set(...legoToVector(position))}
                rotation={[Math.PI * -0.1, 0, 0]}
            />
            <TrackingLight />
        </>
    )
}

const DURATION = 1500;
function TrackingCamera({ position, ...props }: PerspectiveCameraProps & { makeDefault: boolean, position: any[] }) {

    const cameraRef = useRef<any>(null);

    const [initialPosition] = useState(position)

    type AnimationState = {
        startTime: number | null
        initial: number[];
        next: number[]
    }

    const { current: animationState } = useRef<AnimationState>({
        startTime: null,
        initial: [],
        next: []
    });

    useEffect(() => {
        const next = position;
        const initial: number[] = cameraRef.current.position.toArray();
        if (initial.every((value, i) => value === next[i])) {
            return;
        }

        const totalDistance = initial.map((value, i) => next[i] - value);
        if (totalDistance.every(value => Math.abs(value) < 1)) {
            cameraRef.current.position.set(...next);
            return;
        }

        animationState.initial = initial;
        animationState.next = next;
        animationState.startTime = Date.now();
    }, position)

    useFrame(() => {
        if (animationState.startTime === null) return;
        const now = Date.now();
        const elapsed = now - animationState.startTime;
        const progress = elapsed / DURATION;

        if (progress >= 1) {
            animationState.startTime = null;
            return;
        }

        const totalDistance = animationState.initial.map((value, i) => animationState.next[i] - value);
        const movedDistance = totalDistance.map(value => value * progress);
        const newPosition = animationState.initial.map((value, i) => value + movedDistance[i])
        cameraRef.current.position.set(...newPosition)
    })

    return (
        <PerspectiveCamera
            ref={cameraRef}
            position={initialPosition}
            {...props}
        />
    )
}