import React, { useContext, useState } from 'react'
import { Posting } from './StoreData';

function Post({ post }) {
  const { handleDelete, handleEdit } = useContext(Posting)
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(post.name);

  const saveEdit = () => {
    handleEdit(post.id, newName);
    setIsEditing(false);
  };

  return (
    <div className="card" style={{ width: '18rem', margin: '10px' }}>
      <div className="card-body">
        {isEditing ? (
          <>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="form-control mb-2"
            />

            <button className="btn btn-success me-2" onClick={saveEdit}>Save</button>
            <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
          </>
        ) : (
          <>
            <h5 className="card-title">{post.name}</h5>


            <button
              className="btn btn-warning ms-2"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              className="btn btn-danger ms-2"
              onClick={() => handleDelete(post.id)}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default Post
