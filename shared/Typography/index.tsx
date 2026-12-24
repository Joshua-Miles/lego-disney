import { Text3D } from "@react-three/drei";
import { useEffect, useState } from "react";
import { Platform } from "react-native";
import { Materials } from "shared/Materials";

const variants = {
    title: {
        size: 1,
        material: Materials.GoldGlitter,
        font: require('Waltograph_Regular.json'),
        outline: true
    },
    titleNoOutline: {
        size: 1,
        material: Materials.GoldGlitter,
        font: require('Waltograph_Regular.json'),
        outline: false
    },
    loading: {
        size: .3,
        material: Materials.Teal,
        font: require('Roboto_Regular.json'),
        outline: true
    },
    hud: {
        size: .3,
        material: Materials.GoldGlitter,
        font: require('Roboto_Regular.json'),
        outline: true
    },
    'hud.subtext': {
        size: .2,
        material: Materials.GoldGlitter,
        font: require('Roboto_Regular.json'),
        outline: true
    },
    'hud.caption': {
        size: .15,
        material: Materials.GoldGlitter,
        font: require('Roboto_Regular.json'),
        outline: true
    },
    'menu': {
        size: .33,
        material: Materials.Gold,
        font: require('Roboto_Regular.json'),
        outline: true
    },
    'dialog.display': {
        size: .5,
        material: Materials.Teal,
        font: require('Roboto_Regular.json'),
        outline: false
    },
    'dialog.supporting': {
        size: .2,
        material: Materials.Teal,
        font: require('Roboto_Regular.json'),
        outline: false
    },
    'dialog.button': {
        size: .25,
        material: Materials.GoldGlitter,
        font: require('Roboto_Regular.json'),
        outline: true
    },
    'dance.feedback': {
        size: .75,
        material: Materials.TurquoiseGlitter,
        font: require('Roboto_Regular.json'),
        outline: false
    }
}

type Text3DProps = Parameters<typeof Text3D>[0];

export type TypographyVariant = keyof typeof variants;

export type TypographyProps = Omit<Text3DProps, 'font'> & {
    variant: TypographyVariant
    blinky?: boolean;
    position?: number[]
    materialProps?: any
}

export function Typography({ children, variant, position = [0, 0, 0], blinky, ref, materialProps, ...props }: TypographyProps) {
    const Variant = variants[variant];
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        if (!blinky) {
            return
        }
        const interval = setInterval(() => setVisible(visible => !visible), 500)
        return () => clearInterval(interval);
    }, [blinky])


    return (
        <>
            {Variant.outline &&
                <Text3D {...props} font={Variant.font} visible={visible} size={Variant.size} bevelSize={0.02} bevelSegments={1} bevelEnabled position={[position[0], position[1], position[2] - .1]}>
                    {children}
                    <meshStandardMaterial color="black" />
                </Text3D>}
            <Text3D {...props} font={Variant.font} visible={visible} size={Variant.size} position={position}  >
                {children}
                {/* @ts-ignore */}
                <Variant.material materialProps={materialProps} />
                {/* <Materials.Teal />  */}
            </Text3D>
        </>

    )
}

function asset(asset: any) {
    if (Platform.OS === 'web') {
        return asset.uri
    } else {
        return asset;
    }
}
