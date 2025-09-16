import React from "react";

const RecentProduct = () => {
  const Data = [
    {
      No: "#95954",
      span: "Ma",
      time: "01/12/2025",
      customer: "Mary Aids",
      Amount: "4,678 USD",
      status: "paid",
    },
    {
      No: "#95954",
      span: "Ma",
      time: "01/12/2025",
      customer: "Mary Aids",
      Amount: "4,678 USD",
      status: "paid",
    },
    {
      No: "#95954",
      span: "Ma",
      time: "01/12/2025",
      customer: "Mary Aids",
      Amount: "4,678 USD",
      status: "paid",
    },
    {
      No: "#95954",
      span: "Ma",
      time: "01/12/2025",
      customer: "Mary Aids",
      Amount: "4,678 USD",
      status: "paid",
    },
    {
      No: "#95954",
      span: "Ma",
      time: "01/12/2025",
      customer: "Mary Aids",
      Amount: "4,678 USD",
      status: "paid",
    },
  ];
  return (
    <div className="Recent">
      <div className="Table">
		<h3>Recent Order</h3>
        <div className="Tablehead">
          <p>No.</p>
          <p>Customer</p>
          <p>Date</p>
          <p>Amount</p>
          <p>Status</p>
        </div>
        {Data.map((items, index) => (
          <table key={index} className="result">
            <td>{items.No}</td>
            <td className="users">
              <span>{items.span}</span>
              {items.customer}
            </td>
            <td>{items.Amount}</td>
            <td>{items.time}</td>
            <td>{items.status}</td>
          </table>
        ))}
      </div>
    </div>
  );
};

export default RecentProduct;
