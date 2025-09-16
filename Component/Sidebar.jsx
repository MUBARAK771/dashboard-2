import { useState } from "react";
import { Link } from "react-router";
import { FaGlobeEurope, FaAngleRight, FaStore } from "react-icons/fa";
import { CiGrid31 } from "react-icons/ci";
import { VscGlobe } from "react-icons/vsc";
import { MdOutlineWebStories, MdOutlineEmail } from "react-icons/md";
import { LuStretchHorizontal } from "react-icons/lu";
import { GoMegaphone } from "react-icons/go";
import { TbMoneybag } from "react-icons/tb";
import { FaRegUser } from "react-icons/fa6";
import { FiShoppingBag } from "react-icons/fi";
import { BiSupport } from "react-icons/bi";

const Sidebar = ({ openSidebarToggle }) => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleDropdown = (key) => {
    setActiveDropdown((prev) => (prev === key ? null : key));
  };

  const renderDropdown = (key, items) => (
    <div className={`dropdown-wrapper ${activeDropdown === key ? "open" : ""}`}>
      {items.map((item, index) => (
        <Link key={index} to={item.to}>
          {item.label}
        </Link>
      ))}
    </div>
  );

  return (
    <aside
      id="sidebar"
      className={openSidebarToggle ? "sidebar-responsive" : ""}
    >
      <div className="sidebar-title">
        <div className="sidebar-brand">
          G<FaGlobeEurope className="icon" />
          54
        </div>
      </div>
      <ul className="sidebar-list">
        <li className="sidebar-list-item active">
          <a href="">
            <CiGrid31 className="icon" /> Dashboard
          </a>
        </li>

        {/* DOMAIN */}
        <li
          className="sidebar-list-item"
          onClick={() => toggleDropdown("domain")}
        >
          <a href="">
            <VscGlobe className="icon" /> Domain
          </a>
          <FaAngleRight
            className={`icon ${activeDropdown === "domain" ? "rotate" : ""}`}
          />
        </li>
        {renderDropdown("domain", [
          { to: "/", label: "Buy New Domain" },
          { to: "/", label: "Transfer Domain" },
          { to: "*", label: "My Domain" },
        ])}

        {/* WEBSITE */}
        <li
          className="sidebar-list-item"
          onClick={() => toggleDropdown("website")}
        >
          <a href="">
            <MdOutlineWebStories className="icon" /> Website
          </a>
          <FaAngleRight
            className={`icon ${activeDropdown === "website" ? "rotate" : ""}`}
          />
        </li>
        {renderDropdown("website", [
          { to: "/", label: "Create New Website(Pagechap)" },
        ])}

        {/* HOSTING */}
        <li
          className="sidebar-list-item"
          onClick={() => toggleDropdown("hosting")}
        >
          <a href="">
            <LuStretchHorizontal className="icon" /> Hosting
          </a>
          <FaAngleRight
            className={`icon ${activeDropdown === "hosting" ? "rotate" : ""}`}
          />
        </li>
        {renderDropdown("hosting", [
          { to: "/", label: "Shared Hosting" },
          { to: "/", label: "Cloud Hosting" },
        ])}

        {/* MARKETING */}
        <li
          className="sidebar-list-item"
          onClick={() => toggleDropdown("marketing")}
        >
          <a href="">
            <GoMegaphone className="icon" /> Marketing
          </a>
          <FaAngleRight
            className={`icon ${activeDropdown === "marketing" ? "rotate" : ""}`}
          />
        </li>
        {renderDropdown("marketing", [
          { to: "/", label: "Send Bulk SMS" },
          { to: "/", label: "Teacher" },
          { to: "*", label: "Student" },
        ])}

        {/* EMAIL */}
        <li
          className="sidebar-list-item"
          onClick={() => toggleDropdown("email")}
        >
          <a href="">
            <MdOutlineEmail className="icon" /> Email
          </a>
          <FaAngleRight
            className={`icon ${activeDropdown === "email" ? "rotate" : ""}`}
          />
        </li>
        {renderDropdown("email", [
          { to: "/", label: "Buy a product" },
          { to: "/", label: "My Emails" },
        ])}

        {/* MORE PRODUCTS */}
        <li
          className="sidebar-list-item"
          onClick={() => toggleDropdown("products")}
        >
          <a href="">
            <FaStore className="icon" /> More Products
          </a>
          <FaAngleRight
            className={`icon ${activeDropdown === "products" ? "rotate" : ""}`}
          />
        </li>
        {renderDropdown("products", [
          { to: "/", label: "Emails" },
          { to: "/", label: "Security" },
          { to: "*", label: "Website" },
          { to: "*", label: "My Product" },
        ])}

        {/* BILLING */}
        <li
          className="sidebar-list-item"
          onClick={() => toggleDropdown("billing")}
        >
          <a href="">
            <TbMoneybag className="icon" /> Billing
          </a>
          <FaAngleRight
            className={`icon ${activeDropdown === "billing" ? "rotate" : ""}`}
          />
        </li>
        {renderDropdown("billing", [
          { to: "/", label: "Unpaid Invocies" },
          { to: "/", label: "Paid Invoices" },
          { to: "*", label: "Payments Card " },
        ])}

        {/* MAKE MONEY */}
        <li
          className="sidebar-list-item"
          onClick={() => toggleDropdown("money")}
        >
          <a href="">
            <FiShoppingBag className="icon" /> Make Money
          </a>
          <FaAngleRight
            className={`icon ${activeDropdown === "money" ? "rotate" : ""}`}
          />
        </li>
        {renderDropdown("money", [
          { to: "/", label: "Affiliates" },
          { to: "/", label: "Hosting Reseller" },
          { to: "*", label: "Domain Reseller" },
        ])}

        {/* SUPPORT */}
        <li
          className="sidebar-list-item"
          onClick={() => toggleDropdown("Support")}
        >
          <a href="">
            <BiSupport className="icon" /> Support
          </a>
          <FaAngleRight
            className={`icon ${activeDropdown === "Support" ? "rotate" : ""}`}
          />
        </li>
        {renderDropdown("Support", [
          { to: "/", label: "Affiliates" },
          { to: "/", label: "Hosting Reseller" },
          { to: "*", label: "Domain Reseller" },
        ])}

        {/* ACCOUNT */}
        <li
          className="sidebar-list-item"
          onClick={() => toggleDropdown("Account")}
        >
          <a href="">
            <FaRegUser className="icon" /> Account
          </a>
          <FaAngleRight
            className={`icon ${activeDropdown === "Account" ? "rotate" : ""}`}
          />
        </li>
        {renderDropdown("Account", [
          { to: "/", label: "Affiliates" },
          { to: "/", label: "Hosting Reseller" },
          { to: "*", label: "Domain Reseller" },
        ])}
      </ul>
    </aside>
  );
};

export default Sidebar;
