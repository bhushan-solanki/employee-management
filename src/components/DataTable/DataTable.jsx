const columns = [
  { key: "id", label: "Employee ID" },
  {
    key: "firstName",
    label: "First Name",
  },
  { key: "lastName", label: "Last Name" },
  { key: "email", label: "Email" },
  { key: "gender", label: "Gender" },
  { key: "age", label: "Age" },
  { key: "phone", label: "Phone" },
  {
    key: "department",
    label: "Department",
  },
];

export default function DataTable({ employees, sort, onSort }) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>
                <button
                  className="sort-button"
                  onClick={() => onSort(column.key)}
                >
                  {column.label}
                  <span>
                    {sort.key === column.key
                      ? sort.direction === "asc"
                        ? "↑"
                        : "↓"
                      : "↕"}
                  </span>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={`${employee.id}-${employee._local ? "local" : "api"}`}>
              <td>{employee.id}</td>
              <td>{employee.firstName}</td>
              <td>{employee.lastName}</td>
              <td>
                <a className="email-link" href={`mailto:${employee.email}`}>
                  {employee.email}
                </a>
              </td>
              <td>{employee.gender}</td>
              <td>{employee.age}</td>
              <td>{employee.phone}</td>
              <td>{employee.company?.department || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
