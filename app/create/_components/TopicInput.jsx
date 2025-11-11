// import { Textarea } from '@/components/ui/textarea'
// import React from 'react'
// import { Select ,SelectTrigger,SelectContent,SelectItem,SelectValue} from '@/components/ui/select'

// function TopicInput({setTopic,setDifficultyLevel}) {
//   return (
//     <div className='flex flex-col w-full mt-10'>
//         <h2>Enter topic or paste contents to generate learning material</h2>
//         <Textarea placeholder="Start writing area" onChange={(event)=>setTopic(event.target.value)}  className="mt-2 mb-2 w-full"></Textarea>
//         <h2 className='mb-2'>Select the Difficulty Level</h2>
//         <Select onValueChange={(value)=>setDifficultyLevel(value)}>
//             <SelectTrigger className="w-full">
//               <SelectValue placeholder="Difficulty Level" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="Easy">Easy</SelectItem>
//               <SelectItem value="Moderate">Moderate</SelectItem>
//               <SelectItem value="Hard">Hard</SelectItem>
//             </SelectContent>
//         </Select>
//     </div>
//   )
// }

// export default TopicInput

//---------------

import { Textarea } from '@/components/ui/textarea'
import React from 'react'
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select'
import { BookOpen, Target } from 'lucide-react'

function TopicInput({setTopic,setDifficultyLevel}) {
  return (
    <div className='w-full space-y-6'>
        <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Define Your Learning Material</h2>
            <p className="text-gray-600">Provide the topic and set the difficulty level</p>
        </div>

        {/* Topic Input */}
        <div className="space-y-3">
            <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-gray-600" />
                <label className="text-lg font-medium text-gray-900">Topic or Content</label>
            </div>
            <Textarea 
                placeholder="Enter your topic, paste content, or describe what you want to learn..."
                onChange={(event)=>setTopic(event.target.value)}  
                className="w-full min-h-[120px] resize-none border-2 border-gray-200 focus:border-[#BCE94C] transition-colors rounded-xl p-4"
            />
            <p className="text-sm text-gray-500">
                Be specific for better results. Example: "React hooks and state management"
            </p>
        </div>

        {/* Difficulty Level */}
        <div className="space-y-3">
            <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-gray-600" />
                <label className="text-lg font-medium text-gray-900">Difficulty Level</label>
            </div>
            <Select onValueChange={(value)=>setDifficultyLevel(value)}>
                <SelectTrigger className="w-full border-2 border-gray-200 focus:border-[#BCE94C] transition-colors rounded-xl py-6 text-base">
                    <SelectValue placeholder="Select difficulty level" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Easy" className="py-3 text-base">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            Easy - Beginner friendly
                        </div>
                    </SelectItem>
                    <SelectItem value="Moderate" className="py-3 text-base">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                            Moderate - Some experience needed
                        </div>
                    </SelectItem>
                    <SelectItem value="Hard" className="py-3 text-base">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                            Hard - Advanced concepts
                        </div>
                    </SelectItem>
                </SelectContent>
            </Select>
        </div>

        {/* Tips */}
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-2">💡 Tips for best results:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
                <li>• Be specific about your learning goals</li>
                <li>• Include key topics you want to cover</li>
                <li>• Choose the appropriate difficulty level</li>
            </ul>
        </div>
    </div>
  )
}

export default TopicInput