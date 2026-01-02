import React from "react";
import { Row, Col } from "react-bootstrap";
import { Card, Button, Tag } from "antd";
import {
  CalendarOutlined,
  EnvironmentOutlined,
  GlobalOutlined,
  UsergroupAddOutlined
} from "@ant-design/icons";

import "bootstrap/dist/css/bootstrap.min.css";
import "antd/dist/reset.css";
import img from "../../Assets/sale.jpg";

export default function Rental() {
  const EventCard = () => (
    <Card
      className="h-100"
      bodyStyle={{ padding: 20 }}
      style={{
        borderRadius: 14,
        height: 420,
        padding: 20,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 4px 18px rgba(0,0,0,0.08)",
      }}
      cover={
        <img
          src={img}
          alt="event"
          style={{ height: 140, objectFit: "cover" }}
        />
      }
    >
      <div className="d-flex gap-2 mb-2">
        <Tag color="orange">LIVE</Tag>
        <Tag color="green">CONFERENCE</Tag>
      </div>

      <h5 className="mb-3">Sustainable Futures Conference</h5>

      <div className="text-muted small flex-grow-1">
        <p><CalendarOutlined /> September 18, 2025</p>
        <p><EnvironmentOutlined /> Convention Centre, Mumbai</p>
        <p><GlobalOutlined /> English</p>
        <p><UsergroupAddOutlined /> 500 spots</p>
      </div>

      <div className="d-flex justify-content-between align-items-center mt-3">
        <h5 className="m-0">₹5490</h5>
        
      </div>
      <div className="mt-2">
        <Button
    type="primary"
    shape="round"
    style={{
      background: "#2E6143",
      width: "100%",
      height: 36,
      fontSize: 14,
    }}
  >
    Book Now
  </Button>
</div>

    </Card>
  );

  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold">Upcoming Events & Workshops</h2>
      <p className="text-center text-muted mb-5">
        Explore our complete collection of cultural experiences
      </p>

      
      <Row className="g-4">
        <Col lg={4} md={6} className="d-flex"><EventCard /></Col>
        <Col lg={4} md={6} className="d-flex"><EventCard /></Col>
        <Col lg={4} md={6} className="d-flex"><EventCard /></Col>
      </Row>

      
      <Row className="g-4 mt-1">
        <Col lg={4} md={6} className="d-flex"><EventCard /></Col>
        <Col lg={4} md={6} className="d-flex"><EventCard /></Col>

        <Col lg={4} md={12} className="d-flex">
          <Card
            className="h-100"
            style={{
              background: "#b9f8b9ff",
              borderRadius: 14,
              padding: 30,
              boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <h4 className="fw-bold">
              Share Your Voice And Vision With Native Circle.
            </h4>

            <p className="text-muted mt-2 flex-grow-1" style={{ fontSize: 15 }}>
              Stay informed with news and inspiration from nature’s frontline.
            </p>

            <Button classname="mb-0"
              type="primary"
              shape="round"
              style={{ background: "#2E6143", width: "140px" }}
            >
              Contribute us
            </Button>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
