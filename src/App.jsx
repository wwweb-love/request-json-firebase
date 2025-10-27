import { useState } from "react"
import styles from "./App.module.css"
import { UsePostAddTodos, UseGetTodos, UseDeleteTodos, UseEditTodos } from "./hooks/index"

function App() {
  const [inputValue, setInputValue] = useState("")

  const { todos, isLoading } = UseGetTodos()

  const { clickAddTodos } = UsePostAddTodos()
  const { clickDeleteTodos } = UseDeleteTodos()
  const { clickEditTodos } = UseEditTodos()

  const onChange = (val) => {
    setInputValue(val)
  }

  return <div className={styles.todos}>
    {isLoading && <div className={styles.loading}></div>}

    <div className={styles.headTodos}>
      <div className={styles.headTodosTitle}>Список дел</div>
      <button className={styles.btn} onClick={() => clickAddTodos()}>➕</button>
      <button className={styles.btn} disabled={todos.length == 0 && "disabled"} onClick={() => clickAddTodos()}>Сортировать</button>

    </div>

    <div className={styles.inpSearchBlock}>
      <input className={styles.inpSearch} type="text" name="" id="" value={inputValue} onChange={({ target }) => onChange(target.value)} />
    </div>


      {!isLoading && Object.entries(todos).map(([id, { name, completed }]) => {
        return <div className={styles.todosItem} key={id}>
          <p className={styles.title}>{name}</p>
          <p className={completed ? styles.checkYes : styles.checkNo}></p>

          <div className={styles.btnBlockCRUD}>
            <button className={styles.btn} onClick={() => clickEditTodos(id)}>✏️</button>
            <button className={styles.btn} onClick={() => clickDeleteTodos(id)}>🗑️</button>
          </div>
        </div>
      })
      }

  </div>
}

export default App
