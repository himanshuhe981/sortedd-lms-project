// import React from 'react'
// import Image from 'next/image'
// import { Progress } from '@/components/ui/progress'
// import { Button } from '@/components/ui/button'
// import { RefreshCcw } from 'lucide-react'
// import Link from 'next/link'
// import { CometCard } from '@/components/ui/comet-card'
// import { Spinner } from '@/components/ui/shadcn-io/spinner'

// function CourseCardItem({course}) {
//   return (
    
//     <CometCard rotateDepth={5} translateDepth={8} className={''}>
//         <div className='rounded-4xl p-8 border  border-black hover:border-[#BCE94C] hover:border-3'>
//             {/* <div className='flex justify-between items-center'>
//                 <Image src={'/knowledge.png'} alt='course_logo' height={50} width={50}></Image>
//                 <h2 className='text-[10px] p-1 px-2 rounded-full text-primary'>20-DEC-2024</h2>
//             </div> */}
//             <h2 className="text-2xl font-semibold mt-3 line-clamp-2">
//                 {course?.courseLayout?.course_summary?.title}
//             </h2>

//   <         p className="text-[#3e4a20] mt-4 text-lg line-clamp-4">
//                 {course?.courseLayout?.course_summary?.description}
//             </p>

//             <p className="text-m text-black mt-3 mb-4">Estimated Time:
//                 {course?.courseLayout?.course_summary?.estimated_total_time}
//             </p>
//             <div className='mt-2'>
//                 <Progress value={15} ></Progress>
//             </div>
//             <div className='flex justify-end mt-4 text-sm'>
//                 {course?.status=='Generating'?
//                 <h2 className='text-[#577116] flex gap-2 items-center text-lg'>
//                     <Spinner className='h-6 w-6'/>
//                     Generating</h2>
//                 :<Link href={'/course/'+course?.courseId}><Button className={'bg-black hover:bg-[#BCE94C] hover:text-black'}>View</Button></Link>
//                 }
//             </div>
//         </div></CometCard>
    
//   )
// }

// export default CourseCardItem


//----------------------------Responsive Version-----------------------

// import React from 'react'
// import Image from 'next/image'
// import { Progress } from '@/components/ui/progress'
// import { Button } from '@/components/ui/button'
// import Link from 'next/link'
// import { CometCard } from '@/components/ui/comet-card'
// import { Spinner } from '@/components/ui/shadcn-io/spinner'

// function CourseCardItem({ course }) {
//     const estimatedTime = course?.courseLayout?.course_summary?.estimated_total_time || 'Not specified';
//     const title = course?.courseLayout?.course_summary?.title || 'Untitled Course';
//     const description = course?.courseLayout?.course_summary?.description || 'No description available';

//     return (
//         <CometCard rotateDepth={5} translateDepth={8} className="w-full">
//             <div className='rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 border border-black hover:border-[#BCE94C] hover:border-2 transition-all duration-300 bg-white h-full flex flex-col'>
//                 {/* Course Header */}
//                 <div className="flex-grow">
//                     <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-black line-clamp-2 leading-tight">
//                         {title}
//                     </h2>

//                     <p className="text-gray-600 mt-3 sm:mt-4 text-sm sm:text-base line-clamp-3 leading-relaxed">
//                         {description}
//                     </p>

//                     <p className="text-sm sm:text-base text-black mt-3 sm:mt-4 mb-3 sm:mb-4">
//                         Estimated Time: {estimatedTime}
//                     </p>
//                 </div>

//                 {/* Progress Bar */}
//                 <div className='mt-3 sm:mt-4'>
//                     <Progress value={15} className="h-2" />
//                 </div>

//                 {/* Action Button */}
//                 <div className='flex justify-end mt-4 sm:mt-6'>
//                     {course?.status === 'Generating' ? (
//                         <div className='text-[#577116] flex gap-2 items-center text-sm sm:text-base'>
//                             <Spinner className='h-4 w-4 sm:h-5 sm:w-5' />
//                             Generating
//                         </div>
//                     ) : (
//                         <Link href={'/course/' + course?.courseId} className="w-full sm:w-auto">
//                             <Button 
//                                 className='w-full sm:w-auto bg-black hover:bg-[#BCE94C] hover:text-black text-white transition-colors duration-300 px-4 sm:px-6 py-2 text-sm sm:text-base'
//                             >
//                                 View Course
//                             </Button>
//                         </Link>
//                     )}
//                 </div>
//             </div>
//         </CometCard>
//     )
// }

// export default CourseCardItem

//---------------------

// import React from 'react'
// import Image from 'next/image'
// import { Progress } from '@/components/ui/progress'
// import { Button } from '@/components/ui/button'
// import Link from 'next/link'
// import { CometCard } from '@/components/ui/comet-card'
// import { Spinner } from '@/components/ui/shadcn-io/spinner'
// import { Clock, BookOpen, BarChart3, Target, ChevronRight, Play } from 'lucide-react'

// function CourseCardItem({ course }) {
//     // Extract data from your actual database structure
//     const courseSummary = course?.courseLayout?.course_summary || {};
//     const estimatedTime = courseSummary?.estimated_total_time || 'Not specified';
//     const title = courseSummary?.title || course?.name || 'Untitled Course';
//     const description = courseSummary?.description || 'No description available';
    
//     // Get modules count from actual course structure
//     const modulesCount = course?.courseLayout?.modules?.length || 
//                         course?.modules?.length || 
//                         0;
    
//     // Get progress from database (you have progress field in your table)
//     const progress = course?.progress || 0;
    
//     // Get difficulty from database (you have difficulty field)
//     const difficulty = course?.difficulty || 'Beginner';
    
//     // Get status from database
//     const status = course?.status || 'Ready';

//     // Difficulty color mapping
//     const difficultyColors = {
//         'Easy': 'text-green-600 bg-green-50 border-green-200',
//         'Medium': 'text-yellow-600 bg-yellow-50 border-yellow-200',
//         'Hard': 'text-red-600 bg-red-50 border-red-200',
//         'Beginner': 'text-blue-600 bg-blue-50 border-blue-200'
//     };

//     const difficultyColor = difficultyColors[difficulty] || difficultyColors['Beginner'];

//     return (
//         <CometCard rotateDepth={3} translateDepth={5} className="w-full">
//             <div className='rounded-2xl lg:rounded-3xl p-6 border-2 border-gray-200 hover:border-[#BCE94C] transition-all duration-300 bg-white h-full flex flex-col group hover:shadow-lg'>
                
//                 {/* Header Section */}
//                 <div className="flex items-start justify-between mb-4 pb-4 border-b border-gray-100">
//                     <div className="flex items-start gap-3 flex-1">
//                         <div className="p-2 bg-black rounded-lg group-hover:bg-[#BCE94C] transition-colors duration-300 shrink-0">
//                             <BookOpen className="w-5 h-5 text-white group-hover:text-black" />
//                         </div>
//                         <div className="flex-1 min-w-0">
//                             <h2 className="text-lg font-bold text-gray-900 line-clamp-2 leading-tight group-hover:text-gray-800 transition-colors">
//                                 {title}
//                             </h2>
//                             <p className="text-gray-500 text-sm mt-1 line-clamp-1">
//                                 {description.split('.')[0]}.
//                             </p>
//                         </div>
//                     </div>
                    
//                     {/* Difficulty Badge */}
//                     <div className={`px-3 py-1 rounded-full text-xs font-medium border ${difficultyColor} shrink-0 ml-2`}>
//                         {difficulty}
//                     </div>
//                 </div>

//                 {/* Course Description */}
//                 <div className="mb-6 flex-grow">
//                     <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
//                         {description}
//                     </p>
//                 </div>

//                 {/* Stats Grid with Modern Separators */}
//                 <div className="grid grid-cols-2 gap-4 mb-6">
//                     {/* Time */}
//                     <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
//                         <div className="p-2 bg-white rounded-lg border border-gray-200">
//                             <Clock className="w-4 h-4 text-gray-600" />
//                         </div>
//                         <div>
//                             <div className="text-gray-500 text-xs font-medium">Duration</div>
//                             <div className="text-gray-900 font-semibold text-sm">{estimatedTime}</div>
//                         </div>
//                     </div>

//                     {/* Modules */}
//                     <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
//                         <div className="p-2 bg-white rounded-lg border border-gray-200">
//                             <Target className="w-4 h-4 text-gray-600" />
//                         </div>
//                         <div>
//                             <div className="text-gray-500 text-xs font-medium">Modules</div>
//                             <div className="text-gray-900 font-semibold text-sm">{modulesCount}</div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Progress Section */}
//                 <div className='mb-6 space-y-3'>
//                     <div className="flex justify-between items-center">
//                         <span className="text-sm font-medium text-gray-700">Course Progress</span>
//                         <span className="text-sm font-bold text-gray-900">{progress}%</span>
//                     </div>
//                     <div className="space-y-2">
//                         <Progress 
//                             value={progress} 
//                             className="h-2 bg-gray-200 [&>div]:bg-gradient-to-r [&>div]:from-[#BCE94C] [&>div]:to-[#a8df32]" 
//                         />
//                         <div className="flex justify-between text-xs text-gray-500">
//                             <span>Not started</span>
//                             <span>Completed</span>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Action Button */}
//                 <div className='mt-auto pt-4 border-t border-gray-100'>
//                     {status === 'Generating' ? (
//                         <div className='flex items-center justify-center gap-3 py-3 px-4 border-2 border-[#577116] rounded-lg bg-[#577116]/10'>
//                             <Spinner className='h-4 w-4 text-[#577116] animate-spin' />
//                             <span className="text-[#577116] font-medium text-sm">Generating Course</span>
//                         </div>
//                     ) : (
//                         <Link href={'/course/' + course?.courseId} className="block">
//                             <Button 
//                                 className='w-full bg-black hover:bg-[#BCE94C] hover:text-black text-white transition-all duration-300 py-3 text-sm font-semibold group/btn relative overflow-hidden'
//                             >
//                                 <div className="flex items-center justify-center gap-2">
//                                     <Play className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
//                                     <span>Continue Learning</span>
//                                 </div>
                                
//                                 {/* Progress indicator on button */}
//                                 {progress > 0 && (
//                                     <div 
//                                         className="absolute bottom-0 left-0 h-1 bg-[#BCE94C]/30 transition-all duration-300"
//                                         style={{ width: `${progress}%` }}
//                                     />
//                                 )}
//                             </Button>
//                         </Link>
//                     )}
//                 </div>

//                 {/* Status Indicator */}
//                 {status !== 'Generating' && progress > 0 && (
//                     <div className="absolute top-4 right-4">
//                         <div className="w-3 h-3 bg-[#BCE94C] rounded-full animate-pulse"></div>
//                     </div>
//                 )}
//             </div>
//         </CometCard>
//     )
// }

// export default CourseCardItem

//-----------------

import React from 'react'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { CometCard } from '@/components/ui/comet-card'
import { Spinner } from '@/components/ui/shadcn-io/spinner'
import { Clock, BookOpen, BarChart3, Target, Play } from 'lucide-react'

function CourseCardItem({ course }) {
    // Extract data from your actual database structure
    const courseLayout = course?.courseLayout || {};
    const courseSummary = courseLayout?.course_summary || {};
    
    const estimatedTime = courseSummary?.estimated_total_time || 'Not specified';
    const title = courseSummary?.title || course?.topic || 'Untitled Course';
    const description = courseSummary?.description || 'No description available';
    
    // Get chapters count directly from courseLayout.chapters array
    const chaptersCount = courseLayout?.chapters?.length || 0;
    
    // Get progress from database
    const progress = course?.progress || 0;
    
    // Get actual difficulty from database - using difficultyLevel field from STUDY_MATERIAL_TABLE
    const difficulty = course?.difficultyLevel || 'Easy';
    
    // Get status from database
    const status = course?.status || 'Ready';

    // Difficulty color mapping based on your database values
    const difficultyColors = {
        'Easy': 'text-green-600 bg-green-50 border-green-200',
        'Medium': 'text-yellow-600 bg-yellow-50 border-yellow-200',
        'Hard': 'text-red-600 bg-red-50 border-red-200'
    };

    const difficultyColor = difficultyColors[difficulty] || difficultyColors['Easy'];

    // Truncate description to avoid repetition
    const truncatedDescription = description.length > 120 
        ? description.substring(0, 120) + '...' 
        : description;

    return (
        <CometCard rotateDepth={3} translateDepth={5} className="w-full">
            <div className='rounded-2xl lg:rounded-3xl p-6 border-2 border-gray-200 hover:border-[#BCE94C] transition-all duration-300 bg-white h-full flex flex-col group hover:shadow-lg'>
                
                {/* Header Section */}
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-3 flex-1">
                        <div className="p-2 bg-black rounded-lg group-hover:bg-[#BCE94C] transition-colors duration-300 shrink-0">
                            <BookOpen className="w-5 h-5 text-white group-hover:text-black" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <h2 className="text-lg font-bold text-gray-900 line-clamp-2 leading-tight group-hover:text-gray-800 transition-colors mb-2">
                                {title}
                            </h2>
                            
                            {/* Single description line - no repetition */}
                            <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                                {truncatedDescription}
                            </p>
                        </div>
                    </div>
                    
                    {/* Difficulty Badge - using difficultyLevel from STUDY_MATERIAL_TABLE */}
                    <div className={`px-3 py-1 rounded-full text-xs font-medium border ${difficultyColor} shrink-0 ml-2`}>
                        {difficulty}
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                    {/* Time */}
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="p-2 bg-white rounded-lg border border-gray-200">
                            <Clock className="w-4 h-4 text-gray-600" />
                        </div>
                        <div>
                            <div className="text-gray-500 text-xs font-medium">Duration</div>
                            <div className="text-gray-900 font-semibold text-sm">{estimatedTime}</div>
                        </div>
                    </div>

                    {/* Chapters - Now correctly shows the count from courseLayout.chapters */}
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="p-2 bg-white rounded-lg border border-gray-200">
                            <Target className="w-4 h-4 text-gray-600" />
                        </div>
                        <div>
                            <div className="text-gray-500 text-xs font-medium">Chapters</div>
                            <div className="text-gray-900 font-semibold text-sm">
                                {chaptersCount}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Progress Section */}
                <div className='mb-4 space-y-2'>
                    <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Course Progress</span>
                        <span className="text-sm font-bold text-gray-900">{progress}%</span>
                    </div>
                    <Progress 
                        value={progress} 
                        className="h-2 bg-gray-200 [&>div]:bg-gradient-to-r [&>div]:from-[#BCE94C] [&>div]:to-[#a8df32]" 
                    />
                </div>

                {/* Action Button */}
                <div className='mt-auto pt-4 border-t border-gray-100'>
                    {status === 'Generating' ? (
                        <div className='flex items-center justify-center gap-3 py-3 px-4 border-2 border-[#577116] rounded-lg bg-[#577116]/10'>
                            <Spinner className='h-4 w-4 text-[#577116] animate-spin' />
                            <span className="text-[#577116] font-medium text-sm">Generating Course</span>
                        </div>
                    ) : (
                        <Link href={'/course/' + course?.courseId} className="block">
                            <Button 
                                className='w-full bg-black hover:bg-[#BCE94C] hover:text-black text-white transition-all duration-300 py-3 text-sm font-semibold group/btn relative overflow-hidden'
                            >
                                <div className="flex items-center justify-center gap-2">
                                    <Play className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
                                    <span>{progress > 0 ? 'Continue Learning' : 'Start Learning'}</span>
                                </div>
                                
                                {/* Progress indicator on button */}
                                {progress > 0 && (
                                    <div 
                                        className="absolute bottom-0 left-0 h-1 bg-[#BCE94C]/30 transition-all duration-300"
                                        style={{ width: `${progress}%` }}
                                    />
                                )}
                            </Button>
                        </Link>
                    )}
                </div>

                {/* Status Indicator for in-progress courses */}
                {status !== 'Generating' && progress > 0 && progress < 100 && (
                    <div className="absolute top-4 right-4">
                        <div className="w-3 h-3 bg-[#BCE94C] rounded-full animate-pulse" 
                             title="In Progress" />
                    </div>
                )}
            </div>
        </CometCard>
    )
}

export default CourseCardItem