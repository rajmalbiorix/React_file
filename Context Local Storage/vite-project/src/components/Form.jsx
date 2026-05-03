import { useTodo } from "../context/index";

const Form = () => {
  const {
    form,
    searchData,
    handleChange,
    print,
    deleteEntry,
    handlesearchData,
    getFilteredData,
    editFunctionality,
  } = useTodo();
  return (
    <>
    <h1>All Todo Lists...</h1> <br /> <br />
      <label htmlFor="">First Name:</label> <br />
      <input
        type="text"
        placeholder="Enter Your First Name"
        name="firstName"
        value={form.firstName}
        onChange={handleChange}
      />
      <br />
      <br />
      <label htmlFor="">Last Name:</label> <br />
      <input
        type="text"
        placeholder="Enter Your Last Name"
        name="lastName"
        value={form.lastName}
        onChange={handleChange}
      />
      <br />
      <br />
      <label htmlFor="">Mail id:</label> <br />
      <input
        type="text"
        placeholder="Enter Mail id"
        name="email"
        value={form.email}
        onChange={handleChange}
      />
      <br />
      <br />
      <label htmlFor="">Contact Number:</label> <br />
      <input
        type="text"
        placeholder="Enter Contact Number"
        name="Contact"
        value={form.Contact}
        onChange={handleChange}
      />
      <br />
      <br />
      <button onClick={print}>Submit</button>
      <br />
      <br />
      <label htmlFor="">Search:</label>
      <br />
      <input
        type="search"
        id="gsearch"
        name="gsearch"
        placeholder="search here"
        value={searchData}
        onChange={handlesearchData}
      />
      <br />
      <br />
      <div className="mt-8 space-y-4">
        {getFilteredData().map((data, index) => (
          <>
            <p>First Name: {data.firstName}</p>
            <p>Last Name: {data.lastName}</p>
            <p>Email: {data.email}</p>
            <p>Contact: {data.Contact}</p>
            <p>Id: {data.id}</p>
            <button onClick={() => deleteEntry(data.id)}> <svg fill="#000000" height="24px" width="24px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 284.011 284.011" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <path d="M235.732,66.214l-28.006-13.301l1.452-3.057c6.354-13.379,0.639-29.434-12.74-35.789L172.316,2.611 c-6.48-3.079-13.771-3.447-20.532-1.042c-6.76,2.406-12.178,7.301-15.256,13.782l-1.452,3.057L107.07,5.106 c-14.653-6.958-32.239-0.698-39.2,13.955L60.7,34.155c-1.138,2.396-1.277,5.146-0.388,7.644c0.89,2.499,2.735,4.542,5.131,5.68 l74.218,35.25h-98.18c-2.797,0-5.465,1.171-7.358,3.229c-1.894,2.059-2.839,4.815-2.607,7.602l13.143,157.706 c1.53,18.362,17.162,32.745,35.588,32.745h73.54c18.425,0,34.057-14.383,35.587-32.745l11.618-139.408l28.205,13.396 c1.385,0.658,2.845,0.969,4.283,0.969c3.74,0,7.328-2.108,9.04-5.712l7.169-15.093C256.646,90.761,250.386,73.175,235.732,66.214z M154.594,23.931c0.786-1.655,2.17-2.905,3.896-3.521c1.729-0.614,3.59-0.521,5.245,0.267l24.121,11.455 c3.418,1.624,4.878,5.726,3.255,9.144l-1.452,3.057l-36.518-17.344L154.594,23.931z M169.441,249.604 c-0.673,8.077-7.55,14.405-15.655,14.405h-73.54c-8.106,0-14.983-6.328-15.656-14.405L52.35,102.728h129.332L169.441,249.604z M231.62,96.835l-2.878,6.06L83.057,33.701l2.879-6.061c2.229-4.695,7.863-6.698,12.554-4.469l128.661,61.108 C231.845,86.509,233.85,92.142,231.62,96.835z"></path> </g> </g> </g></svg> </button>
            <button onClick={() => editFunctionality(data.id)}><svg width="24px" height="24px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <title></title> <g id="Complete"> <g id="edit"> <g> <path d="M20,16v4a2,2,0,0,1-2,2H4a2,2,0,0,1-2-2V6A2,2,0,0,1,4,4H8" fill="none" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path> <polygon fill="none" points="12.5 15.8 22 6.2 17.8 2 8.3 11.5 8 16 12.5 15.8" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></polygon> </g> </g> </g> </g></svg></button>
            <hr />
            <br />
          </>
        ))}
      </div>
    </>
  );
};

export default Form;
