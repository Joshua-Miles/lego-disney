import { DanceRoutine } from "shared"

const UnPocoLoco: DanceRoutine = {
    title: 'Un Poco Loco',
    chartName: 'single-difficult',
    song: require('./un-poco-loco.mp3'),
    smFile: require('./un-poco-loco.sm')
}

const RememberMe: DanceRoutine = {
    title: 'Remember Me',
    chartName: 'single-difficult',
    song: require('./remember-me.mp3'),
    smFile: require('./remember-me.sm')
}

export const Coco = {
    UnPocoLoco,
    RememberMe
}
