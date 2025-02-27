import {React, useEffect} from "react";
import { Container, Row, Col } from "reactstrap";
import Helmet from "../components/Helmet/Helmet";
import CommonSection from "../components/UI/CommonSection";
import CarItem from "../components/UI/CarItem";
import carData from "../assets/data/carData";


import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/car-item.css";
import transition from "../components/Layout/transition";

const CarListing = () => {
  useEffect(() => {
    AOS.init({ duration: "1000", delay: "1500" });
  }, []);
  return (
    <Helmet title="Cars">
      <CommonSection title="Car Listing" />

      <section >
        <Container>
          <Row>
            <Col lg="12">
              <div className=" d-flex align-items-center gap-3 mb-5">
                {/* <div className='Sort'>
                  <span className=" d-flex align-items-center gap-2">
                    <i class="ri-sort-asc"></i> Sort By
                  </span>
                </div>
                <select>
                  <option>Select</option>
                  <option value="low">Low to High</option>
                  <option value="high">High to Low</option>
                </select> */}
              </div>
            </Col>

            {carData.map((item) => (
              <CarItem  item={item} key={item.id} />
            ))}
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default transition(CarListing);
