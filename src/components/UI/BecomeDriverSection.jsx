import React from "react";
import "../../styles/become-driver.css";
import { Container, Row, Col } from "reactstrap";
import { useEffect } from "react";
import driverImg from "../../assets/all-images/toyota-offer-2.png";

import AOS from "aos";
import "aos/dist/aos.css";

const BecomeDriverSection = () => {
  useEffect(() => {
    AOS.init({ duration: "2500", delay: "1000" });
  }, []);
  return (
    <section className="become__driver">
      <Container>
        <Row>
          <Col lg="6" md="6" sm="12" className="become__driver-img">
            <div data-aos="fade-right">
              <img src={driverImg} alt="" className="w-100" />
            </div>
          </Col>

          <Col lg="6" md="6" sm="12">
            <div data-aos="fade-left">
              <h2 className="section__title become__driver-title">
                Do You Want to Earn With Us? So Don't Be Late
              </h2>

              <button className="btn become__driver-btn mt-4">
                Become a Driver
              </button>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default BecomeDriverSection;
