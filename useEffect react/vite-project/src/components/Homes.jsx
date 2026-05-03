import { useEffect, useState } from "react";


// const Homes =() =>{
//     const [count ,setCount] = useState(0);
//     const [data ,setData] = useState(0);

//     function callFunc(){
//         console.log("Hello from callFunc")
//     }


//     useEffect(() => {
//         callFunc();
//     }, [count])
    

    
//     return(
//         <>
//         <h1>Hello</h1>
//         <button onClick={() => setCount(count + 1)}>onClick me</button>
//         <button onClick={() => setData(data + 1)}> click</button>
//         <p>count is : {count}</p>
//         <p>count is : {data}</p>
//         </>
//     )
// }

// export default Homes;

// import React, { useState } from 'react';


// export default function UserProfile() {
//   const [user, setUser] = useState({});

//   const updateName = () => {
//     setUser({ ...user, name: 'Alice' });
//   };

//   return (
//     <div>
//       <h2>Medium - Object State</h2>
//       <p>Name: {user.name}</p>
//       <button onClick={updateName}>Set Name</button>
//     </div>
//   );
// }








// export default function ToggleStatus() {
//   const [state, setState] = useState({name:"Raj", online: true });
// console.log("state", state)
//   const toggle = () => {
//     const { online } = state;
//     console.log("check online:", online);
//     setState((prev) => ({ ...prev, online: !online }));
//   };

//   console.log("changes is:", state);

//   return (
//     <div>
//       <h2>Intermediate - Object Mutation</h2>
//       <p>Status: {state.online ? 'Online' : 'Offline'}</p>
//       <button onClick={toggle}>Toggle</button>
//     </div>
//   );
// }







// export  default function TodoList() {
//     const [todos, setTodos] = useState([]);
  
//     const addTodo = () => {
//       setTodos((prev) => [...prev, 'New Task']);
//     };
  
//     return (
//       <div>
//         <h2>Medium - Array State</h2>
//         <ul>
//           {todos.map((todo, index) => (
//             <li key={index}>{todo}</li>
//           ))}
//         </ul>
//         <button onClick={addTodo}>Add Todo</button>
//       </div>
//     );
//   }





// export default function RemoveItem() {
//     const [items, setItems] = useState(['apple', 'banana', 'cherry']);
  
//     const removeLast = () => {
//         // const newItems = [...items];  
//         // newItems.pop();     
//       setItems( items.slice(0, -1));
//     };
  
//     return (
//       <div>
//         <h2>Intermediate - Array Mutation</h2>
//         <ul>
//           {items.map((item, index) => (
//             <li key={index}>{item}</li>
//           ))}
//         </ul>
//         <button onClick={removeLast}>Remove Last</button>
//       </div>
//     );
//   }





// export default function AddUserForm() {
//     const [users, setUsers] = useState([]);
  
    // const handleAdd = () => {
    //   const newUser = { id: Date.now(), name: 'New User' };
    //   console.log("add to:" , newUser)
//       setUsers((prev) => [...prev, newUser ] );
//     };
  
//     return (
//       <div>
//         <h2>Hard - Push Returns Length</h2>
//         <ul>
//           {users.map((u) => (
//             <li key={u.id}>{u.name}</li>
//           ))}
//         </ul>
//         <button onClick={handleAdd}>Add User</button>
//       </div>
//     );
//   }
  
  
  
  
  
  
//   import { useEffect, useState } from 'react';

//   const Homes = () => {
//     const [data, setData] = useState(0);

//     useEffect(() => {
//         console.log("mounted")

//         return function() {
//             console.log("unmount component");
//         }
//     }, [])

//     useEffect(() => {
//         console.log("value updated  ")


//         return function() {
//             console.log("value is remove");
//         }
//     }, [data])


    

//     return(
//         <>
//         <p>counter is {data}</p>
//         <button onClick={() => setData(data + 1)}>click me:{data}</button>
//         </>
//     )
//   }     

// export default Homes;


const Homes = () => {
    function A() {
        const [count, setCount] = useState(0);
        console.log("Rendered A");
        setCount(count + 1)
      }

      return(
        <>
        {/* <p>count is: {count}</p> */}
         <button onClick={A} >plus</button>
        </>
      )
}

export default Homes;