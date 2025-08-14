import axios from "axios";

import { createContext,useState } from "react";

export const CommentContext = createContext()

export const RatingProvider = ({children}) => {

    const [comment, setComment] = useState([])

    const getComment = async () => {
        try {
            const res = await axios.get('https://dummyjson.com/comments')
            console.log(res);
            setComment(res.data.comments)
        } catch (error) {
            console.log(error);
        }
    }

    return(
        <CommentContext.Provider value={{comment,getComment}}>
            {children}
        </CommentContext.Provider>
    )
}