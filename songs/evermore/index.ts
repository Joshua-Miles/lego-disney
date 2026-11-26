import { DanceRoutine } from "shared"

// Generated 
const NoBodyNoCrime: DanceRoutine = {
    title: 'No Body, No Crime',
    chartName: 'single-challenge',
    song: require('./no-body-no-crime.mp3'),
    smFile: require('./no-body-no-crime.sm')
}

// Generated
const GoldRush: DanceRoutine = {
    title: 'Gold Rush',
    chartName: 'single-difficult',
    song: require('./gold-rush.mp3'),
    smFile: require('./gold-rush.sm')
}

// Generated
const LongStoryShort: DanceRoutine = {
    title: 'Long Story Short',
    chartName: 'single-difficult',
    song: require('./long-story-short.mp3'),
    smFile: require('./long-story-short.sm')
}

// Generated
const _Evermore: DanceRoutine = {
    title: 'Evermore',
    chartName: 'single-challenge',
    song: require('./evermore.mp3'),
    smFile: require('./evermore.sm')
}

const Willow: DanceRoutine = {
    title: 'Willow',
    chartName: 'single-difficult',
    song: require('./willow.mp3'),
    smFile: require('./willow.sm')
}

export const Evermore = {
    NoBodyNoCrime,
    Willow,
    LongStoryShort,
    Evermore: _Evermore
}
