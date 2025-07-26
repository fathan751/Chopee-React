import axios from "axios"
import { useEffect, useState } from "react"
import { HighlyData } from "../../api/HighlyData"


const UserDetailPage = () => {

    const HighlyRecData = HighlyData()

    const [users,setUsers] = useState([])
    const [page,setPage] = useState(1)
    const [totalPages,setTotalPages] = useState(2)

    const fetchUsers = async() => {
        try {
            const res = await axios.get(`https://reqres.in/api/users?page=${page}`,{
          headers:{
            "x-api-key" : "reqres-free-v1"
          }
        });
        console.log(res);
        setUsers(res.data.data)
        setTotalPages(res.data.totalPages)
        } catch (error) {
            console.log(error.response.data.error);
        }
    }

    useEffect(() => {
        fetchUsers()
    },[page])


    return(
        <div className="relative w-full bg-amber-300 h-[420px] mt-20 ">
            
            <div className="mx-[70px] lg:mx-[160px]">

                <div className="  flex justify-between">
                <h1 className="lg:text-3xl text-[16px] font-bold mb-4 mt-5">Testimonials</h1>

                <div className="flex gap-4">
                  <button
                    className="mt-5 px-4 py-1 bg-gray-300 text-black rounded disabled:opacity-50"
                    onClick={() => setPage((prev) => prev - 1)}
                    disabled={page === 1}
                  >
                    {'<'}
                  </button>
                  <button
                    className="mt-5 px-4 py- bg-gray-300 text-black rounded disabled:opacity-50"
                    onClick={() => setPage((prev) => prev + 1)} // ini kamu salah arah
                    disabled={page===2}
                  >
                    {'>'}
                  </button>
                </div>
            </div>

        <div className="flex justify-around">
        {users.slice(0,3).map((user) => (
            <div className=" mt-5 text-[14px] lg:text-[26px]">
                <img src={user?.avatar} className="lg:w-[200px] justify-self-center rounded-3xl"/>
                <h1 className="justify-self-center mt-2">{user.first_name} {user.last_name}</h1>
                
            </div>
        ))}
        
    </div>
    
        <div className="flex justify-around mt-2">
            {HighlyRecData.slice(0,3).map((data) => (
                    <p className="text-[14px] lg:text-[26px] bg-white rounded-2xl p-2">{data.context}</p>
                ))}
        </div>
  </div>
  
</div>
    )
}

export default UserDetailPage