import React from "react";
import { Container } from "reactstrap";
import "../../styles/common-section.css";
import { Fade } from "react-reveal";
const CommonSection = ({ title }) => {
  return (
    <Fade>
      <section className="common__section mb-5">
        <Container className="text-center">
          <h1 className="text-light ">
            {" "}
            <div className="blog1">{title}</div>
          </h1>
        </Container>
      </section>
    </Fade>
  );
};

export default CommonSection;
