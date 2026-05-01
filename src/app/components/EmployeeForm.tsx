import { Employee } from "../types/employee";

type Props = {
  name: string;
  setName: (name: string) => void;
  department: string;
  setDepartment: (department: string) => void;
  email: string;
  setEmail: (email: string) => void;
  editId: number | null;
  error: string;
  handleAdd: () => void;
  handleUpdate: () => void;
  handleCancelEdit: () => void;
};

export const EmployeeForm: React.FC<Props> = ({
  name,
  setName,
  department,
  setDepartment,
  email,
  setEmail,
  error,
  handleAdd,
  handleUpdate,
  handleCancelEdit,
}) => {
  return (
    <div className="employee-form">
      <div className="mb-4">
        <label className="block mb-1 font-bold">名前</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>
      <div className="mb-4">
        <label className="block mb-1 font-bold">部署</label>
        <input
          type="text"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>
      <div className="mb-4">
        <label className="block mb-1 font-bold">メールアドレス</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div>
        {handleUpdate ? (
          <>
            <button
              onClick={handleUpdate}
              className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
            >
              {" "}
              更新
            </button>
            <button
              onClick={handleCancelEdit}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              {" "}
              キャンセル
            </button>
          </>
        ) : (
          <button
            onClick={handleAdd}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            {" "}
            追加
          </button>
        )}
      </div>
    </div>
  );
};
