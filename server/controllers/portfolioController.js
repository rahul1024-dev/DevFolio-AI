import Portfolio from "../models/Portfolio.js";

// Save Portfolio
export const savePortfolio = async (req, res) => {
  try {
    const {
      username,
      fullName,
      title,
      about,
      skills,
      github,
      linkedin,
      website,
      email,
      phone,
    } = req.body;

    const portfolio = new Portfolio({
      user: req.user.id,
      username,
      fullName,
      title,
      about,
      skills,
      github,
      linkedin,
      website,
      email,
      phone,
    });

    await portfolio.save();

    res.status(201).json({
      success: true,
      message: "Portfolio saved successfully!",
      portfolio,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to save portfolio.",
    });
  }
};

// Get Portfolio by Username
export const getPortfolio = async (req, res) => {
  try {

    const portfolio = await Portfolio.findOne({
      username: req.params.username,
    });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: "Portfolio not found.",
      });
    }

    res.json({
      success: true,
      portfolio,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};