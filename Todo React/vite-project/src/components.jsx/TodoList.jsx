import { useState } from "react";

const TodoList = () => {
  const [input, setInput] = useState({
    titel: "",
    discription: "",
  });

  const [addData, setAddData] = useState([]);

  function handleChange(e) {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  }

  function AddtoTask() {
    const userID = { ...input, id: Date.now() };
    // console.log(userID);
    setAddData((prev) => [...prev, userID]);

    setInput({
      titel: "",
      discription: "",
    });
  }

  function deleteList(id) {
    let checkid = id;
    setAddData((prev) => prev.filter((data) => data.id !== checkid));
  }

  function editFunc(id){
    let editId = id;
    console.log(editId);
    addData.filter((itean) => {
      if(itean.id === editId){
        setInput({
          titel: itean.titel,
          discription: itean.discription,
        })

        setAddData(input);
      }
    })

  }

  return (
    <>
      <label htmlFor="titel">Titel:</label> <br />
      <input
        type="text"
        name="titel"
        value={input.titel}
        onChange={handleChange}
      />
      <br />
      <label htmlFor="discription">Discription:</label> <br />
      <textarea
        name="discription"
        value={input.discription}
        onChange={handleChange}
      ></textarea>
      <br /> <br />
      <button onClick={AddtoTask}>Add Task</button>
      <h1>All Todo Lists:-</h1>
      <br />
      {addData.map((data) => (
        <div key={data.id}>
          <p>Titel: {data.titel}</p>
          <p>Discription: {data.discription}</p>
          <p>Id: {data.id}</p>
          <button onClick={() => deleteList(data.id)}>Removex</button>
          <button onClick={() => editFunc(data.id)}>Edit</button>
          <hr />
        </div>
      ))}
    </>
  );
};

export default TodoList;
