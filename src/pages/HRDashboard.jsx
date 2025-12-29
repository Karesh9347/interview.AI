import React, { useState,useEffect } from "react";

import SideBar from "../components/SideBar";
import menuItems from "../menuConfiguration/menuItems"
import "../styles/theme.css";

const HRDashboard = () => {
  const [activeMenu, setActiveMenu] = useState("Overview");
  const [sidebarWidth, setSidebarWidth] = useState(60);

  const renderContent = () => {
    const activeItem = menuItems.find(item => item.label === activeMenu);
    return activeItem ? activeItem.path : null;
  };
return (
    <div style={{ display: "flex", minHeight: "100vh",minWidth:"100vw" }}>
      <div style={{ width:`${sidebarWidth}px`, padding: "1.5rem" ,transition: "all 0.3s ease",}}>
        <SideBar activeMenu={activeMenu} setActiveMenu={setActiveMenu} sidebarWidth={sidebarWidth} setSidebarWidth={setSidebarWidth}/>
      </div>
      <div style={{flexGrow:1, padding: "1.5rem",transition: "all 0.3s ease", background: "var(--bg)" }}>
        {renderContent()}
      </div>
    </div>
  );
};

export default HRDashboard;
