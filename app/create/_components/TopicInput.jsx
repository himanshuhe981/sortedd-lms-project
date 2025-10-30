import { Textarea } from '@/components/ui/textarea'
import React from 'react'
import { Select ,SelectTrigger,SelectContent,SelectItem,SelectValue} from '@/components/ui/select'

function TopicInput({setTopic,setDifficultyLevel}) {
  return (
    <div className='flex flex-col w-full mt-10'>
        <h2>Enter topic or paste contents to generate learning material</h2>
        <Textarea placeholder="Start writing area" onChange={(event)=>setTopic(event.target.value)}  className="mt-2 mb-2 w-full"></Textarea>
        <h2 className='mb-2'>Select the Difficulty Level</h2>
        <Select onValueChange={(value)=>setDifficultyLevel(value)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Difficulty Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Easy">Easy</SelectItem>
              <SelectItem value="Moderate">Moderate</SelectItem>
              <SelectItem value="Hard">Hard</SelectItem>
            </SelectContent>
        </Select>
    </div>
  )
}

export default TopicInput