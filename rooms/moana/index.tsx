import { Room } from "rooms"
import { LegoCoordinate, ModelObject, relative } from "shared"
import { Songs } from "songs"

export function loadMoana(position: LegoCoordinate): Room {
    return {
        name: 'Moana',
        spaces: [
            {
                type: 'empty',
                // song: Songs.Debut.aPlaceInThisWorld,
                area: relative(position, {
                    x1: 34,
                    x2: 82,
                    z1: -2,
                    z2: 0
                })
            },
            {
                type: 'song',
                song: Songs.Moana.HowFarIllGo,
                characterDrop: ['moana', 'maui'],
                area: relative(position, {
                    x1: 60,
                    x2: 62,
                    z1: -2,
                    z2: 0
                })
            },
            {
                type: 'song',
                song: Songs.Moana.Shiny,
                characterDrop: ['moana', 'maui'],
                area: relative(position, {
                    x1: 72,
                    x2: 74,
                    z1: -2,
                    z2: 0
                })
            }
        ],
        Display: (props) => {
            return (
                <ModelObject
                    {...props}
                    position={position}
                    metersPerStud={20}
                    source={moanaModels.display}
                />
            )
        },
        Ghost: (props) => {
            return (
                <ModelObject
                    {...props}
                    position={position}
                    metersPerStud={20}
                    source={moanaModels.ghost}
                />
            )
        },
        Interior: (props) => {
            return (
                <ModelObject
                    {...props}
                    position={position}
                    metersPerStud={20}
                    source={moanaModels.interior}
                />
            )
        },
    }
}

export const moanaModels = {
    name: 'Moana',
    display: {
        name: 'moana',
        obj: require('./moana.obj'),
        mtl: require('./moana.mtl')
    },
    ghost: {
        name: 'moana-ghost',
        obj: require('./moana-ghost.obj'),
        mtl: require('./moana-ghost.mtl')
    },
    interior: {
        name: 'moana-interior',
        obj: require('./moana-interior.obj'),
        mtl: require('./moana-interior.mtl')
    },
}
