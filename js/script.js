// =========================
// Canvas & Classics
// script.js
// =========================


// ---------- Loading Screen ----------

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        },600);

    }

});


// ---------- Gallery Search ----------

const searchInput = document.getElementById("searchInput");

if(searchInput){

    searchInput.addEventListener("keyup", function(){

        const value = this.value.toLowerCase();

        const cards = document.querySelectorAll(".art-card");

        cards.forEach(card=>{

            const text = card.innerText.toLowerCase();

            if(text.includes(value)){

                card.parentElement.style.display="block";

            }

            else{

                card.parentElement.style.display="none";

            }

        });

    });

}


// ---------- Back To Top ----------

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(!topBtn) return;

    if(document.documentElement.scrollTop>250){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});


if(topBtn){

    topBtn.onclick=()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    }

}


// ---------- Card Animation ----------

const cards=document.querySelectorAll(".art-card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transition=".3s";

    });

});


// ---------- Navbar Highlight ----------

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-link").forEach(link => {

    const href = link.getAttribute("href");

    if(href === currentPage){

        link.classList.add("active");

    }

});