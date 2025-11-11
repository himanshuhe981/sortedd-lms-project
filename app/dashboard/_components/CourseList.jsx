// 'use client'
// import axios from 'axios'
// import React, { useContext, useEffect, useState } from 'react'
// import { useUser } from '@clerk/nextjs';
// import { eq } from 'drizzle-orm';
// import CourseCardItem from './CourseCardItem';
// import { Button } from '@/components/ui/stateful-button';
// import { RefreshCw } from 'lucide-react';
// import { CourseCountContext } from '@/app/_context/CourseCountContext';

// function CourseList() {

//     const {user}=useUser();

//     const[couseList,setCourseList]=useState([]);
//     const[loading,setLoading]=useState(false);
//     const {totalCourse,setTotalCourse}=useContext(CourseCountContext);


//     useEffect(()=>{
//         user&&GetCourseList();
//     },[user])

//     const GetCourseList=async()=>{
//         setLoading(true);
//         const result=await axios.post('/api/courses',
//             {createdBy:user?.primaryEmailAddress.emailAddress})
//             console.log(result);
//             setCourseList(result.data.result);
//             setLoading(false);
//             setTotalCourse(result.data.result?.length);
//     }

//   return (
//     <div className='mt-10 mx-12'>
//         <h2 className='font-semibold text-2xl flex justify-between items-center pr-4 mb-6'>Your Courses


//             <Button onClick={GetCourseList} className={'bg-transparent text-lg text-black border-2 border-black'}> Refresh</Button>
            
//         </h2>
//         <hr className='mb-8 border-t-2 border-solid border-gray-400 '/>
//         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 mt-4 mr-4 mb-4 gap-12 '>
//             {loading==false? couseList?.map((course,index)=>(
//                 <CourseCardItem course={course} key={index}></CourseCardItem>
//             ))
//         :[1,2,3,4,5,6].map((item,index)=>(
//             <div key={index} className='h-56 w-full bg-slate-200 rounded-lg animate-pulse'>

//             </div>
//         ))}
//         </div>
//     </div>
//   )
// }

// export default CourseList

//-------------------Responsiv version-----------------------

'use client'
import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { useUser } from '@clerk/nextjs';
import CourseCardItem from './CourseCardItem';
import { Button } from '@/components/ui/stateful-button';
import { RefreshCw } from 'lucide-react';
import { CourseCountContext } from '@/app/_context/CourseCountContext';

function CourseList() {
    const { user } = useUser();
    const [courseList, setCourseList] = useState([]);
    const [loading, setLoading] = useState(false);
    const { totalCourse, setTotalCourse } = useContext(CourseCountContext);

    useEffect(() => {
        user && GetCourseList();
    }, [user])

    const GetCourseList = async () => {
        setLoading(true);
        try {
            const result = await axios.post('/api/courses', {
                createdBy: user?.primaryEmailAddress?.emailAddress
            });
            console.log(result);
            setCourseList(result.data.result);
            setTotalCourse(result.data.result?.length || 0);
        } catch (error) {
            console.error('Error fetching courses:', error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className='mt-6 lg:mt-10 mx-4 sm:mx-6 lg:mx-12'>
            {/* Header Section */}
            <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6'>
                <h2 className='font-semibold text-xl sm:text-2xl lg:text-3xl text-black'>
                    Your Courses
                </h2>
                <Button 
                    onClick={GetCourseList} 
                    className='bg-transparent text-sm sm:text-base lg:text-lg text-black border border-black  transition-colors px-4 py-2'
                >
                    
                    Refresh
                </Button>
            </div>
            
            <hr className='mb-6 lg:mb-8 border-t border-solid border-gray-300' />
            
            {/* Course Grid */}
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8'>
                {!loading ? (
                    courseList?.length > 0 ? (
                        courseList.map((course, index) => (
                            <CourseCardItem course={course} key={index} />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-12">
                            <p className="text-gray-500 text-lg">No courses found. Create your first course!</p>
                        </div>
                    )
                ) : (
                    // Loading Skeleton
                    Array.from({ length: 6 }).map((_, index) => (
                        <div 
                            key={index} 
                            className='h-48 sm:h-56 w-full bg-gray-200 rounded-lg animate-pulse'
                        />
                    ))
                )}
            </div>
        </div>
    )
}

export default CourseList

