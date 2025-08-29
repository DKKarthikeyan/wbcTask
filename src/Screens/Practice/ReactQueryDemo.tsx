import {useQuery } from "@tanstack/react-query";
import React from "react";
import axios from "axios";


const ReactQueryDemo: React.FC = () => {
  const fetchUser = async () => {
    const res = await axios.get("https://jsonplaceholder.typicode.com/users");
    return res.data;
  };

  const {
    isPending,
    isError,
    data: users,
    error,
  } = useQuery({
    queryKey: ["user"],
    queryFn: () => fetchUser(),
    retry: false,
  });

  if (isPending) {
    return <div>Loading please wait ...</div>;
  }
  if (isError) {
    console.log(error);
    return <div>{JSON.stringify(error.message)}</div>;
  }



  return (
    <div>
      <ul>
        {users?.map((user: any, index: number) => (
          <li key={index}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default ReactQueryDemo;
