import { useState } from "react"
import { LinkedList } from "../Estructura/LinkedList"

const list = new LinkedList<string>()
list.append("Song 1")
list.append("Song 2")
list.append("Song 3")

export default function SongsPage() {
  const [songs] = useState(list.print())

  return (
    <div>
      <h1>Playlist</h1>

      {songs.map((song, i) => (
        <p key={i}>{song}</p>
      ))}
    </div>
  )
}