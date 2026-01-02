import React from "react";
import { Row, Col } from "react-bootstrap";
import { Image } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Explore.css";

import img1 from "../../Assets/download1.jpg";
import img2 from "../../Assets/download2.jpg";
import img3 from "../../Assets/download3.jpg";
import img4 from "../../Assets/download4.jpg";
import img5 from "../../Assets/download5.jpg";
import img6 from "../../Assets/download6.jpg";
import img7 from "../../Assets/download7.jpg";
import img8 from "../../Assets/download8.jpg";

export default function ExploreTopics() {
  const cardStyle = {
    width: "100%",
    height: 150,
    objectFit: "cover",
    borderRadius: "18px",
  };

  const overlayTitle = {
    position: "absolute",
    bottom: 20,
    left: 20,
    color: "#fff",
    fontWeight: "600",
    fontSize: "18px",
    textShadow: "0px 2px 4px rgba(0,0,0,0.6)",
    zIndex: 2,
  };

  const overlayArrow = {
    position: "absolute",
    bottom: 20,
    right: 20,
    color: "#fff",
    fontSize: "18px",
    zIndex: 2,
  };

  const cardContainer = {
    position: "relative",
    width: "100%",
    marginBottom: "25px",
  };

  return (
    <div className="container py-5">
      <h2
        className="text-center mb-4"
        style={{ fontWeight: 700, color: "#2f4f32" }}
      >
        Explore Our Topics
      </h2>

      <Row>
        
        <Col xxl={6} xl={6} lg={6} md={12}>
          <h5 style={{ fontWeight: 600, marginBottom: 25 }}>
            Covering Our Native Indian Stories
          </h5>

          <Row>
            <Col md={6} sm={6} xs={12}>
              <div style={cardContainer} className="card-image">
                <Image src={img1} preview={false} style={cardStyle} />
                <div style={overlayTitle}>Ecology</div>
                <ArrowRightOutlined style={overlayArrow} />
              </div>
            </Col>

            <Col md={6} sm={6} xs={12}>
              <div style={cardContainer} className="card-image">
                <Image src={img2} preview={false} style={cardStyle} />
                <div style={overlayTitle}>Heritage</div>
                <ArrowRightOutlined style={overlayArrow} />
              </div>
            </Col>
          </Row>

          <Row>
            <Col md={6} sm={6} xs={12}>
              <div style={cardContainer} className="card-image">
                <Image src={img5} preview={false} style={cardStyle} />
                <div style={overlayTitle}>Sustainability</div>
                <ArrowRightOutlined style={overlayArrow} />
              </div>
            </Col>

           <Col md={6} sm={6} xs={12}>
  <div style={cardContainer} className="card-image">
    <Image src={img7} preview={false} style={cardStyle} />
    <div style={overlayTitle}>Local Culture</div>
    <ArrowRightOutlined style={overlayArrow} />
  </div>
</Col>

          </Row>
        </Col>

        <Col xxl={6} xl={6} lg={6} md={12}>
          <Row>
            <Col md={6} sm={6} xs={12}>
              <div style={cardContainer} className="card-image">
                <Image src={img3} preview={false} style={cardStyle} />
                <div style={overlayTitle}>Nature</div>
                <ArrowRightOutlined style={overlayArrow} />
              </div>
            </Col>

            <Col md={6} sm={6} xs={12}>
              <div style={cardContainer} className="card-image">
                <Image src={img4} preview={false} style={cardStyle} />
                <div style={overlayTitle}>Food And Travel</div>
                <ArrowRightOutlined style={overlayArrow} />
              </div>
            </Col>
          </Row>

          <Row>
            <Col md={6} sm={6} xs={12}>
              <div style={cardContainer} className="card-image">
                <Image src={img6} preview={false} style={cardStyle} />
                <div style={overlayTitle}>Historical</div>
                <ArrowRightOutlined style={overlayArrow} />
              </div>

              
              <p style={{ marginTop: "-10px", fontSize: "14px", color: "#444" }}>
                A Culinary Journey Through Chettinad: Exploring The Fiery Flavors
                Of Tamil Nadu
              </p>
            </Col>

            <Col md={6} sm={6} xs={12}>
              <div style={cardContainer} className="card-image">
                <Image src={img8} preview={false} style={cardStyle} />
                <div style={overlayTitle}>Research</div>
                <ArrowRightOutlined style={overlayArrow} />
              </div>
            </Col>
          </Row>
        </Col>
      </Row>
    </div>
  );
}
