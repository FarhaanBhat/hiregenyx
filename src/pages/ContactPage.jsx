// import React, { useState, useEffect } from "react";
// import { Mail, Phone, MapPin, CheckCircle } from "lucide-react";

// const ContactPage = () => {

//   const scrollToAppointment = () => {
//     const section = document.getElementById("appointment");
//     if (section) section.scrollIntoView({ behavior: "smooth" });
//   };

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     countryCode: "+91",
//     phone: "",
//     message: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const validate = () => {
//     let newErrors = {};

//     if (!formData.name.trim()) {
//       newErrors.name = "Name is required";
//     }

//     if (!formData.email.trim()) {
//       newErrors.email = "Email is required";
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = "Enter valid email";
//     }

//     if (!formData.phone.trim()) {
//       newErrors.phone = "Phone number required";
//     } else if (!/^[0-9]{7,12}$/.test(formData.phone)) {
//       newErrors.phone = "Enter valid phone number";
//     }

//     if (!formData.message.trim()) {
//       newErrors.message = "Message cannot be empty";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validate()) return;

//     setLoading(true);

//     try {
//       const response = await fetch("http://127.0.0.1:8000/api/contact", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json"
//         },
//         body: JSON.stringify({
//           name: formData.name,
//           email: formData.email,
//           phone: formData.phone,
//           message: formData.message
//         })
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Failed to submit");
//       }

//       setIsSubmitted(true);

//       setFormData({
//         name: "",
//         email: "",
//         countryCode: "+91",
//         phone: "",
//         message: "",
//       });

//     } catch (error) {
//       alert(error.message);
//     }

//     setLoading(false);
//   };

//   useEffect(() => {
//     if (isSubmitted) {
//       const timer = setTimeout(() => setIsSubmitted(false), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [isSubmitted]);

//   return (
//     <>

// {/* ✅ SUCCESS POPUP */}
// {isSubmitted && (
//   <div className="fixed top-6 right-6 z-50 bg-green-500 text-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 animate-slideIn">
//     <CheckCircle size={22} />
//     <span className="font-medium">Message sent successfully!</span>
//   </div>
// )}

// {/* HERO */}
// <section className="py-28 bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white text-center">

// <h1 className="text-5xl font-bold">
// Contact <span className="text-red-500">HireGenyx</span>
// </h1>

// <p className="mt-6 text-gray-300 max-w-xl mx-auto">
// Have questions about our services or want to start a project?
// Our team will respond within 24 hours.
// </p>

// <button
// onClick={scrollToAppointment}
// className="mt-10 px-8 py-4 bg-red-500 hover:bg-red-600 rounded-lg"
// >
// Book Consultation
// </button>

// </section>


// {/* CONTACT SECTION */}
// <section className="py-20 bg-gray-100">

// <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">


// {/* ADDRESS */}
// <div>
// <h2 className="text-3xl text-black font-bold mb-10">
// Mailing Address
// </h2>

// <div className="space-y-6">

// <div className="bg-red-500 text-white p-6 rounded-2xl shadow-md">
// <h3 className="flex items-center gap-2"><MapPin size={18}/> Postal Address</h3>
// <p>Wilmington, USA</p>
// <p>Srinagar, India</p>
// </div>

// <div className="bg-red-500 text-white p-6 rounded-2xl shadow-md">
// <h3 className="flex items-center gap-2"><Phone size={18}/> Phone</h3>
// <p>+1 302-231-1622</p>
// <p>+91 7780984005</p>
// </div>

// <div className="bg-red-500 text-white p-6 rounded-2xl shadow-md">
// <h3 className="flex items-center gap-2"><Mail size={18}/> Email</h3>
// <p>info@hiregenyx.com</p>
// </div>

// </div>
// </div>


// {/* FORM */}
// <div id="appointment">

// <h2 className="text-3xl text-black font-bold mb-10">Book Appointment</h2>

// <div className="bg-white p-10 rounded-3xl shadow-xl">

// <form onSubmit={handleSubmit} className="space-y-6">

// <div className=" text-black grid md:grid-cols-2 gap-6">
// <input name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} className="border p-3 rounded-lg w-full"/>
// <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="border p-3 rounded-lg w-full"/>
// </div>

// <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} className=" text-black border p-3 rounded-lg w-full"/>

// <textarea name="message" placeholder="Message" rows="6" value={formData.message} onChange={handleChange} className=" text-black border p-3 rounded-lg w-full"/>

// <button className="bg-red-500 text-black px-8 py-3 rounded-lg w-full">
// {loading ? "Sending..." : "Submit"}
// </button>

// </form>

// </div>
// </div>

// </div>

// </section>

// </>
//   );
// };

// export default ContactPage;


import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, CheckCircle } from "lucide-react";

const ContactPage = () => {

  const scrollToAppointment = () => {
    const section = document.getElementById("appointment");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {

    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number required";
    } else if (!/^[0-9]{7,12}$/.test(formData.phone)) {
      newErrors.phone = "Enter valid phone number";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message cannot be empty";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    try {

      const response = await fetch("http://127.0.0.1:8000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit");
      }

      setIsSubmitted(true);

      setFormData({
        name: "",
        email: "",
        countryCode: "+91",
        phone: "",
        message: "",
      });

    } catch (error) {
      alert(error.message);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => setIsSubmitted(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isSubmitted]);

  return (
    <>

{/* ✅ SUCCESS POPUP */}
{isSubmitted && (
  <div className="fixed top-5 right-5 z-50 bg-green-500 text-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3">
    <CheckCircle size={22} />
    <span className="font-medium">Message sent successfully!</span>
  </div>
)}

{/* HERO */}
<section className="py-28 bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white text-center">

<h1 className="text-5xl font-bold">
Contact <span className="text-red-500">HireGenyx</span>
</h1>

<p className="mt-6 text-gray-300 max-w-xl mx-auto">
Have questions about our services or want to start a project?
Our team will respond within 24 hours.
</p>

<button
onClick={scrollToAppointment}
className="mt-10 px-8 py-4 bg-red-500 hover:bg-red-600 rounded-lg"
>
Book Consultation
</button>

</section>

{/* CONTACT SECTION */}
<section className="py-20 bg-gray-100">

<div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">

{/* ADDRESS CARDS */}
<div>

<h2 className="text-3xl text-black font-bold mb-10">
Mailing Address
</h2>

<div className="space-y-6">

<div className="bg-red-500 text-white p-6 rounded-2xl shadow-md">
<h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
<MapPin size={18}/> Postal Address
</h3>
<p className="text-sm">
Head Office: Wilmington, DE 19801 – USA
</p>
<p className="text-sm mt-2">
Branch Office: Srinagar, J&K 190021 – India
</p>
</div>

<div className="bg-red-500 text-white p-6 rounded-2xl shadow-md">
<h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
<Phone size={18}/> Business Phone
</h3>
<p className="text-sm">+1 302-231-1622 USA</p>
<p className="text-sm mt-2">+91 7780984005 India</p>
</div>

<div className="bg-red-500 text-white p-6 rounded-2xl shadow-md">
<h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
<Mail size={18}/> Email Address
</h3>
<p className="text-sm">info@hiregenyx.com</p>
</div>

</div>

</div>

{/* FORM */}
<div id="appointment">

<h2 className="text-3xl text-black font-bold mb-10">
Book An Appointment
</h2>

<div className="bg-white p-10 text-black rounded-3xl shadow-xl">

<form onSubmit={handleSubmit} className="space-y-6">

<div className="grid md:grid-cols-2 gap-6">

<div>
<input
type="text"
name="name"
placeholder="Your Name"
value={formData.name}
onChange={handleChange}
className="border border-gray-300 rounded-lg px-4 py-3 w-full focus:border-red-500 outline-none"
/>
{errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
</div>

<div>
<input
type="email"
name="email"
placeholder="Email"
value={formData.email}
onChange={handleChange}
className="border border-gray-300 rounded-lg px-4 py-3 w-full focus:border-red-500 outline-none"
/>
{errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
</div>

</div>

<div>
<input
type="tel"
name="phone"
placeholder="Phone Number"
value={formData.phone}
onChange={handleChange}
className="border border-gray-300 rounded-lg px-4 py-3 w-full focus:border-red-500 outline-none"
/>
{errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
</div>

<div>
<textarea
rows="6"
name="message"
placeholder="Write here message"
value={formData.message}
onChange={handleChange}
className="border border-gray-300 rounded-lg px-4 py-3 w-full focus:border-red-500 outline-none"
/>
{errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
</div>

<div className="flex gap-3 text-sm text-gray-700">
<input type="checkbox" required />
<p>
By providing your phone number, you agree to receive calls
or texts from HireGenyx.
<a href="/privacy-policy" className="text-blue-600 ml-1 underline">Privacy Policy</a> |
<a href="/terms-conditions" className="text-blue-600 ml-1 underline">Terms & Conditions</a>
</p>
</div>

<button
type="submit"
disabled={loading}
className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg w-full"
>
{loading ? "Sending..." : "Submit"}
</button>

</form>

</div>

</div>

</div>

</section>

<section>
<iframe
title="map"
src="https://www.google.com/maps?q=Srinagar,Jammu%20and%20Kashmir&output=embed"
width="100%"
height="450"
style={{ border: 0 }}
loading="lazy"
/>
</section>

</>
  );
};

export default ContactPage;