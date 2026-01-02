import React from "react";
import { Card } from "antd";
import "bootstrap/dist/css/bootstrap.min.css";
import "antd/dist/reset.css";

export default function Native() {
  return (
    <div className="container py-5">
      <div className="row mb-5">
        <div className="col-md-6">
          <h2 className="fw-bold" style={{ color: "#1a4d25" }}>
            Trusted By <br /> Leading Organizations
          </h2>
        </div>

        <div className="col-md-6">
          <p className="text-muted" style={{ fontSize: "14px", lineHeight: "22px" }}>
            See how our partners have successfully connected with Native Indian
            communities through respectful and effective advertising campaigns.
            Our partners have consistently achieved real results across many
            regions using our platform.
          </p>
        </div>
      </div>

    
      <div className="row g-4">
        <div className="col-md-4">
          <Card
            style={{ background: "#d9f2de", borderRadius: "12px" }}
            bodyStyle={{ padding: "25px" }}
          >
            <h2 className="fw-bold" style={{ color: "#1a4d25" }}>40%</h2>
            <h6 className="fw-semibold">Increase in Qualified Leads</h6>

            <p className="text-muted mt-3" style={{ fontSize: "14px" }}>
              “Advertising with Native Circle helped us reach our audience
              authentically. Loan applications from Native communities increased
              by 350%.”
            </p>

            <p className="fw-semibold mt-2 mb-0">Dr. Roopa Bhatti</p>
            <p className="text-muted" style={{ fontSize: "13px" }}>
              Program Director, Urban NGO
            </p>
          </Card>
        </div>

        
        <div className="col-md-4">
          <Card
            style={{ background: "#fff6d9", borderRadius: "12px" }}
            bodyStyle={{ padding: "25px" }}
          >
            <h2 className="fw-bold" style={{ color: "#b88600" }}>3x</h2>
            <h6 className="fw-semibold">Increase in Program Participation</h6>

            <p className="text-muted mt-3" style={{ fontSize: "14px" }}>
              “The storytelling platform at Native Circle helped us share our
              commitment to traditional farming methods and connect with
              conscious consumers.”
            </p>

            <p className="fw-semibold mt-2 mb-0">Dr. Roopa Bhatti</p>
            <p className="text-muted" style={{ fontSize: "13px" }}>
              Program Director, Urban NGO
            </p>
          </Card>
        </div>


        <div className="col-md-4">
          <Card
            style={{ background: "#eee6ff", borderRadius: "12px" }}
            bodyStyle={{ padding: "25px" }}
          >
            <h2 className="fw-bold" style={{ color: "#6a4fb3" }}>35%</h2>
            <h6 className="fw-semibold">Increase in Conversion Rate</h6>

            <p className="text-muted mt-3" style={{ fontSize: "14px" }}>
              “Advertising with Native Circle helped us reach our audience
              authentically. Loan applications from Native communities increased
              by 350%.”
            </p>

            <p className="fw-semibold mt-2 mb-0">Dr. Roopa Bhatti</p>
            <p className="text-muted" style={{ fontSize: "13px" }}>
              Program Director, Urban NGO
            </p>
          </Card>
        </div>

      </div>
    </div>
  );
}
