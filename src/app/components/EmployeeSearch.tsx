import { Employee } from "../types/employee";

type Props = {
  searchText: string;
  setSearchText: (searchtext: string) => void;
};

export const EmployeeSearch: React.FC<Props> = ({
  searchText,
  setSearchText,
}) => {
  return (
    <div className="employee-search mb-4">
      <input
        type="text"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        placeholder="名前、部署、メールアドレスで検索"
        className="w-full border border-gray-300 rounded px-3 py-2"
      />
    </div>
  );
};
