import { Room } from "rooms"
import { LegoCoordinate, ModelObject, relative } from "shared"
import { Songs } from "songs"

export function loadFrozen(position: LegoCoordinate): Room {
    return {
        name: 'Frozen',
        spaces: [
            {
                type: 'empty',
                area: relative(position, {
                    x1: 28,
                    x2: 70,
                    z1: 2,
                    z2: 4
                })
            },
            {
                type: 'song',
                song: Songs.Frozen.LoveIsAnOpenDoor,
                characterDrop: ['anna', 'elsa'],
                area: relative(position, {
                    x1: 41,
                    x2: 43,
                    z1: 2,
                    z2: 4
                })
            },
            {
                type: 'song',
                song: Songs.Frozen.LetItGo,
                characterDrop: ['anna', 'elsa'],
                area: relative(position, {
                    x1: 61,
                    x2: 63,
                    z1: 2,
                    z2: 4
                })
            },
        ],
        Display: (props) => {
            return (
                <ModelObject
                    {...props}
                    position={position}
                    metersPerStud={20}
                    source={frozenModels.display}
                />
            )
        },
        Ghost: (props) => {
            return (
                <ModelObject
                    {...props}
                    position={position}
                    metersPerStud={20}
                    source={frozenModels.ghost}
                />
            )
        },
        Interior: (props) => {
            return (
                <ModelObject
                    {...props}
                    position={position}
                    metersPerStud={20}
                    source={frozenModels.interior}
                />
            )
        }
    }
}

export const frozenModels = {
    name: 'Frozen',
    display: {
        name: 'frozen',
        obj: require('./frozen.obj'),
        mtl: require('./frozen.mtl')
    },
    ghost: {
        name: 'frozen-ghost',
        obj: require('./frozen-ghost.obj'),
        mtl: require('./frozen-ghost.mtl')
    },
    interior: {
        name: 'frozen-interior',
        obj: require('./frozen-interior.obj'),
        mtl: require('./frozen-interior.mtl')
    },
}
