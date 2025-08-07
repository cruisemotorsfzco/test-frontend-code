import Link from "next/link";

type UserListProps = {
  users: { id: string; name: string; email: string }[];
};

export default function UserList({ users }: UserListProps) {
  return (
    <div className="overflow-x-auto rounded-lg shadow">
      <table className="w-full bg-white table-fixed min-w-[500px]">
        <colgroup>
          <col style={{ width: "15%" }} />
          <col style={{ width: "35%" }} />
          <col style={{ width: "50%" }} />
        </colgroup>
        <thead>
          <tr className="bg-blue-100 text-blue-800">
            <th className="py-3 px-4 text-left">ID</th>
            <th className="py-3 px-4 text-left">Name</th>
            <th className="py-3 px-4 text-left">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              className="border-t hover:bg-blue-50 transition cursor-pointer"
            >
              <td className="py-2 px-4 truncate">
                <Link
                  href={`/pages/users/${user.id}`}
                  className="text-blue-700 hover:underline font-semibold"
                >
                  {user.id}
                </Link>
              </td>
              <td className="py-2 px-4 truncate">
                <Link
                  href={`/pages/users/${user.id}`}
                  className="hover:underline"
                >
                  {user.name}
                </Link>
              </td>
              <td className="py-2 px-4 truncate">
                <Link
                  href={`/pages/users/${user.id}`}
                  className="hover:underline"
                >
                  {user.email}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}