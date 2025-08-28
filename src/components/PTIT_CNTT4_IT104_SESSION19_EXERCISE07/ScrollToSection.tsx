// import React from 'react'

import { useRef } from "react";

export default function ScrollToSection() {
  const ref = useRef<HTMLDivElement>(null);
  const handleClick = () => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div>
      <h1>Cuon toi noi dung</h1>
      <button onClick={handleClick}>Di toi phan noi dung</button>
      <div style={{ height: "1000px" }}>
        <p>Day la noi dung gia lap de tao khoang cach cho trang... </p>
        <p>Ban co the themnhieu doan nhu the nay de tang chieu dai </p>
        <p>Cuon trang se muot ma hon khi co nhieu noi dung</p>
      </div>
      <div ref={ref} style={{ height: "400px" }}>
        <p>Lá rơi nhẹ cuối sân,</p>
        <p>Gió thổi vội không tên.</p>
        <p>Một mình bên hiên vắng,</p>
        <p>Thu vào lòng yên êm.</p>
      </div>
      <div style={{ height: "600px" }}>
        <p>Sương mỏng phủ đầu cành,</p>
        <p>Chim hót vang khắp làng.</p>
        <p>Bình minh hé nụ cười,</p>
        <p>Ngày mới lại bắt đầu.</p>
      </div>
    </div>
  );
}
