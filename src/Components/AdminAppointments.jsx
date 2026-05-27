import React, { useEffect, useState } from "react";
import "../Style/AdminAppointments.css";

function AdminAppointments() {

  // =========================================
  // STATES
  // =========================================

  const [appointments, setAppointments] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // =========================================
  // FETCH APPOINTMENTS
  // =========================================

  const fetchAppointments = async () => {

    try {

      setLoading(true);

      setError("");

      // =========================================
      // API REQUEST
      // =========================================

      const response = await fetch(
        "http://127.0.0.1:5000/api/get-appointments"
      );

      // =========================================
      // RESPONSE CHECK
      // =========================================

      if (!response.ok) {

        throw new Error(
          `Server Error : ${response.status}`
        );

      }

      // =========================================
      // JSON RESPONSE
      // =========================================

      const data = await response.json();

      console.log(
        "APPOINTMENTS :",
        data
      );

      // =========================================
      // SUCCESS
      // =========================================

      if (data.status === "success") {

        setAppointments(
          data.data || []
        );

      }

      else {

        setError(
          data.message ||
          "Failed to Load Data"
        );

      }

    }

    catch (error) {

      console.log(
        "FETCH ERROR :",
        error
      );

      setError(
        "Backend Not Connected"
      );

    }

    finally {

      setLoading(false);

    }

  };

  // =========================================
  // PAGE LOAD
  // =========================================

  useEffect(() => {

    fetchAppointments();

  }, []);

  // =========================================
  // UPDATE STATUS
  // =========================================

  const updateStatus = async (
    id,
    status
  ) => {

    try {

      const response = await fetch(
        `http://127.0.0.1:5000/api/update-status/${id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            status: status
          })
        }
      );

      // =========================================
      // RESPONSE CHECK
      // =========================================

      if (!response.ok) {

        throw new Error(
          `Update Failed : ${response.status}`
        );

      }

      const data = await response.json();

      console.log(
        "UPDATE RESPONSE :",
        data
      );

      // =========================================
      // SUCCESS
      // =========================================

      if (data.status === "success") {

        alert(
          `Appointment ${status}`
        );

        // REFRESH APPOINTMENTS

        fetchAppointments();

      }

      else {

        alert(
          data.message
        );

      }

    }

    catch (error) {

      console.log(
        "UPDATE ERROR :",
        error
      );

      alert(
        "Failed To Update Status"
      );

    }

  };

  // =========================================
  // LOADING
  // =========================================

  if (loading) {

    return (

      <div className="appointments-container">

        <h2>
          Loading Appointments...
        </h2>

      </div>

    );

  }

  // =========================================
  // ERROR
  // =========================================

  if (error) {

    return (

      <div className="appointments-container">

        <h2>
          ❌ {error}
        </h2>

      </div>

    );

  }

  // =========================================
  // UI
  // =========================================

  return (

    <div className="appointments-container">

      <h2>
        Admin Appointments
      </h2>

      {
        appointments.length === 0
        ?
        (
          <p>
            No Appointments Found
          </p>
        )
        :
        (
          appointments.map((item) => (

            <div
              key={item.id}
              className="appointment-card"
            >

              <h3>
                {item.name}
              </h3>

              <p>
                <strong>
                  Phone :
                </strong>
                {" "}
                {item.phone}
              </p>

              <p>
                <strong>
                  Doctor :
                </strong>
                {" "}
                {item.doctor}
              </p>

              <p>
                <strong>
                  Date :
                </strong>
                {" "}
                {item.appointment_date}
              </p>

              <p>
                <strong>
                  Problem :
                </strong>
                {" "}
                {item.problem}
              </p>

              <p>
                <strong>
                  Status :
                </strong>
                {" "}
                {item.status}
              </p>

              <div className="btn-group">

                <button
                  className="accept-btn"
                  onClick={() =>
                    updateStatus(
                      item.id,
                      "Accepted"
                    )
                  }
                >
                  Accept
                </button>

                <button
                  className="reject-btn"
                  onClick={() =>
                    updateStatus(
                      item.id,
                      "Rejected"
                    )
                  }
                >
                  Reject
                </button>

              </div>

            </div>

          ))
        )
      }

    </div>

  );

}

export default AdminAppointments;