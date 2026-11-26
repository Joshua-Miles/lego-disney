
import { GameObject } from "shared";

export const GrassAreaSM: GameObject = {
    ...require('./attributes.json'),
    model: {
        name: 'grass',
        obj: require('./grass.obj'),
        mtl: require('./grass.mtl'),
    },
    thumbnail: require('./thumbnail.png')
}
