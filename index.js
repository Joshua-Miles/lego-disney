const FormData = require('form-data');
const fs = require('fs');
const path = require('path');
const fetch = require('node-fetch')
const { Readable } = require('stream');
const { finished, pipeline } = require('stream/promises');
const util = require('util');
const exec = util.promisify(require('child_process').exec);

const url = 'https://ddc.chrisdonahue.com/choreograph';

const DIFFICULTY = 'Medium'
const songs = [
    // './songs/debut/our-song.mp3',
    // './songs/debut/shouldve-said-no.mp3',
    // './songs/debut/tear-drops-on-my-guitar.mp3',
    //  './songs/debut/a-place-in-this-world.mp3',
    // './songs/fearless/love-story.mp3',
    // './songs/fearless/fifteen.mp3',
    // './songs/speak-now/speak-now.mp3',
    // './songs/speak-now/the-story-of-us.mp3',
    // './songs/speak-now/long-live.mp3',
    // './songs/red/red.mp3',
    // './songs/red/22.mp3',
    // './songs/red/i-knew-you-were-trouble.mp3',
    // './songs/reputation/getaway-car.mp3',
    // './songs/lover/miss-americana-and-the-heart-break-prince.mp3',
    // './songs/lover/paper-rings.mp3',
    // './songs/lover/lover.mp3',
    // './songs/lover/the-man.mp3',
    // './songs/folklore/cardigan.mp3',
    // './songs/folklore/mad-woman.mp3',
    // './songs/folklore/the-last-great-american-dynasty.mp3',
    // './songs/folklore/exile.mp3',
    // './songs/evermore/no-body-no-crime.mp3',
    // './songs/evermore/gold-rush.mp3',
    // './songs/evermore/long-story-short.mp3',
    // './songs/evermore/evermore.mp3',
    // './songs/midnights/anti-hero.mp3',
    // './songs/midnights/vigilante-shit.mp3',
    // './songs/midnights/mastermind.mp3',
    // './songs/midnights/karma.mp3',
    // './songs/tortured-poets-department/whos-afraid-of-little-old-me.mp3',
    // './songs/tortured-poets-department/i-can-do-it-with-a-broken-heart.mp3',
    // './songs/tortured-poets-department/the-smallest-man-who-ever-lived.mp3',
    // './songs/tortured-poets-department/down-bad.mp3',
    // './songs/life-of-a-showgirl/the-fate-of-ophelia.mp3',
    // './songs/life-of-a-showgirl/opalite.mp3',
    // './songs/life-of-a-showgirl/father-figure.mp3',
    // './songs/life-of-a-showgirl/cancelled.mp3',
    // './songs/bonus/all-too-well.mp3',
    // './songs/bonus/maybe-man.mp3',
    // './songs/bonus/punk-rocker.mp3',
    // './songs/bonus/my-lover.mp3',
    './songs/bonus/running-up-that-hill.mp3',
    // './songs/bonus/running-up-that-hill-2.mp3',
]

async function main() {
    for (let song of songs) {
        const form = new FormData();

        form.append('diff_coarse', DIFFICULTY);
        form.append('audio_file', fs.createReadStream(song), {
            filename: 'song.mp3',
            contentType: 'audio/mpeg', // Adjust content type as needed
        });

        const response = await fetch(url, {
            method: 'POST',
            body: form, // The form-data object handles the headers automatically
        });

        const destination = path.resolve("./downloads", path.basename(song).replace('.mp3', '.zip'));

        const fileStream = fs.createWriteStream(destination, { flags: 'wx' });
        await pipeline(response.body, fileStream);
        await exec(`unzip '${destination}' -d ./downloads`)
        const [slug] = fs.readdirSync('./downloads/DanceDanceConvolutionV1')
        const contents = fs.readFileSync(`./downloads/DanceDanceConvolutionV1/${slug}/${slug}.sm`).toString()
        const songDest = song.replace('.mp3', '.sm');
        fs.writeFileSync(songDest, contents)
        await exec(`rm -rf ./downloads/${path.basename(song).replace('.mp3', '.zip')}`)
        await exec(`rm -rf ./downloads/DanceDanceConvolutionV1`)
    }
}

main();