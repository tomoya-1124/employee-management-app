"use client";
import { useState } from "react";

type Employee = {
  id: number;
  name: string;
  department: string;
  email: string;
};

export default function Home() {
  const [employees, setEmployees] = useState<Employee[]>([
    {
      id: 1,
      name: "John Doe",
      department: "Engineering",
      email: "john.doe@company.com",
    },
    {
      id: 2,
      name: "Jane Smith",
      department: "Marketing",
      email: "jane.smith@company.com",
    },
  ]);

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");

  const handleAdd = () => {
    if (name === "" || department === "" || email === "") return;

    const newEmployee: Employee = {
      id: Date.now(),
      name,
      department,
      email,
    };

    setEmployees([...employees, newEmployee]);

    setName("");
    setDepartment("");
    setEmail("");
  };

  const handleDelete = (id: number) => {
    setEmployees(employees.filter((employee) => employee.id !== id));
  };
  const [editId, setEditId] = useState<number | null>(null);

  const handleEdit = (id: number) => {
    const targetEmployee = employees.find((employee) => employee.id === id);
    if (!targetEmployee) return;

    setEditId(id);
    setName(targetEmployee.name);
    setDepartment(targetEmployee.department);
    setEmail(targetEmployee.email);
  };

  const handleUpdate = () => {
    if (editId === null) return;
    if (name === "" || department === "" || email === "") return;

    setEmployees(
      employees.map((employee) =>
        employee.id === editId
          ? { ...employee, name, department, email }
          : employee,
      ),
    );

    setEditId(null);
    setName("");
    setDepartment("");
    setEmail("");
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setName("");
    setDepartment("");
    setEmail("");
  };

  return (
    <>
      <main className="mx-auto max-w-4xl p-6">
        <h1 className="mb-6 text-2xl font-bold">社員管理サイト</h1>

        <div className="mb-6 grid gap-3">
          <input
            className="rounded border border p-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="氏名"
          />
          <input
            className="rounded border border p-2"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            placeholder="部署"
          />
          <input
            className="rounded border border p-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="メールアドレス"
          />
          <button
            className="rounded bg-black px-4 py-2 text-white"
            onClick={editId === null ? handleAdd : handleUpdate}
          >
            {editId === null ? "追加" : "保存"}
          </button>
          {editId !== null && (
            <button
              className="rounded bg-gray-500 px-4 py-2 text-white"
              onClick={handleCancelEdit}
            >
              キャンセル
            </button>
          )}
        </div>

        <table className="w-full border-collapse border">
          <thead>
            <tr>
              <th className="border p-2 text-left">ID</th>
              <th className="border p-2 text-left">氏名</th>
              <th className="border p-2 text-left">部署</th>
              <th className="border p-2 text-left">メールアドレス</th>
              <th className="border p-2 text-left">操作</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td className="border p-2">{employee.id}</td>
                <td className="border p-2">{employee.name}</td>
                <td className="border p-2">{employee.department}</td>
                <td className="border p-2">{employee.email}</td>
                <td className="border p-2">
                  <button
                    className="rounded bg-red-500 px-3 py-1 text-white"
                    onClick={() => handleDelete(employee.id)}
                  >
                    削除
                  </button>
                  <button
                    className="rounded bg-blue-500 px-3 py-1 text-white"
                    onClick={() => handleEdit(employee.id)}
                  >
                    編集
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </>
  );
}
