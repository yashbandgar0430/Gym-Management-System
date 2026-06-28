import React, { useState } from "react";
import API from "../api/axios";
import "./AddMember.css";

function AddMember() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    membershipType: "",
    startDate: "",
    endDate: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/members/add", form);
      alert("Member Registered Successfully ✅");

      setForm({
        name: "",
        email: "",
        phone: "",
        age: "",
        gender: "",
        membershipType: "",
        startDate: "",
        endDate: ""
      });

    } catch (error) {
      console.log(error);
      alert("Error adding member");
    }
  };

 return (
  <div className="addmember-container">
    <form onSubmit={handleSubmit} className="addmember-card">

      <h2>Add New Member</h2>

      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
      <input name="age" placeholder="Age" value={form.age} onChange={handleChange} />

      <select name="gender" value={form.gender} onChange={handleChange}>
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
      </select>

      <select name="membershipType" value={form.membershipType} onChange={handleChange}>
        <option value="">Select Membership</option>
        <option>Monthly</option>
        <option>Quarterly</option>
        <option>Yearly</option>
      </select>

      <input type="date" name="startDate" value={form.startDate} onChange={handleChange} />
      <input type="date" name="endDate" value={form.endDate} onChange={handleChange} />

      <button type="submit">Register Member</button>

    </form>
  </div>
);
 

}

export default AddMember;