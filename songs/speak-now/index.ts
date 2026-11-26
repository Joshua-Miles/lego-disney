import { DanceRoutine } from "shared"

const enchanted: DanceRoutine = {
    title: 'Enchanted',
    chartName: 'single-difficult',
    song: require('./enchanted.mp3'),
    smFile: require('./enchanted.sm')
}

// Generated
const speakNow: DanceRoutine = {
    title: 'Speak Now',
    chartName: 'single-difficult',
    song: require('./speak-now.mp3'),
    smFile: require('./speak-now.sm')
}

// Generated
const storyOfUs: DanceRoutine = {
    title: 'The Story of Us',
    chartName: 'single-difficult',
    song: require('./the-story-of-us.mp3'),
    smFile: require('./the-story-of-us.sm')
}

// Generated
const longLive: DanceRoutine = {
    title: 'Long Live',
    chartName: 'single-difficult',
    song: require('./long-live.mp3'),
    smFile: require('./long-live.sm')
}

export const SpeakNow = {
    enchanted,
    speakNow,
    storyOfUs,
    longLive
}
