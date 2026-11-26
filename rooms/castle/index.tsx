import { Room } from "rooms"
import { LegoCoordinate, ModelObject, relative } from "shared"
import { Songs } from "songs"

export function loadCastle(position: LegoCoordinate): Room {
    return {
        name: 'Castle',
        spaces: [
            {
                type: 'empty',
                // song: Songs.Debut.aPlaceInThisWorld,
                area: relative(position, {
                    x1: 12,
                    x2: 14,
                    z1: -4,
                    z2: 52
                })
            },
            {
                type: 'empty',
                // song: Songs.Debut.aPlaceInThisWorld,
                area: relative(position, {
                    x1: 48,
                    x2: 50,
                    z1: -4,
                    z2: 52
                })
            },
            {
                type: 'empty',
                // song: Songs.Debut.aPlaceInThisWorld,
                area: relative(position, {
                    x1: 12,
                    x2: 50,
                    z1: 50,
                    z2: 52
                })
            },
            {
                type: 'empty',
                // song: Songs.Debut.aPlaceInThisWorld,
                area: relative(position, {
                    x1: 30,
                    x2: 32,
                    z1: 52,
                    z2: 98
                })
            },
        ],
        Display: (props) => {
            return (
                <ModelObject
                    {...props}
                    position={position}
                    metersPerStud={20}
                    source={castleModels.display}
                />
            )
        },
        Ghost: (props) => {
            return (
                <ModelObject
                    {...props}
                    position={position}
                    metersPerStud={20}
                    source={castleModels.ghost}
                />
            )
        }
    }
}

export const castleModels = {
    name: 'Castle',
    display: {
        name: 'castle',
        obj: require('./castle.obj'),
        mtl: require('./castle.mtl')
    },
    ghost: {
        name: 'castle-ghost',
        obj: require('./castle-ghost.obj'),
        mtl: require('./castle-ghost.mtl')
    }
}
