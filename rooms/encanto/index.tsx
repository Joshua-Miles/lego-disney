import { Room } from "rooms"
import { LegoCoordinate, ModelObject, relative } from "shared"
import { Songs } from "songs"

export function loadEncanto(position: LegoCoordinate): Room {
    return {
        name: 'Encanto',
        spaces: [
            {
                type: 'empty',
                area: relative(position, {
                    x1: 22,
                    x2: 54,
                    z1: 6,
                    z2: 8
                })
            },
            {
                type: 'song',
                song: Songs.Encanto.SurfacePressure,
                characterDrop: [
                    'mirabelle',
                    'luisa',
                ],
                area: relative(position, {
                    x1: 31,
                    x2: 33,
                    z1: 6,
                    z2: 8
                })
            },
            {
                type: 'song',
                characterDrop: [
                    'mirabelle',
                    'luisa',
                ],
                song: Songs.Encanto.WeDontTalkAboutBruno,
                area: relative(position, {
                    x1: 41,
                    x2: 43,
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
        },
        Interior: (props) => {
            return (
                <ModelObject
                    {...props}
                    position={position}
                    metersPerStud={20}
                    source={encantoModels.interior}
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
    interior: {
        name: 'encanto-interior',
        obj: require('./encanto-interior.obj'),
        mtl: require('./encanto-interior.mtl')
    },
}
