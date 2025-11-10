'use client'
import axios from 'axios';
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import Flashcarditem from './_components/Flashcarditem';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Button } from '@/components/ui/button';
import Link from 'next/link';


function Flashcards() {

    const {courseId}=useParams();
    const [flashcards,setFlashCards]=useState([]);
    const [isFlipped,setIsFlipped]=useState();
    const [api,setApi]=useState();

    useEffect(()=>{
        GetFlashCards();
    },[])  
    
    useEffect(()=>{
        if(!api)
        {
            return ;
        }
        api.on('select',()=>{
            setIsFlipped(false);
        })
    },[api])

    const GetFlashCards=async()=>{
        const result=await axios.post('/api/study-type',{
            courseId:courseId,
            studyType:'Flashcard'
        });
        setFlashCards(result?.data);
        console.log('Flashcard',result.data);
        
    }

    const handleClick=()=>{
        setIsFlipped(!isFlipped)
    }

  return (
    <div>
        <h2 className='font-bold text-2xl'>Flashcards</h2>
        <p>Flashcards:Lock in your Concepts!</p>
        <div className="m-12 p-12  ">
            
            <Carousel setApi={setApi}>
                <CarouselContent >
                    {flashcards?.content&&flashcards.content?.map((flashcard,index)=>(
                        <CarouselItem key={index} className="flex items-center justify-center text-center text-lg " ><Flashcarditem handleClick={handleClick} isFlipped={isFlipped} flashcard={flashcard} ></Flashcarditem></CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
            <div className='w-full flex justify-end'>
                <Link href={`/course/${courseId}`}><Button variant={'outline'} className={' fixed left-40 bottom-10 z-50 border-2 border-black'}>Go back</Button></Link>
            </div>
            
        </div>
    </div>
  )
}

export default Flashcards