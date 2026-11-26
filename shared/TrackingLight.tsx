import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";

export function TrackingLight() {
    const lightRef = useRef<any>();
    const { camera } = useThree();

    useFrame(() => {
        if (lightRef.current) {
            // Example: Make the light always shine from above the camera
            lightRef.current.position.copy(camera.position);
            lightRef.current.position.y -= 2; // Adjust as needed
            lightRef.current.position.x -= 2;
            // You can also adjust target or direction here
            // lightRef.current.lookAt(0, 0, 0); // Example: point light at origin
        }
    });

    return <directionalLight ref={lightRef} intensity={6} />;
}
