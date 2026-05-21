// SECTION 1
const faqItem1 = document.querySelector(".faq-item1");
const answer1 = document.querySelector(".answer-section1");
const minusIcon = document.querySelector(".minus-icon");

faqItem1.addEventListener("click", () => {
  answer1.style.display =
    answer1.style.display === "block" ? "none" : "block";

  minusIcon.src =
    answer1.style.display === "block"
      ? "assets/images/icon-minus.svg"
      : "assets/images/icon-plus.svg";
});

// SECTION 2
const faqItem2 = document.querySelector(".faq-item2");
const answer2 = document.querySelector(".answer-section2");
const plusIcon1 = document.querySelector(".plus-icon1");

faqItem2.addEventListener("click", () => {
  answer2.style.display =
    answer2.style.display === "block" ? "none" : "block";

  plusIcon1.src =
    answer2.style.display === "block"
      ? "assets/images/icon-minus.svg"
      : "assets/images/icon-plus.svg";
});

// SECTION 3
const faqItem3 = document.querySelector(".faq-item3");
const answer3 = document.querySelector(".answer-section3");
const plusIcon2 = document.querySelector(".plus-icon2");

faqItem3.addEventListener("click", () => {
  answer3.style.display =
    answer3.style.display === "block" ? "none" : "block";

  plusIcon2.src =
    answer3.style.display === "block"
      ? "assets/images/icon-minus.svg"
      : "assets/images/icon-plus.svg";
});

// SECTION 4
const faqItem4 = document.querySelector(".faq-item4");
const answer4 = document.querySelector(".answer-section4");
const plusIcon3 = document.querySelector(".plus-icon3");

faqItem4.addEventListener("click", () => {
  answer4.style.display =
    answer4.style.display === "block" ? "none" : "block";

  plusIcon3.src =
    answer4.style.display === "block"
      ? "assets/images/icon-minus.svg"
      : "assets/images/icon-plus.svg";
});