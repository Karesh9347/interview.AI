import React, { useState, useEffect } from "react";
import SidebarItem from "../widgets/SidebarItem";  
import menuItems from "../menuConfiguration/menuItems";
import { Button, Nav } from "react-bootstrap";
import { List } from "react-bootstrap-icons";

const SideBar = ({ activeMenu, setActiveMenu, sidebarWidth, setSidebarWidth }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setSidebarWidth(sidebarOpen ? 240 : 60);
  }, [sidebarOpen, setSidebarWidth]);

  return (
    <div
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        bottom: 0,
        width: `${sidebarWidth}px`, // ✅ dynamic width
        transition: "width 0.3s ease, background-color 0.3s",
        background: "linear-gradient(170deg, #f19ce3ff 100%, #ffffffff 0%)",
        color: "white",
        overflow: "hidden",
        zIndex: 1020,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center p-3 border-bottom border-light">
        {sidebarOpen && <h5 className="mb-0 fw-bold">HR Panel</h5>}
        <Button
          variant="outline-light"
          size="sm"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{ border: "none" }}
        >
          <List size={20} />
        </Button>
      </div>

      {/* Menu Items */}
      <Nav className="flex-column mt-3">
        {menuItems.map((item) => (
          <SidebarItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            active={activeMenu === item.label}
            onClick={() => setActiveMenu(item.label)}
            open={sidebarOpen}
          />
        ))}
      </Nav>
    </div>
  );
};

export default SideBar;
