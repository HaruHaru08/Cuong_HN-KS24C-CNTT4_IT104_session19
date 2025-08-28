// import React from 'react'

import { useEffect, useState } from "react";

export default function KeyTracker() {
  const [key, setKey] = useState("");
  useEffect(() => {
    const getKey = (e: KeyboardEvent) => {
      setKey(e.key);
    };
    window.addEventListener("keydown", getKey);
    return () => {
      window.removeEventListener("keydown", getKey);
    };
  }, []);

  return (
    <div>
      <p>Phim ban vua nhan: </p>
      <div>{key}</div>
    </div>
  );
}
