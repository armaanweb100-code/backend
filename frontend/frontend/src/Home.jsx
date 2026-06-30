const Home = ({ handleSubmit, setName, setPassword, msg }) => {
    return (
      <>
        <div className='container'>
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder='Enter Username' onChange={(e) => setName(e.target.value)}/>
            <input type="password" placeholder='Enter password' onChange={(e) => setPassword(e.target.value)} />

            <button type='submit'>submit</button>
          </form>
          <p className='message'>{msg}</p>
        </div>
      </>
    )
  }

  export default Home;