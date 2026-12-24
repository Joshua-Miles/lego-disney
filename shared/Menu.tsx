import { Center, Text3D } from "@react-three/drei/native";
import { GroupProps } from "@react-three/fiber";
import { useState } from "react";
import { InputListenerSource, useInputListeners } from "./useInputListeners";
import { Typography } from "./Typography";
import { Materials } from "./Materials";

type MenuOption<T> = {
    id: T;
    label: string
}

type MenuProps<T> = GroupProps & {
    options: MenuOption<T>[];
    onSelect: (value: T) => any;
    listItemWidth: number;
    listItemHeight: number;
    inputSource: InputListenerSource;
}

export function Menu<T>({ options, onSelect, listItemWidth, listItemHeight, inputSource, ...groupProps }: MenuProps<T>) {
    const [selectedOptionIndex, setSetSelectedOptionIndex] = useState<number>(0);

    useInputListeners(true, inputSource, {
        onUp: () => setSetSelectedOptionIndex(i => Math.max(i - 1, 0)),
        onDown: () => setSetSelectedOptionIndex(i => Math.min(i + 1, options.length - 1)),
        onSelect: () => onSelect(options[selectedOptionIndex].id)
    })

    return (
        <group {...groupProps}>
            <group position={[0, 0, 0]}>
                {options.map((option, i) => (
                    <group position={[0, listItemHeight * i + (listItemHeight * 0.5), 0]}>
                        <Center>
                            <Typography variant="menu">
                                {option.label}
                            </Typography>
                        </Center>
                        <mesh position={[0, 0, -0.2,]} visible={i === selectedOptionIndex ? true : false}>
                            <boxGeometry args={[listItemWidth, listItemHeight, 0.5]} />
                            <Materials.Teal />
                        </mesh>
                        <mesh position={[0, 0, -0.2,]} visible={i !== selectedOptionIndex ? true : false}>
                            <boxGeometry args={[listItemWidth, listItemHeight, 0.5]} />
                            <meshBasicMaterial color="#ffffff" transparent opacity={0.4}/>
                        </mesh>
                    </group>
                ))}
            </group>
        </group>
    )
}

