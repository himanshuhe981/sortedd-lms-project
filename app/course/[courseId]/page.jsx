'use client'
import React from 'react'
import { useParams } from 'next/navigation';
import Dashboard from '@/app/dashboard/page';
import DashboardHeader from '@/app/dashboard/_components/DashboardHeader';
import axios from 'axios';
import { useEffect,useState } from 'react';
import CourseIntroCard from './_components/CourseIntroCard';
import StudyMaterialSection from './_components/StudyMaterialSection';
import ChaptersList from './_components/ChaptersList';


function Course() {
    const {courseId}=useParams();
    const [course,setCourse]=useState();
    

    useEffect(() => {
        GetCourse();
    }, []);
    


    
    const GetCourse=async()=>{
        const result=await axios.get('/api/courses?courseId='+courseId);
        console.log(result);
        setCourse(result.data.result);
        
        
    }
    
  return (
    <div>
        
        <div className='' >
            {/* Course Intro */ }
            <CourseIntroCard course={course}></CourseIntroCard>
            <hr className='mb-6 mt-8 border-t-2 border-dotted border-black'/>
            {/* study Materials list */ }
            <StudyMaterialSection courseId={courseId} course={course}></StudyMaterialSection>
            {/* chapter list */ }
            <ChaptersList course={course}></ChaptersList>
        </div>
    </div>
  )
}

export default Course


//------------------------chat gpt version-------------

