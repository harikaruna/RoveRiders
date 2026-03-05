import axios from "axios";
const API = import.meta.env.VITE_API_URL;
import toast from "react-hot-toast";
export const BookBike = async (
  bike_id,
  from_date,
  from_time,
  to_date,
  to_time,
  price,
  payment_method,
  payment_type,
  is_completed,
  security_deposit,
) => {
  try {
    const res = await axios.post(
      `${API}/user/bookBike/`,
      {
        bike_id: bike_id,
        start_datetime: from_date + "T" + from_time,
        end_datetime: to_date + "T" + to_time,
        total_amount: price,
        security_deposit: security_deposit,
        payment_method: payment_method,
        payment_type: payment_type,
        is_completed: is_completed,
      },
      {
        withCredentials: true,
      },
    );
    if (typeof onBooked === "function") {
      await onBooked();
    }
    toast.success("Booking Success");
  } catch (err) {
    if (err) {
      toast.error("Something went wrong!");
    }
    console.log(err.response?.data || err);
  }
};
