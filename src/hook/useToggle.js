import { useState } from "react";

export const useToggle=(initState)=>{
    const [visible,setVisible] = useState(initState);
    const btn=()=>{
        setVisible(!visible);
    }

    return [visible,btn]
}