import { Room } from "rooms"
import { LegoCoordinate, ModelObject, relative } from "shared"
import { Songs } from "songs"

export function loadBeautyAndTheBeast(position: LegoCoordinate): Room {
    return {
        name: 'Beauty and the Beast',
        spaces: [
            {
                type: 'empty',
                // song: Songs.Debut.aPlaceInThisWorld,
                area: relative(position, {
                    x1: 26,
                    x2: 56,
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
                    source={beautyAndTheBeastModels.display}
                />
            )
        },
        Ghost: (props) => {
            return (
                <ModelObject
                    {...props}
                    position={position}
                    metersPerStud={20}
                    source={beautyAndTheBeastModels.ghost}
                />
            )
        }
    }
}

export const beautyAndTheBeastModels = {
    name: 'Beauty and the Beast',
    display: {
        name: 'beauty-and-the-beast',
        obj: require('./beauty-and-the-beast.obj'),
        mtl: require('./beauty-and-the-beast.mtl')
    },
    ghost: {
        name: 'beauty-and-the-beast',
        obj: require('./beauty-and-the-beast-ghost.obj'),
        mtl: require('./beauty-and-the-beast-ghost.mtl')
    },
}
