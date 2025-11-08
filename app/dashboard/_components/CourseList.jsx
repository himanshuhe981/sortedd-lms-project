'use client'
import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { useUser } from '@clerk/nextjs';
import { eq } from 'drizzle-orm';
import CourseCardItem from './CourseCardItem';
import { Button } from '@/components/ui/stateful-button';
import { RefreshCw } from 'lucide-react';
import { CourseCountContext } from '@/app/_context/CourseCountContext';

function CourseList() {

    const {user}=useUser();

    const[couseList,setCourseList]=useState([]);
    const[loading,setLoading]=useState(false);
    const {totalCourse,setTotalCourse}=useContext(CourseCountContext);


    useEffect(()=>{
        user&&GetCourseList();
    },[user])

    const GetCourseList=async()=>{
        setLoading(true);
        const result=await axios.post('/api/courses',
            {createdBy:user?.primaryEmailAddress.emailAddress})
            console.log(result);
            setCourseList(result.data.result);
            setLoading(false);
            setTotalCourse(result.data.result?.length);
    }

  return (
    <div className='mt-10 mx-12'>
        <h2 className='font-semibold text-2xl flex justify-between items-center pr-4 mb-6'>Your Courses


            <Button onClick={GetCourseList} className={'bg-transparent text-lg text-black border-2 border-black'}> Refresh</Button>
            
        </h2>
        <hr className='mb-8 border-t-2 border-solid border-gray-400 '/>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 mt-4 mr-4 mb-4 gap-12 '>
            {loading==false? couseList?.map((course,index)=>(
                <CourseCardItem course={course} key={index}></CourseCardItem>
            ))
        :[1,2,3,4,5,6].map((item,index)=>(
            <div key={index} className='h-56 w-full bg-slate-200 rounded-lg animate-pulse'>

            </div>
        ))}
        </div>
    </div>
  )
}

export default CourseList