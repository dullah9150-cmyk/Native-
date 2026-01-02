import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Button, Image } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import "bootstrap/dist/css/bootstrap.min.css";
import "antd/dist/reset.css";
import "./Section.css"

import big1 from "../../Assets/age1.jpg";
import img2 from "../../Assets/age2.jpg";
import img3 from "../../Assets/age3.jpg";
import img4 from "../../Assets/age4.jpg";
import img5 from "../../Assets/age5.jpg";

export default function StoriesSection() {
  return (
    <Container className="stories-section py-5">
      {/* HEADER */}
      <div className="text-center mb-5">
        <h2 className="section-title">
          Through Our Eyes. Stories Of The Land.
        </h2>

        <div className="d-flex justify-content-center gap-3 mt-3">
          <Button className="green-btn" shape="round">
            More Series
          </Button>
          <Button
            className="green-outline-btn"
            shape="round"
            icon={<ArrowRightOutlined />}
          >
            View all
          </Button>
        </div>
      </div>

      <Row className="g-4">
        {/* LEFT COLUMN */}
        <Col lg={6}>
          <Row className="g-4">
            <Col lg={12}>
              <div className="story-card large">
                <Image src={big1} preview={false} />
                <div className="overlay dark">
                  <h4>On The Frontline Of The Amazon Land War</h4>
                  <p>By Rohan Das</p>
                </div>
              </div>
            </Col>

            <Col lg={6}>
              <div className="story-card small">
                <Image src={img3} preview={false} />
                <div className="overlay light">
                  <span className="tag">HERITAGE</span>
                  <h6>Embrace A Sustainable Lifestyle</h6>
                  <p>Priya Krishnan • Aug 2025</p>
                </div>
              </div>
            </Col>

            <Col lg={6}>
              <div className="story-card small">
                <Image src={img4} preview={false} />
                <div className="overlay light">
                  <span className="tag">HERITAGE</span>
                  <h6>Join A Culinary Adventure</h6>
                  <p>Priya Krishnan • Aug 2025</p>
                </div>
              </div>
            </Col>
          </Row>
        </Col>

        {/* RIGHT COLUMN */}
        <Col lg={6}>
          <Row className="g-4">
            <Col lg={6}>
              <div className="story-card medium">
                <Image src={img2} preview={false} />
                <div className="overlay light">
                  <span className="tag">HERITAGE</span>
                  <h6>Discover The Breathtaking Landscapes</h6>
                  <p>Priya Krishnan • Aug 2025</p>
                </div>
              </div>
            </Col>

            <Col lg={6}>
              <div className="cta-card">
                <h5>Share Your Voice And Vision With Native Circle.</h5>
                <p>
                  Stay informed with news and inspiration from nature’s
                  frontline.
                </p>
                <Button shape="round" className="cta-btn">
                  Contribute us
                </Button>
              </div>
            </Col>

            <Col lg={12}>
              <div className="story-card wide">
                <Image src={img5} preview={false} style ={{width:"100%"}} />
                <div className="overlay dark">
                  <h6>On The Frontline Of The Amazon Land War</h6>
                  <p>By Rohan Das</p>
                </div>
              </div>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
}
