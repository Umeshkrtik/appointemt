// Base URL (backend location)
const BASE_URL = "http://localhost/backend/api";

// ===============================
// 📅 Appointment API
// ===============================
export const createAppointment = async (formData) => {
  try {
    const res = await fetch(`${BASE_URL}/appointment.php`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    return await res.json();
  } catch (error) {
    console.error("Appointment API Error:", error);
    return { message: "Server Error" };
  }
};

// ===============================
// 📞 Contact API
// ===============================
export const sendContact = async (formData) => {
  try {
    const res = await fetch(`${BASE_URL}/contact.php`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    return await res.json();
  } catch (error) {
    console.error("Contact API Error:", error);
    return { message: "Server Error" };
  }
};

// ===============================
// 📰 Blog API
// ===============================
export const getBlogs = async () => {
  try {
    const res = await fetch(`${BASE_URL}/blog.php`);
    return await res.json();
  } catch (error) {
    console.error("Blog Fetch Error:", error);
    return [];
  }
};

// ===============================
// ➕ Add Blog (Admin)
// ===============================
export const createBlog = async (blogData) => {
  try {
    const res = await fetch(`${BASE_URL}/blog.php`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(blogData),
    });

    return await res.json();
  } catch (error) {
    console.error("Blog Create Error:", error);
    return { message: "Server Error" };
  }
};

// Default export (optional)
export default BASE_URL;