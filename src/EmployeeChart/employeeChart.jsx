import  {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
 } from "chart.js";
 import { Doughnut, Bar } from "react-chartjs-2"
import "./employeeChart.css"

export function EmployeeChart() {
  ChartJS.register (
    ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
  );

  const genderData = {
    labels: ["Male 65", "Female 55"],
    datasets: [
      {
        data: [65, 55],
        backgroundColor: [
          "#6C63FF", "#b29ec7"],
          borderWidth: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false
  };

  const employeeStatusData = {
    labels: ["Available", "On Leave", "Pending Leave"],
    datasets: [
      {
        data: [85, 20, 15],
        backgroundColor: [
          "#22c55E", "#F59E0B"
        ],
        borderRadius: 6,
      },
    ],
  };

  return (
    <>
    <div className="charts-container">
      <div>
      <h3>Gender Distribution</h3>
      <div className="doughnut-container">
      <Doughnut data={genderData} 
      options={chartOptions}/>
      </div>
      </div>

      <div>
        <h3>Employee Status</h3>
        <div className="bar-container">
          <Bar data={employeeStatusData} 
          options={chartOptions}/>
        </div>
      </div>
      </div>
    </>
  );
}