import React, { useMemo } from "react";
import { Row, Col, Button, ProgressBar, Table, ListGroup, Badge } from "react-bootstrap";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

// Helper to generate last N days labels
const getLastNDates = (n) => {
  const dates = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    dates.push(d.toISOString().slice(0, 10));
  }
  return dates;
};

const Overview = () => {
  // Chart data for recent 30 days
  const labels = useMemo(() => getLastNDates(30), []);
  const chartData = useMemo(() => {
    const participated = labels.map(() => Math.floor(Math.random() * 40) + 20); // 20-59
    const selected = participated.map((p) => Math.max(0, Math.floor(p * (Math.random() * 0.4 + 0.1)))); // 10%-50% of participated

    return {
      labels,
      datasets: [
        {
          label: "Participated",
          data: participated,
          borderColor: "rgba(75,192,192,1)",
          backgroundColor: "rgba(75,192,192,0.2)",
          tension: 0.3,
        },
        {
          label: "Selected",
          data: selected,
          borderColor: "rgba(54,162,235,1)",
          backgroundColor: "rgba(54,162,235,0.2)",
          tension: 0.3,
        },
      ],
    };
  }, [labels]);

  const chartOptions = useMemo(
    () => ({
      responsive: true,
      plugins: {
        legend: { position: "top" },
        title: { display: true, text: "Last 30 Days — Participated vs Selected" },
      },
      scales: {
        x: { display: true },
        y: { display: true, beginAtZero: true },
      },
    }),
    []
  );

  // Dummy top 10 applicants
  const topApplicants = useMemo(() => {
    const names = [
      "Alice Johnson",
      "Michael Lee",
      "Priya Singh",
      "Daniel Kim",
      "Sara Ahmed",
      "Liam O'Connor",
      "Chen Wei",
      "Fatima Khan",
      "Carlos Mendez",
      "Yuki Tanaka",
    ];
    return names.map((name, idx) => {
      const score = 70 + Math.floor(Math.random() * 31); // 70-100
      return {
        name,
        score,
        rank: idx + 1,
      };
    });
  }, []);

  const badgeForScore = (score) => {
    if (score >= 90) return { label: "Gold", style: { backgroundColor: "#D4AF37", color: "#000" } };
    if (score >= 80) return { label: "Silver", style: { backgroundColor: "#C0C0C0", color: "#000" } };
    return { label: "Bronze", style: { backgroundColor: "#CD7F32", color: "#fff" } };
  };

  return (
    <div>
      <div className="d-flex gap-3 flex-wrap">
        <div style={{ flex: "1 1 60%", minWidth: 320 }}>
          <div  style={{ height: '50vh', display: 'flex', flexDirection: 'column' }}>
            <div className="fw-semibold mb-2">Participation Overview (Last 30 days)</div>
            <div style={{ flex: 1 }}>
              <div style={{ height: '100%', width: '100%' }}>
                <Line data={chartData} options={{...chartOptions, maintainAspectRatio: false}} />
              </div>
            </div>
          </div>

          <div className="">
            <div className="fw-semibold mb-2">Recent Placement Drives</div>
            <Table hover responsive className="mt-2 mb-0">
              <thead>
                <tr>
                  <th>Drive</th>
                  <th>Date</th>
                  <th>Applicants</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Drive A</td>
                  <td>2025-10-01</td>
                  <td>120</td>
                  <td>
                    <Badge bg="success">Open</Badge>
                  </td>
                </tr>
                <tr>
                  <td>Drive B</td>
                  <td>2025-09-20</td>
                  <td>80</td>
                  <td>
                    <Badge bg="warning" text="dark">
                      Review
                    </Badge>
                  </td>
                </tr>
                <tr>
                  <td>Drive C</td>
                  <td>2025-08-10</td>
                  <td>45</td>
                  <td>
                    <Badge bg="secondary">Closed</Badge>
                  </td>
                </tr>
              </tbody>
            </Table>
          </div>
        </div>

        <div style={{ flex: "1 1 35%", minWidth: 280 }}>
          {/* <div className="mb-3">
            <div className="fw-semibold mb-2">Quick Actions</div>
            <div className="d-grid gap-2">
              <Button variant="primary">Create New Drive</Button>
              <Button variant="outline-primary">Export Report</Button>
            </div>
          </div> */}
            <div className="fw-semibold mb-2">Top Applicants (Last 30 days)</div>
          <div className="p-1" style={{ height: '79.5vh', overflowY: 'auto' }}>
            <ListGroup variant="flush" >
              {topApplicants.map((a) => {
                const badge = badgeForScore(a.score);
                return (
                  <ListGroup.Item key={a.name} className="d-flex justify-content-between align-items-center">
                    <div>
                      <div className="fw-semibold">{a.rank}. {a.name}</div>
                      <div className="text-muted" style={{ fontSize: "0.85rem" }}>Resume score: {a.score}</div>
                    </div>
                    <div className="text-end">
                      <Badge style={{ padding: "0.45rem 0.6rem", ...badge.style }}>{badge.label}</Badge>
                    </div>
                  </ListGroup.Item>
                );
              })}
            </ListGroup>

           
          </div>
           <div className="mt-3 d-flex justify-content-between align-items-center">
              <small className="text-muted">Showing top 10 candidates</small>
              <Button variant="outline-primary" size="sm">View All Applicants</Button>
            </div>
        </div>
      </div>

    </div>
  );
};

export default Overview;
