import React, { useEffect } from "react";
import Fade from "react-reveal/Fade";

import CommonSection from "../components/UI/CommonSection";
import Helmet from "../components/Helmet/Helmet";
import AboutSection from "../components/UI/AboutSection";
import { Container, Row, Col } from "reactstrap";
import BecomeDriverSection from "../components/UI/BecomeDriverSection";

import driveImg from "../assets/all-images/drive.jpg";
import OurMembers from "../components/UI/OurMembers";
import "../styles/about.css";

import transition from "../components/Layout/transition";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  useEffect(() => {
    AOS.init({ duration: "2500", delay: "1000" });
  }, []);

  return (
    <Fade>
      <div data-aos="fade-up" data-aos-anchor-placement="center-bottom">
        <Helmet title="About">
          <CommonSection title="About Us" />
          <AboutSection aboutClass="aboutPage" />

          <section className="about__page-section">
            <Container>
              <Row>
                <Col lg="6" md="6" sm="12">
                  <div
                    className="about__page-img"
                    data-aos="fade"
                    data-aos-anchor-placement="center-bottom"
                  >
                    <img src={driveImg} alt="" className="w-100 rounded-3" />
                  </div>
                </Col>

                <Col lg="6" md="6" sm="12">
                  <div
                    className="about__page-content"
                    data-aos="fade"
                    data-aos-anchor-placement="center-bottom"
                  >
                    <h2 className="section__title">
                      We Are Committed To Provide Safe Ride Solutions
                    </h2>
                    <p className="section__description">
                      At Safe Ride Solutions, our unwavering commitment revolves
                      around providing secure transportation solutions for every
                      passenger. We proactively implement stringent safety
                      measures, leveraging cutting-edge technology to ensure a
                      secure journey from start to finish. Our professional and
                      vetted drivers undergo meticulous training, reflecting our
                      dedication to maintaining the highest standards of safety
                      and professionalism. Beyond this, we prioritize customer
                      education and awareness, fostering a shared responsibility
                      for safety. As your trusted partner, we are driven by a
                      singular focus: to deliver safe, reliable, and comfortable
                      rides, setting a new standard for secure transportation
                      experiencesAt Safe Ride Solutions, our unwavering
                      commitment revolves around providing secure transportation
                      solutions for every passenger.
                    </p>
                    <p className="section__description"></p>
                    <div className="d-flex align-items-center gap-3 mt-4">
                      <span className="fs-4">
                        <i className="ri-phone-line"></i>
                      </span>

                      <div className="section__subtitle">
                        <h6>Need Any Help?</h6>
                        <h4>+00123456789</h4>
                      </div>
                    </div>
                  </div>
                </Col>
              </Row>
            </Container>
          </section>

          <BecomeDriverSection />

          <section>
            <Container>
              <Row>
                <Col lg="12" className="mb-5 text-center">
                  <h6 className="section__subtitle">Experts</h6>
                  <h2 className="section__title">Our Members</h2>
                </Col>
                <OurMembers />
              </Row>
            </Container>
          </section>
        </Helmet>
      </div>
    </Fade>
  );
};

export default transition(About);
