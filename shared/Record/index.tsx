import { useFrame } from "@react-three/fiber";
import { useGame } from "game/GameContext";
import { useEffect, useRef } from "react";
import { DanceRoutine } from "shared/DanceRoutine";
import { ModelObject, ModelObjectProps } from "shared/ModelObject";
import { Group, Object3DEventMap } from "three";

export function Record(props: Omit<ModelObjectProps, 'metersPerStud' | 'source'> & { song: DanceRoutine }) {
    const ref = useRef<Group<Object3DEventMap>>(null);
    const game = useGame();
    useFrame(() => {
        if (ref.current) {
            ref.current.rotation.y += .1;
        }
    })

    useEffect(() => {
        if (ref.current) {
            ref.current.rotation.y = Math.PI * Math.random();
        }
    }, [])

    return (
        <ModelObject
            ref={ref}
            metersPerStud={20}
            position={{
                studsX: 0,
                studsZ: 0,
                platesY: 0
            }}
            source={{
                name: 'record',
                obj: require('./record.obj'),
                mtl: game.getHighScoreForDance(props.song.title) > 0 ? require('./record-gold.mtl') : require('./record.mtl')
            }}
            opacity={0.75}
            {...props}
        />
    )
}
