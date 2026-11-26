import { Room } from "rooms"
import { LegoCoordinate, ModelObject, relative } from "shared"
import { Songs } from "songs"

export function loadCoco(position: LegoCoordinate): Room {
    return {
        name: 'Coco',
        spaces: [
            {
                type: 'empty',
                // song: Songs.Debut.aPlaceInThisWorld,
                area: relative(position, {
                    x1: 22,
                    x2: 70,
                    z1: -2,
                    z2: 0
                })
            },
        ],
        Display: (props) => {
            return (
                <ModelObject
                    {...props}
                    position={position}
                    metersPerStud={20}
                    source={cocoModels.display}
                />
            )
        },
        Ghost: (props) => {
            return (
                <ModelObject
                    {...props}
                    position={position}
                    metersPerStud={20}
                    source={cocoModels.ghost}
                />
            )
        }
    }
}

export const cocoModels = {
    name: 'Coco',
    display: {
        name: 'coco',
        obj: require('./coco.obj'),
        mtl: require('./coco.mtl')
    },
     ghost: {
        name: 'coco-ghost',
        obj: require('./coco-ghost.obj'),
        mtl: require('./coco-ghost.mtl')
    },
}
