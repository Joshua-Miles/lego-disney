import { DanceRoutine } from "shared"

// TODO: Maybe try this with corrected bpm
const fifteen: DanceRoutine = {
    title: 'Fifteen',
    chartName: 'single-expert',
    song: require('./fifteen.mp3'),
    smFile: require('./fifteen.sm')
}

const youBelongWithMe: DanceRoutine = {
    title: 'You Belong With Me',
    chartName: 'single-difficult',
    song: require('./you-belong-with-me.mp3'),
    smFile: require('./you-belong-with-me.sm')
}

// TODO: Try this with corrected bpm
const fearless: DanceRoutine = {
    title: 'Fearless',
    chartName: 'single-basic',
    song: require('./fearless.mp3'),
    smFile: require('./fearless.sm')
}

// Generated - pretty boring 
const loveStory: DanceRoutine = {
    title: 'Love Story',
    chartName: 'single-expert',
    song: require('./love-story.mp3'),
    smFile: require('./love-story.sm')
}

export const Fearless = {
    fifteen,
    youBelongWithMe,
    fearless,
    loveStory
}
