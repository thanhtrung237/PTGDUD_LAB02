import React, { useState } from "react";

const AddUserInfor = (props) => {
  const [Name, setName] = useState("");
  const [Age, setAge] = useState("");

  const handleOnSubmit = (event) => {
    event.preventDefault();
    props.handleAddNewUser({
      id: Math.floor(Math.random() * 100) + "user",
      Name: Name,
      Age: Age,
    });
  };

  return (
    <div>
      {/* Hiển thị dữ liệu ngay khi nhập - ĐẶT Ở TRÊN */}
      <div>
        <br />
        <label>User Name is: {Name}</label>
        <br />
        <br />
        <label>User Age is: {Age}</label>
        <br />
        <br />
      </div>

      {/* Form nhập liệu */}
      <form onSubmit={handleOnSubmit}>
        <label>Your Name:</label>
        <input type="text" value={Name} onChange={(e) => setName(e.target.value)} />
        <br />
        <br />
        <label>Your Age:</label>
        <input type="text" value={Age} onChange={(e) => setAge(e.target.value)} />
        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AddUserInfor;
