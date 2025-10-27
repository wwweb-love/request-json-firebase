import { db } from "../firebase"
import { ref, push } from "firebase/database"

export const UsePostAddTodos = () => {

    const clickAddTodos = () => {

        const descriptionUser = prompt('Введите заголовок задания')
        const completedUser = prompt('Статус Выполнен/Не выполнен') == "Выполнен" ? true : false 

        const listWorkFirebase = ref(db, "list_work")

        push(listWorkFirebase, {
            name: descriptionUser,
            completed: completedUser
        })

    }

    return {
        clickAddTodos
    }
}