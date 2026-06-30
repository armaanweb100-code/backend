const Home = ({ handleSignup, setName, setPassword, msg }) => {
    return (
      <>
        <div className='container'>
          <form onSubmit={handleSignup}>
            <input type="text" placeholder='Username' onChange={(e) => setName(e.target.value)}/>
            <input type="password" placeholder='password' onChange={(e) => setPassword(e.target.value)} />

            <button type='submit'>submit</button>
          </form>
          <p className='message'>{msg}</p>
        </div>
      </>
    )
  }

  export default Home;