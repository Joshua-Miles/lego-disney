import { DanceRoutine } from "shared"

const LetItGo: DanceRoutine = {
    title: 'Let It Go',
    chartName: 'single-basic',
    song: require('./let-it-go.mp3'),
    smFile: require('./let-it-go.sm')
}

const LoveIsAnOpenDoor: DanceRoutine = {
    title: 'Love is an Open Door',
    chartName: 'single-basic',
    song: require('./love-is-an-open-door.mp3'),
    smFile: require('./love-is-an-open-door.sm')
}

export const Frozen = {
    LetItGo,
    LoveIsAnOpenDoor
}
