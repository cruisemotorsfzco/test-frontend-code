"use client";
import Header from "../../components/header";
import UserList from "../../components/user-list";
import useUsers from "../../hooks/useUsers";

export default function Home() {
  const { users, search, setSearch } = useUsers();

  return (
    <>
      <Header />
      <main className="p-4 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-blue-700 text-center">User List</h1>
        <div className="mb-4 flex justify-center">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name..."
            className="border rounded px-3 py-2 w-full max-w-xs"
          />
        </div>
        <UserList users={users} />
        <div className="mt-6 text-center text-gray-500 text-sm">
          Tip: Click any row or use the header search to view user details!
        </div>
      </main>
    </>
  );
}