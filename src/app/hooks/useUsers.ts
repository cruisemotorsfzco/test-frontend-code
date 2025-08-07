import { useState } from 'react';

import { users as dummyUsers } from '../users/index';

export default function useUsers() {
  const [search, setSearch] = useState('');
  const users = dummyUsers.filter((user: { name: string; }) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return { users, search, setSearch };
}
