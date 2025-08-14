import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Navbar from "../components/Navbar"
import { Link } from "react-router-dom"
import { Button } from "../components/ui/button"

const UserTestimonialsPage = () => {

    const [comment,setComment] = useState({})
    const {id} = useParams()

    const [users,setUsers] = useState({})

    const fetchUsers = async() => {
        try {
            const res = await axios.get(`https://reqres.in/api/users/${id}`,{
                headers:{
                    "Content-Type":"application/json",
                    "x-api-key" : "reqres-free-v1"
                }
            })
            console.log(res.data);
            setUsers(res.data.data)
        } catch (error) {
            
        }
    }

    const getCommentDetail = async () => {
        try {
            const response = await axios.get(`https://dummyjson.com/comments/${id}`)
            console.log(response);
            setComment(response.data)
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchUsers(),getCommentDetail()
    },[])



    return(
        <div className="min-h-screen bg-gray-100">
            <Navbar />

      <div className="max-w-6xl mx-auto p-4 mt-[135px]">
        <h1 className="text-4xl font-bold text-center mb-4">User Detail Page</h1>
        <Link to={'/'} className="absolute right-10">
            <Button className='bg-yellow-300 hover:bg-black hover:text-yellow-300 hover:cursor-pointer'>Back</Button>
        </Link>
        <p className="text-center text-gray-600 mb-10">Product ID: {id}</p>

        <div className="bg-white rounded-xl shadow-lg p-6 grid md:grid-cols-2 gap-6">
          <div className="flex justify-around items-center">
            <img
              src={users.avatar}
              alt={users.title}
              className="rounded-lg "
            />
          </div>

          <div>
            <h2 className="text-3xl font-semibold text-gray-800 mb-2"> Email: {users.email}</h2>
            <p className="text-xl font-semibold text-gray-800 mb-2">First Name: {users.first_name}</p>
            <p className="text-xl font-semibold text-gray-800 mb-2">Last Name: {users.last_name}</p>


          </div>
         <h2 className="lg:ml-50 text-[20px] font-[poppins]">comment</h2>
        <p className="font-[poppins]">"{comment.body}"</p>
          
        </div>

         <div className="flex justify-around bg-amber-200 h-5 rounded-b-2xl">

          </div>
      </div>
    </div>
    )
}

export default UserTestimonialsPage