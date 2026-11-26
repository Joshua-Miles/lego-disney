import { GameObject } from "shared";

export const Tree: GameObject = {
    ...require('./attributes.json'),
    thumbnail: require('./thumbnail.png'),
    model: {
        name: 'tree',
        obj: require('./tree.obj'),
        mtl: require('./tree.mtl'),
    }
}