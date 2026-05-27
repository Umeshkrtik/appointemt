import React, { useEffect, useState } from "react";
import "../Style/Gallery.css";

function Gallery() {

  // =========================================
  // STATES
  // =========================================

  const [gallery, setGallery] = useState([]);

  // =========================================
  // API URL
  // =========================================

  const API_URL = "http://127.0.0.1:5000";

  // =========================================
  // FETCH GALLERY ON LOAD
  // =========================================

  useEffect(() => {

    fetchGallery();

  }, []);

  // =========================================
  // FETCH GALLERY DATA
  // =========================================

  const fetchGallery = async () => {

    try {

      const response = await fetch(
        `${API_URL}/get-gallery`
      );

      const data = await response.json();

      console.log("Gallery Data:", data);

      setGallery(data);

    } catch (error) {

      console.log("Gallery Error:", error);

    }
  };

  // =========================================
  // DELETE GALLERY
  // =========================================

  const deleteGallery = async (id) => {

    const confirmDelete = window.confirm(
      "Are You Sure Want To Delete?"
    );

    if (!confirmDelete) {

      return;

    }

    try {

      const response = await fetch(
        `${API_URL}/delete-gallery/${id}`,
        {
          method: "DELETE"
        }
      );

      const result = await response.json();

      alert(result.message);

      // AUTO REFRESH GALLERY

      fetchGallery();

    } catch (error) {

      console.log(error);

      alert("Delete Failed");

    }
  };

  // =========================================
  // UI
  // =========================================

  return (

    <div className="gallery-container">

      {/* ========================================= */}
      {/* TITLE */}
      {/* ========================================= */}

      <h2 className="gallery-title">

        Heart Care Gallery

      </h2>

      {/* ========================================= */}
      {/* GALLERY GRID */}
      {/* ========================================= */}

      <div className="gallery-grid">

        {
          gallery.length > 0 ? (

            gallery.map((item) => (

              <div
                className="gallery-card"
                key={item.id}
              >

                {/* ========================================= */}
                {/* IMAGE */}
                {/* ========================================= */}

                {
                  item.file_type &&
                  item.file_type.includes("image")

                  ? (

                    <img
                      src={`${API_URL}/uploads/${item.file_name}?t=${Date.now()}`}
                      alt={item.title}
                      className="gallery-image"
                    />

                  ) : (

                    /* ========================================= */
                    /* VIDEO */
                    /* ========================================= */

                    <video
                      controls
                      className="gallery-video"
                    >

                      <source
                        src={`${API_URL}/uploads/${item.file_name}?t=${Date.now()}`}
                        type={item.file_type}
                      />

                    </video>

                  )
                }

                {/* ========================================= */}
                {/* TITLE */}
                {/* ========================================= */}

                <h3>

                  {item.title}

                </h3>

                {/* ========================================= */}
                {/* DELETE BUTTON */}
                {/* ========================================= */}

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteGallery(item.id)
                  }
                >

                  Delete

                </button>

              </div>

            ))

          ) : (

            <h3 className="no-gallery">

              No Gallery Data Found

            </h3>

          )
        }

      </div>

    </div>
  );
}

export default Gallery;