import { createContext, useContext, useEffect, useState } from "react";

export const TodoContext = createContext();

export const useTodo = () => {
  return useContext(TodoContext);
};

export const TodoProvider = ({ children }) => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    Contact: "",
  });

  const [submittedData, setSubmittedData] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [idTrack, SetIdTrack] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const print = () => {
    console.log(idTrack);
    console.log("formdata:", form);

    if (idTrack) {
      console.log("hduhsihd", form);
      const update = submittedData.map((iteamadat) => {
        if (iteamadat.id === idTrack) {
          return {
            ...iteamadat,
            firstName: form.firstName,
            lastName: form.lastName,
            email: form.email,
            Contact: form.Contact,
          };
        }
        return iteamadat;
      });
      setSubmittedData(update);
      SetIdTrack(null);
    } else {
      const formWithId = { ...form, id: Date.now() };
      setSubmittedData((prev) => [...prev, formWithId]);
    }

    setForm({
      firstName: "",
      lastName: "",
      email: "",
      Contact: "",
    });
  };

  function deleteEntry(id) {
    setSubmittedData((prev) => prev.filter((data) => data.id !== id));
  }

  function handlesearchData(e) {
    const searchTerm = e.target.value;
    setSearchData(searchTerm);
    console.log(searchTerm);
  }

  const getFilteredData = () => {
    return submittedData.filter(
      (data) =>
        data.firstName.toLowerCase().includes(searchData.toLowerCase()) ||
        data.lastName.toLowerCase().includes(searchData.toLowerCase()) ||
        data.email.toLowerCase().includes(searchData.toLowerCase()) ||
        data.Contact.includes(searchData)
    );
  };

  function editFunctionality(id) {
    // console.log("hello");
    let toEdit = submittedData.find((data) => data.id === id);
    // console.log(toEdit);
    if (toEdit) {
      setForm({
        firstName: toEdit.firstName,
        lastName: toEdit.lastName,
        email: toEdit.email,
        Contact: toEdit.Contact,
      });
    }
    SetIdTrack(id);
    console.log(idTrack);
  }

  useEffect(() => {
    const  todos = JSON.parse(localStorage.getItem("Todos") )
    if(todos && todos.length > 0){
      setSubmittedData(todos)
      
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("Todos", JSON.stringify(submittedData))
  },[submittedData])

  return (
    <TodoContext.Provider
      value={{
        form,
        submittedData,
        searchData,
        idTrack,
        setForm,
        setSubmittedData,
        setSearchData,
        SetIdTrack,
        handleChange,
        print,
        deleteEntry,
        handlesearchData,
        getFilteredData,
        editFunctionality,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};
