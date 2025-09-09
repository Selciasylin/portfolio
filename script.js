/*==================== toggle icon navbar ====================*/
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};


// Custom regex method for validation
$.validator.addMethod("regex", function(value, element, pattern) {
    return this.optional(element) || pattern.test(value);
}, "Invalid format.");

// jQuery Validation + EmailJS
$(document).ready(function () {
    $("#submit-form").validate({
        rules: {
            username: {
                required: true,
                minlength: 2
            },
            Email: {
                required: true,
                email: true
            },
            phone: {
                required: true,
                digits: true,
                minlength: 10,
                maxlength: 10
            },
            Subject: {
                required: true
            },
            Message: {
                required: true,
                minlength: 5
            }
        },
        messages: {
            username: {
                required: "⚠️ Please enter your name",
                minlength: "Name must be at least 2 characters"
            },
            Email: {
                required: "⚠️ Please enter your email",
                email: "⚠️ Please enter a valid email address"
            },
            phone: {
                required: "⚠️ Please enter your phone number",
                digits: "Only numbers allowed",
                minlength: "Must be 10 digits",
                maxlength: "Must be 10 digits"
            },
            Subject: "⚠️ Please enter a subject",
            Message: {
                required: "⚠️ Please enter your message",
                minlength: "Message must be at least 5 characters"
            }
        },
        submitHandler: function(form) {
            sendmail(); // Call EmailJS
        }
    });
});

// EmailJS Send Function
function sendmail() {
    let params = {
        name: $("#name").val(),
        email: $("#email").val(),
        phone: $("#tel").val(),
        subject: $("#subject").val(),
        message: $("#message").val(),
    };

    emailjs.send("service_ulwrnoe", "template_gtnvypc", params)
    .then(function() {
        alert("✅ Email sent successfully!");
        $("#submit-form")[0].reset();
    })
    .catch(function(error) {
        alert("❌ Failed to send email: " + error.text);
    });
}
