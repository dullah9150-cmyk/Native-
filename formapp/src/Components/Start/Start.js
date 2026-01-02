import React, { useRef } from "react";
import { Carousel } from "antd";
import { Row, Col, Container } from "react-bootstrap";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import "antd/dist/reset.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Couersel.css";

import img1 from "../../Assets/im1.jpg";
import img2 from "../../Assets/im2.jpg";
import img3 from "../../Assets/im3.jpg";
import img4 from "../../Assets/im4.jpg";
import img5 from "../../Assets/im5.jpg";
import img6 from "../../Assets/im6.jpg";

const images = [img1, img2, img3, img4, img5, img6];

export default function ImageCarousel() {
  const carouselRef = useRef();

  return (
    <section style={{ background: "#F4F1E6", padding: "50px 0" }}>
      <Container className="text-center">
        <h2 className="fw-bold mb-4" style={{ color: "#2E6143" }}>
          Through Our Eyes. Stories Of The Land 
        </h2>

        <div style={{ padding: "20px 60px" }}>
          <Carousel
            ref={carouselRef}
            dots={false}
            infinite
            variableWidth
            draggable
          >
            {images.map((image, index) => (
              <div key={index} style={{ padding: "0 7px" }}>
                <div
                  style={{
                    width: "350px",
                    height: "350px",
                    padding: "10px",               
                    borderRadius: "13px",
                    overflow: "hidden",
                    background: "#fff",           
                    boxShadow: "0 4px 18px rgba(0,0,0,0.08)",
                  }}
                >
                  <img
                    src={image}
                    alt={`slide-${index}`}
                    style={{
                      width: "100%",
                      height: "300px",
                      objectFit: "cover",
                      borderRadius: "14px",         
                    }}
                  />
                </div>
              </div>
            ))}
          </Carousel>
        </div>

        <Row className="justify-content-center mt-4">
          <Col
            xxl={2}
            xl={2}
            lg={2}
            md={3}
            sm={4}
            xs={6}
            className="d-flex justify-content-end"
          >
            <button
              onClick={() => carouselRef.current.prev()}
              className="btn btn-light rounded-circle"
              style={{ width: "100px", height: 40, border: "1px solid #ccc" }}
            >
              <LeftOutlined />
            </button>
          </Col>

          <Col xxl={2} xl={2} lg={2} md={3} sm={4} xs={6}>
            <button
              onClick={() => carouselRef.current.next()}
              className="btn btn-light rounded-circle"
              style={{ width: "100px", height: 40, border: "1px solid #ccc" }}
            >
              <RightOutlined />
            </button>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
