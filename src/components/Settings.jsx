import React from "react";
import { Card, Form, Button } from "react-bootstrap";

const Settings = () => (
  <Card>
    <Card.Body>
      <Card.Title>Settings</Card.Title>
      <Form>
        <Form.Group className="mb-3" controlId="formPlacementDeadline">
          <Form.Label>Default Placement Deadline (days)</Form.Label>
          <Form.Control type="number" defaultValue={30} />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formAiSensitivity">
          <Form.Label>AI Scoring Sensitivity</Form.Label>
          <Form.Range />
        </Form.Group>
        <Button variant="primary">Save</Button>
      </Form>
    </Card.Body>
  </Card>
);

export default Settings;
