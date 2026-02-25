import { useState } from "react"
import { DoublyLinkedList } from "../Estructura/DoubleLinkedList"

const history = new DoublyLinkedList<string>()
history.append("Google")
history.append("YouTube")
history.append("GitHub")

export default function BrowserHistoryPage() {
  const [page, setPage] = useState(history.getCurrent())

  const back = () => {
    history.goBack()
    setPage(history.getCurrent())
  }

  const forward = () => {
    history.goForward()
    setPage(history.getCurrent())
  }

  return (
    <div>
      <h1>Browser History</h1>

      <h2>{page}</h2>

      <button onClick={back}>Back</button>
      <button onClick={forward}>Forward</button>
    </div>
  )
}