import { useNavigate } from "react-router-dom";

const List = (props) => {
  const {
    data,
    input,
    search,
    setSearch,
    handleSearch,
    handleEdit,
    handleDelete,
    setInput,
    setGetData,
  } = props;

  const navigate = useNavigate();

  return (
    <>
      <div className="min-h-screen w-screen bg-gradient-to-br from-purple-100 to-pink-100 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-end mb-6">
            <button
              onClick={() => navigate("/Form")}
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-2 rounded-lg transition-transform transform hover:scale-105"
            >
              Go to Form Page ➕
            </button>
          </div>

          <div className="mb-10">
            <label className="block text-purple-800 font-semibold mb-2">
              Search Cat
            </label>
            <input
              type="text"
              value={search}
              onChange={handleSearch}
              placeholder="Search by name, age, breed..."
              className="w-full border-2 border-purple-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-black"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.length > 0 ? (
              data.map((data) => (
                <div
                  key={data._id}
                  className="bg-white/20 backdrop-blur-md rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 p-6 text-purple-900"
                >
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{data.name}</h3>
                    <p className="mb-1">
                      Age: <span className="font-semibold">{data.age}</span>
                    </p>
                    <p className="mb-4">
                      Breed: <span className="font-semibold">{data.breed}</span>
                    </p>
                  </div>

                  <div className="flex gap-4 mt-4">
                    <button
                      onClick={() => handleEdit(data._id)}
                      className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-white font-bold py-2 rounded-lg transition-transform transform hover:scale-105"
                    >
                      Edit ✏️
                    </button>
                    {/* <p>data id is: {data._id}</p> <br />
                    <p>input id is: {input._id}</p> */}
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
              <p className="text-center text-purple-800 col-span-full text-xl">
                No cats found. 🐾
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default List;
