// Counter Animation

const counters = document.querySelectorAll('.counter');

counters.forEach(counter=>{

const updateCounter=()=>{

const target=+counter.getAttribute('data-target');
const count=+counter.innerText;

const increment=target/100;

if(count<target){

counter.innerText=Math.ceil(count+increment);

setTimeout(updateCounter,20);

}else{

counter.innerText=target;

}

}

updateCounter();

});

// Program Search

const search=document.getElementById("programSearch");

if(search){

search.addEventListener("keyup",()=>{

let value=search.value.toLowerCase();

document.querySelectorAll(".program-card")
.forEach(card=>{

card.style.display=
card.textContent.toLowerCase().includes(value)
? "block"
: "none";

});

});

}

// FAQ Accordion

const faqBtns=document.querySelectorAll(".faq-btn");

faqBtns.forEach(btn=>{

btn.addEventListener("click",()=>{

const content=btn.nextElementSibling;

content.style.display=
content.style.display==="block"
? "none"
: "block";

});

});

// Character Counter

const message=document.getElementById("message");

if(message){

message.addEventListener("input",()=>{

document.getElementById("charCount")
.innerText=message.value.length;

});

}

// Form Validation

const form=document.getElementById("contactForm");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Message Sent Successfully!");

});

}

// Back To Top

const topBtn=document.getElementById("topBtn");

window.onscroll=()=>{

if(topBtn){

if(document.documentElement.scrollTop>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

}

};

if(topBtn){

topBtn.onclick=()=>{

window.scrollTo({
top:0,
behavior:"smooth"
});

};

}