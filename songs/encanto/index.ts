import { DanceRoutine } from "shared"

const SurfacePressure: DanceRoutine = {
    title: 'Surface Pressure',
    chartName: 'single-difficult',
    song: require('./surface-pressure.mp3'),
    smFile: require('./surface-pressure.sm')
}

const WeDontTalkAboutBruno: DanceRoutine = {
    title: 'We Don\'t Talk About Bruno',
    chartName: 'single-difficult',
    song: require('./we-dont-talk-about-bruno.mp3'),
    smFile: require('./we-dont-talk-about-bruno.sm')
}

export const Encanto = {
    SurfacePressure,
    WeDontTalkAboutBruno
}
