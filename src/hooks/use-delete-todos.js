import { db } from "../firebase"
import { ref, remove } from "firebase/database"

export const UseDeleteTodos = () => {

    const clickDeleteTodos = (id) => {

        const itemWorkRem = ref(db, `list_work/${id}`)

        remove(itemWorkRem)

    }

    return {
        clickDeleteTodos
    }
}