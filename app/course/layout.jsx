import React from 'react'
import DashboardHeader from '../dashboard/_components/DashboardHeader'

function CourseViewlayout({children}) {
  return (
    <div>
        <DashboardHeader></DashboardHeader>
        <div className='mx-10 md:mx-36 lg: mt-10'>
            {children}
        </div>
    </div>
  )
}

export default CourseViewlayout