import { ReactNode } from 'react';
import { ModelObjectProps, Space } from 'shared';

export * from "./castle";
export * from "./moana";
export * from "./coco";
export * from "./aladdin";
export * from "./frozen";
export * from "./encanto";
export * from "./beauty-and-the-beast";

export type Room = {
    name: string;
    spaces: Space[]
    Display: (props: Omit<ModelObjectProps, 'source' | 'metersPerStud' | 'position'>) => ReactNode;
    Ghost: (props: Omit<ModelObjectProps, 'source' | 'metersPerStud' | 'position'>) => ReactNode;
    Interior?: (props: Omit<ModelObjectProps, 'source' | 'metersPerStud' | 'position'>) => ReactNode;
}