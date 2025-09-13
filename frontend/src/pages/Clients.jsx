import { useEffect, useState } from "react";
import API from "../api/axios";
import "./Clients.css";

const Clients = () => {
  const [clients, setClients] = useState([]);
  const [filteredClients, setFilteredClients] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    netWorth: "",
    category: "HNI",
    primaryAssetClass: "",
    interests: "",
  });

  // Search, filter, sort state
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [sortOrder, setSortOrder] = useState(""); // "asc" | "desc"

  // Fetch all clients
  const fetchClients = async () => {
    try {
      const res = await API.get("/clients");
      setClients(res.data);
      setFilteredClients(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  // Apply search, filter, sort
  useEffect(() => {
    let updated = [...clients];

    // Search by name
    if (search) {
      updated = updated.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by category
    if (categoryFilter) {
      updated = updated.filter((c) => c.category === categoryFilter);
    }

    // Sort by net worth
    if (sortOrder === "asc") {
      updated.sort((a, b) => a.netWorth - b.netWorth);
    } else if (sortOrder === "desc") {
      updated.sort((a, b) => b.netWorth - a.netWorth);
    }

    setFilteredClients(updated);
  }, [search, categoryFilter, sortOrder, clients]);

  // Handle form changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Open modal for add/edit
  const openModal = (client = null) => {
    if (client) {
      setEditingClient(client);
      setForm({
        ...client,
        interests: client.interests.join(", "),
      });
    } else {
      setEditingClient(null);
      setForm({
        name: "",
        email: "",
        phone: "",
        netWorth: "",
        category: "HNI",
        primaryAssetClass: "",
        interests: "",
      });
    }
    setShowModal(true);
  };

  // Submit form (add or update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      netWorth: Number(form.netWorth),
      interests: form.interests.split(",").map((i) => i.trim()),
    };

    try {
      if (editingClient) {
        await API.put(`/clients/${editingClient._id}`, payload);
      } else {
        await API.post("/clients", payload);
      }
      setShowModal(false);
      fetchClients();
    } catch (err) {
      console.error(err);
    }
  };

  // Delete client
  const deleteClient = async (id) => {
    if (!window.confirm("Are you sure you want to delete this client?")) return;
    try {
      await API.delete(`/clients/${id}`);
      fetchClients();
    } catch (err) {
      console.error(err);
    }
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="clients-container">
      <div className="clients-content">
        <div className="clients-header">
          <h2 className="clients-title">Clients</h2>
          <button className="add-client-btn" onClick={() => openModal()}>
            Add Client
          </button>
        </div>

        {/* Search + Filter + Sort Controls */}
        <div className="clients-controls">
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="control-input"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="control-select"
          >
            <option value="">All Categories</option>
            <option value="HNI">HNI</option>
            <option value="UHNI">UHNI</option>
          </select>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="control-select"
          >
            <option value="">Sort by Net Worth</option>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>

        {/* Clients Table */}
        <div className="clients-table-container">
          {filteredClients.length > 0 ? (
            <table className="clients-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Net Worth</th>
                  <th>Category</th>
                  <th>Primary Asset Class</th>
                  <th>Interests</th>
                  <th>Onboarding Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredClients.map((c) => (
                  <tr key={c._id}>
                    <td className="client-name">{c.name}</td>
                    <td className="client-email">{c.email}</td>
                    <td>{c.phone}</td>
                    <td className="client-networth">{formatCurrency(c.netWorth)}</td>
                    <td>
                      <span className={`client-category ${c.category === 'HNI' ? 'category-hni' : 'category-uhni'}`}>
                        {c.category}
                      </span>
                    </td>
                    <td>{c.primaryAssetClass}</td>
                    <td className="client-interests">{c.interests.join(", ")}</td>
                    <td className="client-date">{new Date(c.onboardingDate).toLocaleDateString()}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="edit-btn" onClick={() => openModal(c)}>Edit</button>
                        <button className="delete-btn" onClick={() => deleteClient(c._id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="empty-state">
              No clients found. {search || categoryFilter ? 'Try adjusting your filters.' : 'Add your first client to get started!'}
            </div>
          )}
        </div>

        {/* Modal for Add/Edit */}
        {showModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h3 className="modal-title">{editingClient ? "Edit Client" : "Add Client"}</h3>
              <form onSubmit={handleSubmit} className="client-form">
                <input 
                  name="name" 
                  placeholder="Full Name" 
                  value={form.name} 
                  onChange={handleChange} 
                  required 
                  className="form-input"
                />
                <input 
                  name="email" 
                  type="email"
                  placeholder="Email Address" 
                  value={form.email} 
                  onChange={handleChange} 
                  required 
                  className="form-input"
                />
                <input 
                  name="phone" 
                  placeholder="Phone Number" 
                  value={form.phone} 
                  onChange={handleChange} 
                  required 
                  className="form-input"
                />
                <input 
                  name="netWorth" 
                  placeholder="Net Worth (₹)" 
                  type="number" 
                  value={form.netWorth} 
                  onChange={handleChange} 
                  required 
                  className="form-input"
                />
                <select 
                  name="category" 
                  value={form.category} 
                  onChange={handleChange} 
                  required 
                  className="form-select"
                >
                  <option value="HNI">HNI (High Net Worth Individual)</option>
                  <option value="UHNI">UHNI (Ultra High Net Worth Individual)</option>
                </select>
                <input 
                  name="primaryAssetClass" 
                  placeholder="Primary Asset Class" 
                  value={form.primaryAssetClass} 
                  onChange={handleChange} 
                  required 
                  className="form-input"
                />
                <input 
                  name="interests" 
                  placeholder="Interests (comma separated)" 
                  value={form.interests} 
                  onChange={handleChange} 
                  className="form-input"
                />
                <div className="form-buttons">
                  <button type="submit" className="submit-btn">
                    {editingClient ? "Update Client" : "Add Client"}
                  </button>
                  <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Clients;