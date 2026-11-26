import { DanceRoutine } from "shared"

// Generated - Good
const _Red: DanceRoutine = {
    title: 'Red',
    chartName: 'single-expert',
    song: require('./red.mp3'),
    smFile: require('./red.sm')
}

// Generated
const _22: DanceRoutine = {
    title: '22',
    chartName: 'single-difficult',
    song: require('./22.mp3'),
    smFile: require('./22.sm')
}

// Generated - Good
const IKnewYouWereTrouble: DanceRoutine = {
    title: 'I Knew You Were Trouble',
    chartName: 'single-difficult',
    song: require('./i-knew-you-were-trouble.mp3'),
    smFile: require('./i-knew-you-were-trouble.sm')
}

// Good-ish (little boring)
// TODO: try depr with corrected bpm
const weAreNeverEverGettingBackTogether: DanceRoutine = {
    title: 'We Are Never Ever Getting Back Together',
    chartName: 'single-beginner',
    song: require('./we-are-never-ever-getting-back-together.mp3'),
    smFile: require('./we-are-never-ever-getting-back-together.sm')
}

export const Red = {
    Red: _Red,
    [22]: _22,
    IKnewYouWereTrouble,
    weAreNeverEverGettingBackTogether
}
