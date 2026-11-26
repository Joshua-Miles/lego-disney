
export type Scene = {
    name: string;
    widthInStuds: number;
    depthInStuds: number;
    objects: SceneObject[];
}

export type SceneObject = {
    id: number;
    type: string;
    studsX: number;
    studsZ: number;
    platesY: number;
    rotationDeg: 0 | 90 | 180 | 270;
}
