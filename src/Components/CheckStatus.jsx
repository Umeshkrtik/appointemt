import React, { useState } from "react";
import "../Style/checkstatus.css";

function CheckStatus() {

  const [phone, setPhone] = useState("");

  const [appointments, setAppointments] = useState([]);

  // =========================================
  // CHECK STATUS
  // =========================================

  const checkStatus = async () => {

    try {

      const response = await fetch(
        `http://127.0.0.1:5000/api/check-status/${phone}`
      );

      const data = await response.json();

      console.log(data);

      if (data.status === "success") {

        setAppointments(data.data);

      }

      else {

        alert(data.message);

      }

    }

    catch (error) {

      console.log(error);

      alert("Backend Error");

    }

  };

  return (

    <div>

      <h2>
        Check Appointment Status
      </h2>

      <input
        type="text"
        placeholder="Enter Mobile Number"
        value={phone}
        onChange={(e) =>
          setPhone(e.target.value)
        }
      />

      <button onClick={checkStatus}>
        Check Status
      </button>

      <hr />

      {
        appointments.map((item) => (

          <div key={item.id}>

            <h3>
              {item.name}
            </h3>

            <p>
              Phone : {item.phone}
            </p>

            <p>
              Doctor : {item.doctor}
            </p>

            <p>
              Date : {item.appointment_date}
            </p>

            <p>
              Status : {item.status}
            </p>

          </div>

        ))
      }

    </div>

  );

}

export default CheckStatus;