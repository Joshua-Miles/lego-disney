import { Center } from "@react-three/drei";
import { charactersIndex } from "characters";
import { MinifigureAvatar, Typography, useHudUnits } from "shared";
import { useGame } from "./GameContext";
import { Stud } from "shared/Stud";

export function OverworldHud() {
    const game = useGame();
    const hud = useHudUnits();

    return (
        <>
            <Center bottom right position={[hud.w(1.5), hud.h(1), 1]}>
                <MinifigureAvatar
                    character={charactersIndex[game.player1Character]}
                    scale={.325}
                    rotation={[0, Math.PI, 0]}
                    position={[0, -1.2, 0]}
                />
            </Center>


            <Stud type="gold" position={[-0.3, hud.h(6), 0]} />
            <Typography variant="hud" position={[0, hud.h(8), 0]} >
                {formatMoney(game.studs)}
            </Typography>

            <Center bottom left position={[hud.w(98.5), hud.h(1), 0]}>
                <MinifigureAvatar
                    character={charactersIndex[game.player2Character]}
                    disabled={!game.isPlayer2Connected}
                    ringColor="green"
                    scale={.325}
                    rotation={[0, Math.PI, 0]}
                />
            </Center>
            {!game.isPlayer2Connected &&
                <Center bottom left position={[hud.w(98), hud.h(14), 0]}>
                    <Typography variant="hud.subtext" blinky size={0.15}>
                        Press "Start" to Join
                        {/* <meshStandardMaterial color="#03f4fc" /> */}
                    </Typography>
                </Center>}
        </>
    )
}

function formatMoney(money: number) {
    return Math.round(money).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}