import { isLoading } from "@triframe/utils-react";
import { createContext, Dispatch, ReactNode, SetStateAction, useContext, useState } from "react";
import { usePersistedState } from "shared";
import { Game, SlotState } from "./Game";

const GameContext = createContext<Game>(new Game(Game.initialGameState, Game.initialSlotState, () => {}, () => {}, []));

type PersistedState = {
    slots: SlotState[]
}

export function GameProvider({ children }: { children: ReactNode }) {
    const [gameState, setGameState] = useState(Game.initialGameState)
    const [persistedState, setPersistedState] = usePersistedState<PersistedState>('saveSlotsLegoDisney', { slots: [] })

    const slotState = gameState.selectedSaveSlot !== null && !isLoading(persistedState) 
        ? persistedState.slots[gameState.selectedSaveSlot] ?? Game.initialSlotState
        : null

    const setSlotState: Dispatch<SetStateAction<SlotState>> = (arg) => {
        setPersistedState(value => {
            if (isLoading(value) || gameState.selectedSaveSlot === null) return value;
            const slots = [ ...value.slots ];
            if (typeof arg === 'function') slots[gameState.selectedSaveSlot] = arg(slots[gameState.selectedSaveSlot] ?? Game.initialSlotState);
            else slots[gameState.selectedSaveSlot] = arg;
            return { ...value, slots }
        })
    }

    const slots = isLoading(persistedState) ? [] : persistedState.slots;

    const game = new Game(gameState, slotState ? slotState : null, setGameState, setSlotState, slots);
    // @ts-ignore
    window.game = game
    return (
        <GameContext.Provider value={game}>
            {children}
        </GameContext.Provider>
    )
}

export function useGame() {
    return useContext(GameContext)
}