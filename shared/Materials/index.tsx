import { useLoader } from "@react-three/fiber"
import { Platform } from "react-native";
import { RepeatWrapping, TextureLoader } from "three";

export const Materials = {
    GoldGlitter: () => <ImageMaterial source={require('./gold-glitter.jpg')} />,
    TurquoiseGlitter: () => <ImageMaterial source={require('./turquoise-glitter.jpg')}/>,
    Teal: () => <meshBasicMaterial color="#145e60" />,
    Gold: () => <meshBasicMaterial color="#b19e33" />,
}


function ImageMaterial({ source }: { source: any }) {
    const [texture] = useLoader(TextureLoader, [
        asset(source)
    ])
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    return <meshStandardMaterial map={texture} />
}


function asset(asset: any) {
    if (Platform.OS === 'web') {
        return asset.uri
    } else {
        return asset;
    }
}

