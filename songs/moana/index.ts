import { DanceRoutine } from "shared"

const HowFarIllGo: DanceRoutine = {
    title: 'How Far I\'ll Go',
    chartName: 'single-difficult',
    song: require('./how-far-ill-go.ogg'),
    smFile: require('./how-far-ill-go.sm')
}


const Shiny: DanceRoutine = {
    title: 'Shiny',
    chartName: 'single-difficult',
    song: require('./shiny.mp3'),
    smFile: require('./shiny.sm')
}


export const Moana = {
    HowFarIllGo,
    Shiny,
}
