import { GroupProps, useLoader } from "@react-three/fiber";
import { Platform } from "react-native";
import { TextureLoader } from "three";

type HealthDisplayProps = GroupProps & {
    health: number
}

export function HealthDisplay({ health, ...props }: HealthDisplayProps) {
    const [texture] = useLoader(TextureLoader, [
        asset(require('assets/heart.png')),
    ])
    const height = 1;
    const width = (1 / texture.height) * texture.width;
    return (
        <group {...props}>
            {new Array(health).fill(null).map((_, i) => (
                <sprite position={[i, 0, 0]} scale={[width, height, 1]}>
                    <spriteMaterial attach="material" map={texture} />
                </sprite>
            ))}
        </group>
    )
}

function asset(asset: any) {
    if (Platform.OS === 'web') {
        return asset.uri
    } else {
        return asset;
    }
}