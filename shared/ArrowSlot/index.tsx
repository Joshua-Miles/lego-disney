import { useEffect, useState } from "react";
import { StepDirection, useModelObject } from "shared";

type ArrowSlotProps = {
    direction: StepDirection;
    position?: [number, number, number]
}

export function ArrowSlot({ direction, position }: ArrowSlotProps) {    
    const { object } = useModelObject({
        name: 'arrow-slot',
        mtl: require('./arrow-slot.mtl'),
        obj: require('./arrow-slot.obj')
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

    return (
        <group position={position} >
            <primitive
                scale={0.01}
                object={object}
                rotation={rotations[direction]}
                position={offsets[direction]}
            />
        </group>
    )
}