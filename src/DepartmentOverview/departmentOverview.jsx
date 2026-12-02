import "./departmentOverview.css"

export function DepartmentOverview() {
  const departmentOverview = [
    {
      name: "Human Resource",
      employees: 15,
      available: 13,
      onLeave: 2,
    },
    {
      name: "Engineering",
      employees: 32,
      available: 28,
      onLeave: 4,
    },
    {
      name: "Finance",
      employees: 18,
      available: 16,
      onLeave: 2,
    },
    {
      name: "Marketing",
      employees: 24,
      available: 17,
      onLeave: 4,
    },
  ];

  return (
    <>
    <div className="table-div-container">
      <h2>Department Overview</h2>
      <table className="table-container">
        <thead>
          <tr>
            <th>Department</th>
            <th>Employees</th>
            <th>Available</th>
            <th>On Leave</th>
          </tr>
        </thead>
    

      <tbody>
        {departmentOverview.map((department) => (
          <tr key={department.name}>
            <td>{department.name}</td>
            <td>{department.employees}</td>
            <td>{department.available}</td>
            <td>{department.onLeave}</td>
          </tr>
        ))}
      </tbody>
      </table>
      </div>
    </>
  );
  
}