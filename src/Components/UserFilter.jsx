import React, { useEffect, useState } from "react";
import axios from "axios";

const UserFilter = () => {
  const [users, setUsers] = useState([]);
  const [selectedGender, setSelectedGender] = useState("All");
  const [loading, setLoading] = useState(true);

  // Fetch users based on gender selection
  useEffect(() => {
    setLoading(true);

    const fetchUsers = async () => {
      try {
        let url = "https://dummyjson.com/users";

        // Apply filter if not 'All'
        if (selectedGender !== "All") {
          url = `https://dummyjson.com/users/filter?key=gender&value=${selectedGender}`;
        }

        const response = await axios.get(url);
        setUsers(response.data.users);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [selectedGender]); 

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>User Filter by Gender</h2>

      {/* Dropdown for gender selection */}
      <label>
        Select Gender:{" "}
        <select
          value={selectedGender}
          onChange={(e) => setSelectedGender(e.target.value)}
          style={{
            padding: "6px 10px",
            margin: "10px",
            borderRadius: "6px",
            border: "1px solid gray",
          }}
        >
          <option value="All">All</option>
          <option value="male">male</option>
          <option value="female">female</option>
        </select>
      </label>

      {/* Conditional Rendering */}
      {loading ? (
        <h3>Loading...</h3>
      ) : (
        <div>
          <h3>Users:</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {users.map((user) => (
              <li key={user.id}>
                {user.firstName} {user.lastName} — {user.gender}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default UserFilter;
