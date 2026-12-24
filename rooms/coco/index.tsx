import { Room } from "rooms"
import { LegoCoordinate, ModelObject, relative } from "shared"
import { Songs } from "songs"

export function loadCoco(position: LegoCoordinate): Room {
    return {
        name: 'Coco',
        spaces: [
            {
                type: 'empty',
                area: relative(position, {
                    x1: 22,
                    x2: 70,
                    z1: -2,
                    z2: 0
                })
            },
            {
                type: 'song',
                song: Songs.Coco.RememberMe,
                characterDrop: [
                    'miguel',
                    'hector'
                ],
                area: relative(position, {
                    x1: 37,
                    x2: 39,
                    z1: -2,
                    z2: 0
                })
            },
            {
                type: 'song',
                song: Songs.Coco.UnPocoLoco,
                characterDrop: [
                    'miguel',
                    'hector'
                ],
                area: relative(position, {
                    x1: 53,
                    x2: 55,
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
        },
        Interior: (props) => {
            return (
                <ModelObject
                    {...props}
                    position={position}
                    metersPerStud={20}
                    source={cocoModels.interior}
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
    interior: {
        name: 'coco-interior',
        obj: require('./coco-interior.obj'),
        mtl: require('./coco-interior.mtl')
    },
}
