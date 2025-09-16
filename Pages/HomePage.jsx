import React from 'react'
import Header from '../Component/Header';
import Sidebar from "../Component/Sidebar";
import Home from "../Component/Home";
import { useState } from "react";

const HomePage = () => {
	  const [openSidebarToggle, setOpenSidebarToggle] = useState(false);

    const OpenSidebarToggle = () => {
      setOpenSidebarToggle(!openSidebarToggle);
    };

  return (
    <div className="grid-container">
      <Header OpenSidebarToggle={OpenSidebarToggle} />
      <Sidebar
        openSidebarToggle={openSidebarToggle}
        OpenSidebarToggle={OpenSidebarToggle}
      />
      <Home />
    </div>
  );
}

export default HomePage