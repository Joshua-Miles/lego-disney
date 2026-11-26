import { ModelObjectModuleSource } from 'shared'
import * as arms from './arms'
import * as hair from './hair'
import * as hands from './hands'
import * as heads from './heads'
import * as legs from './legs'
import * as torsos from './torsos'
import * as bodyWear from './body-wear'
import * as waists from './waists'
import * as faces from './faces'

export type CharacterPieceRecord = ModelObjectModuleSource & {
    position?: [number, number, number]
}

type PieceLibrary = {
    arms: Record<string, CharacterPieceRecord>
    hair: Record<string, CharacterPieceRecord>
    hands: Record<string, CharacterPieceRecord>
    heads: Record<string, CharacterPieceRecord>
    legs: Record<string, CharacterPieceRecord>
    torsos: Record<string, CharacterPieceRecord>
    bodyWear: Record<string, CharacterPieceRecord>
    waists: Record<string, CharacterPieceRecord>
    faces: Record<string, string>
}

export const pieces: PieceLibrary = {
    arms,
    hair,
    hands,
    heads,
    legs,
    torsos,
    bodyWear,
    waists,
    faces
}