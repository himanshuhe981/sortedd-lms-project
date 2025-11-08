import React from 'react'
import WelcomeBanner from './_components/WelcomeBanner'
import CourseList from './_components/CourseList'
import { SidebarDemo } from '../Utils/newsidebar'
import DashboardHeader from './_components/DashboardHeader'
import TextType from '@/components/TextType'
import { DotBackgroundDemo } from '@/components/ui/dotBack'
import { cn } from '@/lib/utils'

function Dashboard() {
  return (
    <div >
      <DashboardHeader/>
      
      
      <WelcomeBanner></WelcomeBanner>
    
      <CourseList></CourseList>
      {/* <SidebarDemo></SidebarDemo> */}
    </div>
  )
}

export default Dashboard