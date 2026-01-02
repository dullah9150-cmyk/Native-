import React from "react";
import { Input, Form, Card } from "antd";

function Home() {
  return (
    <div className="container mt-3" style={{ maxWidth: 800 }}>

      <Card
        style={{
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
           backgroundColor: "rgba(40, 167, 69, 0.2)",
        }}
      >
        <h1>Start Your Campaign</h1>
        <p>Tell about your campaign journey and goals so we can create the perfect partnership</p>

        <Form layout="vertical">

          <Form.Item label="Brand Name">
            <Input placeholder="Enter brand name" />
          </Form.Item>

          <Form.Item label="Contact Person">
            <Input placeholder="Enter contact person" />
          </Form.Item>

          <div className="row">
            <div className="col-md-6">
              <Form.Item label="Contact Address">
                <Input placeholder="Enter contact address" />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label="Email Address">
                <Input type="email" placeholder="Enter email address" />
              </Form.Item>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6">
              <Form.Item label="Phone Number">
                <Input placeholder="Enter phone number" />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label="Website">
                <Input placeholder="Enter website URL" />
              </Form.Item>
            </div>
          </div>

          <Form.Item label="Industry">
            <Input placeholder="Enter industry" />
          </Form.Item>

          <h2 className="mt-4">Campaign Goals</h2>
          <p>Please describe your campaign objective and audience:</p>

          <Form.Item label="Primary Objective">
            <Input placeholder="Enter primary objective" />
          </Form.Item>

          <Form.Item label="Target Audience">
            <Input placeholder="Enter your target audience" />
          </Form.Item>

          <h2 className="mt-4">Campaign Details</h2>
          <p>Please provide budget, timeline, and any extra information:</p>

          
          <div className="row">
            <div className="col-md-6">
              <Form.Item label="Budget Range">
                <Input placeholder="Enter budget range" />
              </Form.Item>
            </div>

            <div className="col-md-6">
              <Form.Item label="Preferred Timeline">
                <Input placeholder="Enter timeline" />
              </Form.Item>
            </div>
          </div>

          <Form.Item label="Additional Information">
            <Input.TextArea rows={4} placeholder="Enter additional information" />
          </Form.Item>

          <h2 className="mt-4">Contact Information</h2>
          <p>Please provide contact details for communication:</p>

          <Form.Item label="Contact Name">
            <Input placeholder="Enter contact name" />
          </Form.Item>

          {/* Contact Email + Phone */}
          <div className="row">
            <div className="col-md-6">
              <Form.Item label="Contact Email">
                <Input placeholder="Enter email" />
              </Form.Item>
            </div>

            <div className="col-md-6">
              <Form.Item label="Contact Phone">
                <Input placeholder="Enter phone number" />
              </Form.Item>
            </div>
          </div>

          <Form.Item label="Additional Information">
            <Input.TextArea rows={4} placeholder="More information" />
          </Form.Item>

          <div className="mt-4">
            <div className="form-check mb-2">
              <input className="form-check-input" type="checkbox" id="termsCheck" />
              <label className="form-check-label" htmlFor="termsCheck">
                I agree to the terms and conditions
              </label>
            </div>

            <p className="text-muted" style={{ fontSize: "13px" }}>
              By submitting this form, you confirm that all information provided is accurate.
            </p>

            <button className="btn btn-success px-4 py-2">
              Start Your Campaign
            </button>
          </div>

        </Form>
      </Card>
    </div>
  );
}

export default Home;
