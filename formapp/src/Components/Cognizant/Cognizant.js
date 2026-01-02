import React from 'react'
import "antd/dist/reset.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Carousel from "react-bootstrap/Carousel";

import image from "../../Assets/cognizant.jpg";
import image2 from "../../Assets/cognizant2.jpg";

function IndividualIntervalsExample() {
  return (
      <Carousel>
      <Carousel.Item interval={1000}>
        <img
          className="d-block w-100"
          src={image}
          alt="First slide"  style={{borderRadius:"22px"}}
        />
      </Carousel.Item>
      <Carousel.Item interval={500}>
        <img
          className="d-block w-100"
          src={image2}
          alt="Second slide" style={{borderRadius:"22px"}}
        />
        
      </Carousel.Item>
    </Carousel>
    
  );
}
const Cognizant = () => {
  return (
    < section className="blog" >
        <div className="container">
            <IndividualIntervalsExample />
            </div>


    </section>
  )
}

export default Cognizant