import { DanceRoutine } from "shared"

const LetItGo: DanceRoutine = {
    title: 'Let It Go',
    chartName: 'single-difficult',
    song: require('./let-it-go.mp3'),
    smFile: require('./let-it-go.sm')
}

const LoveIsAnOpenDoor: DanceRoutine = {
    title: 'LoveIsAnOpenDoor',
    chartName: 'single-difficult',
    song: require('./love-is-an-open-door.mp3'),
    smFile: require('./love-is-an-open-door.sm')
}

export const Frozen = {
    LetItGo,
    LoveIsAnOpenDoor
}
