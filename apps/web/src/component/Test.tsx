"use client";

import axios from "axios";

export default function Test() {

  const handleUsers = async () => {
    
    const users = await axios.get('http://localhost:3001/auth', {
      withCredentials: true,
    });

    const servers = await axios.get('http://localhost:3001/servers', {
      withCredentials: true,
    });

    console.log(users)
    console.log("SERVER ", servers)
  }


  return (
    <>
      <button className="w-100 h-20 bg-red-700 cursor-pointer" onClick={handleUsers}>Get Users</button>
    </>
  );
};
