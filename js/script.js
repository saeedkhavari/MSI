"use strict";
const needHelpImage = document.querySelector("#need-help-icon");
const faqBox = document.querySelector("#faq-chat");
const minusIcon = faqBox.querySelector("#minus");
const expandIcon = faqBox.querySelector("#expand");
const questionIcon = faqBox.querySelector('#question')
const questionModal = faqBox.querySelector('#question-modal')
const questionModalChevron = questionModal.querySelector('#chevron-up')
const dotsIcon = faqBox.querySelector('#dots')
const dotsModal = faqBox.querySelector('#dots-modal')
const dotsModalChevron = dotsModal.querySelector('#chevron-up-dots')
const menuIcon = document.querySelector('#menu-icon')
const menuModal = document.querySelector('#menu-modal')
needHelpImage.addEventListener("mouseenter", () => {
  needHelpImage.src = "../assets/images/need-help-open.webp";
});
needHelpImage.addEventListener("mouseleave", () => {
  needHelpImage.src = "../assets/images/need-help.webp";
});
needHelpImage.addEventListener("click", () => {
  needHelpImage.classList.add("d-none");
  faqBox.classList.remove("d-none");
});
minusIcon.addEventListener("click", () => {
  faqBox.classList.add("d-none");
  needHelpImage.classList.remove("d-none");
  needHelpImage.src = "../assets/images/need-help.webp";
});
expandIcon.addEventListener("click", () => {
  if (faqBox.classList.contains("expanding")) {
    faqBox.classList.remove('expanding')
    faqBox.style.width = '448px'
  } else {
    faqBox.classList.add("expanding");
    faqBox.style.width = "600px";
  }
});
questionIcon.addEventListener('click',()=>{
    if(questionModal.classList.contains('d-none')){
        questionModal.classList.remove('d-none')
    }else{
        questionModal.classList.add('d-none')
    }
})
questionModalChevron.addEventListener('click',()=>{
    questionModal.classList.add('d-none')
})
dotsIcon.addEventListener('click',()=>{
    if(dotsModal.classList.contains('d-none')){
        dotsModal.classList.remove('d-none')
    }else{
        dotsModal.classList.add('d-none')
    }
})
dotsModalChevron.addEventListener('click',()=>{
    dotsModal.classList.add('d-none')
})
menuIcon.addEventListener('click',()=>{
  menuModal.classList.toggle('d-none')
})
