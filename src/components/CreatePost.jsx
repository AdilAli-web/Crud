import React, { useRef } from 'react'

function CreatePost({ addPost }) {
  let nameinput = useRef(null)
  let Dateinput = useRef(null)
  function handleSubmit(e) {
    e.preventDefault()
    let name = nameinput.current.value
    let Date = Dateinput.current.value
    console.log(name, Date)
    addPost(name, Date)
  }
  return (
    <form>
      <div className="mb-3">
        <label for="exampleInputEmail1" className="form-label "  >Email address</label>
        <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" ref={nameinput} />
        <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
      </div>
      <div className="mb-3">
        <label for="exampleInputPassword1" className="form-label">Password</label>
        <input type="password" className="form-control" id="exampleInputPassword1" ref={Dateinput} />
      </div>
      <div className="mb-3 form-check">
        <input type="checkbox" className="form-check-input" id="exampleCheck1" />
        <label className="form-check-label" for="exampleCheck1">Check me out</label>
      </div>
      {/* <button type="submit" className="btn btn-primary">Submit</button> */}
      <button onClick={handleSubmit}>Submit</button>
    </form>
  )
}

export default CreatePost