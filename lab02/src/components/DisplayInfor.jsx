import React, { useState, useEffect } from "react";

const DisplayInfor = (props) => {
  const { listUser, handleDeleteUser } = props;
  const [isShowHideListUser, setShowHideListUser] = useState(true);

  useEffect(() => {
    if (listUser.length === 0) alert("You deleted all users!");
  }, [listUser]);

  return (
    <div>
      <span onClick={() => setShowHideListUser(!isShowHideListUser)}>
        {isShowHideListUser ? "Hide list User" : "Show list User"}
      </span>

      {isShowHideListUser &&
        listUser.map((user) => (
          <div key={user.id}>
            <div>User Name is: {user.Name}</div>
            <div>User Age: {user.Age}</div>
            <button onClick={() => handleDeleteUser(user.id)}>Delete</button>
            <hr />
          </div>
        ))}
    </div>
  );
};

export default DisplayInfor;
