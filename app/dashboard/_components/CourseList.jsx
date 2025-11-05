'use client'
import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { useUser } from '@clerk/nextjs';
import { eq } from 'drizzle-orm';
import CourseCardItem from './CourseCardItem';
import { Button } from '@/components/ui/button';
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
    <div className='mt-10'>
        <h2 className='font-semibold text-2xl flex justify-between items-center pr-4'>Your Courses
            <Button variant={"otline"} className={'border'}
            
            onClick={GetCourseList}
            > <RefreshCw></RefreshCw> Refresh</Button>
        </h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-4 mr-4 mb-4 gap-5'>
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