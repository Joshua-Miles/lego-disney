import { GroupProps } from "@react-three/fiber/native";
import { useEffect, useMemo } from "react";
import { useModelObject, StepDirection } from "shared";

type ArrowProps = GroupProps & {
    direction: StepDirection;
    position?: [number, number, number]
    opacity?: number
}

export function Arrow({ direction, position, opacity = 1, ...props }: ArrowProps) {
    const { object } = useModelObject({
        name: 'arrow',
        mtl: require('./arrow.mtl'),
        obj: require('./arrow.obj')
    })

    const rotations: Record<StepDirection, [number, number, number]> = {
        left: [Math.PI / 2, Math.PI, 0],
        right: [Math.PI / 2, 0, 0],
        up: [Math.PI / 2, Math.PI / 2, 0],
        down: [Math.PI / 2, -(Math.PI / 2), 0]
    }

    const offsets: Record<StepDirection, [number, number, number]> = {
        left: [0, 0, 0],
        down: [0, 0, 0],
        up: [1.5, -.6, 0],
        right: [1.75, -.75, 0]
    }

    if (!object) return null;

    /** @ts-ignore */
    if (object.material) {
        /** @ts-ignore */
        object.material.opacity = opacity
        /** @ts-ignore */
        object.material.transparent = true;
    }
    object.children.forEach(child => {
        /** @ts-ignore */
        if (child.material) {
            /** @ts-ignore */
            child.material.opacity = opacity
            /** @ts-ignore */
            child.material.transparent = true;
        }
    })

    return (
        <group position={position} {...props} >
            <primitive
                scale={0.01}
                object={object}
                rotation={rotations[direction]}
                position={offsets[direction]}
            ><material transparent opacity={opacity} /></primitive>
        </group>
    )
}