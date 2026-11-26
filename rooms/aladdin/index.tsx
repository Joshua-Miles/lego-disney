import { Room } from "rooms"
import { LegoCoordinate, ModelObject, relative } from "shared"
import { Songs } from "songs"

export function loadAladdin(position: LegoCoordinate): Room {
    return {
        name: 'Aladdin',
        spaces: [
            {
                type: 'empty',
                // song: Songs.Debut.aPlaceInThisWorld,
                area: relative(position, {
                    x1: -5,
                    x2: 26,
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
                    source={aladdinModels.display}
                />
            )
        },
        Ghost: (props) => {
            return (
                <ModelObject
                    {...props}
                    position={position}
                    metersPerStud={20}
                    source={aladdinModels.ghost}
                />
            )
        }
    }
}

export const aladdinModels = {
    name: 'Aladdin',
    display: {
        name: 'aladdin',
        obj: require('./aladdin.obj'),
        mtl: require('./aladdin.mtl')
    },
    ghost: {
        name: 'aladdin-ghost',
        obj: require('./aladdin-ghost.obj'),
        mtl: require('./aladdin-ghost.mtl')
    },
}
