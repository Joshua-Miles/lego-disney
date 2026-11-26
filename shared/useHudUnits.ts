import { useThree } from "@react-three/fiber"
import { OrthographicCamera } from "three"

export function useHudUnits() {
    const camera = useThree(three => three.camera) as OrthographicCamera

    const left = camera.left / camera.zoom
    const right = camera.right / camera.zoom
    const top = camera.top / camera.zoom
    const bottom = camera.bottom / camera.zoom

    const width = right - left;
    const height = bottom - top;

    const w = (percentage: number) => percentage / 100 * width + left;
    const h = (percentage: number) => percentage / 100 * height + top;
    const dw = (percentage: number) =>  percentage / 100 * width 
    const dh = (percentage: number) => percentage / 100 * height;

    return {
        w, h, dw, dh, width, height,
    }
}