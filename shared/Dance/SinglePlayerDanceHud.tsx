import { PlayerDance } from "./Dance";
import { DanceStep, StepDirection, Typography } from "shared";
import { ArrowSlot } from "shared/ArrowSlot";
import { Arrow } from "shared/Arrow";
import { GroupProps } from "@react-three/fiber/native";
import { Text3D } from "@react-three/drei";
import { forwardRef, Ref } from "react";
import { Group, Object3DEventMap } from "three";

export const METERS_PER_SECOND = 4;

export type SinglePlayerDanceHudProps = GroupProps & {
    dance: PlayerDance
    showFeedback?: boolean
    onStepPress?: (step: DanceStep) => any
    selectedStepIndexes?: number[]
}

export const SinglePlayerDanceHud = forwardRef(function ({ dance, showFeedback = true, onStepPress, selectedStepIndexes = [], ...props }: SinglePlayerDanceHudProps, ref: Ref<Group<Object3DEventMap>>) {
    const xOffsets: Record<StepDirection, number> = {
        left: 0,
        down: 1.5,
        up: 2.5,
        right: 3.5
    }

    const boxOffsets: Record<StepDirection, number> = {
        left: 0,
        down: 1.9,
        up: 3.6,
        right: 5.5
    }

    const comboLength = dance.getComboLength();
    const steps = dance.steps.filter( step => {
        const millisecondsToStep = dance.player.stepTimes[dance.steps.indexOf(step)] ? dance.getMillisecondsSinceRecorded(step) : (dance.getMillisecondsToStep(step));
        return -10000 < millisecondsToStep && millisecondsToStep < 10000;
    })
    
    return (
        <group {...props} ref={ref}>
            <ArrowSlot direction="left" position={[0, 0, 0]} />
            <ArrowSlot direction="down" position={[1.5, 0, 0]} />
            <ArrowSlot direction="up" position={[2.5, 0, 0]} />
            <ArrowSlot direction="right" position={[3.5, 0, 0]} />
            {steps.map((step, i) => (
                <>
                    <Arrow
                        key={i}
                        direction={step.direction}
                        position={[xOffsets[step.direction], dance.getMillisecondsToStep(step) / 1000 * METERS_PER_SECOND, .175]}
                        opacity={selectedStepIndexes.includes(i) ? 0.5 : (500 - dance.getMillisecondsSinceRecorded(step)) / 500}
                        onClick={() => onStepPress?.(step)}
                    />
                    {step.duration > 0 && (
                        <mesh
                            position={[boxOffsets[step.direction], dance.getMillisecondsToStep(step) / 1000 * METERS_PER_SECOND - (dance.getMillisecondsLeftForFreezeStep(step) / 1000 * METERS_PER_SECOND / 2), .175]}
                        >
                            <boxGeometry args={[.75, dance.getMillisecondsLeftForFreezeStep(step) / 1000 * METERS_PER_SECOND, .1]} />
                            <meshBasicMaterial color="#75b2d1" />
                        </mesh>
                    )}
                </>
            ))}
            {showFeedback && <>
                <Typography variant="dance.feedback" position={[1, -2.6, 0]}>
                    {dance.getFeedback()}
                </Typography>
                {comboLength > 1 &&
                    <Typography variant="dance.feedback" position={[1, -7, 0]} >
                        {`${comboLength} Combo`}
                    </Typography>}
            </>}
        </group>
    )
})