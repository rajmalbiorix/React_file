import { useEffect, useState } from "react";

const Home = () => {
  const [getData, setGetData] = useState([]);
  const [search, setSearch] = useState("");
  const [input, setInput] = useState({
    name: "",
    age: "",
    breed: "",
  });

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
      let postRequest = await fetch(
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
      handleGetData();
    } else {
      let postRequest = await fetch(
        "https://first-application-o1gw.onrender.com/cats/create",
        {
          method: "POST",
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
      handleGetData();
      setInput({
        name: "",
        age: "",
        breed: "",
      });
    }
  }

  async function handleDelete(id) {
    let deleteRequest = await fetch(
      `https://first-application-o1gw.onrender.com/cats/delete/${id}`,
      {
        method: "DELETE",
      }
    );
    handleGetData();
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

    console.log(response);
  }

  async function handleSearch(e) {
    let searchData = e.target.value;

    setSearch(searchData);

    let searchdetails = await fetch(
      `https://first-application-o1gw.onrender.com/cats/search?search=${e.target.value}`
    );
    const response = await searchdetails.json();
    setGetData(response);

    console.log("Searchvalue is:", searchValue);
  }

  useEffect(() => {
    handleGetData();
  }, []);

  console.log("input is:", input);
  console.log("search:", search);
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">Cat Manager 🐱</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div>
            <label className="block mb-1 font-semibold">Name</label>
            <input
              type="text"
              name="name"
              value={input.name}
              onChange={handleChange}
              placeholder="Enter Name"
              className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Age</label>
            <input
              type="text"
              name="age"
              value={input.age}
              onChange={handleChange}
              placeholder="Enter Age"
              className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Breed</label>
            <input
              type="text"
              name="breed"
              value={input.breed}
              onChange={handleChange}
              placeholder="Enter Breed"
              className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </div>

        <button
          onClick={handlePost}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-md w-full"
        >
          {input._id ? "Update Cat" : "Create Cat"}
        </button>

        <div className="mt-10">
          <label className="block mb-1 font-semibold">Search</label>
          <input
            type="text"
            name="search"
            value={search}
            onChange={handleSearch}
            placeholder="Search here..."
            className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-10">
        <h2 className="text-xl font-bold mb-4">All Cats 🐾</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {getData.length > 0 ? (
            getData.map((data) => (
              <div key={data._id} className="bg-white p-6 rounded-lg shadow-md relative">
                <h3 className="text-lg font-bold mb-2">{data.name}</h3>
                <p className="mb-1">Age: {data.age}</p>
                <p className="mb-4">Breed: {data.breed}</p>

                <div className="flex gap-4">
                  <button
                    onClick={() => handleEdit(data._id)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white font-semibold px-4 py-2 rounded-md"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(data._id)}
                    disabled={data._id === input._id}
                    className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-md disabled:opacity-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500">No cats found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;