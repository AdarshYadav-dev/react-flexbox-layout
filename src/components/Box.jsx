import React from "react";

const Box = ({ logo, title, para }) => {
  return (
    <div className="boxes">
      <div className="box">
        <div className="box-logo">
          <img src={logo} alt={title} />
        </div>
        <div className="box-content">
          <p className="box-title">{title}</p>
          <p className="box-para">{para}</p>
        </div>
      </div>
    </div>
  );
};

export default Box;
