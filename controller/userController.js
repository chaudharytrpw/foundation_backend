const pool = require("../db"); // 👈 REQUIRED

exports.getUsers = async (req, res) => {
  try {
    // Total users except admin
    const totalUsers = await pool.query(
      "SELECT COUNT(*) FROM customers WHERE role != 'admin'"
    );

    // Get all users except admin
    const users = await pool.query(
      "SELECT * FROM customers WHERE role != 'admin' ORDER BY id DESC"
    );

    res.status(200).json({
      success: true,
      totalUsers: totalUsers.rows[0].count,
      data: users.rows,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


