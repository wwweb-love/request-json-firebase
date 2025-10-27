import { ref, set } from "firebase/database"
import { db } from "../firebase"

export const UseEditTodos = () => {

    const clickEditTodos = (id) => {

        const descriptionUser = prompt('Введите новый заголовок задания')
        const completedUser = prompt('Статус Выполнен/Не выполнен') == "Выполнен" ? true : false 

        
        const listWorkEditItem = ref(db, `list_work/${id}`)

        set(listWorkEditItem, {
            name: descriptionUser,
            completed: completedUser
        })
    }

    return {
        clickEditTodos
    }
}