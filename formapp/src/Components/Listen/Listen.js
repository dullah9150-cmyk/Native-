import React from "react";
import { Row, Col } from "react-bootstrap";
import { Button, Image } from "antd";
import { PlayCircleFilled, ArrowRightOutlined } from "@ant-design/icons";

import bigImg from "../../Assets/age1.jpg";
import img1 from "../../Assets/age2.jpg";
import img2 from "../../Assets/age3.jpg";
import img3 from "../../Assets/age4.jpg";
import img4 from "../../Assets/age5.jpg";

import "bootstrap/dist/css/bootstrap.min.css";
import "antd/dist/reset.css";
import "./Listen.css";

export default function NaturePodcasts() {
  const playIconStyle = {
    position: "absolute",
    top: "12px",
    left: "12px",
    background: "white",
    borderRadius: "50%",
    width: "36px",
    height: "36px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
    zIndex: 3,
  };

  const bottomOverlay = {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    padding: "16px",
    color: "white",
    background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.7))",
    zIndex: 2,
  };

  const titleStyle = {
    fontSize: "16px",
    fontWeight: "600",
    marginBottom: "4px",
  };

  const subStyle = { fontSize: "13px", opacity: 0.8 };

  return (
    <section style={{ background: "#073B34" }}>
      <div className="container py-5">
        {/* HEADER */}
        <div className="text-center mb-5">
          <h2
            style={{
              fontSize: "36px",
              fontWeight: "600",
              color: "white",
              lineHeight: 1.3,
            }}
          >
            Listen To Nature Sounds, Fall <br /> In Love With The Earth
          </h2>

          <Button
            size="large"
            style={{
              marginTop: "20px",
              background: "#C5E5C1",
              borderRadius: "30px",
              padding: "0 32px",
              height: "44px",
            }}
          >
            More Podcasts <ArrowRightOutlined />
          </Button>
        </div>

        {/* GRID */}
        <Row className="g-4">
          {/* LEFT BIG CARD */}
          <Col lg={6} md={12}>
            <div
              style={{
                position: "relative",
                borderRadius: "18px",
                overflow: "hidden",
                height: "335px",
              }}
            >
              <Image className="full"
                src={bigImg}
                preview={false}
                style={{
                  width: "100%",
                  height: "550px",
                  objectFit: "cover",
                }}
              />

              <div style={playIconStyle}>
                <PlayCircleFilled style={{ fontSize: "22px", color: "#073B34" }} />
              </div>

              <div style={{ ...bottomOverlay, borderRadius: "0 0 18px 18px" }}>
                <div style={titleStyle}>
                  A Windswept Early Summer Dawn At Snake Lagoon, Kangaroo Island.
                </div>
                <div style={subStyle}>Sonam Wangchuk · 5 mins</div>
              </div>
            </div>
          </Col>

          {/* RIGHT 2×2 GRID */}
          <Col lg={6} md={12}>
            <Row className="g-4">
              {[{ img: img1, title: "Bee Sounds — Inside A Beehive", sub: "Kiran Desai · 5 mins" },
                { img: img2, title: "Winter Dawn In Mallee Country", sub: "Asha Sharma · 5 mins" },
                { img: img3, title: "Early Summer Dawn — Lagoon", sub: "Sonam Wangchuk · 5 mins" },
                { img: img4, title: "Gentle Waves Over Ancient Rocks", sub: "Rina Mehta · 5 mins" }].map((item, idx) => (
                <Col md={6} xs={12} key={idx}>
                  <div
                    style={{
                      position: "relative",
                      borderRadius: "12px",
                      overflow: "hidden",
                      height: "150px",
                    }}
                  >
                    <Image className="full"
                      src={item.img}
                      preview={false}
                      style={{
                        width: "100%",
                        height: 330,
                        objectFit: "cover",
                      }}
                    />

                    <div style={{ ...playIconStyle, width: 32, height: 32 }}>
                      <PlayCircleFilled style={{ fontSize: "20px", color: "#073B34" }} />
                    </div>

                    <div style={{ ...bottomOverlay, borderRadius: "0 0 12px 12px" }}>
                      <div style={titleStyle}>{item.title}</div>
                      <div style={subStyle}>{item.sub}</div>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </div>
    </section>
  );
}
