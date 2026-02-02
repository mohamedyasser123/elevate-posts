import React, { useEffect, useState } from 'react'
import { api } from "../services/api";

export const usePosts=()=>{
    const [posts,setPosts]=useState([]);
    const[loading,setLoading]=useState(false);
    const [error,setError]=useState(null);
    useEffect(()=>{
        const fetchPosts=async()=>{
            try{
                setLoading(true);
                const res=await api.get("/posts");
                setPosts(res.data);

            }catch(err){
                if (err.name !== 'CanceledError') {
                    setError("Failed to fetch posts");
                    console.error(err); 
                }
            }finally{
                setLoading(false)
            }
        }
        fetchPosts(); 

    },[])
    return {posts,loading,error}
};