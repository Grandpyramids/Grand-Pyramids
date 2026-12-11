import React from "react";
import Header from "../Header";
import TourCard from "../TourCard";
import gizaImg from "../../assets/images/giza-pyramid.jpg";
import safariImg from "../../assets/images/safari.jpg";
import andreaImg from "../../assets/images/andrea.jpg";
import transferImg from "../../assets/images/am2.jpeg";

const Home: React.FC = () => (
  <>
    <Header />

    <section className="intro">
      <h2>Our Featured Tours</h2>
      <p>
        From Nile cruises to desert adventures, we bring Egypt's history to
        life.
      </p>
    </section>

    <div className="tour-grid">
      <TourCard
        image={gizaImg}
        title="Pyramids of Giza"
        description="Explore the ancient wonders of the world."
        include="include: car + guide + lunch + entry tickets + water"
        price="80$"
        link="/tour-detail/1"
      />
      <TourCard
        image={safariImg}
        title="1 Hour Quad Bike"
        description="Enjoy with safari Around Desert."
        include="include: car + rep + entry tickets + water"
        price="42$"
        link="/tour-detail/3"
      />
      <TourCard
        image={andreaImg}
        title="Short Dinner In Andrea Cruise 4 Stars"
        description="Explore the Nile with a short dinner cruise."
        include="include: car + rep + lunch + entry tickets + water"
        price="40$"
        link="/tour-detail/7"
      />
      <TourCard
        image={transferImg}
        title="Transfer From Hotel to Airport or Around City"
        description="Transfer with modern cars and choose the features."
        include="include: car + guide + water"
        price="35$"
        link="/tour-detail/6"
      />
    </div>
        <p className="contact">
   <h3 className="sup">📧 For more support, email us at :</h3>{" "}
  <a  href="mailto:grandpyramids00@gmail.com">grandpyramids00@gmail.com</a>
</p>
    <footer className="site-footer">
      <div className="footer-container">
        
        <p>&copy; 2026 Grand Pyramids. All rights reserved.</p>
      </div>

    </footer>
  </>
);

export default Home;