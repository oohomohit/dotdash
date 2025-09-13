import Advisor from "../models/Advisor.js";

export const getAdvisors = async (req, res) => {
  try {
    const advisors = await Advisor.find().select("-password");
    res.json(advisors);
  } catch (err) {
    res.status(500).json({ message: "Error fetching advisors" });
  }
};
