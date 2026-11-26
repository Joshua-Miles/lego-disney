import { ModelObjectModuleSource } from "shared";
import { CharacterPieceRecord } from "..";

export const sokka: ModelObjectModuleSource = {
    name: 'sokka',
    obj: require('./sokka.obj'),
    mtl: require('./sokka.mtl')
}

export const lightNougat: ModelObjectModuleSource = {
    name: 'zuko',
    obj: require('./zuko.obj'),
    mtl: require('./zuko.mtl')
}

export const nougat: ModelObjectModuleSource = {
    name: 'nougat',
    obj: require('./nougat.obj'),
    mtl: require('./nougat.mtl')
}

export const lightBrown: ModelObjectModuleSource = {
    name: 'light-brown',
    obj: require('./light-brown.obj'),
    mtl: require('./light-brown.mtl')
}

export const mediumNougat: ModelObjectModuleSource = {
    name: 'medium-nougat',
    obj: require('./medium-nougat.obj'),
    mtl: require('./medium-nougat.mtl')
}

export const mickey: CharacterPieceRecord = {
    name: 'mickey',
    obj: require('./mickey.obj'),
    mtl: require('./mickey.mtl'),
    position: [0, .5, -.25],
}

export const donald: CharacterPieceRecord = {
    name: 'donald',
    obj: require('./donald.obj'),
    mtl: require('./donald.mtl'),
    position: [0, .2, -.25],
}

export const moana: ModelObjectModuleSource = {
    name: 'moana',
    obj: require('./moana.obj'),
    mtl: require('./moana.mtl')
}

export const maui: ModelObjectModuleSource = {
    name: 'maui',
    obj: require('./maui.obj'),
    mtl: require('./maui.mtl'),
}

export const elsa: ModelObjectModuleSource = {
    name: 'elsa',
    obj: require('./elsa.obj'),
    mtl: require('./elsa.mtl'),
}

export const anna: ModelObjectModuleSource = {
    name: 'anna',
    obj: require('./anna.obj'),
    mtl: require('./anna.mtl'),
}

export const miguel: ModelObjectModuleSource = {
    name: 'miguel',
    obj: require('./miguel.obj'),
    mtl: require('./miguel.mtl'),
}

export const hector: CharacterPieceRecord = {
    name: 'hector',
    obj: require('./hector.obj'),
    mtl: require('./hector.mtl'),
    position: [0, .4, -.25],
}

export const beast: ModelObjectModuleSource = {
    name: 'beast',
    obj: require('./beast.obj'),
    mtl: require('./beast.mtl'),
}

export const belle: ModelObjectModuleSource = {
    name: 'belle',
    obj: require('./belle.obj'),
    mtl: require('./belle.mtl'),
}

export const mirabelle: ModelObjectModuleSource = {
    name: 'mirabelle',
    obj: require('./mirabelle.obj'),
    mtl: require('./mirabelle.mtl'),
}

export const luisa: ModelObjectModuleSource = {
    name: 'luisa',
    obj: require('./luisa.obj'),
    mtl: require('./luisa.mtl'),
}

export const aladdin: ModelObjectModuleSource = {
    name: 'aladdin',
    obj: require('./aladdin.obj'),
    mtl: require('./aladdin.mtl'),
}

export const jasmine: ModelObjectModuleSource = {
    name: 'jasmine',
    obj: require('./jasmine.obj'),
    mtl: require('./jasmine.mtl'),
}
