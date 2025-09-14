import { useEffect, useState } from "react"
import { faClock } from "@fortawesome/free-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useMemo } from "react"

function App() {
  const [count, setCount] = useState(0)
  const timeDisplay = useMemo(() => convert(count), [count])

  useEffect(() => {
    const seconds = setInterval(() => {
      setCount(prev => prev + 1)
    }, 1000)
    return () => clearInterval(seconds)
  }, [count])

  function convert(count) {
    const time = [
      Math.trunc(count / 3600).toString().padStart(2, '0'),
      Math.trunc((count % 3600) / 60).toString().padStart(2, '0'),
      Math.trunc(count % 60).toString().padStart(2, '0')
    ]

    return (
      <div className="container row m-auto align-items-center text-center fs-1 mt-5">
        <div className="col-2 alert alert-warning">
          <FontAwesomeIcon icon={faClock} />
        </div>
        {time.map((e, i) => (
          <>
            <span className="col-2 alert alert-primary">{e}</span>
            {i < 2 && <span className="col-2 alert alert-success">:</span>}
          </>
        ))}
      </div>
    )
  }

  return timeDisplay
}
export default App