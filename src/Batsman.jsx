import { useState } from "react"

export default function Batsman () {
    const [run, setRun]= useState(0)
    const [sixes, setSixes] = useState(0);

    const handleSingles = () => {
        let updatedRuns = run + 1;
        setRun(updatedRuns)
    }
    const handleSix = () => {
        let updatedRuns = run + 6;
        let updatedSixes = sixes + 1;
        setRun(updatedRuns)
        setSixes(updatedSixes);
    }

    return (
        <div>
            <h3>Player : Bangla Batsman</h3>
            <p><small>Six: {sixes}</small></p>
            {
                run > 50 && <p>you scored 50+ </p>
            }
            <h1>Score: {run}</h1>
            <button onClick={handleSingles}>Single</button>
            <button>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}