import { useState } from "react"
import "./employeeTable.css"

export function EmployeeTable() {
  const [selectedStatus, setSelectedStatus] = useState("All");

  const statusOptions = ["All", "Pending", "Approved", "Rejected"];

  const leaveRequests = [
    {
      id: 1,
      employee: "John Doe",
      department: "Engineering",
      leaveType: "Annual Leave",
      status: "Rejected",
    },
    {
      id: 2,
      employee: "Sarah Smith",
      department: "Marketing",
      leaveType: "Maternity Leave",
      status: "Pending"
    },
     {
      id: 3,
      employee: "Jane Smith",
      department: "HR",
      leaveType: "Sick Leave",
      status: "Approved",
    },
     {
      id: 4,
      employee: "Mary Ola",
      department: "Finance",
      leaveType: "Maternity",
      status: "Pending",
    },
  ]

  const filteredLeaveRequests = selectedStatus === "All"
  ? leaveRequests
  : leaveRequests.filter((request) => 
  request.status === selectedStatus)  ;

  return (
    <>
    <div className="leave-table">
      <select 
      className="status-filter"
      value={selectedStatus}
      onChange={(e) => setSelectedStatus(e.target.value)}>
        {statusOptions.map((status) => (
          <option key={status}
          value={status}>{status}</option>
        ))}
      </select>

      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Department</th>
            <th>Leave Type</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredLeaveRequests.map((request) => (
            <tr key={request.employee}>
              <td>{request.employee}</td>
              <td>{request.department}</td>
              <td>{request.leaveType}</td>
              <td>{request.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </>
  );
}