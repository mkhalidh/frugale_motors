import React, { Fragment, useEffect } from "react";
import "../../styles/our-member.css";
import { Row, Col } from "reactstrap";
import { Link } from "react-router-dom";
import ava01 from "../../assets/all-images/Shehariyar.png";
import ava02 from "../../assets/all-images/usama.jpg";
import ava03 from "../../assets/all-images/Khalid.jpg";

import AOS from "aos";
import "aos/dist/aos.css";

const OUR_MEMBERS = [
  {
    name: "Usama",
    experience: "5 years of experience",
    fbUrl: "#",
    instUrl: "#",
    twitUrl: "#",
    linkedinUrl: "#",
    imgUrl: ava02,
  },
  {
    name: "Khalid",
    experience: "5 years of experience",
    fbUrl: "#",
    instUrl: "#",
    twitUrl: "#",
    linkedinUrl: "#",
    imgUrl: ava03,
  },
  {
    name: "Shehariyar",
    experience: "5 years of experience",
    fbUrl: "#",
    instUrl: "#",
    twitUrl: "#",
    linkedinUrl: "#",
    imgUrl: ava01,
  },
];

const OurMembers = () => {
  useEffect(() => {
    AOS.init({ duration: "500" });
  }, []);
  return (
    <Fragment>
      <Row
        className="justify-content-center align-items-center"
        data-aos="fade-up"
        data-aos-anchor-placement="center-bottom"
      >
        {OUR_MEMBERS.map((item, index) => (
          <Col lg="3" md="3" sm="4" xs="6" key={index} className="mb-4">
            <div className="single__member">
              <div className="single__member-img">
                <img src={item.imgUrl} alt="" className="w-100" />

                <div className="single__member-social">
                  <Link to={item.fbUrl}>
                    <i className="ri-facebook-line"></i>
                  </Link>
                  <Link to={item.twitUrl}>
                    <i className="ri-twitter-line"></i>
                  </Link>

                  <Link to={item.linkedinUrl}>
                    <i className="ri-linkedin-line"></i>
                  </Link>

                  <Link to={item.instUrl}>
                    <i className="ri-instagram-line"></i>
                  </Link>
                </div>
              </div>

              <h6 className="hello text-center mb-0 mt-3">{item.name}</h6>
              <p className="section__description text-center">
                {item.experience}
              </p>
            </div>
          </Col>
        ))}
      </Row>
    </Fragment>
  );
};

export default OurMembers;
