import { DanceRoutine } from "shared"

const delicate: DanceRoutine = {
    title: 'Delicate',
    chartName: 'single-difficult',
    song: require('./delicate.mp3'),
    smFile: require('./delicate.sm')
}

const dontBlameMe: DanceRoutine = {
    title: 'Don\'t Blame Me',
    chartName: 'single-difficult',
    song: require('./dont-blame-me.ogg'),
    smFile: require('./dont-blame-me.sm')
}

const lookWhatYouMadeMeDo: DanceRoutine = {
    title: 'Look What You Made Me Do',
    chartName: 'single-difficult',
    song: require('./look-what-you-made-me-do.ogg'),
    smFile: require('./look-what-you-made-me-do.sm')
}

const getawayCar: DanceRoutine = {
    title: 'Getaway Car',
    chartName: 'single-difficult',
    song: require('./getaway-car.mp3'),
    smFile: require('./getaway-car.sm')
}
export const Reputation = {
    delicate,
    dontBlameMe,
    lookWhatYouMadeMeDo,
    getawayCar
}
