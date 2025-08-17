import React from 'react'

const PrivateLayout = ({ children } : { children: React.ReactNode }) => {
  return (
    <div>
        <p>
            header
        </p>
        <p>
            sidebar
        </p>
        {children}
    </div>
  )
}

export default PrivateLayout