import { useEffect, useState } from "react"
import { db } from "../firebase"
import { ref, onValue } from "firebase/database"

export const UseGetTodos = () => {
    const [isLoading, setIsLoading] = useState(true)
    const [todos, setTodos] = useState({})


    useEffect(() => {

        const listWork = ref(db, "list_work")

        onValue(listWork, (snapshot) => {

            const loadedData = snapshot.val() || {}
            console.log(loadedData)
            setTodos(loadedData)
            setIsLoading(false)
        })
    }, [])

    return {
        todos,
        isLoading,
    }
}