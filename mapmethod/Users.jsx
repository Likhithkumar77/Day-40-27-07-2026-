import React, { useEffect, useState } from "react";
import { fetchUsers } from "../mapmethod/Api";
import UserCard from "./Usercard";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const data = await fetchUsers();
    setUsers(data);
  };

  return (
    <div>
      <h1>User List</h1>

      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

export default Users;