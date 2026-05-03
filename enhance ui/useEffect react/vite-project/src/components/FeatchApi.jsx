import { useEffect, useState } from "react";
import './FeatchApi.css'; // Make sure this path is correct

const FeatchApi = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [input, setInput] = useState({
    name: "",
    age: "",
    breed: "",
  });

  async function fetchUsersData() {
    let response = await fetch(
      "https://first-application-o1gw.onrender.com/cats/get-list"
    );
    let userData = await response.json();
    setData([...userData]);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit() {
    if (input._id) {
      await fetch(
        `https://first-application-o1gw.onrender.com/cats/update/${input._id}`,
        {
          method: "PUT",
          headers: {
            "Content-type": "application/json",
          },
          body: JSON.stringify({
            name: input.name,
            age: input.age,
            breed: input.breed,
          }),
        }
      );
    } else {
      await fetch(
        "https://first-application-o1gw.onrender.com/cats/create",
        {
          method: "POST",
          headers: {
            "Content-type": "application/json",
          },
          body: JSON.stringify({
            name: input.name,
            age: input.age,
            breed: input.breed,
          }),
        }
      );
    }

    await fetchUsersData();
    setInput({
      name: "",
      age: "",
      breed: "",
    });
  }

  async function handleDelete(id) {
    try {
      const response = await fetch(
        `https://first-application-o1gw.onrender.com/cats/delete/${id}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        console.log("Item deleted");
        fetchUsersData();
      } else {
        console.error("Failed to delete");
      }
    } catch (error) {
      console.error("Error while deleting:", error);
    }
  }

  async function handleEdit(id) {
    let getDetails = await fetch(
      `https://first-application-o1gw.onrender.com/cats/get-details/${id}`
    );
    let response = await getDetails.json();
    setInput({
      name: response.name,
      age: response.age,
      breed: response.breed,
      _id: response._id,
    });
  }

  async function handleSearch(e) {
    let searchData = e.target.value;
    setSearch(searchData);

    let searchdetails = await fetch(
      `https://first-application-o1gw.onrender.com/cats/search?search=${searchData}`
    );
    const response = await searchdetails.json();
    setData(response);
  }

  useEffect(() => {
    fetchUsersData();
  }, []);

  return (
    <div className="container">
      <h1 className="header">Cat Management</h1>

      <div className="form">
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={input.name}
          placeholder="Enter name"
          onChange={handleChange}
        />

        <label htmlFor="age">Age:</label>
        <input
          type="text"
          id="age"
          name="age"
          value={input.age}
          placeholder="Enter age"
          onChange={handleChange}
        />

        <label htmlFor="breed">Breed:</label>
        <input
          type="text"
          id="breed"
          name="breed"
          value={input.breed}
          placeholder="Enter breed"
          onChange={handleChange}
        />

        <button className="submit-button" onClick={handleSubmit}>
          {input._id ? "Update" : "Create"}
        </button>
      </div>

      <div className="search-bar">
        <label htmlFor="search">Search:</label>
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search by name or breed"
          value={search}
          onChange={handleSearch}
        />
      </div>

      <ul className="data-list">
        {data.map((item) => (
          <li key={item._id} className="data-item">
            <h2>Name: {item.name}</h2>
            <p>Breed: {item.breed}</p>
            <p>Age: {item.age}</p>
            <button 
              className="delete-button" 
              onClick={() => handleDelete(item._id)}
              disabled={item._id === input._id}
            >
              Delete
            </button>
            <button 
              className="edit-button" 
              onClick={() => handleEdit(item._id)}
            >
              Edit
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FeatchApi;
