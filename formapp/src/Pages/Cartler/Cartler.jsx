import React from "react";
import { Card } from "antd";
import "bootstrap/dist/css/bootstrap.min.css";

function Cartler() {
  const data = [
    {
      title: "Targeted Reach",
      desc: "Use advanced audience segmentation to reach specific tribes, regions, and demographics.",
      icon: "🎯",
      bg: "#E8F6EF",
    },
    {
      title: "Engaged Native Community",
      desc: "Connect with 500K+ active Native Indian users who engage daily with our platform.",
      icon: "👥",
      bg: "#FFF7E6",
    },
    {
      title: "Premium Placement",
      desc: "Access exclusive ad slots across our platform and newsletters.",
      icon: "💲",
      bg: "#E8F6EF",
    },
    {
      title: "Proven Results",
      desc: "Advertising partners see an average 300% increase in brand awareness.",
      icon: "📈",
      bg: "#FFF7E6",
    },
    {
      title: "Cultural Authenticity",
      desc: "Ensure your campaigns honor Native traditions, heritage, and values.",
      icon: "🪶",
      bg: "#E8F6EF",
    },
    {
      title: "Dedicated Support",
      desc: "Receive personalized account management from start to finish.",
      icon: "🎧",
      bg: "#FFF7E6",
    },
  ];

  return (
    <div className="container py-5">
      {/* Heading */}
      <h2
        className="text-center fw-bold"
        style={{ color: "#2E6143", fontSize: "35px" }}
      >
        Why Advertise With Native Circle?
      </h2>

      <p className="text-center mt-2 mb-5" style={{ color: "#4B4B4B" }}>
        We provide unmatched access to Native Indian communities with cultural
        sensitivity, proven results, and dedicated support for your advertising campaigns.
      </p>

      {/* Cards Grid */}
      <div className="row g-4">
        {data.map((item, index) => (
          <div className="col-md-4" key={index}>
            <Card
              bordered={false}
              style={{
                backgroundColor: item.bg,
                borderRadius: "20px",
                minHeight: "200px",
                padding: "20px",
              }}
            >
              <div className="fs-1 mb-3">{item.icon}</div>
              <h5 style={{ color: "#2E6143", fontWeight: "700" }}>
                {item.title}
              </h5>
              <p className="mt-2">{item.desc}</p>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cartler;
