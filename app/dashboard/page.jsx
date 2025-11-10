import React from 'react'
import WelcomeBanner from './_components/WelcomeBanner'
import CourseList from './_components/CourseList'
import { SidebarDemo } from '../Utils/newsidebar'
import DashboardHeader from './_components/DashboardHeader'
import TextType from '@/components/TextType'
import { DotBackgroundDemo } from '@/components/ui/dotBack'
import { cn } from '@/lib/utils'
import { CreateButton } from './_components/Sidebar'
import Upgrade from './upgrade/page'
import { UserButton } from '@clerk/nextjs'

function Dashboard() {
  return (
    <div >
      {/* <DashboardHeader/> */}
      
      <div className=' flex justify-end mr-16 '>
        <UserButton></UserButton>
      </div>
      
      <WelcomeBanner></WelcomeBanner>
    
      <CourseList></CourseList>
      {/* <SidebarDemo></SidebarDemo> */}
      <CreateButton></CreateButton>

    </div>
  )
}

export default Dashboard