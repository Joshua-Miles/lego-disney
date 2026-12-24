import { DanceRoutine } from "shared"

const BeOurGuest: DanceRoutine = {
    title: 'Be Our Guest',
    chartName: 'single-challenge',
    song: require('./be-our-guest.mp3'),
    smFile: require('./be-our-guest.sm')
}

const BeautyAndTheBeastSong: DanceRoutine = {
    title: 'Be Our Guest',
    chartName: 'single-challenge',
    song: require('./beauty-and-the-beast.mp3'),
    smFile: require('./beauty-and-the-beast.sm')
}

export const BeautyAndTheBeast = {
    BeOurGuest,
    BeautyAndTheBeast: BeautyAndTheBeastSong
}
