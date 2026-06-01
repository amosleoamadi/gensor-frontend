import CareersAndFooter from "../../components/static/Footer";
import Header from "../../components/static/Header";
import { Outlet } from "react-router-dom";

const Homelayout = () => {
  return (
    <div>
      <Header />
      <Outlet />
      <CareersAndFooter />
    </div>
  );
};

export default Homelayout;
