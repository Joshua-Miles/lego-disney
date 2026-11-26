import { OrbitControls, Text3D } from "@react-three/drei";
import { Canvas } from "@react-three/fiber/native";
import { charactersIndex } from "characters";
import { Minifigure, MinifigureAnimation, ModelLoaderProvider, TrackingLight, useSteps } from "shared";
import { Songs } from "songs";

export default function () {
    console.log('here', charactersIndex)
    return (
        <ModelLoaderProvider>
            <Canvas style={{ backgroundColor: 'white' }}>
                <Minifigure 
                    character={charactersIndex['jasmine']} 
                    // animations={[walking]} 
                />
                <TrackingLight />
                <OrbitControls />
            </Canvas>
        </ModelLoaderProvider>
    )
}


const walking: MinifigureAnimation = {
    id: 'walking',
    repeat: true,
    steps: [
        {
            duration: 250,
            movements: [
                {
                    target: 'leftLeg',
                    to: [Math.PI / 2, 0, 0]
                },
                {
                    target: 'rightLeg',
                    to: [-(Math.PI / 2), 0, 0]
                },
                {
                    target: 'rightArm',
                    to: [Math.PI / 2, 0, 0]
                },
                {
                    target: 'leftArm',
                    to: [-(Math.PI / 2), 0, 0]
                },
                {
                    target: 'head',
                    to: [0, Math.PI / 8, 0]
                }
            ]
        },
        {
            duration: 250,
            movements: [
                {
                    target: 'leftLeg',
                    to: [0, 0, 0]
                },
                {
                    target: 'rightLeg',
                    to: [0, 0, 0]
                },
                {
                    target: 'rightArm',
                    to: [0, 0, 0]
                },
                {
                    target: 'leftArm',
                    to: [0, 0, 0]
                },
                {
                    target: 'head',
                    to: [0, 0, 0]
                }
            ]
        },
        {
            duration: 250,
            movements: [
                {
                    target: 'rightLeg',
                    to: [Math.PI / 2, 0, 0]
                },
                {
                    target: 'leftLeg',
                    to: [-(Math.PI / 2), 0, 0]
                },
                {
                    target: 'leftArm',
                    to: [Math.PI / 2, 0, 0]
                },
                {
                    target: 'rightArm',
                    to: [-(Math.PI / 2), 0, 0]
                },
                {
                    target: 'head',
                    to: [0, -(Math.PI / 8), 0]
                }
            ]
        },
        {
            duration: 250,
            movements: [
                {
                    target: 'rightLeg',
                    to: [0, 0, 0]
                },
                {
                    target: 'leftLeg',
                    to: [0, 0, 0]
                },
                {
                    target: 'leftArm',
                    to: [0, 0, 0]
                },
                {
                    target: 'rightArm',
                    to: [0, 0, 0]
                },
                {
                    target: 'head',
                    to: [0, 0, 0]
                }
            ]
        },
    ],
    resetOnEnd: [
        'rightLeg',
        'leftLeg',
        'rightArm',
        'leftArm',
        'head'
    ]
}
