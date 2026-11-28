import { DanceRoutine } from "shared"

const FriendLikeMe: DanceRoutine = {
    title: 'Friend Like Me',
    chartName: 'single-difficult',
    song: require('./friend-like-me.mp3'),
    smFile: require('./friend-like-me.sm')
}

const PrinceAli: DanceRoutine = {
    title: 'Prince Ali',
    chartName: 'single-difficult',
    song: require('./prince-ali.mp3'),
    smFile: require('./prince-ali.sm')
}


export const Aladdin = {
    FriendLikeMe,
    PrinceAli
}
