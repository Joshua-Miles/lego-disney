import { useLoader } from "@react-three/fiber"
import { Platform } from "react-native";
import { RepeatWrapping, TextureLoader } from "three";

export const Materials = {
    GoldGlitter: (props: any) => <ImageMaterial source={require('./gold-glitter.jpg')} {...props} />,
    TurquoiseGlitter: () => <ImageMaterial source={require('./turquoise-glitter.jpg')}/>,
    Teal: () => <meshBasicMaterial color="#145e60" />,
    Gold: () => <meshBasicMaterial color="#b19e33" />,
}


function ImageMaterial({ source, materialProps }: { source: any, materialProps?: any }) {
    const [texture] = useLoader(TextureLoader, [
        asset(source)
    ])
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    console.log(materialProps)
    return <meshStandardMaterial map={texture} {...materialProps} />
}


function asset(asset: any) {
    if (Platform.OS === 'web') {
        return asset.uri
    } else {
        return asset;
    }
}

