import React from "react";
import { Table } from "react-bootstrap";

const Students = () => (
  <div>
    <h4>Student Applications</h4>
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Applied For</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Jane Doe</td>
          <td>Drive A</td>
          <td>Shortlisted</td>
        </tr>
        <tr>
          <td>2</td>
          <td>John Smith</td>
          <td>Drive B</td>
          <td>Under Review</td>
        </tr>
      </tbody>
    </Table>
  </div>
);

export default Students;
