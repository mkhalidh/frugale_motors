import React from "react";
import { Fade } from "react-reveal";
const Helmet = (props) => {
  document.title = "Rent Car Service - " + props.title;
  return (
    <Fade>
      <div className="Hello w-100">{props.children}</div>
    </Fade>
  );
};

export default Helmet;
