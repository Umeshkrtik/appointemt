import React, { useState } from "react";

function AdminGalleryUpload() {

  // =========================================
  // STATES
  // =========================================

  const [title, setTitle] = useState("");

  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);

  // =========================================
  // HANDLE UPLOAD
  // =========================================

  const handleUpload = async (e) => {

    e.preventDefault();

    if (!file) {
      alert("Please Select File");
      return;
    }

    setLoading(true);

    const formData = new FormData();

    formData.append("title", title);

    formData.append("file", file);

    try {

      const response = await fetch(
        "http://127.0.0.1:5000/upload-gallery",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();

      alert(data.message);

      setTitle("");

      setFile(null);

    } catch (error) {

      console.log(error);

      alert("Upload Failed");

    } finally {

      setLoading(false);
    }
  };

  // =========================================
  // JSX
  // =========================================

  return (

    <div className="admin-upload-container">

      <h2>Upload Gallery</h2>

      <form onSubmit={handleUpload}>

      <input
  type="text"
  placeholder="Enter Title"
  value={title}
  onChange={(e) => setTitle(e.target.value)}
/>

        <input
          type="file"
          accept="image/*,video/*"
          onChange={(e) =>
            setFile(e.target.files[0])
          }
          required
        />

        <button type="submit">

          {
            loading
              ? "Uploading..."
              : "Upload"
          }

        </button>

      </form>

    </div>
  );
}

export default AdminGalleryUpload;