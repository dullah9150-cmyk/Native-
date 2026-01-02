import React, { useState } from "react";
import { Button } from "antd";
import { SearchOutlined, ArrowRightOutlined, MenuOutlined, CloseOutlined } from "@ant-design/icons";
import { Navbar, Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "antd/dist/reset.css";
import "./Navbar.css";

function MyNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <Navbar expand="lg" bg="white" className="w-100 px-0 mx-0 shadow-sm">
      <div className="d-flex w-100 justify-content-between align-items-center px-3 py-2">
        <Navbar.Brand as={Link} to="/" className="m-0 p-0">
          <h3 className="m-0" style={{ color: "#0A9D96" }}>Native Circle</h3>
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="main-navbar"
          onClick={() => setOpen(!open)}
          className="border-0 shadow-none"
          children={
            open ? <CloseOutlined style={{ fontSize: 22 }} /> : <MenuOutlined style={{ fontSize: 22 }} />
          }
        />
      </div>

      <Navbar.Collapse in={open} id="main-navbar">
        <Nav className="ms-auto align-items-lg-center gap-lg-3 mt-3 mt-lg-0 px-3">
          <Nav.Link as={Link} to="/explore" className="text-black">Stories</Nav.Link>
          <Nav.Link as={Link} to="/native" className="text-black">Videos</Nav.Link>
          <Nav.Link as={Link} to="/campaigns" className="text-black">Podcasts</Nav.Link>
          <Nav.Link as={Link} to="/explore" className="text-black">Events</Nav.Link>
          <Nav.Link as={Link} to="/api" className="text-black">Advertise with us</Nav.Link>
          <Nav.Link as={Link} to="/campaigns" className="text-black">Brand Campaigns</Nav.Link>
          <Link to="/api"><Button type="text" icon={<SearchOutlined />} /></Link>
          <Button as={Link} to="/login" type="default">Log In</Button>

          <Button
            as={Link}
            to="/subscribe"
            style={{ backgroundColor: "#2E6143", borderColor: "#2E6143", color: "#fff" }}
            icon={<ArrowRightOutlined />}
          >
            Subscribe
          </Button>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
}

export default MyNavbar;
