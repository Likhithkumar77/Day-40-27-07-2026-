import { useEffect, useState } from "react";
import Loader from "../handleloadingerrors/Loader";
import ErrorMessage from "../handleloadingerrors/ErrorMessage";
import UserCard from "../handleloadingerrors/UserCard";
import { fetchUsers } from "../handleloadingerrors/Api";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getUsers = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getUsers();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div>
      <h2>Users List</h2>

      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

export default Users;