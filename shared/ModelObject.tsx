import { ThreeEvent, useLoader } from "@react-three/fiber/native";
import { FileLoader } from "three";
import { useModelObject, ModelObjectSource, ModelObjectModuleSource, ModelObjectDataSource } from "./useModelObject";
import { forwardRef } from "react";

export type LegoCoordinate = {
    studsX: number;
    studsZ: number;
    platesY: number;
    rotationDeg?: number
}

export type Area = {
    x1: number,
    x2: number,
    z1: number,
    z2: number
}

export function legoToVector(coordinate: LegoCoordinate): [number, number, number] {
    return [
        coordinate.studsX * METERS_PER_STUD,
        coordinate.platesY * METERS_PER_PLATE,
        coordinate.studsZ * METERS_PER_STUD,
    ]
}

export function relative(anchor: LegoCoordinate, area: Area): Area {
    return {
        x1: anchor.studsX + area.x1,
        x2: anchor.studsX + area.x2,
        z1: anchor.studsZ + area.z1,
        z2: anchor.studsZ + area.z2,
    }
}

export type ModelObjectProps = {
    source: ModelObjectSource
    metersPerStud: number;
    position?: LegoCoordinate
    opacity?: number
    visible?: boolean
    onClick?: (event: ThreeEvent<MouseEvent>) => any
}

export const METERS_PER_STUD = .5;
export const METERS_PER_PLATE = METERS_PER_STUD / 1.25;

export const ModelObject = forwardRef(function ({ source, metersPerStud, position = { studsX: 0, studsZ: 0, platesY: 0, rotationDeg: 0 }, onClick, opacity, visible }: ModelObjectProps, ref) {
    const { object, size, center } = useModelObject(source);

    const scale = METERS_PER_STUD / metersPerStud

    if (!object || !center || !size) return null
    /** @ts-ignore */
    if (object.material && opacity !== undefined) {
        /** @ts-ignore */
        object.material.opacity = opacity
        /** @ts-ignore */
        object.material.transparent = true;
    }
    object.children.forEach(child => {
        /** @ts-ignore */
        if (child.material && opacity !== undefined) {
            /** @ts-ignore */
            if (Array.isArray(child.material)) {
                /** @ts-ignore */
                child.material.forEach(material => {
                    material.opacity = opacity;
                    material.transparent = true;
                })
            } else {
                /** @ts-ignore */
                child.material.opacity = opacity
                /** @ts-ignore */
                child.material.transparent = true;
            }
        }
    })

    return (
        <primitive
            ref={ref}
            scale={scale}
            object={object}
            visible={visible}
            rotation={[0, position.rotationDeg ? position.rotationDeg * 0.0174533 : 0, 0]}
            position={[
                -center.x * scale + (size.x / 2 * scale) + (position.studsX * METERS_PER_STUD),
                -center.y * scale + (size.y / 2 * scale) + (position.platesY * METERS_PER_PLATE),
                -center.z * scale + (size.z / 2 * scale) + (position.studsZ * METERS_PER_STUD),
            ]}
            onClick={onClick}
        />
    )
})
