import { useEffect, useState } from "react";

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
      const response = await fetch(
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
      fetchUsersData();
    } else {
      let submit = await fetch(
        "https://first-application-o1gw.onrender.com/cats/create",
        {
          method: "POST",
          body: JSON.stringify({
            name: input.name,
            age: input.age,
            breed: input.breed,
          }),
          headers: {
            "Content-type": "application/json",
          },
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

      let result = await response.json();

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
      `https://first-application-o1gw.onrender.com/cats/get-details/${id} `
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
      `https://first-application-o1gw.onrender.com/cats/search?search=${e.target.value}`
    );
    const response = await searchdetails.json();
    setData(response);
  }

  useEffect(() => {
    fetchUsersData();
  }, []);

  return (
    <>
      <label htmlFor="name">Name:</label> <br />
      <input
        type="text"
        id="name"
        name="name"
        value={input.name}
        placeholder="Enter name"
        onChange={handleChange}
      />
      <br />
      <label htmlFor="age">Age:</label> <br />
      <input
        type="text"
        id="age"
        name="age"
        value={input.age}
        placeholder="Enter age"
        onChange={handleChange}
      />
      <br />
      <label htmlFor="breed">Breed:</label> <br />
      <input
        type="text"
        id="breed"
        name="breed"
        value={input.breed}
        placeholder="Enter breed"
        onChange={handleChange}
      />
      <br /> <br />
      <button onClick={handleSubmit} >{input._id ? "Edit" :"Create"}</button>
      <br /> <br />
      <label htmlFor="search">Search: </label> <br />
      <input
        type="text" 
        name="search"
        id="search"
        placeholder="search here"
        value={search}
        onChange={handleSearch}
      />
      <br />
      <ul>
        {data.map((item) => (
          <li key={item._id}>
            <h2>Name: {item.name}</h2>
            <p>Breed: {item.breed}</p>
            <p>Age: {item.age}</p>
            <button onClick={() => handleDelete(item._id)} disabled={item._id === input._id }>Delete</button>
            <button onClick={() => handleEdit(item._id)}>Edit</button>
            <hr />
          </li>
        ))}
      </ul>
    </>
  );
};

export default FeatchApi;
