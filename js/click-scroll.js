let isPaused = true;

function toggleAudio() {
    const audio = document.getElementById('backgroundMusic');
    const speakerIcon = document.getElementById('speakerIcon');

    if (audio) {
        if (isPaused) {
            audio.play();
            speakerIcon.src = 'images/music.png'; // Change to your play icon
        } else {
            audio.pause();
            speakerIcon.src = 'images/muted.png'; // Change to your pause icon
        }

        isPaused = !isPaused;
    }
}

var sectionArray = [1, 2, 3, 4, 5, 6];
var endDate = new Date('2023-10-21T00:00:00');

function updateCountdown() {
    var currentDate = new Date();
    var timeLeft = endDate - currentDate;

    if (timeLeft <= 0) {
        document.getElementById('countdown').innerHTML = 'Countdown timer has ended!';
    } else {
        var days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        var hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        var seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

        document.getElementById('countdown').innerHTML =
            days + 'd ' + hours + 'h ' + minutes + 'm ' + seconds + 's';
    }
}

// Update the countdown every second
setInterval(updateCountdown, 1000);

// Initial call to display the countdown immediately
updateCountdown();

$.each(sectionArray, function(index, value){
          
     $(document).scroll(function(){
         var offsetSection = $('#' + 'section_' + value).offset().top - 83;
         var docScroll = $(document).scrollTop();
         var docScroll1 = docScroll + 1;
         
        
         if ( docScroll1 >= offsetSection ){
             $('.navbar-nav .nav-item .nav-link').removeClass('active');
             $('.navbar-nav .nav-item .nav-link:link').addClass('inactive');  
             $('.navbar-nav .nav-item .nav-link').eq(index).addClass('active');
             $('.navbar-nav .nav-item .nav-link').eq(index).removeClass('inactive');
         }
         
     });
    
    $('.click-scroll').eq(index).click(function(e){
        var offsetClick = $('#' + 'section_' + value).offset().top - 83;
        e.preventDefault();
        $('html, body').animate({
            'scrollTop':offsetClick
        }, 300)
    });
    
});

$(document).ready(function(){
    $('.navbar-nav .nav-item .nav-link:link').addClass('inactive');    
    $('.navbar-nav .nav-item .nav-link').eq(0).addClass('active');
    $('.navbar-nav .nav-item .nav-link:link').eq(0).removeClass('inactive');
});