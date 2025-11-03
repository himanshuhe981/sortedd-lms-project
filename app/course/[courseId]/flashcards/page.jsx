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
            
        </div>
    </div>
  )
}

export default Flashcards