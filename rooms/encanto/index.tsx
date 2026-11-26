import { Room } from "rooms"
import { LegoCoordinate, ModelObject, relative } from "shared"
import { Songs } from "songs"

export function loadEncanto(position: LegoCoordinate): Room {
    return {
        name: 'Encanto',
        spaces: [
            {
                type: 'empty',
                // song: Songs.Debut.aPlaceInThisWorld,
                area: relative(position, {
                    x1: 22,
                    x2: 54,
                    z1: 6,
                    z2: 8
                })
            },
        ],
        Display: (props) => {
            return (
                <ModelObject
                    {...props}
                    position={position}
                    metersPerStud={20}
                    source={encantoModels.display}
                />
            )
        },
        Ghost: (props) => {
            return (
                <ModelObject
                    {...props}
                    position={position}
                    metersPerStud={20}
                    source={encantoModels.ghost}
                />
            )
        }
    }
}

export const encantoModels = {
    name: 'Encanto',
    display: {
        name: 'encanto',
        obj: require('./encanto.obj'),
        mtl: require('./encanto.mtl')
    },
    ghost: {
        name: 'encanto-ghost',
        obj: require('./encanto-ghost.obj'),
        mtl: require('./encanto-ghost.mtl')
    },
}
