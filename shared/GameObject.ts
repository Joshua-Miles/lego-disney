import { ImageSourcePropType } from "react-native";
import { ModelObjectSource } from "./useModelObject";

export type GameObject = {
    name: string;
    modelName: string;
    model: ModelObjectSource;
    thumbnail: ImageSourcePropType
    widthInStuds: number;
    depthInStuds: number;
    heightInPlates: number;
    spaces: ([ number, number ])[]
}

export type GameObjectLibrary = Record<string, GameObject>
