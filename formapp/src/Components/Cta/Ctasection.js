import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { ArrowRightOutlined } from "@ant-design/icons";
import "bootstrap/dist/css/bootstrap.min.css";

export default function CTASection() {
  return (
    <section
      style={{
        background: "#D8F7C8",
        padding: "60px 0",
      }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col xl={10} lg={11} md={12}>
            <div
              style={{
                background: "#002B24",
                borderRadius: 22,
                padding: "40px 50px",
              }}
            >
              <Row className="align-items-center g-4">
                <Col md={6}>
                  <h2
                    style={{
                      color: "white",
                      fontWeight: 700,
                      lineHeight: 1.3,
                      marginBottom: 0,
                    }}
                  >
                    The Earth’s Echo:
                    <br />
                    Stories Of Land And Legacy.
                  </h2>
                </Col>

                
                <Col md={6}>
                  <p
                    style={{
                      color: "#CFE8E1",
                      fontSize: 14,
                      lineHeight: 1.7,
                    }}
                  >
                    Deep in the dense tropical forests of Meghalaya, the Khasi
                    and Jaintia peoples have cultivated an extraordinary form of
                    natural architecture. For centuries, they have guided the
                    aerial roots of the Ficus elastica tree across rivers and
                    streams.
                  </p>

                  <Button
                    style={{
                      marginTop: 15,
                      borderRadius: 25,
                      background: "#C8FBD8",
                      border: "none",
                      color: "#003F32",
                      fontWeight: 600,
                      padding: "6px 22px",
                    }}
                  >
                    Support Us <ArrowRightOutlined />
                  </Button>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
