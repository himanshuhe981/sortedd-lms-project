'use client'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useUser } from '@clerk/nextjs';
import { eq } from 'drizzle-orm';
import CourseCardItem from './CourseCardItem';

function CourseList() {

    const {user}=useUser();

    const[couseList,setCourseList]=useState([])

    useEffect(()=>{
        user&&GetCourseList();
    },[user])

    const GetCourseList=async()=>{

        const result=await axios.post('/api/courses',
            {createdBy:user?.primaryEmailAddress.emailAddress})
            console.log(result);
            setCourseList(result.data.result);

    }

  return (
    <div className='mt-10'>
        <h2 className='font-semibold text-2xl'>Your Courses</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-4 mr-4 mb-4 gap-5'>
            {couseList?.map((course,index)=>(
                <CourseCardItem course={course} key={index}></CourseCardItem>
            ))}
        </div>
    </div>
  )
}

export default CourseList