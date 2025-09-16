import React from 'react'
import { MdOutlineErrorOutline } from "react-icons/md";

const EmptyPage = () => {
  return (
    <div style={{display:'flex',alignItems:"center",justifyContent:"center",flexDirection:"column"}}>
	<MdOutlineErrorOutline style={{fontSize:"5rem",color:"red",}}/>
	<h1>This Page Is Not Found</h1>
	<p>Sorry, the page you are looking for does not exist.</p>
	<p>Please check the URL or return to the homepage.</p>
	<button style={{padding:"10px 20px",border:"none",backgroundColor:"blue",color:"white",borderRadius:"5px",cursor:"pointer"}} onClick={() => window.location.href = '/'}>Go to Homepage</button>	
    </div>
  )
}

export default EmptyPage