import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { ArrowRightOutlined } from "@ant-design/icons";

import "./Ima.css";

// images
import img1 from "../../Assets/age1.jpg";
import img2 from "../../Assets/age2.jpg";
import img3 from "../../Assets/age3.jpg";
import img4 from "../../Assets/age4.jpg";
import img5 from "../../Assets/age5.jpg";
import img6 from "../../Assets/download1.jpg";
import img7 from "../../Assets/download2.jpg";
import img8 from "../../Assets/download3.jpg";

export default function Topics() {
  return (
    <Container>
      <h2 className="title">Explore Our Topics</h2>

      <Row className="g-3">
        
        <Col md={3}>
          <TopicCard img={img1} title="Ecology" />
          <TopicCard img={img4} title="Sustainability" />
        </Col>

        
        <Col md={3}>
          <p className="column-text">
            Covering Our Native <br /> Indian Stories
          </p>
          <TopicCard large img={img5} title="Heritage" />
          <TopicCard img={img6} title="Local Culture" />
        </Col>

        
        <Col md={3}>
          <TopicCard img={img2} title="Nature" />
          <TopicCard large img={img7} title="Historical" />
            <p className="column-text small">
            A Culinary Journey Through Chettinad: Exploring The Fiery
            Flavors Of Tamil Nadu
          </p>
        </Col>

        
        <Col md={3}>
          <TopicCard img={img3} title="Food And Travel" />
          <TopicCard img={img8} title="Research" />
        </Col>
      </Row>
    </Container>
  );
}
function TopicCard({ img, title, large }) {
  return (
    <div className={`topic-card ${large ? "large" : ""}`}>
      <img src={img} alt={title} />

      <div className="overlay">
        <span className="overlay-title">{title}</span>
        <ArrowRightOutlined className="overlay-arrow" />
      </div>
    </div>
  );
}
