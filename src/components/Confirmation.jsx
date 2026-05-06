import { useParams } from "react-router-dom";
import "../css/Confirmation.css";

const Confirmation = () => {
  const { id } = useParams();
  const address = localStorage.getItem("deliveryAddress");

  return (
    <div className="confirmation">
      <span className="success-badge">Payment Successful</span>
      <h2>✅ Order Confirmed</h2>
      <p>Your order for Product #{id} has been placed.</p>
      <p>Delivery Address: {address}</p>
    </div>
  );
};

export default Confirmation;
