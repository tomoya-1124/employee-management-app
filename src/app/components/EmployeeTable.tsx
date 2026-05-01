import { Employee } from "../types/employee";

type Props = {
  employees: Employee[];
  handleEdit: (id: number) => void;
  handleDelete: (id: number) => void;
};

export const EmployeeTable: React.FC<Props> = ({
  employees,
  handleEdit,
  handleDelete,
}) => {
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr>
          <th className="border px-4 py-2">名前</th>
          <th className="border px-4 py-2">部署</th>
          <th className="border px-4 py-2">メールアドレス</th>
          <th className="border px-4 py-2">操作</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((employee) => (
          <tr key={employee.id}>
            <td className="border px-4 py-2">{employee.name}</td>
            <td className="border px-4 py-2">{employee.department}</td>
            <td className="border px-4 py-2">{employee.email}</td>
            <td className="border px-4 py-2">
              <button
                onClick={() => handleEdit(employee.id)}
                className="bg-blue-500 text-white px-2 py-1 rounded mr-2"
              >
                編集
              </button>
              <button
                onClick={() => handleDelete(employee.id)}
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                削除
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
