"use client";

import React, { useEffect, useState } from "react";
import { searchUsers } from "../actions/user-actions";

const UsersPage = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    searchUsers("Jane Doe").then((users: any) => {
      setUsers(users);
    });
  }, []);

  return (
    <>
      <div>Users</div>
      <div>
        {users.map((user: any) => (
          <div key={user.id}>{user.name}</div>
        ))}
      </div>
    </>
  );
};

export default UsersPage;
