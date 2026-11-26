import { SetStateAction, Dispatch } from "react";
import { Room } from "rooms";
import { DanceRoutine, LegoCoordinate } from "shared";
import { Songs } from 'songs';

type PlayerState = {
    character: string;
    health: number;
}

export type SlotState = {
    studs: number;
    charactersUnlocked: string[];
    roomsUnlocked: string[];
    player1: PlayerState;
    player2: PlayerState;
    floor: number;
    studsX: number;
    studsZ: number;
    highScores: Record<string,number>
}

export type GameState = {
    introIsFinished: boolean;
    selectedSaveSlot: null | number;
    selectedDance: null | {
        mode: 'normal'
        routine: DanceRoutine
        characterDrop: string[]
    }
    gameIsPaused: false | 1 | 2;
    characterSelectorIsOpen: boolean;
    player2IsIn: boolean;
    hudPrompt: null | HudPrompt;
}

type HudPrompt = {
    type: 'song',
    routine: DanceRoutine
}
    | {
        type: 'teleport'
        label: string
    }
    | {
        type: 'build'
        room: string
        price: number
    }

type SetGameState = Dispatch<SetStateAction<GameState>>;

type SetSlotState = Dispatch<SetStateAction<SlotState>>;

export class Game {
    constructor(
        private gameState: GameState,
        private slotState: SlotState | null,
        private setGameState: SetGameState,
        private setSlotState: SetSlotState,
        public slots: SlotState[]
    ) { }

    get isIntroFinished() {
        return this.gameState.introIsFinished
    }

    get isSaveSlotSeleced() {
        return this.gameState.selectedSaveSlot !== null;
    }

    get isDanceSeleced() {
        return this.gameState.selectedDance !== null;
    }

    get isPlayer2Connected() {
        return this.gameState.player2IsIn;
    }

    get isPaused() {
        return this.gameState.gameIsPaused !== false;
    }

    get isCharacterSelectorOpen() {
        return this.gameState.characterSelectorIsOpen;
    }

    get player1Character() {
        const characterDrop = this.selectedDance?.characterDrop[0];
        const selectedCharacter = this.slotState?.player1.character;
        return characterDrop && !this.isCharacterUnlocked(characterDrop) ? characterDrop : selectedCharacter as string;
    }

    get player2Character() {
        const characterDrop = this.selectedDance?.characterDrop[1];
        const selectedCharacter = this.slotState?.player2.character;
        return characterDrop && !this.isCharacterUnlocked(characterDrop) ? characterDrop : selectedCharacter as string;
    }

    get playerWhoPaused() {
        return this.gameState.gameIsPaused;
    }

    get studs() {
        return this.slotState?.studs ?? 0
    }

    get floor() {
        return this.slotState?.floor ?? 0;
    }

    get studsX() {
        return this.slotState?.studsX ?? 0;
    }

    get studsZ() {
        return this.slotState?.studsZ ?? 0;
    }

    get selectedDanceRoutine() {
        return this.gameState.selectedDance?.routine;
    }

    get selectedDance() {
        return this.gameState.selectedDance;
    }

    get isOverworldVisible() {
        return this.gameState.selectedSaveSlot !== null
            && this.gameState.selectedDance === null;
    }

    get isOverworldActive() {
        return this.gameState.selectedSaveSlot !== null
            && this.gameState.selectedDance === null
            && !this.gameState.gameIsPaused
            && !this.gameState.characterSelectorIsOpen
    }

    get isDanceVisible() {
        return this.gameState.selectedDance !== null;
    }

    get isDanceActive() {
        return this.gameState.selectedDance !== null
            && !this.gameState.gameIsPaused
            && !this.gameState.characterSelectorIsOpen
    }

    get hudPrompt() {
        return this.gameState.hudPrompt;
    }

    isRoomUnlocked(room: string) {
        return this.slotState?.roomsUnlocked.includes(room);
    }

    isCharacterUnlocked(character: string) {
        return true;
        return this.slotState?.charactersUnlocked.includes(character);
    }

    selectSaveSlot(id: number) {
        this.setGameState(state => ({
            ...state,
            selectedSaveSlot: id
        }))
    }

    setHudPrompt(hudPrompt: HudPrompt) {
        this.setGameState(state => ({
            ...state,
            hudPrompt
        }))
    }

    clearHudPrompt() {
        this.setGameState(state => ({
            ...state,
            hudPrompt: null
        }))
    }

    selectSong(routine: DanceRoutine, characterDrop: string[]) {
        this.setGameState(state => ({
            ...state,
            hudPrompt: null,
            selectedDance: {
                mode: 'normal',
                characterDrop,
                routine
            }
        }))
    }

    joinPlayer2() {
        this.setGameState(state => ({
            ...state,
            player2IsIn: true
        }))
    }

    finishSelectedDance(passed: boolean, score: number) {
        const songId = this.selectedDance?.routine.title ?? 'Untitled';
        const charactersDropped = this.selectedDance?.characterDrop ?? [];
        const charactersUnlockedByDance = charactersDropped.filter(character => !this.isCharacterUnlocked(character))
        this.setGameState(state => ({
            ...state,
            selectedDance: null,
        }))
        this.setSlotState(state => ({
            ...state,
            studs: state.studs + score,
            charactersUnlocked: !passed ? state.charactersUnlocked : [
                ...state.charactersUnlocked,
                ...charactersUnlockedByDance
            ],
            highScores: {
                ...state.highScores,
                [songId]: Math.max(state.highScores[songId] ?? 0, score)
            }
        }))
    }

    DEVUnlockCharacter(character: string) {
        this.setSlotState(state => ({
            ...state,
            charactersUnlocked: [
                ...state.charactersUnlocked,
                character
            ]
        }))
    }

    pause(playerNumber: 1 | 2) {
        this.setGameState(state => ({
            ...state,
            gameIsPaused: playerNumber
        }))
    }

    unpause() {
        this.setGameState(state => ({
            ...state,
            gameIsPaused: false
        }))
    }

    quit() {
        this.setGameState(Game.initialGameState)
    }

    quitSong() {
        this.setGameState(state => ({
            ...state,
            gameIsPaused: false,
            selectedDance: null
        }))
    }

    finishBuild() {
        const hudPrompt = this.gameState.hudPrompt;
        if (hudPrompt?.type !== 'build') return;
        const { room, price } = hudPrompt;
        this.setSlotState(slot => ({
            ...slot,
            roomsUnlocked: [...slot.roomsUnlocked, room],
            studs: slot.studs - price
        }))
        this.setGameState(state => ({
            ...state,
            building: null
        }))
    }

    finishIntro() {
        this.setGameState(state => ({ ...state, introIsFinished: true }))
    }

    setPosition(floor: number, { studsX, studsZ }: Omit<LegoCoordinate, 'platesY'>) {
        this.setSlotState(slot => ({
            ...slot,
            floor,
            studsX,
            studsZ
        }))
    }

    toggleCharacterSelector() {
        this.setGameState(state => ({
            ...state,
            characterSelectorIsOpen: !state.characterSelectorIsOpen
        }))
    }

    setCharacters(player1: string, player2: string) {
        this.setSlotState(slot => ({
            ...slot,
            player1: {
                ...slot.player1,
                character: player1,
            },
            player2: {
                ...slot.player2,
                character: player2,
            }
        }))
    }

    getHighScoreForSelectedDance() {
        if (!this.selectedDance) return 0;
        return this.slotState?.highScores?.[this.selectedDance.routine.title] ?? 0
    }

    getHighScoreForDance(danceId: string) {
        return this.slotState?.highScores?.[danceId] ?? 0
    }

    static initialGameState: GameState = {
        introIsFinished: false,
        selectedSaveSlot: null,
        selectedDance: null,
        gameIsPaused: false,
        characterSelectorIsOpen: false,
        player2IsIn: false,
        hudPrompt: null,
    }

    static initialSlotState: SlotState = {
        studs: 500000,
        charactersUnlocked: ['mickey', 'donald'],
        roomsUnlocked: ['Castle'],
        player1: {
            character: 'mickey',
            health: 5
        },
        player2: {
            character: 'donald',
            health: 5
        },
        floor: 0,
        studsX: 19,
        studsZ: 51,
        highScores: {}
    }
}
