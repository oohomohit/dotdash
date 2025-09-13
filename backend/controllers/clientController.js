import Client from "../models/Client.js";
import Advisor from "../models/Advisor.js";

// Add client
export const addClient = async (req, res) => {
  try {
    const { name, email, phone, netWorth, category, primaryAssetClass, interests } = req.body;

    const client = await Client.create({
      advisor: req.user._id,
      name,
      email,
      phone,
      netWorth,
      category,
      primaryAssetClass,
      interests
    });

    await Advisor.findByIdAndUpdate(req.user._id, { $push: { clients: client._id } });

    res.status(201).json(client);
  } catch (err) {
    res.status(500).json({ message: "Error adding client", error: err.message });
  }
};

// Get all clients for advisor
export const getClients = async (req, res) => {
  try {
    const clients = await Client.find({ advisor: req.user._id });
    res.json(clients);
  } catch (err) {
    res.status(500).json({ message: "Error fetching clients" });
  }
};

// Update client
export const updateClient = async (req, res) => {
  try {
    const client = await Client.findOneAndUpdate(
      { _id: req.params.id, advisor: req.user._id },
      req.body,
      { new: true }
    );

    if (!client) return res.status(404).json({ message: "Client not found or unauthorized" });

    res.json(client);
  } catch (err) {
    res.status(500).json({ message: "Error updating client" });
  }
};

// Delete client
export const deleteClient = async (req, res) => {
  try {
    const client = await Client.findOneAndDelete({ _id: req.params.id, advisor: req.user._id });
    if (!client) return res.status(404).json({ message: "Client not found or unauthorized" });

    await Advisor.findByIdAndUpdate(req.user._id, { $pull: { clients: client._id } });

    res.json({ message: "Client removed" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting client" });
  }
};

export const searchFilterSortClients = async (req, res) => {
  try {
    const { name, category, sortOrder } = req.body;
    const advisorId = req.user._id;

    const query = { advisor: advisorId };

    // Search by name (optional)
    if (name) {
      query.name = { $regex: name, $options: "i" };
    }

    // Filter by category (optional)
    if (category) {
      query.category = category;
    }

    // Always sort by netWorth
    const order = sortOrder === "asc" ? 1 : -1;
    const clients = await Client.find(query).sort({ netWorth: order });

    res.json(clients);
  } catch (err) {
    res.status(500).json({ message: "Error fetching clients" });
  }
};

export const getInsights = async (req, res) => {
  try {
    const advisorId = req.user._id;

    // 1. Total number of clients
    const totalClients = await Client.countDocuments({ advisor: advisorId });

    // 2. Distribution across categories
    const categoryDistribution = await Client.aggregate([
      { $match: { advisor: advisorId } },
      { $group: { _id: "$category", count: { $sum: 1 } } }
    ]);

    // 3. Aggregate net worth
    const netWorthAggregate = await Client.aggregate([
      { $match: { advisor: advisorId } },
      { $group: { _id: null, totalNetWorth: { $sum: "$netWorth" } } }
    ]);

    res.json({
      totalClients,
      categoryDistribution,
      totalNetWorth: netWorthAggregate[0]?.totalNetWorth || 0
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching insights" });
  }
};