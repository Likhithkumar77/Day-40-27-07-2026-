import { getUsers } from "../reactapplication/UserApi";
import useFetch from "../reactapplication/Usefetch";
import UserList from "../reactapplication/UserList";


function Home() {
    const {
        data,
        loading,
        error
    } = useFetch(getUsers);

    if(loading)
        return <h2>Loading...</h2>;

    if(error)
        return <h2>{error}</h2>;

    return (
        <div>
            <h1>User List</h1>
            <UserList users={data}/>
        </div>
    );
}

export default Home;