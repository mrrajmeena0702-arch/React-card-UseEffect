import React, { useEffect, useState } from 'react'

import axios from 'axios'
import Card from './Component/Card'


const App = () => {

    <Card />

    
    const [Todo, setTodo] = useState([])
    const getData = async () => {

        const res = await axios.get('https://jsonplaceholder.typicode.com/todos')
        setTodo(res.data)
        console.log(Todo)



    }

    useEffect(() => {
        getData()
    }, [Todo])




    return (

        <div className='min-h-screen bg-pink-100 flex items-center justify-center p-6 flex-col'>
            {/* <button onClick={getData} className='bg-blue-700  text-white p-2 rounded-lg hover:bg-blue-600'>
                Get Data
            </button> */}
        
            <div >           
            {
            Todo.map((user, id) => (
    

            <Card
                       
            key={user.id}
            title={user.title}

            id={user.id}
            completed={user.completed}
          />


                        // <div key={user.id} className='border-2 border-gray-300 p-4 rounded-lg mb-4'>
                        //     <h1>Title: {user.title}</h1>
                        //     <h1>ID: {user.id}</h1>

                        //     <h1>Status: {user.completed ? 'Completed' : 'Pending'}</h1>             

                        // </div>          
                    ))
                }
            </div>
        </div>
    )
}

export default App  































// const App = () => {

//   const [name, setName] = useState('')
//   const [email, setEmail] = useState('')
//   const [age, setAge] = useState('')

//   // Array to store submitted users
//   const [users, setUsers] = useState([])

//   const handleSubmit = (e)  => {
//     e.preventDefault()

//     // Create new user object
//     const newUser = {
//       name,
//       email,
//       age
//     }

//     // Add new user to array
//     setUsers([...users, newUser])

//     // Clear inputs
//     setName('')
//     setEmail('')
//     setAge('')
//   }

//   return (
//     <div>

//       {/* Form */}
//       <form
//         onSubmit={handleSubmit}
//         className='w-1/2 mx-auto mt-10 p-5 border-2 border-gray-300 rounded-lg'
//       >

//         <input
//           type="text"
//           placeholder='Name'
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           className='w-full mb-5 p-2 border-2 border-gray-300 rounded-lg'
//         />

//         <input
//           type="email"
//           placeholder='Email'
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           className='w-full mb-5 p-2 border-2 border-gray-300 rounded-lg'
//         />

//         <input
//           type="number"
//           placeholder='Age'
//           value={age}
//           onChange={(e) => setAge(e.target.value)}
//           className='w-full mb-5 p-2 border-2 border-gray-300 rounded-lg'
//         />

//         <button
//           type="submit"
//           className='bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600'
//         >
//           Submit
//         </button>

//       </form>

//       {/* Show Data */}
//       <div className='w-1/2 mx-auto mt-10'>

//         {
//           users.map((user, index) => (
//             <div
//               key={index}
//               className='border-2 border-gray-300 p-4 rounded-lg mb-4'
//             >
//               <h1>Name: {user.name}</h1>
//               <h1>Email: {user.email}</h1>
//               <h1>Age: {user.age}</h1>
//               <button className='bg-red-500 text-white p-2 rounded-lg hover:bg-red-600' onClick={() => setUsers(users.filter((_, i) => i !== index))}>
//                 Delete
//               </button>
//             </div>
//           ))
//         }

//       </div>

//     </div>
//   )
// }

// export default App












// // import React, { useState } from 'react'

// // const App = () => {

// //   const [formData, setFormData] = useState({
// //     name: '',
// //     email: '',
// //     course: '',
// //   })

// //   const [users, setUsers] = useState([])

// //   function handleChange(e) {
// //     setFormData({
// //       ...formData,
// //       [e.target.name]: e.target.value
// //     })
// //   }

// //   function handleSubmit(e) {
// //     e.preventDefault()

// //     // if (
// //     //   formData.name === '' ||
// //     //   formData.email === '' ||
// //     //   formData.course === ''
// //     // ) {
// //     //   alert('Please fill all fields')
// //     //   return
// //     // }

// //     setUsers([...users, formData])

// //     setFormData({
// //       name: '',
// //       email: '',
// //       course: '',
// //     })
// //   }

// //   function deleteUser(index) {
// //     const updatedUsers = users.filter((item, i) => i !== index)
// //     setUsers(updatedUsers)
// //   }

// //   return (
// //     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-10">

// //       <div className="w-full max-w-4xl bg-white shadow-2xl rounded-3xl p-8">

// //         <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
// //           User Registration Form
// //         </h1>

// //         {/* FORM */}
// //         <form
// //           onSubmit={handleSubmit}
// //           className="flex flex-col gap-5"
// //         >

// //           <input
// //             type="text"
// //             name="name"
// //             placeholder="Enter Your Name"
// //             value={formData.name}
// //             onChange={handleChange}
// //             className="border border-gray-300 rounded-xl p-4 text-lg outline-none focus:border-blue-500"
// //           />

// //           <input
// //             type="email"
// //             name="email"
// //             placeholder="Enter Your Email"
// //             value={formData.email}
// //             onChange={handleChange}
// //             className="border border-gray-300 rounded-xl p-4 text-lg outline-none focus:border-blue-500"
// //           />

// //           <input
// //             type="text"
// //             name="course"
// //             placeholder="Enter Your Course"
// //             value={formData.course}
// //             onChange={handleChange}
// //             className="border border-gray-300 rounded-xl p-4 text-lg outline-none focus:border-blue-500"
// //           />

// //           <button
// //             type="submit"
// //             className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl text-xl transition"
// //           >
// //             Submit
// //           </button>

// //         </form>

// //         {/* USER DATA */}
// //         <div className="mt-10">

// //           <h2 className="text-3xl font-bold text-gray-700 mb-6">
// //             User Data
// //           </h2>

// //           {
// //             users.length === 0 ? (
// //               <p className="text-gray-500 text-lg">
// //                 No Data Available
// //               </p>
// //             ) : (
// //               <div className="flex flex-col gap-5">

// //                 {
// //                   users.map((user, index) => (
// //                     <div
// //                       key={index}
// //                       className="bg-gray-100 p-5 rounded-2xl shadow flex items-center justify-between"
// //                     >

// //                       <div>
// //                         <h3 className="text-2xl font-bold text-blue-600">
// //                           {user.name}
// //                         </h3>

// //                         <p className="text-gray-700 text-lg">
// //                           {user.email}
// //                         </p>

// //                         <p className="text-gray-700 text-lg">
// //                           {user.course}
// //                         </p>
// //                       </div>

// //                       <button
// //                         onClick={() => deleteUser(index)}
// //                         className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl font-bold"
// //                       >
// //                         Delete
// //                       </button>

// //                     </div>
// //                   ))
// //                 }

// //               </div>
// //             )
// //           }

// //         </div>

// //       </div>

// //     </div>
// //   )
// // }

// // export default App













// import React, { useState } from 'react'

// function App() {

//   const [name, setName] = useState('')
//   const [email, setEmail] = useState('')
//   const [message, setMessage] = useState('')
//   const [users, setUsers] = useState([])

//   function addUser(e) {
//     e.preventDefault()

//     if (!name || !email || !message) return

//     const newUser = {
//       name,
//       email,
//       message
//     }

//     setUsers([...users, newUser])

//     setName('')
//     setEmail('')
//     setMessage('')
//   }

//   function deleteUser(index) {
//     setUsers(users.filter((_, i) => i !== index))
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

//       <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-6">

//         <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
//           Contact Form
//         </h1>

//         {/* FORM */}
//         <form onSubmit={addUser} className="flex flex-col gap-4">

//           <input
//             type="text"
//             placeholder="Enter Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="border p-3 rounded-lg focus:outline-blue-500"
//           />

//           <input
//             type="email"
//             placeholder="Enter Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="border p-3 rounded-lg focus:outline-blue-500"
//           />

//           <textarea
//             placeholder="Enter Message"
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//             className="border p-3 rounded-lg focus:outline-blue-500 h-28 resize-none"
//           />

//           <button
//             type="submit"
//             className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
//           >
//             Submit
//           </button>

//         </form>

//         {/* USER LIST */}
//         <div className="mt-6 space-y-3">

//           {
//             users.length === 0 ? (
//               <p className="text-center text-gray-500">
//                 No messages yet
//               </p>
//             ) : (
//               users.map((user, index) => (
//                 <div
//                   key={index}
//                   className="bg-gray-50 p-4 rounded-lg shadow-sm flex justify-between items-start"
//                 >

//                   <div>
//                     <h3 className="font-bold text-lg text-blue-600">
//                       {user.name}
//                     </h3>

//                     <p className="text-gray-700">{user.email}</p>

//                     <p className="text-gray-600 mt-1">
//                       {user.message}
//                     </p>
//                   </div>

//                   <button
//                     onClick={() => deleteUser(index)}
//                     className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
//                   >
//                     Delete
//                   </button>

//                 </div>
//               ))
//             )
//           }

//         </div>

//       </div>

//     </div>
//   )
// }

// export default App