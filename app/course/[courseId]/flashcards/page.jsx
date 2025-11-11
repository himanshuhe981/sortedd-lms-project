// 'use client'
// import axios from 'axios';
// import { useParams } from 'next/navigation'
// import React, { useEffect, useState } from 'react'
// import Flashcarditem from './_components/Flashcarditem';
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel"
// import { Button } from '@/components/ui/button';
// import Link from 'next/link';


// function Flashcards() {

//     const {courseId}=useParams();
//     const [flashcards,setFlashCards]=useState([]);
//     const [isFlipped,setIsFlipped]=useState();
//     const [api,setApi]=useState();

//     useEffect(()=>{
//         GetFlashCards();
//     },[])  
    
//     useEffect(()=>{
//         if(!api)
//         {
//             return ;
//         }
//         api.on('select',()=>{
//             setIsFlipped(false);
//         })
//     },[api])

//     const GetFlashCards=async()=>{
//         const result=await axios.post('/api/study-type',{
//             courseId:courseId,
//             studyType:'Flashcard'
//         });
//         setFlashCards(result?.data);
//         console.log('Flashcard',result.data);
        
//     }

//     const handleClick=()=>{
//         setIsFlipped(!isFlipped)
//     }

//   return (
//     <div>
//         <h2 className='font-bold text-2xl'>Flashcards</h2>
//         <p>Flashcards:Lock in your Concepts!</p>
//         <div className="m-12 p-12  ">
            
//             <Carousel setApi={setApi}>
//                 <CarouselContent >
//                     {flashcards?.content&&flashcards.content?.map((flashcard,index)=>(
//                         <CarouselItem key={index} className="flex items-center justify-center text-center text-lg " ><Flashcarditem handleClick={handleClick} isFlipped={isFlipped} flashcard={flashcard} ></Flashcarditem></CarouselItem>
//                     ))}
//                 </CarouselContent>
//                 <CarouselPrevious />
//                 <CarouselNext />
//             </Carousel>
//             <div className='w-full flex justify-end'>
//                 <Link href={`/course/${courseId}`}><Button variant={'outline'} className={' fixed left-40 bottom-10 z-50 border-2 border-black'}>Go back</Button></Link>
//             </div>
            
//         </div>
//     </div>
//   )
// }

// export default Flashcards

//----------responsive version-------------

// 'use client'
// import axios from 'axios';
// import { useParams } from 'next/navigation'
// import React, { useEffect, useState } from 'react'
// import Flashcarditem from './_components/Flashcarditem';
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
// } from "@/components/ui/carousel"
// import { Button } from '@/components/ui/button';
// import Link from 'next/link';

// function Flashcards() {
//     const {courseId}=useParams();
//     const [flashcards,setFlashCards]=useState([]);
//     const [isFlipped,setIsFlipped]=useState(false);
//     const [api,setApi]=useState();
//     const [currentIndex, setCurrentIndex] = useState(0);
//     const [totalCards, setTotalCards] = useState(0);

//     useEffect(()=>{
//         GetFlashCards();
//     },[])  
    
//     useEffect(()=>{
//         if(!api) return;
        
//         api.on('select',()=>{
//             setIsFlipped(false);
//             setCurrentIndex(api.selectedScrollSnap());
//         });

//         // Set total cards only when flashcards are loaded
//         if (flashcards?.content) {
//             setTotalCards(flashcards.content.length);
//         }
//     },[api, flashcards])

//     const GetFlashCards=async()=>{
//         try {
//             const result=await axios.post('/api/study-type',{
//                 courseId:courseId,
//                 studyType:'Flashcard'
//             });
//             setFlashCards(result?.data);
//             setTotalCards(result?.data?.content?.length || 0);
//         } catch (error) {
//             console.error('Failed to fetch flashcards:', error);
//         }
//     }

//     const handleClick=()=>{
//         setIsFlipped(!isFlipped);
//     }

//     const handleNext = () => {
//         if (api && currentIndex < totalCards - 1) {
//             api.scrollNext();
//         }
//     }

//     const handlePrev = () => {
//         if (api && currentIndex > 0) {
//             api.scrollPrev();
//         }
//     }

//     const progress = totalCards > 0 ? ((currentIndex + 1) / totalCards) * 100 : 0;

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//         {/* Header */}
//         <div className="max-w-4xl mx-auto mb-8">
//             <div className="text-center mb-8">
//                 <h1 className='text-3xl font-bold text-gray-900 mb-3'>Flashcards</h1>
//                 <p className="text-gray-600 text-lg">Flip the cards to test your knowledge</p>
//             </div>

//             {/* Progress */}
//             <div className="flex items-center justify-between mb-2">
//                 <span className="text-sm text-gray-600">
//                     Card {totalCards > 0 ? currentIndex + 1 : 0} of {totalCards}
//                 </span>
//                 <span className="text-sm text-gray-600">
//                     {Math.round(progress)}% Complete
//                 </span>
//             </div>
            
//             {/* Progress Bar */}
//             <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
//                 <div 
//                     className="bg-[#BCE94C] h-2 rounded-full transition-all duration-500 ease-out"
//                     style={{ width: `${progress}%` }}
//                 />
//             </div>
//         </div>

//         {/* Main Carousel */}
//         <div className="max-w-2xl mx-auto">
//             <Carousel setApi={setApi} className="w-full">
//                 <CarouselContent>
//                     {flashcards?.content && flashcards.content?.map((flashcard,index)=>(
//                         <CarouselItem key={index} className="flex items-center justify-center">
//                             <Flashcarditem 
//                                 handleClick={handleClick} 
//                                 isFlipped={isFlipped} 
//                                 flashcard={flashcard}
//                             />
//                         </CarouselItem>
//                     ))}
//                 </CarouselContent>
//             </Carousel>

//             {/* Navigation Controls */}
//             <div className="flex justify-center gap-4 mt-8">
//                 <Button
//                     onClick={handlePrev}
//                     disabled={currentIndex === 0}
//                     variant="outline"
//                     className="border border-gray-300 text-gray-700 hover:border-[#BCE94C] hover:text-[#BCE94C] px-6 py-2 disabled:opacity-40"
//                 >
//                     Previous
//                 </Button>
                
//                 <Button
//                     onClick={() => setIsFlipped(!isFlipped)}
//                     variant="outline"
//                     className="border border-gray-300 text-gray-700 hover:border-[#BCE94C] hover:text-[#BCE94C] px-6 py-2"
//                 >
//                     {isFlipped ? 'Show Question' : 'Show Answer'}
//                 </Button>
                
//                 <Button
//                     onClick={handleNext}
//                     disabled={currentIndex === totalCards - 1}
//                     variant="outline"
//                     className="border border-gray-300 text-gray-700 hover:border-[#BCE94C] hover:text-[#BCE94C] px-6 py-2 disabled:opacity-40"
//                 >
//                     Next
//                 </Button>
//             </div>
//         </div>

//         {/* Back Button */}
//         <div className="fixed bottom-6 left-6">
//             <Link href={`/course/${courseId}`}>
//                 <Button 
//                     variant={'outline'} 
//                     className={'border border-gray-300 text-gray-700 hover:border-[#BCE94C] hover:text-[#BCE94C] bg-white shadow-sm'}
//                 >
//                     ← Back to Course
//                 </Button>
//             </Link>
//         </div>
//     </div>
//   )
// }

// export default Flashcards

// --------------------




// 'use client'
// import axios from 'axios';
// import { useParams } from 'next/navigation'
// import React, { useEffect, useState } from 'react'
// import Flashcarditem from './_components/Flashcarditem';
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
// } from "@/components/ui/carousel"
// import { Button } from '@/components/ui/button';
// import Link from 'next/link';

// function Flashcards() {
//     const {courseId}=useParams();
//     const [flashcards,setFlashCards]=useState([]);
//     const [isFlipped,setIsFlipped]=useState(false);
//     const [api,setApi]=useState();
//     const [currentIndex, setCurrentIndex] = useState(0);
//     const [totalCards, setTotalCards] = useState(0);

//     useEffect(()=>{
//         GetFlashCards();
//     },[])  
    
//     useEffect(()=>{
//         if(!api) return;
        
//         api.on('select',()=>{
//             setIsFlipped(false);
//             setCurrentIndex(api.selectedScrollSnap());
//         });

//         if (flashcards?.content) {
//             setTotalCards(flashcards.content.length);
//         }
//     },[api, flashcards])

//     const GetFlashCards=async()=>{
//         try {
//             const result=await axios.post('/api/study-type',{
//                 courseId:courseId,
//                 studyType:'Flashcard'
//             });
//             setFlashCards(result?.data);
//             setTotalCards(result?.data?.content?.length || 0);
//         } catch (error) {
//             console.error('Failed to fetch flashcards:', error);
//         }
//     }

//     const handleClick=()=>{
//         setIsFlipped(!isFlipped);
//     }

//     const handleNext = () => {
//         if (api && currentIndex < totalCards - 1) {
//             api.scrollNext();
//         }
//     }

//     const handlePrev = () => {
//         if (api && currentIndex > 0) {
//             api.scrollPrev();
//         }
//     }

//     const progress = totalCards > 0 ? ((currentIndex + 1) / totalCards) * 100 : 0;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 p-6 relative overflow-hidden">
//         {/* Background Elements */}
//         <div className="absolute top-0 left-0 w-72 h-72 bg-[#BCE94C]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
//         <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#BCE94C]/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
        
//         {/* Header */}
//         <div className="max-w-4xl mx-auto mb-8 relative z-10">
//             <div className="text-center mb-8">
//                 <h1 className='text-3xl font-bold text-gray-900 mb-3'>Flashcards</h1>
//                 <p className="text-gray-600 text-lg">Flip the cards to test your knowledge</p>
//             </div>

//             {/* Progress */}
//             <div className="flex items-center justify-between mb-3">
//                 <span className="text-sm font-medium text-gray-700">
//                     Card {totalCards > 0 ? currentIndex + 1 : 0} of {totalCards}
//                 </span>
//                 <span className="text-sm font-medium text-gray-700">
//                     {Math.round(progress)}% Complete
//                 </span>
//             </div>
            
//             {/* Progress Bar */}
//             <div className="w-full bg-gray-200/80 rounded-full h-2.5 mb-8 backdrop-blur-sm">
//                 <div 
//                     className="bg-gradient-to-r from-[#BCE94C] to-[#a8df32] h-2.5 rounded-full transition-all duration-700 ease-out shadow-sm"
//                     style={{ width: `${progress}%` }}
//                 />
//             </div>
//         </div>

//         {/* Main Carousel */}
//         <div className="max-w-2xl mx-auto relative z-10">
//             <Carousel setApi={setApi} className="w-full">
//                 <CarouselContent>
//                     {flashcards?.content && flashcards.content?.map((flashcard,index)=>(
//                         <CarouselItem key={index} className="flex items-center justify-center">
//                             <Flashcarditem 
//                                 handleClick={handleClick} 
//                                 isFlipped={isFlipped} 
//                                 flashcard={flashcard}
//                                 isActive={currentIndex === index}
//                             />
//                         </CarouselItem>
//                     ))}
//                 </CarouselContent>
//             </Carousel>

//             {/* Navigation Controls */}
//             <div className="flex justify-center gap-4 mt-12">
//                 <Button
//                     onClick={handlePrev}
//                     disabled={currentIndex === 0}
//                     variant="outline"
//                     className="border-2 border-gray-300 text-gray-700 hover:border-[#BCE94C] hover:text-[#BCE94C] hover:scale-105 px-8 py-3 disabled:opacity-40 transition-all duration-300 backdrop-blur-sm bg-white/80"
//                 >
//                     ← Previous
//                 </Button>
                
//                 <Button
//                     onClick={() => setIsFlipped(!isFlipped)}
//                     variant="outline"
//                     className="border-2 border-gray-300 text-gray-700 hover:border-[#BCE94C] hover:text-[#BCE94C] hover:scale-105 px-8 py-3 transition-all duration-300 backdrop-blur-sm bg-white/80"
//                 >
//                     {isFlipped ? 'Show Question' : 'Show Answer'}
//                 </Button>
                
//                 <Button
//                     onClick={handleNext}
//                     disabled={currentIndex === totalCards - 1}
//                     variant="outline"
//                     className="border-2 border-gray-300 text-gray-700 hover:border-[#BCE94C] hover:text-[#BCE94C] hover:scale-105 px-8 py-3 disabled:opacity-40 transition-all duration-300 backdrop-blur-sm bg-white/80"
//                 >
//                     Next →
//                 </Button>
//             </div>
//         </div>

//         {/* Back Button */}
//         <div className="fixed bottom-6 left-6 z-20">
//             <Link href={`/course/${courseId}`}>
//                 <Button 
//                     variant={'outline'} 
//                     className={'border-2 border-gray-300 text-gray-700 hover:border-[#BCE94C] hover:text-[#BCE94C] hover:scale-105 bg-white/80 backdrop-blur-sm shadow-sm transition-all duration-300'}
//                 >
//                     ← Back to Course
//                 </Button>
//             </Link>
//         </div>
//     </div>
//   )
// }

// export default Flashcards

'use client'
import axios from 'axios';
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import Flashcarditem from './_components/Flashcarditem';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, RotateCcw, Home } from 'lucide-react';

function Flashcards() {
    const {courseId}=useParams();
    const [flashcards,setFlashCards]=useState([]);
    const [isFlipped,setIsFlipped]=useState(false);
    const [api,setApi]=useState();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [totalCards, setTotalCards] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(()=>{
        GetFlashCards();
    },[])  
    
    useEffect(()=>{
        if(!api) return;
        
        api.on('select',()=>{
            setIsFlipped(false);
            setCurrentIndex(api.selectedScrollSnap());
        });

        if (flashcards?.content) {
            setTotalCards(flashcards.content.length);
        }
    },[api, flashcards])

    const GetFlashCards=async()=>{
        try {
            setIsLoading(true);
            const result=await axios.post('/api/study-type',{
                courseId:courseId,
                studyType:'Flashcard'
            });
            setFlashCards(result?.data);
            setTotalCards(result?.data?.content?.length || 0);
        } catch (error) {
            console.error('Failed to fetch flashcards:', error);
        } finally {
            setIsLoading(false);
        }
    }

    const handleClick=()=>{
        setIsFlipped(!isFlipped);
    }

    const handleNext = () => {
        if (api && currentIndex < totalCards - 1) {
            api.scrollNext();
        }
    }

    const handlePrev = () => {
        if (api && currentIndex > 0) {
            api.scrollPrev();
        }
    }

    const handleRestart = () => {
        if (api) {
            api.scrollTo(0);
            setIsFlipped(false);
            setCurrentIndex(0);
        }
    }

    const progress = totalCards > 0 ? ((currentIndex + 1) / totalCards) * 100 : 0;

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#BCE94C] mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading flashcards...</p>
                </div>
            </div>
        );
    }

    if (!flashcards?.content || flashcards.content.length === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">📚</div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">No Flashcards Available</h2>
                    <p className="text-gray-600 mb-6">Flashcards haven't been generated for this course yet.</p>
                    <Link href={`/course/${courseId}`}>
                        <Button className="bg-black hover:bg-[#BCE94C] hover:text-black text-white">
                            Back to Course
                        </Button>
                    </Link>
                </div>
            </div>
        );
    }

  return (
    <div className="min-h-screen bg-white p-6 relative overflow-hidden">
        {/* Dot Background */}
        <div className={cn(
            "absolute inset-0",
            "[background-size:20px_20px]",
            "[background-image:radial-gradient(#d4d4d4_1px,transparent_1px)]"
        )} />
        
        {/* Fade Mask */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />

        {/* Content */}
        <div className="relative z-20 max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
                <h1 className='text-3xl font-bold text-gray-900 mb-3'>Flashcards</h1>
                <p className="text-gray-600 text-lg">Flip the cards to test your knowledge</p>
            </div>

            {/* Progress Section */}
            <div className="max-w-2xl mx-auto mb-8">
                <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                    <span className="font-medium">
                        Card {currentIndex + 1} of {totalCards}
                    </span>
                    <span className="font-medium">
                        {Math.round(progress)}% Complete
                    </span>
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                        className="bg-gradient-to-r from-[#BCE94C] to-[#a8df32] h-2 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* Main Carousel */}
            <div className="max-w-2xl mx-auto">
                <Carousel setApi={setApi} className="w-full">
                    <CarouselContent>
                        {flashcards.content.map((flashcard,index)=>(
                            <CarouselItem key={index} className="flex items-center justify-center">
                                <Flashcarditem 
                                    handleClick={handleClick} 
                                    isFlipped={isFlipped} 
                                    flashcard={flashcard}
                                    isActive={currentIndex === index}
                                />
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>

                {/* Navigation Controls */}
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-8">
                    <div className="flex gap-4">
                        <Button
                            onClick={handlePrev}
                            disabled={currentIndex === 0}
                            variant="outline"
                            className="border-2 border-black text-black hover:border-[#BCE94C] hover:text-[#BCE94C] px-6 py-3 disabled:opacity-40 transition-all"
                        >
                            <ChevronLeft className="w-4 h-4 mr-2" />
                            Previous
                        </Button>
                        
                        <Button
                            onClick={() => setIsFlipped(!isFlipped)}
                            variant="outline"
                            className="border-2 border-black text-black hover:border-[#BCE94C] hover:text-[#BCE94C] px-6 py-3 transition-all"
                        >
                            {isFlipped ? 'Show Question' : 'Show Answer'}
                        </Button>
                        
                        <Button
                            onClick={handleNext}
                            disabled={currentIndex === totalCards - 1}
                            variant="outline"
                            className="border-2 border-black text-black hover:border-[#BCE94C] hover:text-[#BCE94C] px-6 py-3 disabled:opacity-40 transition-all"
                        >
                            Next
                            <ChevronRight className="w-4 h-4 ml-2" />
                        </Button>
                    </div>

                    <Button
                        onClick={handleRestart}
                        variant="outline"
                        className="border-2 border-gray-300 text-gray-600 hover:border-[#BCE94C] hover:text-[#BCE94C] px-6 py-3 transition-all"
                    >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Restart
                    </Button>
                </div>
            </div>
        </div>

        {/* Back Button */}
        <div className="fixed bottom-6 left-6 z-20">
            <Link href={`/course/${courseId}`}>
                <Button 
                    variant={'outline'} 
                    className={'border-2 border-black text-black hover:border-[#BCE94C] hover:text-[#BCE94C] bg-white shadow-sm transition-all'}
                >
                    <Home className="w-4 h-4 mr-2" />
                    Back to Course
                </Button>
            </Link>
        </div>
    </div>
  )
}

export default Flashcards