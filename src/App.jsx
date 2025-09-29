import StarRating from './components/StarRating'
import './App.css'
import Test from './components/Test'
import { useState } from 'react'


function App() {

    const [movieRating, setMovieRating] = useState(0)


  return (
    <>
      <StarRating 
        maxRating={5}
        messages={ ["Terrible", "Bad", "Okay", "Good", "Amazing"] } 
        onSetRating={setMovieRating} 
          />
      
      <StarRating onSetRating={setMovieRating}  size={24} color="red" className="test" defaultRating={2} />
    

        <Test onSetRating={setMovieRating} movieRating={movieRating}/>
    </>
  )
}

export default App
