//this js file stores the character asset options and layer order of how the assets are loaded to one another
export const characterOptions = {
    body: [
        '/character-assets/body/body_base_default.png',
        '/character-assets/body/body_base_1.png'
    ],

    eyes: [
        '/character-assets/eyes/eyes_default.png',
        '/character-assets/eyes/eyes_1.png',
        '/character-assets/eyes/eyes_2.png'
    ],

    hair: [
        '/character-assets/hair/hair_1.png',
        '/character-assets/hair/hair_2.png'
    ],

    ears: [
        'character-assets/ears/ears_default.png',
        'character-assets/ears/ears_1.png',
        'character-assets/ears/ears_2.png'
    ]
};

export const layerOrder = [
    'body',
    'eyes',
    'hair',
    'ears'
];

