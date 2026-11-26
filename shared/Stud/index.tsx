import { Center } from "@react-three/drei";
import { GroupProps, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { ModelObjectSource, useModelObject } from "shared/useModelObject";

type StudType = 'silver' | 'gold' | 'blue';

type StudProps = GroupProps & {
    type: StudType
}

const studSources: Record<StudType, ModelObjectSource> = {
    silver: {
        name: 'silver',
        mtl: require('./silver.mtl'),
        obj: require('./silver.obj')
    },
    gold: {
        name: 'gold',
        mtl: require('./gold.mtl'),
        obj: require('./gold.obj')
    },
    blue: {
        name: 'blue',
        mtl: require('./blue.mtl'),
        obj: require('./blue.obj')
    }
}

export function Stud({ type, ...props }: StudProps) {
    const { object, center } = useModelObject(studSources[type])

    const stud = useRef<any>(null);

    useFrame(({ clock }) => {
        if (stud.current) stud.current.rotation.y += 0.06
    })

    if (!object || !center) return null;

    return (
        <group ref={stud} {...props} >
            <Center>
                <primitive
                    scale={0.015}
                    object={object}
                    rotation={[Math.PI / 2, 0, 0]}
                />
            </Center>
        </group>
    )
}