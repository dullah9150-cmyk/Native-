import React from "react";
import { Image } from "antd";
import "bootstrap/dist/css/bootstrap.min.css";
import { Row, Col } from "react-bootstrap";
import image_1 from "../../Assets/image_1.jpg";
import image_2 from "../../Assets/stunning_img.jpg";
import image_3 from "../../Assets/image_3.jpg";
import image_4 from "../../Assets/image_4.jpg";
import image_5 from "../../Assets/image_5.jpg";
import "./Airlines.css";

export default function Airlines() {
  const overlayCenter = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    color: "white",
    fontWeight: "700",
    fontSize: "22px",
    textShadow: "1px 1px 7px rgba(0,0,0,0.8)",
    pointerEvents: "none",
    zIndex: 2,
  };

  return (
  <div className="container mt-3 pt-3"> 
    <Row className="g-4">
      <Col xxl={4} xl={4} lg={4} md={6} sm={12} xs={12}>
        <Row>
          <Col>
            <h2 className="fw-bold" style={{ color: "#1a4d25" }}>
              Partner With <br /> Native Circle
            </h2>

            <p className="text-muted mt-3" style={{ fontSize: "14px" }}>
              Join hands with us to celebrate and protect India's rich heritage,
              culture, and natural treasures.
            </p>
          </Col>
        </Row>

        <Row>
          <Col>
            <div className="card-image" style={{ position: "relative" }}>
              <Image
                src={image_1}
                alt="Events"
                preview={false}
                style={{
                  width: "100%",
                  height: 350,
                  objectFit: "cover",
                  borderRadius: "22px",
                }}
              />
              <div style={overlayCenter}>Airlines</div>
            </div>
          </Col>
        </Row>
      </Col>

      <Col xxl={2} xl={2} lg={2} md={6} sm={12} xs={12}>
        <div className="card-image" style={{ position: "relative" }}>
          <Image
            src={image_2}
            alt="Events"
            preview={false}
            style={{
              width: "100%",
              height: 500,
              objectFit: "cover",
              borderRadius: "22px",
            }}
          />
        
          <div style={overlayCenter}>Events</div>
        </div>
      </Col>

      <Col xxl={6} xl={6} lg={6} md={12} sm={12} xs={12}>
        <Row className="mb-4">
          <Col xxl={6} xl={6} lg={6} md={12} sm={12} xs={12}>
            <div className="card-image" style={{ position: "relative" }}>
              <Image
                src={image_3}
                alt="Automobiles"
                preview={false}
                style={{
                  width: "100%",
                  height: 300,
                  objectFit: "cover",
                  borderRadius: "22px",
                }}
              />
              {/* TEXT CENTER */}
              <div style={overlayCenter}>Riding</div>
            </div>
          </Col>

          <Col xxl={6} xl={6} lg={6} md={12} sm={12} xs={12}>
            <div className="card-image" style={{ position: "relative" }}>
              <Image
                src={image_4}
                alt="Airlines"
                preview={false}
                style={{
                  width: "100%",
                  height: 300,
                  objectFit: "cover",
                  borderRadius: "22px",
                }}
              />

              <div style={overlayCenter}>Travel</div>
            </div>
          </Col>
        </Row>

        <Row>
          <Col xxl={12} xl={12} lg={12} md={12} sm={12} xs={12} className="mb-4">
            <div className="card-image" style={{ position: "relative" }}>
              <Image
                src={image_5}
                alt="Hotels & Resorts"
                preview={false}
                style={{
                  width: "100%",
                  height: 170,
                  objectFit: "cover",
                  borderRadius: "22px",
                }}
              />
              <div style={overlayCenter}>Hotels & Resorts</div>
            </div>
          </Col>
        </Row>
      </Col>
    </Row>
  </div>
  );
}
