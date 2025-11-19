function CurrentTime(){
   let date = new Date()
  return(
   <p className="fw-medium">This is the time :{date.toLocaleTimeString()} and Date :{date.toLocaleDateString()}</p>
  )
}

export default CurrentTime