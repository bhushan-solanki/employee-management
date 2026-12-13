const API = "https://dummyjson.com/users";

export async function getEmployees(signal) {
  const response = await fetch(`${API}`, { signal });
  if (!response.ok)
    throw new Error(`Could not load employees (${response.status}).`);
  const data = await response.json();
  return data.users ?? [];
}

export async function postEmployee(employee, signal) {
  const response = await fetch(`${API}/add`, {
    method: "POST",
    signal,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee),
  });
  if (!response.ok)
    throw new Error(`Could not create employee (${response.status}).`);
  return response.json();
}
