import React from 'react'

export default function Footer() {
  return (
         <footer
        style={{
          backgroundColor: "#e0e1dd",
          color: "#0d1b2a",
          padding: "20px 0",
          marginTop: "auto",
          textAlign: "center",
        }}
      >
        © {new Date().getFullYear()} My App. All rights reserved.
      </footer>
  )
}
