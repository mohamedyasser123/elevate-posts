import React, { useEffect, useState } from 'react'
import { api } from '../services/api';

export const usePostDetails = (id) => {
    const [post,setPost]=useState(null);
    const [loading,setLoading]=useState(true)
    const[error,setError]=useState(null);
    useEffect(()=>{
        const fetchPost=async()=>{
            try{
                const res=await api.get(`/posts/${id}`);
                setPost(res.data);
            }catch(err){
                setError("faild");

            }finally{
                setLoading(false)
            }

        }
        fetchPost();

    },[id]);

  return {post,error,loading}
}
