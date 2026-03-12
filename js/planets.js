// API: 
// https://api.visibleplanets.dev/v3?latitude=12&longitude=-981

// Card Template:
    // <div class="entry" id="">
    // 	<figure>
    //         <img src="" alt="" />
    // 	<figcaption></figcaption>
    // 	</figure>
    // </div>

$(document).ready(function() {
    var bootstrapButton = $.fn.button.noConflict(); 
	$.fn.bootstrapBtn = bootstrapButton;

    // Write your code here
    $("#dialog").hide();
    
    fetch("https://api.visibleplanets.dev/v3?latitude=12&longitude=-981")
    .then(response => response.json())
    .then((result) => {
        $.each(result.data, (index, planet) => {
            $(".wrapper").append(`<div class="entry" id="${index}"><figure><img src="./images/${planet.name}.png" alt="${planet.name}" /><figcaption>${planet.name}</figcaption></figure></div>`)
        });
    });

    $(".wrapper").on("click", ".entry", function() {
        fetch("https://api.visibleplanets.dev/v3?latitude=12&longitude=-981")
        .then(response => response.json())
        .then((result) => {
            const data = result.data[this.id];
            $(".name").text(data.name);
            $(".constellation").text(data.constellation);
            $(".altitude").text(data.altitude);
            $(".azimuth").text(data.azimuth);
            $("#dialog").dialog();
        })
    })
});