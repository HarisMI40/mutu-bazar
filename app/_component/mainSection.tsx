import React from 'react'

const MainSection = ({children} :{children: React.ReactNode}) => {
  return (
    <main className="mx-auto max-w-6xl px-4 py-6 pb-20 bg-white z-50 relative rounded-t-xl -mt-10 lg:-mt-0">
      {children}
    </main>
  )
}

export default MainSection