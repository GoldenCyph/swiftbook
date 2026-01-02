import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc, getDocs, deleteDoc, doc, Timestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useState } from "react";


export default function Dashboard() {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
const [serviceName, setServiceName] = useState("");
const [price, setPrice] = useState("");
const [bookings, setBookings] = useState([]);
const [customerName, setCustomerName] = useState("");
const [selectedService, setSelectedService] = useState("");

const fetchServices = async () => {
  const snapshot = await getDocs(collection(db, "services"));
  const list = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
  setServices(list);
};

const fetchBookings = async () => {
  const snapshot = await getDocs(collection(db, "bookings"));
  const list = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
  setBookings(list);
};


const addService = async (e) => {
  e.preventDefault();

  if (!serviceName || !price) return;

  await addDoc(collection(db, "services"), {
    name: serviceName,
    price: Number(price),
    createdAt: Timestamp.now()
  });

  setServiceName("");
  setPrice("");
  fetchServices();
};

const deleteService = async (id) => {
  await deleteDoc(doc(db, "services", id));
  fetchServices();
};

const addBooking = async (e) => {
  e.preventDefault();

  const service = services.find(s => s.id === selectedService);
  if (!customerName || !service) return;

  await addDoc(collection(db, "bookings"), {
    customerName,
    serviceId: service.id,
    serviceName: service.name,
    servicePrice: service.price,
    status: "pending",
    paid: false,
    createdAt: Timestamp.now()
  });

  setCustomerName("");
  setSelectedService("");
  fetchBookings();
};


  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) navigate("/");
    });

    fetchServices();
    return () => unsub();
  }, [navigate]);

    fetchBookings();

  return (
    <div style={{ padding: 40 }}>
      <h2>SwiftBook Dashboard</h2>
      return (
  <div style={{ padding: 40 }}>
    <h2>SwiftBook Dashboard</h2>

    {/* SERVICES SECTION */}
    <h3>Add Service</h3>

<h3>Add Booking</h3>

<form onSubmit={addBooking}>
  <input
    placeholder="Customer name"
    value={customerName}
    onChange={e => setCustomerName(e.target.value)}
  />

  <select
    value={selectedService}
    onChange={e => setSelectedService(e.target.value)}
  >
    <option value="">Select service</option>
    {services.map(s => (
      <option key={s.id} value={s.id}>
        {s.name} — ₦{s.price}
      </option>
    ))}
  </select>

  <button type="submit">Add Booking</button>
</form>

<h3>Bookings</h3>

<ul>
  {bookings.map(b => (
    <li key={b.id}>
      {b.customerName} — {b.serviceName} — ₦{b.servicePrice}  
      | Status: {b.status}  
      | Paid: {b.paid ? "Yes" : "No"}
    </li>
  ))}
</ul>


    <form onSubmit={addService}>
      <input
        placeholder="Service name"
        value={serviceName}
        onChange={e => setServiceName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={e => setPrice(e.target.value)}
      />

      <button type="submit">Add Service</button>
    </form>

    <h3>Services</h3>

    <ul>
      {services.map(service => (
        <li key={service.id}>
          {service.name} — ₦{service.price}
          <button onClick={() => deleteService(service.id)}>Delete</button>
        </li>
      ))}
    </ul>

    {/* LOGOUT */}
    <button onClick={() => signOut(auth)}>Logout</button>
  </div>
);

      <p>You are logged in successfully.</p>
      <button onClick={() => signOut(auth)}>Logout</button>
    </div>
  );
}