"use client";
import { useState } from "react";

import { Employee } from "./types/employee";
import { EmployeeForm } from "./components/EmployeeForm";
import { EmployeeTable } from "./components/EmployeeTable";
import { EmployeeSearch } from "./components/EmployeeSearch";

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
    const trimmedName = name.trim();
    const trimmedDepartment = department.trim();
    const trimmedEmail = email.trim();

    if (trimmedName === "" || trimmedDepartment === "" || trimmedEmail === "") {
      setError("すべての項目を入力してください");
      return;
    }
    if (!trimmedEmail.includes("@")) {
      setError("メールアドレスの形式が正しくありません");
      return;
    }
    const newEmployee: Employee = {
      id: Date.now(),
      name: trimmedName,
      department: trimmedDepartment,
      email: trimmedEmail,
    };
    const isDuplicateEmail = employees.some(
      (employee) => employee.email === trimmedEmail,
    );
    if (isDuplicateEmail) {
      setError("同じメールアドレスは登録できません");
      return;
    }
    setEmployees([...employees, newEmployee]);

    setName("");
    setDepartment("");
    setEmail("");
    setError("");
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

    const trimmedName = name.trim();
    const trimmedDepartment = department.trim();
    const trimmedEmail = email.trim();

    if (trimmedName === "" || trimmedDepartment === "" || trimmedEmail === "") {
      setError("すべての項目を入力してください");
      return;
    }
    if (!trimmedEmail.includes("@")) {
      setError("メールアドレスの形式が正しくありません");
      return;
    }
    const isDuplicateEmail = employees.some(
      (employee) => employee.email === trimmedEmail && employee.id !== editId,
    );
    if (isDuplicateEmail) {
      setError("同じメールアドレスは登録できません");
      return;
    }

    setEmployees(
      employees.map((employee) =>
        employee.id === editId
          ? {
              ...employee,
              name: trimmedName,
              department: trimmedDepartment,
              email: trimmedEmail,
            }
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
    setError("");
  };

  const [searchText, setSearchText] = useState("");

  const filteredEmployees = employees.filter((employee) => {
    return (
      employee.name.includes(searchText) ||
      employee.department.includes(searchText) ||
      employee.email.includes(searchText)
    );
  });

  const [error, setError] = useState("");

  return (
    <>
      <main className="mx-auto max-w-4xl p-6">
        <h1 className="mb-6 text-2xl font-bold">社員管理サイト</h1>
        <EmployeeForm
          name={name}
          setName={setName}
          department={department}
          setDepartment={setDepartment}
          email={email}
          setEmail={setEmail}
          editId={editId}
          error={error}
          handleAdd={handleAdd}
          handleUpdate={handleUpdate}
          handleCancelEdit={handleCancelEdit}
        />

        <EmployeeSearch searchText={searchText} setSearchText={setSearchText} />

        <p className="mb-2 text-sm">表示件数：{filteredEmployees.length}件</p>

        <EmployeeTable
          employees={filteredEmployees}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      </main>
    </>
  );
}
