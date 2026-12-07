import { useEffect, useState } from "react";
import { useParams } from "react-router";

const UserDetails = () => {
  const params = useParams();
  const [user, setUser] = useState({});

  useEffect(() => {
    const getUser = async () => {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/users/${params.userId}`,
      );
      const data = await res.json();
      setUser(data);
    };

    getUser();
  }, [params.userId]);

  return (
    <div>
      <h1>User Details</h1>
      <h2>Name: {user.name}</h2>
      <p>Email: {user.email}</p>
    </div>
  );
};

export default UserDetails;
