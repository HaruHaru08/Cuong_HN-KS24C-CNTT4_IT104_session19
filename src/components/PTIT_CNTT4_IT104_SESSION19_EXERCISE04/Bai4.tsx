// import React from 'react'

import { useState } from "react";

export default function Bai4() {
  const [data, setDate] = useState({ name: "", email: "" });
  const [error, setError] = useState({ name: "", email: "" });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (value === "") {
      setError({ ...error, [name]: `${name} khong duoc bo trong` });
    } else {
      setError({ ...error, [name]: "" });
    }
    // if (
    //   (value !== "" && name === "email" && value.includes("@")) ||
    //   value.indexOf("@") != 0
    // ) {
    //   setError({ ...error, [name]: "" });
    // } else {
    //   setError({ ...error, [name]: "Email khong dung dinh dang" });
    // }
    setDate({ ...data, [name]: value });
  };
  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Ho ten"
          name="name"
          onChange={handleChange}
        />
        <p style={{ color: "red" }}>{error.name}</p>
      </div>
      <div>
        <input
          type="text"
          placeholder="Email"
          name="email"
          onChange={handleChange}
        />
        <p style={{ color: "red" }}>{error.email}</p>
      </div>
      <button>Save</button>
    </div>
  );
}
