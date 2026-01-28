// import db from "../config/db.js";

// const findUser = async (username, role) => {
//   const table = role === "admin" ? "admin" : "users";
//   const [rows] = await db.query(
//     `SELECT * FROM ${table} WHERE username = ?`,
//     [username]
//   );
//   return rows[0];
// };

// export { findUser };

import db from "../config/db.js";

export const findUserByUsername = async (username) => {
  const [rows] = await db.query(
    "SELECT * FROM users WHERE username = ?",
    [username]
  );
  return rows[0];
};

