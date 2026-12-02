import { Icon } from "@iconify/react"
import "./kpi.css"

export function KPICard() {
  const KPIS = [
    {
      number: 90,
      word: "Total Employees",icon: "mdi:account-group-outline",
    color: "#038845"
    },
    {
      number: 35,
      word: "High Performers",icon: "mdi:star-outline",
    color: "#F59E08"
    },
    {
      number: 65,
      word: "Attendance Rate",icon: "mdi:clock-check-outline",
    color: "#13688f"
    }
  ]

  return (
    <>
      <main>
        <div className="kpi-container">
          {KPIS.map((kpi) => (
            <div className="kpi-card"
            key={kpi.word}
            style={{ backgroundColor: kpi.color }}>
              <div>
              <h2>{kpi.number}</h2>
              <p>{kpi.word}</p>
            </div>
            <Icon icon={kpi.icon} />
            </div>
          ))}
          </div>
          </main>
          </>
  );
}