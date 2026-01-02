import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Image } from "antd";
import "bootstrap/dist/css/bootstrap.min.css";
import "antd/dist/reset.css";
import "./Toddy.css";

import img1 from "../../Assets/download1.jpg";
import img2 from "../../Assets/download2.jpg";
import img3 from "../../Assets/download3.jpg";
import img4 from "../../Assets/download4.jpg";
import img5 from "../../Assets/download5.jpg";
import img6 from "../../Assets/download6.jpg";
import img7 from "../../Assets/download7.jpg";

export default function Toddy() {
  return (
    <Container className="py-5">
       <div className="heading-bg">
    <h2 className="section-heading">
      A Tapestry Of Traditions. Voices From <br />
      Across The Land. Explore Our Features.
    </h2>
  </div>
      <Row className="g-3">


        <Col lg={3} className="column-stack">
          <Image src={img1} className="img-box" preview={false} />
          <Image src={img2}  className="img-box" preview={false} />
        </Col>

    
        <Col lg={6} className="column-stack">
          <Image src={img3} className="img-box img-large" preview={false} />

          <Row className="g-3">
            <Col md={6}>
              <Image src={img4} className="img-box" preview={false} />
            </Col>
            <Col md={6}>
              <Image src={img5} className="img-box" preview={false} />
            </Col>
          </Row>
        </Col>

        <Col lg={3} className="column-stack">
          <Image src={img6} className="img-box" preview={false} />
          <Image src={img7} className="img-box" preview={false} />
        </Col>

      </Row>
    </Container>
  );
}