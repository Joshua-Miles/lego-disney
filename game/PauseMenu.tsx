import { Menu, Player1, Player2, useHudUnits } from "shared";
import { useGame } from "./GameContext";

export function PauseMenu() {
    const game = useGame()
    const hud = useHudUnits();

    const options = [
        {
            id: 'continue',
            label: 'Unpause',
            onSelect: () => game.unpause()
        }
    ]

    if (game.isDanceVisible) {
        options.push({
            id: 'quit-song',
            label: 'Quit Song',
            onSelect: () => game.quitSong()
        })
    }

    if (game.isOverworldVisible) {
        options.push({
            id: 'quit',
            label: 'Quit Game',
            onSelect: () => game.quit()
        })
    }

    return (
        <Menu
            inputSource={game.playerWhoPaused === 1 ? Player1 : Player2}
            position={[0, -(hud.dh(16) * options.length / 2), 5]}
            options={options}
            onSelect={i => options.find(option => option.id === i)?.onSelect()}
            listItemHeight={hud.dh(16)}
            listItemWidth={4}
        />
    )
}