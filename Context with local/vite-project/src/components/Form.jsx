import { useNavigate } from "react-router-dom";
import Todo from '../context/Todo'

const Form = () => {
 
    const {
      input,
       handleChange,
       handlePost,
       } =Todo()

    const navigate = useNavigate();
    return (
      <>
        <div className="min-h-screen w-screen flex items-center justify-center bg-gradient-to-br from-purple-100 to-pink-100 p-4">
          <div className="max-w-5xl w-full bg-white/90 shadow-2xl rounded-2xl p-8 backdrop-blur-md">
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

            <button onClick={() => navigate('/')}>Go to List page  </button>
          </div>
        </div>
        
      </>
    );
  };
  
  export default Form;
  