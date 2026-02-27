let searchbtn= document.getElementById("searchBtn");
let moveresult= document.getElementById("MovieResults");

searchbtn.addEventListener("click", function() {
    let movename= document.getElementById("search").value;
    if(movename===""){
        moveresult.innerHTML="<p>Please enter a movie name</p>";
        return;
    }
    let apycey="8cf10cbf";
    moveresult.innerHTML = "<p>Loading...</p>";

    fetch(`https://www.omdbapi.com/?s=${movename}&apikey=${apycey}`)
    .then(response => response.json())
    .then(data => {
      moveresult.innerHTML="";
       
      if(data.Search){
        data.Search.map(movie=>{
          let poster = movie.Poster !== "N/A"
          ? movie.Poster
          : "https://via.placeholder.com/150";   
           
          let movieCard = `
          <div class="card">
            <img src="${poster}" alt="${movie.Title}">
            <h3>${movie.Title}</h3>
            <p>Year: ${movie.Year}</p>
          </div>
        `;

            moveresult.innerHTML+=movieCard;
        });
      }else{
        moveresult.innerHTML= "<p>No movies found 😢</p>";
      }
     })
     .catch(error => {
      moveresult.innerHTML = "<p>Something went wrong 🚨</p>";
    });
});
//8cf10cbf