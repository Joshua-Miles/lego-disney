import { IndeterminateValue } from "@triframe/utils-react";
import { Dispatch, SetStateAction, useEffect, useState } from "react";

export function usePersistedState<T>(key: string, initialState: T): [ T | IndeterminateValue, Dispatch<SetStateAction<T | IndeterminateValue>> ] {
    const [ state, setState ] = useState<T | IndeterminateValue>(loadData());
    
    function loadData() {
        try {
            const value = localStorage.getItem(key);
            if (value === null) {
                return(initialState);
            } else {
                const result = JSON.parse(value);
                return(result)
            }
        } catch {
            return(initialState);
        }
    }

    async function saveData(data: T | IndeterminateValue) {
        try {
            const value = JSON.stringify(data);
            await localStorage.setItem(key, value);
        } catch {}
    }

    useEffect(() => {
        saveData(state);
    }, [ state ])

    return [ state, setState ];
}
