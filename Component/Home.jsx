import React from "react";
import { FaLock } from "react-icons/fa6";
import { Link } from "react-router";
import {useState} from "react"
const Home = () => {
  const content = [
    {
      icon: <FaLock className="icon" />,
      name: "isasdata.com",
      date: "13/06/2025",
      button: "Active",
    },
    {
      icon: <FaLock className="icon" />,
      name: "isasdata.com",
      date: "13/06/2025",
      button: "Active",
    },
    {
      icon: <FaLock className="icon" />,
      name: "isasdata.com",
      date: "13/06/2025",
      button: "Active",
    },
  ];
  const [checked, showChecked]=useState(false) 
  return (
    <main className="main-container">
      <div className="main-title">
        <p>You have some renewal(s).</p>
        <Link>Go to renewals</Link>
      </div>
      <h1 className="UserName">Hello Babatunde 👋🏾</h1>
      <div className="Grid_Container">
        <span className="Span1">
          <h1 className="head">Search up a domain</h1>
          <div className="Input-wrapper">
            <div className="search-container">
              <input
                type="search"
                name="Search"
                id="search"
                placeholder="Find your perfect domain name"
              />
              <button>Search</button>
            </div>
          </div>
        </span>
        <span className="Span2">
          <div className="tabs">
            <input
              type="radio"
              className="radio"
              id="tab1"
              name="example-tab"
              defaultChecked
            />
            <label htmlFor="tab1" className="tab--label">
              Domains
            </label>
            <div className="tab-content">
              {content.map((items) => (
                <div className="domains">
                  <div className="span">
                    {items.icon}
                    <p>{items.name}</p>
                  </div>
                  <p className="date">{items.date}</p>
                  <button>{items.button}</button>
                </div>
              ))}
            </div>
            <input
              type="radio"
              className="radio"
              id="tab2"
              name="example-tab"
              onchange={checked}
            />
            <label htmlFor="tab2" className="tab--label">
              Hosting
            </label>
            <div className="tab-content">
              {content.map((items) => (
                <div className="domains">
                  <div className="span">
                    {items.icon}
                    <p>{items.name}</p>
                  </div>
                  <p className="date">{items.date}</p>
                  <button>{items.button}</button>
                </div>
              ))}
            </div>
            <input
              type="radio"
              className="radio"
              id="tab3"
              name="example-tab"
              onchange={checked}
            />
            <label htmlFor="tab3" className="tab--label">
              Email
            </label>
            <div className="tab-content">
              {content.map((items) => (
                <div className="domains">
                  <div className="span">
                    {items.icon}
                    <p>{items.name}</p>
                  </div>
                  <p className="date">{items.date}</p>
                  <button>{items.button}</button>
                </div>
              ))}
            </div>
            <input
              type="radio"
              className="radio"
              id="tab4"
              name="example-tab"
              onchange={checked}
            />
            <label htmlFor="tab4" className="tab--label">
              Marketing
            </label>
            <div className="tab-content">
              {content.map((items) => (
                <div className="domains">
                  <div className="span">
                    {items.icon}
                    <p>{items.name}</p>
                  </div>
                  <p className="date">{items.date}</p>
                  <button>{items.button}</button>
                </div>
              ))}
            </div>
          </div>
        </span>
        <span className="Span3">
          <h1 className="title">Wallet</h1>
          <div className="accountBalance">
            <h2>Account Balance</h2>
            <h1 className="money">
              $0.<span>00</span>
            </h1>
            <button>Top Up Balance</button>
          </div>
          <div className="virtual">
            <h2>Virtual Account Details</h2>
            <div className="details">
              <button>Create Virtual Account</button>
              <Link>Add your BVN</Link>
            </div>
          </div>
        </span>
      </div>
    </main>
  );
};

export default Home;
