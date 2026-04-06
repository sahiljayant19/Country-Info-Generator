let theme_text = document.querySelector(".text");
let theme_box = document.querySelector(".about-theme-box");
let nav_text = document.querySelectorAll(".cl-wh");
let nav = document.querySelector(".navbar");
let nav_textArr = Array.from(nav_text);
let theme = document.getElementById("theme");
let textarea = document.getElementById("fbk")
let h = document.querySelector(".container").firstElementChild
let sumbit = document.querySelector(".submit")

setInterval(() => {
    textarea.classList.toggle('glow')
}, 500);

theme.addEventListener('click', () => {
    if (theme_text.innerHTML == "Apply Dark Theme") {
        sumbit.style.background = "rgba(50, 50, 50, 0.9)"
        sumbit.style.color = "white"
        h.style.color = "white"
        document.body.style.background = "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)"
        textarea.style.background = "rgba(50, 50, 50, 0.9)"
        textarea.style.color = "white"
        theme_box.style.background = "rgb(30, 30, 30)";
        theme_text.style.color = "white";
        theme_text.innerHTML = "Apply Light Theme";
        theme_box.style.outline = "none";
        nav.style.background = "rgba(30, 30, 30, 0.95)";
        nav_textArr.forEach((element) => {
            element.style.color = "white";
        });
        textarea.style.borderColor = "rgba(102, 126, 234, 0.5)"
    }
    else {
        sumbit.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        sumbit.style.color = "white"
        h.style.color = "black"
        document.body.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        textarea.style.background = "rgba(255, 255, 255, 0.9)"
        textarea.style.color = "black"
        theme_text.style.color = "white";
        theme_text.innerHTML = "Apply Dark Theme";
        theme_box.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
        theme_box.style.outline = "none"
        nav.style.background = "rgba(255, 255, 255, 0.95)";
        nav_textArr.forEach((element) => {
            element.style.color = "black";
        });
        textarea.style.borderColor = "rgba(102, 126, 234, 0.3)"
    }
})