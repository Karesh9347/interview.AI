import React from "react";
import { Card, ProgressBar } from "react-bootstrap";

const Reports = () => (
  <Card>
    <Card.Body>
      <Card.Title>Reports & Analytics</Card.Title>
      <Card.Text>View resume scores and top candidate insights.</Card.Text>
      <div className="mt-3">
        <div>Average Resume Score</div>
        <ProgressBar now={78} label={`78%`} />
      </div>
    </Card.Body>
  </Card>
);

export default Reports;
