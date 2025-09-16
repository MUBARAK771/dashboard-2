import React, { useState } from "react";
import { FaSearch, FaUserCircle } from "react-icons/fa";
import { FaAlignJustify, FaBell, FaEnvelope } from "react-icons/fa6";
import { CiMenuKebab } from "react-icons/ci";
import { useEffect } from "react";
import { CiUser } from "react-icons/ci";
import { IoMdClose } from "react-icons/io"; // Cancel icon
import { Link } from "react-router";
import { FaStore } from "react-icons/fa6";
import { MdAccessTime } from "react-icons/md";
import { PiSignOutLight } from "react-icons/pi";
import { FaGlobeEurope } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
const Header = ({ OpenSidebarToggle }) => {
  const [Profile, setprofile] = useState(false);

  return (
    <header className="header">
      <div className="header-left">
        <h1>Dashboard</h1>
      </div>

      <div className="sidebar-brand brand">
        G<FaGlobeEurope className="icon" />
        54
      </div>
      <div className="product">
        <span>
          <FaStore className="icon" />
          More Product
        </span>
        <FaCartShopping className="icon cart" />
        <div className="menu-icon">
          <FaAlignJustify onClick={OpenSidebarToggle} className="icon" />
        </div>
      </div>

      <div className="header-right" onClick={() => setprofile((Prev) => !Prev)}>
        <div className="name">
          <h5>
            Sulaimon Babatunde
            <Link>sulaimonbabatunde02@gmail.com</Link>
          </h5>
          <span className="logo">BS</span>
        </div>
        <CiMenuKebab className="icon" title="Profile" />
        {Profile && (
          <div className="profile-wrapper">
            <div
              className="name"
              style={{
                flexDirection: "row-reverse",
                gap: "1rem",
                borderBottom: "1px solid #a8a3a3",
              }}
            >
              <h5>
                Sulaimon Babatunde
                <Link>sulaimonbabatunde02@gmail.com</Link>
              </h5>
              <span className="logo">BS</span>
            </div>
            <div className="others">
              <Link>Profile</Link>
              <Link>Billings</Link>
              <Link>Renewals</Link>
              <Link>Security</Link>
              <Link className="sign">Logout</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
