import { SetStateAction } from "react";
import { DanceStep } from "shared";

export type DanceState = {
    currentTimestamp: number
    score: number
    players: PlayerState[]
}

export type PlayerState = {
    stepTimes: number[]
    releaseTimes: number[]
    score: number
    health: number;
    feedback: null | string
}

export type SetDanceState = (state: SetStateAction<DanceState>) => void;

export type DanceInput = 'up' | 'down' | 'left' | 'right'

export class Dance {
    public steps: DanceStep[]

    private state: DanceState;
    private setState: SetDanceState;

    constructor(steps: DanceStep[], state: DanceState, setState: SetDanceState) {
        this.steps = steps;

        this.state = state;
        this.setState = setState
    }

    get currentTimestamp() {
        return this.state.currentTimestamp;
    }

    get numberOfPlaysers() {
        return this.state.players.length;
    }

    setCurrentTimestamp(currentTimestamp: number) {
        return this.new({
            ...this.state,
            currentTimestamp,
            players: this.getPlayers().map(player => ({
                ...player.player,
                health: Math.max(0, player.health - player.getMissedStepsBetween(this.currentTimestamp, currentTimestamp).length)
            }))
        })
    }

    update(callback: (dance: Dance) => Dance) {
        this.setState(state => {
            return callback(this.new(state)).state;
        })
    }

    getPlayer(playerId: number) {
        return new PlayerDance(playerId, this.steps, this.state, this.setState);
    }

    getPlayers() {
        return this.state.players.map((_, i) => this.getPlayer(i))
    }

    anyPlayerDied() {
        return this.state.players.some(player => player.health === 0);
    }

    totalScore() {
        return Math.round(this.anyPlayerDied() ? 0
            : this.state.players.reduce((score, player) => score + player.score, 0) * (this.numberOfPlaysers === 1 ? 2 : 1))
    }

    totalScoreDisplay() {
        return this.totalScore().toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
    }

    private new(state: DanceState) {
        return new Dance(this.steps, state, this.setState)
    }
}


const GOOD_RANGE = 500;
const GREAT_RANGE = 250;

export class PlayerDance {
    public playerId: number;
    public steps: DanceStep[]

    private state: DanceState;
    private setState: SetDanceState;

    constructor(playerId: number, steps: DanceStep[], state: DanceState, setState: SetDanceState) {
        this.playerId = playerId;
        this.steps = steps;

        this.state = state;
        this.setState = setState
    }

    get score() {
        return Math.round(this.player.score);
    }

    get displayScore() {
        return this.score.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }

    get health() {
        return this.player.health;
    }

    get player() {
        return this.state.players[this.playerId];
    }

    get currentTimestamp() {
        return this.state.currentTimestamp;
    }

    getMillisecondsToStep(step: DanceStep) {
        const index = this.steps.indexOf(step);
        const pressTimeOrPresent = this.player.stepTimes[index] ?? this.currentTimestamp;
        const releaseTime = this.player.releaseTimes[index];
        if (releaseTime !== undefined && step.duration > 0) return (this.currentTimestamp - releaseTime)
        return pressTimeOrPresent - step.timestamp
    }

    getMillisecondsSinceRecorded(step: DanceStep) {
        const index = this.steps.indexOf(step);
        const recordedTime = this.player.stepTimes[index];
        return recordedTime ? this.currentTimestamp - recordedTime : 0;
    }

    getMillisecondsLeftForFreezeStep(step: DanceStep) {
        const index = this.steps.indexOf(step);
        const pressTime = this.player.stepTimes[index];
        const releaseTimeOrPresent = this.player.releaseTimes[index] ?? this.currentTimestamp;
        const holdDuration = pressTime ? releaseTimeOrPresent - Math.max(step.timestamp, pressTime) : 0;
        return Math.max(step.duration - holdDuration, 0);
    }

    getLatestStepIndex() {
        const latestCompletedStepIndex = this.player.stepTimes.length - 1;
        const latestPastStepIndex = this.steps.findIndex(step => step.timestamp > this.currentTimestamp - GOOD_RANGE) - 1;
        return Math.max(latestCompletedStepIndex, latestPastStepIndex);
    }

    getMissedStepsBetween(start: number, end: number) {
        let ish = this.steps.filter((step, i) => {
            const maximumEligibleTimestamp = step.timestamp + GOOD_RANGE;

            if (this.player.stepTimes[i]) {
                return false;
            }
            if (maximumEligibleTimestamp < start) {
                return false;
            }
            if (end <= maximumEligibleTimestamp) {
                return false;
            }
            return true;
        })

        return ish
    }

    getMissedFreezeStepsSince(timestamp: number) {
        return this.steps.filter((freezeStep, i) => {
            if (freezeStep.duration === 0) {
                return false;
            }
            const freezeEnd = freezeStep.timestamp + freezeStep.duration;
            const releaseTime = this.player.releaseTimes[i];
            if (releaseTime === undefined) {
                return false;
            }
            if (releaseTime < timestamp) {
                return false;
            }
            if (freezeEnd < releaseTime) {
                return false;
            }
            return true;
        })
    }

    getComboLength(stepIndex = this.getLatestStepIndex()) {
        let comboLength = 0;
        while (this.player.stepTimes[stepIndex] !== undefined) {
            const step = this.steps[stepIndex];
            const missedFreezeSteps = this.getMissedFreezeStepsSince(step.timestamp);
            if (missedFreezeSteps.length > 0) break;
            comboLength++;
            stepIndex--;
        }

        return comboLength;
    }

    getFeedback() {
        const index = this.getLatestStepIndex();
        if (index < 0) return null;
        if (this.player.stepTimes[index] === undefined) return 'MISS';
        const step = this.steps[index];
        const timeCompleted = this.player.stepTimes[index];

        const difference = Math.abs(step.timestamp - timeCompleted);
        return difference < GREAT_RANGE ? 'GREAT' : 'GOOD';
    }

    update(callback: (dance: PlayerDance) => PlayerDance) {
        this.setState(state => {
            return callback(new PlayerDance(this.playerId, this.steps, state, this.setState)).state;
        })
    }

    handleInputPress(input: DanceInput) {
        const minimumEligibleTimestamp = this.currentTimestamp - GOOD_RANGE;
        const maximumEligibleTimestamp = this.currentTimestamp + GOOD_RANGE;

        const stepIndex = this.steps.findIndex((step, i) => {
            if (step.direction !== input) {
                return false;
            }
            if (step.timestamp < minimumEligibleTimestamp || maximumEligibleTimestamp < step.timestamp) {
                return false;
            }
            if (this.player.stepTimes[i]) {
                return false;
            }
            return true;
        })

        if (stepIndex === -1) {
            return this;
        }

        const step = this.steps[stepIndex];
        const difference = Math.abs(step.timestamp - this.currentTimestamp);

        const stepTimes = [...this.player.stepTimes];
        stepTimes[stepIndex] = this.currentTimestamp;

        const S = (1 + this.steps.length) * this.steps.length / 2;
        const p = difference < GREAT_RANGE ? 10 : 5;
        const B = 1000000;
        const stepScore = p * (B / S);

        const Q = difference < GREAT_RANGE ? 55 : 33;
        const C = this.getComboLength();
        const comboScore = Q * C;

        const health = (comboScore && (comboScore % 3 === 0)) ? Math.min(this.player.health + 1, 10) : this.player.health;
        const score = this.player.score + stepScore + comboScore;

        return this.new({
            ...this.player,
            stepTimes,
            score,
            health
        });
    }

    // static calculateRank(score: number, numberOfSteps: number): 'GOLD' | 'SILVER' | 'BRONZE' | 'NONE' {
    //     const S = (1 + numberOfSteps) * numberOfSteps / 2;
    //     const p = 5;
    //     const Q = 33;
    //     const B = 1000000;
    //     const C = numberOfSteps;

    //     const targetComboScore = Q * S;
    //     const targtStepScore = p * (B/S) * numberOfSteps;
    //     const targetScore = 2* (targetComboScore + targtStepScore);
        
    //     const percentage = score / targetScore;

    //     if (percentage >= 0.9) {
    //         return 'GOLD'
    //     } else if (percentage >= 0.75) {
    //         return 'SILVER'
    //     } else if (score > 0) {
    //         return 'BRONZE'
    //     } else {
    //         return 'NONE';
    //     }
    // }

    handleInputRelease(input: DanceInput) {
        const stepIndex = this.player.stepTimes.findLastIndex((time, i) => {
            const step = this.steps[i];
            if (step.direction !== input) {
                return false;
            }
            if (this.player.releaseTimes[i]) {
                return false;
            }
            return true;
        })

        if (stepIndex === -1) {
            return this;
        }

        const step = this.steps[stepIndex];
        const heldDuration = this.currentTimestamp - step.timestamp;

        const releaseTimes = [...this.player.releaseTimes];
        releaseTimes[stepIndex] = this.currentTimestamp;

        let health = this.player.health;
        let score = this.player.score;

        if (step.duration > 0 && heldDuration > step.duration) {
            const S = (1 + this.steps.length) * this.steps.length / 2;
            const p = 5;
            const B = 1000000;
            const stepScore = p * (B / S);

            const Q = 33;
            const C = this.getComboLength(stepIndex);
            const comboScore = Q * C;

            score = score + stepScore + comboScore;
        }

        if (step.duration > 0 && heldDuration < step.duration) {
            health--;
        }

        return this.new({
            ...this.player,
            releaseTimes,
            score,
            health
        })
    }

    private new(playerState: PlayerState) {
        const players = [...this.state.players];
        players[this.playerId] = playerState;
        return new PlayerDance(this.playerId, this.steps, { ...this.state, players }, this.setState)
    }
}