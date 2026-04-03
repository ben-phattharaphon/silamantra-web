import React from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router";
import { useParams } from "react-router";

function OrderHistory() {
  const navigate = useNavigate();

  return (
    <div>
      <Navbar />
      OrderHistory
    </div>
  );
}

export default OrderHistory;
