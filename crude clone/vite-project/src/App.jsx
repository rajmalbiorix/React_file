import { Routes, Route, useNavigate } from "react-router-dom";
import List from "./components/List";
// import './App.css'
import { useEffect, useState } from "react";
import Form from "./components/Form";

const App = () => {
  const [getData, setGetData] = useState([]);
  const [search, setSearch] = useState("");
  const [input, setInput] = useState({
    name: "",
    age: "",
    breed: "",
  });

  const navigate = useNavigate();

  async function handleGetData() {
    let getList = await fetch(
      "https://first-application-o1gw.onrender.com/cats/get-list"
    );
    let response = await getList.json();
    setGetData(response);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  }

  async function handlePost() {
    if (input._id) {
      await fetch(
        `https://first-application-o1gw.onrender.com/cats/update/${input._id}`,
        {
          method: "PUT",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify({
            name: input.name,
            age: input.age,
            breed: input.breed,
          }),
        }
      );
    } else {
      await fetch("https://first-application-o1gw.onrender.com/cats/create", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          name: input.name,
          age: input.age,
          breed: input.breed,
        }),
      });
    }
    navigate("/");
    setInput({
      name: "",
      age: "",
      breed: "",
    });
    handleGetData();
  }

  async function handleDelete(id) {
    await fetch(
      `https://first-application-o1gw.onrender.com/cats/delete/${id}`,
      {
        method: "DELETE",
      }
    );
    handleGetData();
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

    navigate("/Form");
  }

  async function handleSearch(e) {
    const searchData = e.target.value;
    setSearch(searchData);

    let searchdetails = await fetch(
      `https://first-application-o1gw.onrender.com/cats/search?search=${searchData}`
    );
    const response = await searchdetails.json();
    setGetData(response);
  }

  useEffect(() => {
    handleGetData();
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <List
            data={getData}
            input={input}
            setSearch={setSearch}
            search={search}
            handleSearch={handleSearch}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
            setInput={setInput}
            setGetData={setGetData}
          />
        }
      />
      <Route
        path="/Form"
        element={
          <Form
            input={input}
            handleChange={handleChange}
            handlePost={handlePost}
          />
        }
      />
    </Routes>
  );
};

export default App;
