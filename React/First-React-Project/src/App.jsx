import {Header, HeaderOne} from './header.jsx'



const Welcome = () => {
  return(
    <>
    <h1 style={{color: 'green', textAlign: 'center'}}>Welcome.......</h1>
    <Header />
    <h2>Welcome.......1</h2>
    <h2>Welcome.......2</h2>
    </>
  )
}

const Announce = () => {
  return(
    <>
    <h4>Bachat Bazar</h4>
    <HeaderOne />
    <h4>Bachat Bazar1</h4>
    </>
  )
}

export {Welcome, Announce}