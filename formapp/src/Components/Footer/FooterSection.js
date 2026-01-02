import React from "react";
import { Row, Col, Input, Button } from "antd";
import {
  InstagramOutlined,
  FacebookOutlined,
  TwitterOutlined,
  YoutubeOutlined,
  LinkedinOutlined,
} from "@ant-design/icons";
import "bootstrap/dist/css/bootstrap.min.css";
import "antd/dist/reset.css";

export default function FooterSection() {
  return (
    <footer
      className="text-white"
      style={{
        background: "linear-gradient(135deg, #002B24 0%, #004F3F 100%)",
        width: "100%",
        padding: "40px"
      }}
    >
      
        {/* Full-Width Row */}
        <Row gutter={[40, 40]} justify="space-between" align="top">

          {/* Logo + About */}
          <Col xxl={3} xl={4} lg={6} md={12} sm={24}>
            <img src="/logo192.png" alt="Logo" style={{ width: 70 }} />
            <h5 className="fw-bold mt-2">Native Circle LLP</h5>
            <p style={{ opacity: 0.8, fontSize: 12 }}>
              Connecting cultures, preserving traditions, and celebrating indigenous voices
              through immersive experiences and storytelling.
            </p>

            <div className="d-flex gap-3 mt-3">
              <InstagramOutlined style={{ fontSize: 22, color: "white" }} />
              <FacebookOutlined style={{ fontSize: 22, color: "white" }} />
              <TwitterOutlined style={{ fontSize: 22, color: "white" }} />
              <YoutubeOutlined style={{ fontSize: 22, color: "white" }} />
              <LinkedinOutlined style={{ fontSize: 22, color: "white" }} />
            </div>
          </Col>

          {/* Explore */}
          <Col xxl={2} xl={4} lg={4} md={6} sm={12}>
            <h6 className="fw-semibold mb-3">Explore</h6>
            <p className="mb-1">Stories</p>
            <p className="mb-1">Videos</p>
            <p className="mb-1">Podcasts</p>
            <p className="mb-1">Events</p>
          </Col>

          {/* Company */}
          <Col xxl={2} xl={4} lg={4} md={6} sm={12}>
            <h6 className="fw-semibold mb-3">Company</h6>
            <p className="mb-1">About Us</p>
            <p className="mb-1">Work With Us</p>
            <p className="mb-1">Contribute</p>
            <p className="mb-1">Contact Us</p>
          </Col>

          {/* Partners */}
          <Col xxl={2} xl={4} lg={4} md={6} sm={12}>
            <h6 className="fw-semibold mb-3">Partners</h6>
            <p className="mb-1">Advertise With Us</p>
            <p className="mb-1">Brand Campaigns</p>
            <p className="mb-1">Opportunities</p>
            <p className="mb-1">Media Kit</p>
          </Col>

          {/* Stay Connected */}
          <Col xxl={3} xl={4} lg={6} md={12} sm={24}>
            <h6 className="fw-semibold mb-3">Stay Connected</h6>
            <p style={{ opacity: 0.8, marginBottom: 10 }}>
              Subscribe for updates, events, and stories.
            </p>

            <Input
              placeholder="Your email address"
              style={{
                borderRadius: 25,
                height: 42,
                background: "#eafdf9",
                color: "#003F32",
                border: "none",
                marginBottom: 10,
              }}
            />

            <Button
              type="primary"
              block
              style={{
                height: 42,
                borderRadius: 25,
                background: "#C8FBD8",
                border: "none",
                color: "#003F32",
                fontWeight: 600,
              }}
            >
              Subscribe
            </Button>
          </Col>

        </Row>

        {/* Footer Bottom */}
        <div
          className="text-center mt-4"
          style={{ fontSize: 12, opacity: 0.7 }}
        >
          &copy; {new Date().getFullYear()} Native Circle LLP. All rights reserved.
        </div>
      
    </footer>
  );
}
