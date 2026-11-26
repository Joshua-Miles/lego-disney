import { Game } from "game/Game";
import { Area, LegoCoordinate } from "./ModelObject";
import { SetStateAction } from "react";
import { DanceRoutine } from "./DanceRoutine";

type SpaceContext = {
    game: Game
    position: LegoCoordinate
    floor: number;
    setPosition: (state: SetStateAction<LegoCoordinate>) => any;
    setFloor: (state: SetStateAction<number>) => any;
}

export type EmptySpace = {
    type: 'empty'
}

export type DanceSpace = {
    type: 'song'
    song: DanceRoutine
    characterDrop?: string[]
}

export type TeleportSpace = {
    type: 'teleport'
    label: string;
    floor: number;
    studsX: number;
    studsZ: number;
}

export type BuildSpace = {
    type: 'build'
    room: string;
    price: number;
}

export type Space = {
    area: Area;
} & (
        EmptySpace
        | DanceSpace
        | TeleportSpace
        | BuildSpace
    )