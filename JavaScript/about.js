let theme_text = document.querySelector(".text");
let theme_box = document.querySelector(".about-theme-box");
let nav_text = document.querySelectorAll(".cl-wh");
let nav = document.querySelector(".navbar");
let nav_textArr = Array.from(nav_text);
let theme = document.getElementById("theme");
let about_section = document.querySelector(".about-section")
let p = document.querySelectorAll(".wh-p")
let h2 = about_section.firstElementChild
let h3 = document.getElementsByTagName("h3")
let pArr = Array.from(p)
let join = document.querySelectorAll(".join")
let h3Arr = Array.from(h3)
let joinArr = Array.from(join)

theme.addEventListener('click', () => { // Theme button EventListener..........
    console.log("clicked");
    if (theme_text.innerHTML == "Apply Dark Theme") {
        theme_box.style.background = "rgb(30, 30, 30)";
        theme_text.style.color = "white";
        h2.style.color = "white"
        theme_text.innerHTML = "Apply Light Theme";
        theme_box.style.outline = "none";
        about_section.style.background = "rgba(30, 30, 30, 0.95)"
        document.body.style.background = "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)";
        nav.style.background = "rgba(30, 30, 30, 0.95)";
        nav_textArr.forEach((element) => {
            element.style.color = "white";
        });
        pArr.forEach((element) => {
            element.style.color = "white"
        });
        h3Arr.forEach((element) => {
            element.style.color = "white"
        });
        joinArr.forEach((element) => {
            element.style.color = "white"
        });
    }
    else {
        theme_text.style.color = "white";
        theme_text.innerHTML = "Apply Dark Theme";
        h2.style.color = "#333"
        about_section.style.background = "rgba(255, 255, 255, 0.95)"
        theme_box.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
        theme_box.style.outline = "none"
        document.body.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
        nav.style.background = "rgba(255, 255, 255, 0.95)";
        nav_textArr.forEach((element) => {
            element.style.color = "black";
        });
        pArr.forEach((element) => {
            element.style.color = "black"
        });
        h3Arr.forEach((element) => {
            element.style.color = "black"
        });
        joinArr.forEach((element) => {
            element.style.color = "black"
        });
    }
});