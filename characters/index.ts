import { pieces } from './_pieces';

type CharacterSpec = {
    headWear: string | null,
    hair: string | null,
    head: string,
    face: string | null,
    bodyWear: string | null,
    torso: string,
    leftArm: string,
    rightArm: string,
    leftHand: string,
    rightHand: string,
    waist: string,
    leftLeg: string,
    rightLeg: string
}

const rig = (spec: CharacterSpec) => ({
    headWear: null,
    hair: spec.hair ? pieces.hair[spec.hair] : null,
    head: pieces.heads[spec.head],
    face: spec.face ? pieces.faces[spec.face] : null,
    bodyWear: spec.bodyWear ? pieces.bodyWear[spec.bodyWear] : null,
    torso: pieces.torsos[spec.torso],
    leftArm: pieces.arms[spec.leftArm],
    rightArm: pieces.arms[spec.rightArm],
    leftHand: pieces.hands[spec.leftHand],
    rightHand: pieces.hands[spec.rightHand],
    waist: pieces.waists[spec.waist],
    leftLeg: pieces.legs[spec.leftLeg],
    rightLeg: pieces.legs[spec.rightLeg],
})

export type Character = ReturnType<typeof rig>


export const characters = [
    // {
    //     id: 'taylor-eras-tour',
    //     name: 'Taylor (Eras Tour)',
    //     model: rig(require('./taylor-eras-tour.json'))
    // },
    // {
    //     id: 'backup-dancer',
    //     name: 'Backup Dancer',
    //     model: rig(require('./backup-dancer.json'))
    // },
    // {
    //     id: 'taylor-debut',
    //     name: 'Taylor (Debut)',
    //     model: rig(require('./taylor-debut.json'))
    // },
    // {
    //     id: 'abigail',
    //     name: 'Abigail Anderson Berard',
    //     model: rig(require('./abigail.json'))
    // },
    // {
    //     id: 'taylor-vmas',
    //     name: 'Taylor (VMA Awards)',
    //     model: rig(require('./taylor-vmas.json'))
    // },
    // {
    //     id: 'taylor-lautner',
    //     name: 'Taylor Lautner',
    //     model: rig(require('./taylor-lautner.json'))
    // },
    // {
    //     id: 'taylor-school',
    //     name: 'Taylor (Story of Us)',
    //     model: rig(require('./taylor-school.json'))
    // },
    // {
    //     id: 'taylor-t-shirt',
    //     name: 'Taylor (T-Shirt)',
    //     model: rig(require('./taylor-t-shirt.json'))
    // },
    // // {
    // //     id: 'becky',
    // //     name: 'Becky',
    // //     model: rig(require('./becky.json'))
    // // },
    // {
    //     id: 'taylor-1989',
    //     name: 'Taylor (1989)',
    //     model: rig(require('./taylor-1989.json'))
    // },
    // {
    //     id: 'selena-gomez',
    //     name: 'Selena Gomez',
    //     model: rig(require('./selena-gomez.json'))
    // },
    // {
    //     id: 'taylor-reputation',
    //     name: 'Taylor (Reputation)',
    //     model: rig(require('./taylor-reputation.json'))
    // },
    // {
    //     id: 'jack-antonoff',
    //     name: 'Jack Antonoff',
    //     model: rig(require('./jack-antonoff.json'))
    // },
    // {
    //     id: 'taylor-folklore',
    //     name: 'Taylor (Folklore)',
    //     model: rig(require('./taylor-folklore.json'))
    // },
    // {
    //     id: 'bon-iver',
    //     name: 'Bon Iver',
    //     model: rig(require('./bon-iver.json'))
    // },
    // {
    //     id: 'taylor-evermore',
    //     name: 'Taylor (Evermore)',
    //     model: rig(require('./taylor-evermore.json'))
    // },
    // {
    //     id: 'taylor-tortured-poets',
    //     name: 'Taylor (Tortured Poet)',
    //     model: rig(require('./taylor-tortured-poets.json'))
    // },
    // {
    //     id: 'taylor-showgirl',
    //     name: 'Taylor (Life of a Showgirl)',
    //     model: rig(require('./taylor-showgirl.json'))
    // },
    // {
    //     id: 'travis-kelce',
    //     name: 'Travis Kelce',
    //     model: rig(require('./travis-kelce.json'))
    // },
    // {
    //     id: 'taylor-red',
    //     name: 'Taylor (Red)',
    //     model: rig(require('./taylor-red.json'))
    // },
    // {
    //     id: 'jack-ajr',
    //     name: 'Jack (AJR)',
    //     model: rig(require('./jack-ajr.json'))
    // },
    // {
    //     id: 'superman',
    //     name: 'Superman',
    //     model: rig(require('./superman.json'))
    // },
    // {
    //     id: 'max',
    //     name: 'Max',
    //     model: rig(require('./max.json'))
    // },
    // {
    //     id: 'tori',
    //     name: 'Tori',
    //     model: rig(require('./tori.json'))
    // },
    // {
    //     id: 'josh',
    //     name: 'Josh',
    //     model: rig(require('./josh.json'))
    // },

    {
        id: 'mickey',
        name: 'Mickey',
        model: rig(require('./mickey.json'))
    },
    {
        id: 'donald',
        name: 'Donald',
        model: rig(require('./donald.json'))
    },
    {
        id: 'moana',
        name: 'Moana',
        model: rig(require('./moana.json'))
    },
    {
        id: 'maui',
        name: 'Maui',
        model: rig(require('./maui.json'))
    },
    {
        id: 'elsa',
        name: 'Elsa',
        model: rig(require('./elsa.json'))
    },
    {
        id: 'anna',
        name: 'Anna',
        model: rig(require('./anna.json'))
    },
    {
        id: 'miguel',
        name: 'Miguel',
        model: rig(require('./miguel.json'))
    },
    {
        id: 'hector',
        name: 'Hector',
        model: rig(require('./hector.json'))
    },
    {
        id: 'beast',
        name: 'Beast',
        model: rig(require('./beast.json'))
    },

    
    {
        id: 'belle',
        name: 'Belle',
        model: rig(require('./belle.json'))
    },
    {
        id: 'mirabelle',
        name: 'Mirabelle',
        model: rig(require('./mirabelle.json'))
    },
    {
        id: 'luisa',
        name: 'Luisa',
        model: rig(require('./luisa.json'))
    },
    {
        id: 'aladdin',
        name: 'Aladdin',
        model: rig(require('./aladdin.json'))
    },
    {
        id: 'jasmine',
        name: 'Jasmine',
        model: rig(require('./jasmine.json'))
    },
]


export const charactersIndex = characters.reduce((charactersIndex, character) => {
    charactersIndex[character.id] = character.model;
    return charactersIndex
}, {} as Record<string, Character>)
