import React, { useState } from "react";
import AddUserInfor from "./AddUserInfor";
import DisplayInfor from "./DisplayInfor";

const MyComponent = () => {
  const [listUser, setListUser] = useState([
    { id: 1, Name: "Dung", Age: 49 },
    { id: 2, Name: "Hoang", Age: 17 },
    { id: 3, Name: "Chien", Age: 32 },
  ]);

  const handleAddNewUser = (userObject) => {
    setListUser([userObject, ...listUser]);
  };

  const handleDeleteUser = (userID) => {
    let updatedList = listUser.filter((user) => user.id !== userID);
    setListUser(updatedList);
  };

  return (
    <div>
      <AddUserInfor handleAddNewUser={handleAddNewUser} />
      <hr />
      <DisplayInfor listUser={listUser} handleDeleteUser={handleDeleteUser} />
    </div>
  );
};

export default MyComponent;
