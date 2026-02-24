const container = document.querySelector(".container");
const icon1 = document.querySelector(".question-icon1");
const answer1 = document.querySelector(".question-1-answer");
const questionText1 = document.querySelector(".question-txt1");
const icon2 = document.querySelector(".question-icon2");
const answer2 = document.querySelector(".question-2-answer");
const questionText2 = document.querySelector(".question-txt2");
const icon3 = document.querySelector(".question-icon3");
const answer3 = document.querySelector(".question-3-answer");
const questionText3 = document.querySelector(".question-txt3");
const icon4 = document.querySelector(".question-icon4");
const answer4 = document.querySelector(".question-4-answer");
const questionText4 = document.querySelector(".question-txt4");

icon1.addEventListener("click", () => {
    if (window.getComputedStyle(answer1).display === "none") {
        answer1.style.display = "block";
        container.style.height = "460px";
        answer1.style.top = "90px"
        questionText1.style.bottom = "20px"

    } else {
        answer1.style.display = "none";
        container.style.height = "400px";
        questionText1.style.bottom = "0"
    }
});
icon2.addEventListener("click", () => {
    if (window.getComputedStyle(answer2).display === "none") {
        answer2.style.display = "block";
        container.style.height = "460px";
        answer2.style.top = "160px"
        questionText2.style.bottom = "60px"
        questionText1.style.top = "-30px"

    } else {
        answer2.style.display = "none";
        container.style.height = "400px";
        questionText2.style.bottom = "0"
        questionText1.style.top = "0"
    }
});
icon3.addEventListener("click", () => {
    if (window.getComputedStyle(answer3).display === "none") {
        answer3.style.display = "block";
        container.style.height = "460px";
        answer3.style.top = "160px"
        questionText3.style.bottom = "60px"
        questionText1.style.top = "-30px"

    } else {
        answer3.style.display = "none";
        container.style.height = "400px";
        questionText3.style.bottom = "0"
        questionText1.style.top = "0"
    }
});
icon4.addEventListener("click", () => {
    if (window.getComputedStyle(answer4).display === "none") {
        answer4.style.display = "block";
        container.style.height = "460px";
        answer4.style.top = "160px"
        questionText2.style.bottom = "60px"
        questionText1.style.top = "-30px"

    } else {
        answer4.style.display = "none";
        container.style.height = "400px";
        questionText4.style.bottom = "0"
        questionText1.style.top = "0"
    }
});