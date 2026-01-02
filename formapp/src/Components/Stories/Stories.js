import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Card, Image, Button } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";

import img1 from "../../Assets/img1.jpg";
import img2 from "../../Assets/img2.jpg";
import img3 from "../../Assets/img3.jpg";
import img4 from "../../Assets/age3.jpg";

export default function StoriesSection() {
  const stories = [
    {
      img: img1,
      title:
        "A Culinary Journey Through Chettinad: Exploring the Fiery Flavors of Tamil Nadu",
      author: "Aarav Desai",
      date: "15 Sep 2025",
    },
    {
      img: img2,
      title:
        "Discover Assam: A Tapestry of Rich Traditions, Colorful Festivals, and Diverse Communities",
      author: "Aarav Desai",
      date: "15 Sep 2025",
    },
    {
      img: img3,
      title:
        "Journeying Through Jammu & Kashmir: Cultural Heritage and Historic Sites",
      author: "Aarav Desai",
      date: "15 Sep 2025",
    },
    {
      img: img4,
      title:
        "Journeying Through Jammu & Kashmir: Cultural Heritage and Historic Sites",
      author: "Aarav Desai",
      date: "15 Sep 2025",
    },
  ];

  return (
    <Container className="py-5">
      {/* Header */}
      <Row className="align-items-center mb-4">
        <Col md={8}>
          <h1 className="fw-bold" style={{ color: "#1E3A29" }}>
            Ancestral Threads. Modern Voices.
            <br />
            Explore Our In-Depth Stories.
          </h1>
        </Col>
        <Col md={4} className="text-md-end mt-3 mt-md-0">
          <Button
            style={{
              borderRadius: 40,
              padding: "8px 22px",
            }}
          >
            More Indepth Stories <ArrowRightOutlined />
          </Button>
        </Col>
      </Row>

      {/* Cards Grid */}
      <Row className="g-4">
        {stories.map((item, index) => (
          <Col md={6} key={index}>
            <Card
              hoverable
              style={{
                height: "100%", // Fill full column height
                borderRadius: 12,
                overflow: "hidden",
              }}
              bodyStyle={{ padding: 0 }}
            >
              <div style={{ display: "flex", height: "100%" }}>
                {/* Image */}
                <div style={{ width: "50%" }}>
                  <Image
                    src={item.img}
                    preview={false}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>

                {/* Content */}
                <div
                  style={{
                    width: "50%",
                    padding: 16,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <h6
                    className="fw-bold mb-2"
                    style={{ color: "#1E3A29", fontSize: "1rem" }}
                  >
                    {item.title}
                  </h6>
                  <small className="text-muted">
                    {item.author} · {item.date}
                  </small>
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
