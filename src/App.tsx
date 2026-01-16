import { useEffect, useState } from 'react'

export default function App() {
    const [pong, setPong] = useState('(not yet)')

    useEffect(() => {
        window.todo.ping()
            .then(setPong)
            .catch((e) => setPong(`error: ${String(e)}`))
    }, [])

    return (
        <div style={{ padding: 20 }}>
            <h1>TodoClone</h1>
            <p>IPC test: {pong}</p>
        </div>
    )
}
