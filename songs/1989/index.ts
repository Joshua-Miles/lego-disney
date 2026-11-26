import { DanceRoutine } from "shared"

const shakeItOff: DanceRoutine = {
    title: 'Shake it Off',
    chartName: 'single-difficult',
    song: require('./shake-it-off.mp3'),
    smFile: require('./shake-it-off.sm')
}

const blankSpace: DanceRoutine = {
    title: 'Blank Space',
    chartName: 'single-difficult',
    song: require('./blank-space.ogg'),
    smFile: require('./blank-space.sm')
}

const badBlood: DanceRoutine = {
    title: 'Bad Blood',
    chartName: 'single-difficult',
    song: require('./bad-blood.ogg'),
    smFile: require('./bad-blood.sm')
}

const style: DanceRoutine = {
    title: 'Style',
    chartName: 'single-difficult',
    song: require('./style.ogg'),
    smFile: require('./style.sm')
}

export const _1989 = {
    shakeItOff,
    badBlood,
    blankSpace,
    style
}
