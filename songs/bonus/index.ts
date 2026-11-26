import { DanceRoutine } from "shared"

const allTooWell: DanceRoutine = {
    title: 'All Too Well',
    chartName: 'single-expert',
    song: require('./all-too-well.mp3'),
    smFile: require('./all-too-well.sm')
}

const maybeMan: DanceRoutine = {
    title: 'Maybe Man',
    chartName: 'single-expert',
    song: require('./maybe-man.mp3'),
    smFile: require('./maybe-man.sm')
}

const punkRocker: DanceRoutine = {
    title: 'Punk Rocker',
    chartName: 'single-difficult',
    song: require('./punk-rocker.mp3'),
    smFile: require('./punk-rocker.sm')
}

const myLover: DanceRoutine = {
    title: 'My Lover',
    chartName: 'single-expert',
    song: require('./my-lover.mp3'),
    smFile: require('./my-lover.sm')
}

const runningUpThatHill: DanceRoutine = {
    title: 'Running Up That Hill',
    chartName: 'single-difficult',
    song: require('./running-up-that-hill.mp3'),
    smFile: require('./running-up-that-hill.sm')
}

export const Bonus = {
    allTooWell,
    maybeMan,
    punkRocker,
    myLover,
    runningUpThatHill
}
