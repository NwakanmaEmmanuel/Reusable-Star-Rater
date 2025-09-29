import StarRating from "./StarRating"



  function Test( {onSetRating, movieRating}) {


  return(
    <div>
        <StarRating maxRating={10} color="blue" onSetRating={onSetRating} />
        <p>This move was {movieRating} </p>
    </div>
  )

  }                                                  
export default Test