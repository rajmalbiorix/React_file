import { useState, useContext, createContext, useEffect } from "react";

import React from "react";
import { useNavigate } from "react-router-dom";

export const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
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
    <TodoContext.Provider
      value={{
        getData,
        search,
        input,
        setGetData,
        setSearch,
        setInput,
        handleGetData,
        setInput,
        setGetData,

        handleChange,
        handlePost,
        handleDelete,
        handleEdit,
        handleSearch,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export default function Todo() {
  return useContext(TodoContext);
}
