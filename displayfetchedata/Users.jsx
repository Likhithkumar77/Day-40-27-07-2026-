import { getUsers } from "../displayfetchedata/Api";
import useFetch from "../displayfetchedata/UseFetch";
import List from "../displayfetchedata/List";
import Loader from "../displayfetchedata/Loader";

const Users = () => {
  const { data, loading, error } = useFetch(getUsers);
  if (loading) return <Loader />;
  if (error) return <p>{error}</p>;
  return (
    <div>
      <h1>Users</h1>
      <List items={data} />
    </div>
  );
};

export default Users;