import { Room } from "rooms"
import { LegoCoordinate, ModelObject, relative } from "shared"
import { Songs } from "songs"

export function loadFrozen(position: LegoCoordinate): Room {
    return {
        name: 'Frozen',
        spaces: [
            {
                type: 'empty',
                // song: Songs.Debut.aPlaceInThisWorld,
                area: relative(position, {
                    x1: 28,
                    x2: 70,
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
}
