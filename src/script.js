const nav_btn = document.querySelector(".nav__btn");
const nav_list = document.querySelector(".nav__list");
const nav_items = document.querySelectorAll(".nav__item");
const subscribe_btn = document.querySelector("#subscribe_btn");
const email_field = document.querySelector("#email_field");
const emailForm = document.querySelector("form");
const blur_affected_sections = document.querySelectorAll("section:nth-of-type(n+1) , footer");



                             // Nav Bar Script 
 
                            //to handle nav btn click
nav_btn.addEventListener("click", () => {
  nav_btn.classList.toggle("nav__btn--active");
  nav_list.classList.toggle("nav__list--active");

  blur_affected_sections.forEach((section) => {
    section.classList.toggle("blur__effect");
  })

  
});

                    // to handle nav link click
nav_items.forEach((link) => {
  link.addEventListener("click", () => {
    nav_btn.classList.remove("nav__btn--active");
    nav_list.classList.remove("nav__list--active");
    blur_affected_sections.forEach((section) => {
    section.classList.remove("blur__effect");
  })
  });
});

  // to handle any click on the screen when the navbar openned .

document.addEventListener("click", (e) => {
  if (!nav_btn.contains(e.target) && !nav_list.contains(e.target)) {
    nav_btn.classList.remove("nav__btn--active");
    nav_list.classList.remove("nav__list--active");

    blur_affected_sections.forEach((section) => {
        section.classList.remove("blur__effect");
    })

  }

});
          //to handle emial input .
emailForm.addEventListener("submit",(e) => {
  e.preventDefault();
  email_field.value="";

});

