import { useEffect, useState } from "react"
import "./index.css"

type Interpretation = "traditional" | "sri-yukteswar" | "modern"

const YUGA_MODELS = {
  traditional: {
    label: "Traditional",
    startYear: -3102,
    cycle: 4320000,
    segments: ["KALI", "DWAPARA", "TRETA", "SATYA"],
  },
  "sri-yukteswar": {
    label: "Sri Yukteswar",
    startYear: -11502,
    cycle: 24000,
    segments: ["KALI", "DWAPARA", "TRETA", "SATYA"],
  },
  modern: {
    label: "Modern (Symbolic)",
    startYear: 0,
    cycle: 12000,
    segments: ["KALI", "AWAKENING", "INTEGRATION", "UNITY"],
  },
}

export default function App() {
  const [model, setModel] = useState<Interpretation>("sri-yukteswar")
  const [now, setNow] = useState(new Date())

  // echte tijd: elke seconde
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const currentYear =
    now.getUTCFullYear() +
    (now.getUTCMonth() / 12) +
    (now.getUTCDate() / 365)

  const { startYear, cycle, segments } = YUGA_MODELS[model]

  const rawProgress = (currentYear - startYear) / cycle
  const progress = ((rawProgress % 1) + 1) % 1 // netjes 0–1
  const percent = progress * 100

  return (
    <div className="scene">
      <h1 className="title">YUGA TIME ENGINE</h1>

      <select
        className="selector"
        value={model}
        onChange={(e) => setModel(e.target.value as Interpretation)}
      >
        {Object.entries(YUGA_MODELS).map(([key, m]) => (
          <option key={key} value={key}>
            {m.label}
          </option>
        ))}
      </select>

      <div className="timeline">
        {segments.map((s, i) => (
          <div key={i} className="segment">
            {s}
          </div>
        ))}

        {/* bewegende pijl */}
        <div
          className="arrow"
          style={{ left: `${percent}%` }}
        >
          ▲
        </div>

        {/* YOU ARE HERE */}
        <div
          className="you-are-here"
          style={{ left: `${percent}%` }}
        >
          <div className="beam" />
          <span>YOU ARE HERE</span>
        </div>
      </div>

      <div className="info">
        Year: {currentYear.toFixed(2)} — Position: {percent.toFixed(4)}%
      </div>
    </div>
  )
}
