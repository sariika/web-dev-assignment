$(document).ready(function() {
    // Add validation rules for the form fields
    $('#details').validate({
        rules: {
            firstname: {
                required: true
            },
            lastname: {
                required: true
            },
            email: {
                required: true,
                email: true
            },
            number: {
                required: true,
                digits: true
            },
            address: {
                required: true
            },
            city: {
                required: true
            },
            country: {
                required: true
            }
        },
        messages: {
            firstname: "Please enter your first name",
            lastname: "Please enter your last name",
            email: {
                required: "Please enter your email address",
                email: "Please enter a valid email address"
            },
            number: {
                required: "Please enter your phone number",
                digits: "Please enter only digits"
            },
            address: "Please enter your address",
            city: "Please enter your city",
            country: "Please enter your country"
        },
        submitHandler: function(form) {
            form.submit(); // Submit the form if it passes validation
        }
    });
});

$(document).ready(function() {
  var currentIndex = 0;
  var slides = $('.slide');
  
  function showSlide(index) {
    slides.hide();
    slides.eq(index).show();
  }
  
  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }
  
  showSlide(currentIndex);
  setInterval(nextSlide, 3000); // Change slide every 3 seconds (adjust as needed)
});