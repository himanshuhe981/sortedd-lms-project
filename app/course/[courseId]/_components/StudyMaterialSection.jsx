import React, { useEffect,useState } from 'react'
import MaterialCardItem from './MaterialCardItem'
import axios from 'axios'
import Link from 'next/link';

function StudyMaterialSection({courseId,course}) {

    const[studyTypeContent,setStudyTypeContent]=useState();

    const MaterialList=[
        {
        
            name:'Notes/Chapters',
            desc:'Read notes to prepare it',
            icon:'/book.svg',
            path:'/notes',
            type:'notes'
        
        },
        {
        
            name:'Flashcard',
            desc:'Lock in your concepts',
            icon:'/cards.svg',
            path:'/flashcards',
            type:'flashcard'
        
        },{
        
            name:'Quiz',
            desc:'Great way to test your knowledge',
            icon:'/Quiz.svg',
            path:'/quiz',
            type:'quiz'
        
        },{
        
            name:'Mindmap',
            desc:'Revise Like Pro',
            icon:'/mindmap.svg',
            path:'/mindmap',
            type:'mindmap'
        
        }
]

    useEffect(()=>{
        GetStudymaterial();
    },[])

    const GetStudymaterial=async()=>{
        const result=await axios.post('/api/study-type',{

            courseId:courseId,
            studyType:'ALL'

        })
        console.log("Received response:", result.data);

        // console.log(result?.data,"ye wala data");
        setStudyTypeContent(result.data);

    }

  return (
    <div className='mt-4'>
        <h2 className='font-semibold text-2xl my-2'>Study Material</h2>

        <div className='grid grid-cols-2 md:grid-cols-4 gap-8'>
            {MaterialList.map((item,index)=>(
                
                <MaterialCardItem key={index}  item={item} studyTypeContent={studyTypeContent} course={course} refreshData={GetStudymaterial} > </MaterialCardItem>
                
            ))}
        </div>

    </div>
  )
}

export default StudyMaterialSection 