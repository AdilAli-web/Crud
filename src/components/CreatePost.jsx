import { useContext, useRef } from "react"
import { Posting } from "./StoreData"


function CreatePost() {
  // const newpost = useRef('')
  const { addNewPost } = useContext(Posting)
  const newpost = useRef(null)

  function addPost() {
    if (newpost.current) {
      addNewPost(newpost.current.value)   // get input value
      newpost.current.value = ""          // clear input after submit
    }
  }
  return (
    <>
      <div className="mb-3 bxw" >
        <label for="exampleInputEmail1" className="form-label "   >Email address</label>
        <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" ref={newpost} />
        <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
      </div>
      <div className="mb-3">
        <label for="exampleInputPassword1" className="form-label">Password</label>
        <input type="password" className="form-control" id="exampleInputPassword1" />
      </div>
      <div className="mb-3 form-check">
        <input type="checkbox" className="form-check-input" id="exampleCheck1" />
        <label className="form-check-label" for="exampleCheck1">Check me out</label>
      </div>
      {/* <button type="submit" className="btn btn-primary">Submit</button> */}
      <button onClick={addPost}>Submit</button>
    </>
  )
}

export default CreatePost