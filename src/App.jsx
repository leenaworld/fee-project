import React from 'react'
import { useState } from 'react'

const App = () => {
    const [username, setUsername] =useState("")
    const [user,setUser]=useState(null)
    const [error,setError]=useState(null)
    const [loading,setLoading]=useState(false)
   async function searchUser(e){
        e.preventDefault()
        try{
          setLoading(true);
          setError(null);

        let url=`https://api.github.com/users/${encodeURIComponent(username)}`
       const res=await fetch(url)
       if(!res.ok) throw new Error("User not found");
       const data=await res.json();
       setUser(data);
        }
        catch(err)
        {
            setError(err.message);
            
        }
        finally{
            setLoading(false);
        }

    }
  return (
    <div className="container">
        <h1>Github Profile Viewer</h1>
<form onSubmit={searchUser}>
    <input type="search" placeholder='Enter Github Username' value={username} onChange={(e) => setUsername(e.target.value)} />
    <br/><br/><button>Search</button>
</form>
<div className="profile">
  {user &&(
    <div className="profileData">
      <img src={user.avatar_url} alt={user.login}/>
      <h2>{user.login}</h2>
    <h2>{user.name}</h2>
    <h4>{user.bio}</h4>
    <h4>{user.public_repos} Repositories</h4>
    <a href={user.html_url} target="_blank" >View Profile</a>
      </div>

  )}
</div>
    </div>
  )
}

export default App;