import { createContext, ReactNode, useContext, useEffect, useRef } from "react"

type Input =
    | 'left'
    | 'down'
    | 'up'
    | 'right'
    | 'square'
    | 'triangle'
    | 'x'
    | 'circle'
    | 'start'
    | 'select'

export type InputListenerSource = {
    gamepadIndex: number
    gamepadMap: (Input | null)[]
    keyboardMap: Record<string, Input>
}

export const Player1: InputListenerSource = {
    gamepadIndex: 0,
    gamepadMap: [
        'left',
        'down',
        'up',
        'right',
        'square',
        'triangle',
        'select', // x
        'circle',
        null,
        'start',
    ],
    keyboardMap: {
        ArrowLeft: 'left',
        ArrowRight: 'right',
        ArrowUp: 'up',
        ArrowDown: 'down',
        " ": "select",
        "1": "start",
        ".": "circle",
        "x": "triangle"
    }
}

export const Player2: InputListenerSource = {
    gamepadIndex: 1,
    gamepadMap: [
        'left',
        'down',
        'up',
        'right',
        'square',
        'triangle',
        'x',
        'circle',
        'select',
        'start',
    ],
    keyboardMap: {
        a: 'left',
        d: 'right',
        w: 'up',
        s: 'down',
        " ": "select",
        "2": "start",
    }
}

type DefaultListener = `on${Capitalize<Input>}`
type PressedListener = `${DefaultListener}Pressed`
type ReleasedListener = `${DefaultListener}Released`
type InputListener = DefaultListener | PressedListener | ReleasedListener
type GamepadState = Record<Input, boolean>;

export type InputListeners = Partial<Record<InputListener, () => any>>;

const FRAMES_PER_SECOND = 1000 / 60;

const sources = [Player1, Player2]

type InputListenerNode = {
    source: InputListenerSource
    enabled: boolean;
    listeners: InputListeners
}

const InputListenerContext = createContext<InputListenerNode[]>([])

export function InputProvider({ children }: { children: ReactNode }) {
    const { current: inputListenerNodes } = useRef<InputListenerNode[]>([])

    const { current: gamepadStates } = useRef<Map<InputListenerSource, GamepadState>>(new Map());

    const getGamepadState = (source: InputListenerSource) => {
        if (!gamepadStates.has(source)) {
            gamepadStates.set(source, {
                down: false,
                left: false,
                right: false,
                up: false,
                square: false,
                circle: false,
                x: false,
                triangle: false,
                start: false,
                select: false
            })
        }
        return gamepadStates.get(source) as GamepadState;
    }

    const getEnabledListeners = (source: InputListenerSource) => inputListenerNodes.filter(node => node.source === source && node.enabled);

    function handleKeyPress(e: KeyboardEvent) {
        if (e.repeat) return;
        for (let source of sources) {
            if (!(e.key in source.keyboardMap)) continue;
            const input = source.keyboardMap[e.key];
            const inputListeners = getEnabledListeners(source)
            for (let node of inputListeners) {
                node.listeners[`on${capitalize(input)}`]?.()
                node.listeners[`on${capitalize(input)}Pressed`]?.()
            }
        }
    }

    function handleKeyRelease(e: KeyboardEvent) {
        if (e.repeat) return;
        for (let source of sources) {
            if (!(e.key in source.keyboardMap)) continue;
            const input = source.keyboardMap[e.key];
            const inputListeners = getEnabledListeners(source)
            for (let node of inputListeners) {
                node.listeners[`on${capitalize(input)}Released`]?.()
            }
        }
    }

    function handleInputPoll() {
        const gamepads = navigator.getGamepads();
        for (let source of sources) {
            const gamepad = gamepads[source.gamepadIndex];
            if (!gamepad) continue;
            const inputListeners = getEnabledListeners(source)
            for (let i = 0; i < source.gamepadMap.length; i++) {
                const input = source.gamepadMap[i];
                if (!input) continue;
                const button = gamepad.buttons[i];
                const gamepadState = getGamepadState(source);
                if (button.pressed && !gamepadState[input]) {
                    gamepadState[input] = true;
                    for (let node of inputListeners) {
                        node.listeners[`on${capitalize(input)}`]?.();
                        node.listeners[`on${capitalize(input)}Pressed`]?.()
                    }
                }
                if (!button.pressed && gamepadState[input]) {
                    gamepadState[input] = false;
                    for (let node of inputListeners) {
                        node.listeners[`on${capitalize(input)}Released`]?.()
                    }
                }
            }
        }
    }

    useEffect(() => {
        window.addEventListener('keydown', handleKeyPress);
        window.addEventListener('keyup', handleKeyRelease);
        const gamePadInterval = setInterval(handleInputPoll, FRAMES_PER_SECOND)
        return () => {
            window.removeEventListener('keydown', handleKeyPress);
            window.removeEventListener('keyup', handleKeyRelease);
            clearInterval(gamePadInterval);
        }
    }, [])

    return (
        <InputListenerContext.Provider value={inputListenerNodes}>
            {children}
        </InputListenerContext.Provider>
    )
}

export function useInputListeners(enabled: boolean, source: InputListenerSource, listeners: InputListeners) {
    const { current: node } = useRef<InputListenerNode>({ enabled, source, listeners })
    Object.assign(node, { enabled, source, listeners })

    const inputListenerNodes = useContext(InputListenerContext)

    useEffect(() => {
        inputListenerNodes.push(node);
        return () => {
            const index = inputListenerNodes.indexOf(node);
            if (index !== -1) inputListenerNodes.splice(index, 1);
        }
    }, [])

}

function capitalize<T extends string>(x: T): Capitalize<T> {
    return x.substring(0, 1).toUpperCase() + x.substring(1) as Capitalize<T>
}