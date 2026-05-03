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
      handleGetData();
    } else {
      await fetch(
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
    await fetch(`https://first-application-o1gw.onrender.com/cats/delete/${id}`, {
      method: "DELETE",
    });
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
    <div className="min-h-screen w-screen bg-gradient-to-br from-purple-100 via-pink-100 to-yellow-100 p-8">
      <div className="max-w-5xl mx-auto bg-white/90 shadow-2xl rounded-2xl p-8 backdrop-blur-md">
        <h1 className="text-4xl font-extrabold text-center text-purple-700 mb-8">
          Cat Manager 🐱
        </h1>

        {/* Form Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={input.name}
              onChange={handleChange}
              placeholder="Enter Name"
              className="w-full border-2 border-purple-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-black"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Age</label>
            <input
              type="text"
              name="age"
              value={input.age}
              onChange={handleChange}
              placeholder="Enter Age"
              className="w-full border-2 border-purple-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-black"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Breed</label>
            <input
              type="text"
              name="breed"
              value={input.breed}
              onChange={handleChange}
              placeholder="Enter Breed"
              className="w-full border-2 border-purple-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-black"
            />
          </div>
        </div>

        <button
          onClick={handlePost}
          className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-pink-500 hover:to-purple-500 text-white font-bold text-lg transition-transform transform hover:scale-105 mb-6"
        >
          {input._id ? "Update Cat 🛠️" : "Create Cat ➕"}
        </button>

        {/* Search Section */}
        <div className="mb-10">
          <label className="block text-gray-700 font-semibold mb-2">Search Cat</label>
          <input
            type="text"
            value={search}
            onChange={handleSearch}
            placeholder="Search by name, age, breed..."
            className="w-full border-2 border-green-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
          />
        </div>
      </div>

      {/* Card Section */}
      <div className="max-w-6xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {getData.length > 0 ? (
          getData.map((data) => (
            <div
              key={data._id}
              className="bg-white/80 backdrop-blur-lg rounded-xl shadow-lg hover:shadow-2xl transition duration-300 p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-2xl font-bold text-purple-700 mb-2">{data.name}</h3>
                <p className="text-gray-700 mb-1">Age: <span className="font-semibold">{data.age}</span></p>
                <p className="text-gray-700 mb-4">Breed: <span className="font-semibold">{data.breed}</span></p>
              </div>

              <div className="flex gap-4 mt-4">
                <button
                  onClick={() => handleEdit(data._id)}
                  className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-white font-bold py-2 rounded-lg transition-transform transform hover:scale-105"
                >
                  Edit ✏️
                </button>
                <button
                  onClick={() => handleDelete(data._id)}
                  disabled={data._id === input._id}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded-lg disabled:opacity-50 transition-transform transform hover:scale-105"
                >
                  Delete 🗑️
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-600 col-span-full">No cats found. 🐾</p>
        )}
      </div>
    </div>
  );
};

export default Home;
