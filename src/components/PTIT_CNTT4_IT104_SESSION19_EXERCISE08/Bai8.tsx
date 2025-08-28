import React, { useReducer, useState } from "react";

type State = {
  loading: boolean;
  success: boolean;
  error: string | null;
};
export default function Bai8() {
  const initial: State = {
    loading: false,
    success: false,
    error: null,
  };
  const reduce = (state: any, action: any) => {
    switch (action.type) {
      case "LOGIN_LOADING":
        return { loading: true, success: false, error: null };
      case "LOGIN_SUCCESS":
        return { loading: false, success: true, error: null };
      case "LOGIN_ERROR":
        return { loading: false, success: false, error: action.payload };
      default:
        return state;
    }
  };
  const [useName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [state, dispatch] = useReducer(reduce, initial);
  const handleClick = () => {
    dispatch({ type: "LOGIN_LOADING" });
    setTimeout(() => {
      if (useName === "admin" && password === "admin1234") {
        dispatch({ type: "LOGIN_SUCCESS" });
      } else {
        dispatch({
          type: "LOGIN_ERROR",
          payload: "Ten dang nhap hoac mat khau khong dung",
        });
      }
    }, 2000);
  };
  return (
    <div>
      <h1>Dang nhap</h1>
      <label htmlFor="">Ten nguoi dung</label>
      <br />
      <input
        type="text"
        placeholder="Nhap ten..."
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setUserName(e.target.value)
        }
      />
      <br />
      <label htmlFor="">Mat Khau</label>
      <br />
      <input
        type="text"
        placeholder="Nhap mat khau..."
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setPassword(e.target.value)
        }
      />
      <br />
      <button onClick={handleClick}>Dang Nhap</button>
      <p>{state.loading ? "Dang dang nhap..." : ""}</p>
      <p>{state.success ? "Dang nhap thanh cong" : ""}</p>
      <p>{state.error}</p>
    </div>
  );
}
