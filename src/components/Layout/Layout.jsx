import React, { Fragment } from "react";
import { AnimatePresence } from "framer-motion";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import Routers from "../../routers/Routers";

const Layout = () => {
  return (
    <div className="Hi">
      <AnimatePresence mode="wait">
        <Fragment>
          <Header />
          <div>
            <Routers />
          </div>
          <Footer />
        </Fragment>
      </AnimatePresence>
    </div>
  );
};

export default Layout;
