
var thumbnails = document.querySelectorAll('.thumbnail');


var modal = document.getElementById("myModal");


var modalImg = document.getElementById("modalImg");


thumbnails.forEach(function(thumbnail) {
    thumbnail.addEventListener('click', function() {
      
        modal.style.display = "block";
        modalImg.src = this.src;
    });
});


var span = document.getElementsByClassName("close")[0];


span.onclick = function() {
    modal.style.display = "none";
};


window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};


window.addEventListener('scroll', function() {
    var arrow = document.getElementById('arrow');
    var arrowContainer = document.getElementById('arrow-container');
    if (window.scrollY > 500) { 
        arrowContainer.style.display = 'none';
    } else {
        arrowContainer.style.display = 'block';
    }
});



(function() {
    'use strict';

    var forms = document.querySelectorAll('.needs-validation');
    Array.prototype.slice.call(forms).forEach(function(form) {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });
})();


function scrollToSmoothly(target, duration) {
    var targetPosition = target.getBoundingClientRect().top;
    var startPosition = window.pageYOffset;
    var distance = targetPosition - startPosition;
    var startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        var timeElapsed = currentTime - startTime;
        var run = ease(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function ease(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
}


var targetElement = document.getElementById('seuElemento');
var duration = 500; 
scrollToSmoothly(targetElement, duration);





