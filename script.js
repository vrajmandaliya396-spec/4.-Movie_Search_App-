var movie_name = document.querySelector(".movie_name");
var search_btn = document.querySelector("i");
var result_card = document.querySelector(".movie_card");

result_card.style.display = "none";

search_btn.addEventListener("click", async function(){

    
    if(movie_name.value === ""){
        alert("please Enter the name");
    }else{
        result_card.style.display = "flex";
        var api_key = "8b3ccbd1";

        var title = movie_name.value;
        var url = "https://www.omdbapi.com/?apikey=" + api_key + "&t=" + title;

        var response = await fetch(url);
        var data = await response.json();

        document.querySelector("h2").innerText = data.Title;
        document.querySelector("span").innerText = data.Year;
        document.querySelector(".poster img").src = data.Poster;

        if (data.Response === "False") {
        alert("Movie not found!");
        result_card.style.display = "none";
        return;
        }
        

        console.log(data);
    }

    
});


