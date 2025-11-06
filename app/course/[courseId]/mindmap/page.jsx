// import axios from "axios"
// import { useParams } from "next/navigation"
// import React, { useEffect, useState } from "react"

// function MindMap(){

//     const{courseId}=useParams();
//     const[mindMapData,setMindMapData]=useState();

//     useEffect(()=>{
//         GetMindMap();
//     },[]);


//     const GetMindMap = async()=>{
//         const result = await axios.post('/api/study-type',{
//             courseId:courseId,
//             studyType: 'Mindmap',
//         });
//         setMindMapData(result.data)
//     };

//     console.log(mindMapData);
    
// }

"use client";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

function MindMap() {
  const { courseId } = useParams();
  const [mindMapData, setMindMapData] = useState(null);

  useEffect(() => {
   
      GetMindMap();
    
  }, [courseId]);

  const GetMindMap = async () => {
    try {
      const result = await axios.post("/api/study-type", {
        courseId: courseId,
        studyType: "Mindmap",
      });

      console.log("✅ Mindmap Data Received:", result.data); // <-- SEE RESULT HERE
      setMindMapData(result.data);
    } catch (err) {
      console.log("❌ Error fetching mindmap:", err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Mind Map</h2>

      {/* Just showing JSON raw output for now */}
      <pre className="bg-gray-100 p-3 rounded text-sm">
        {mindMapData ? JSON.stringify(mindMapData, null, 2) : "Loading..."}
      </pre>
    </div>
  );
}

export default MindMap;
