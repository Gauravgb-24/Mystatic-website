function showForts() {
    const state = document.getElementById('state-select').value;
    const fortCards = document.querySelectorAll('.fort-card');
    const text = document.getElementById('text');
    const Body = document.getElementById('Body');
    const main = document.getElementById('main');

    fortCards.forEach(card => {
        if (card.dataset.state === state || state === 'all') {
            document.querySelector(".container").style.display = "block";
            card.style.display = 'block';
            text.style.display = 'none';
            Body.style.overflow = 'scroll';
            Body.style.backgroundImage = 'none';
            Body.style.backgroundColor = '#eef1ff';
            main.style.display = 'none';
        } else {
            card.style.display = 'none';
        }
    });
}

function goToWiki(url){
  if(url) window.open(url, '_blank');
}
<p>Read more about forts:</p>
<button onclick="toggleWiki()">Wikipedia (English)</button>




function showFortsDetails() {
    const state = document.getElementById('state-select').value;
    const fortCards = document.querySelectorAll('.fort-card');
    const text = document.getElementById('text_1');
    const Body = document.getElementById('Body_1');
    const main = document.getElementById('main_1');

    fortCards.forEach(card => {
        if (card.dataset.state === state || state === 'all') {
            card.style.display = 'block';
            text.style.display = 'none';
            Body.style.overflow = 'scroll';
            Body.style.backgroundImage = 'none';
            Body.style.backgroundColor = '#eef1ff';
            main.style.display = 'none';
        } else {
            card.style.display = 'none';
        }
    });
}




document.addEventListener("DOMContentLoaded", function () {
    // const readMoreButtons = document.querySelectorAll(".read-more");
    const overlay = document.getElementById("overlay");

    // readMoreButtons.forEach(button => {

    //     button.addEventListener("click", function () {
    //         debugger
    //         const card = this.closest(".fort-card");
    //         // Expand the selected card
    //         card.classList.add("expanded");
    //         card.querySelector(".fort-info p").style.maxHeight = "none";
    //         card.querySelector(".fort-info p").style.whiteSpace = "normal";

    //         // Hide the "Read More" button after clicking
    //         this.style.display = "none";

    //         // Create Close Button dynamically
    //         let closeButton = document.createElement("button");
    //         closeButton.textContent = "Close";
    //         closeButton.classList.add("close-btn");
    //         card.querySelector(".fort-info").appendChild(closeButton);

    //         // Show overlay
    //         overlay.style.display = "block";

    //         // Close button functionality
    //         closeButton.addEventListener("click", function () {
    //             card.classList.remove("expanded");
    //             card.querySelector(".fort-info p").style.maxHeight = "50px"; // Reset to initial height
    //             card.querySelector(".fort-info p").style.whiteSpace = "nowrap"; // Keep the layout consistent

    //             // Show "Read More" button again
    //             button.style.display = "block";

    //             // Remove close button after collapsing
    //             closeButton.remove();

    //             // Hide overlay
    //             overlay.style.display = "none";
    //         });
    //     });
    // });
});


// function showForts() {
//     const state = document.getElementById('state-select').value;
//     const fortCards = document.querySelectorAll('.fort-card');
//     const text = document.getElementById('text')
//     const Body = document.getElementById('Body')
//     const main = document.getElementById('main')

//     fortCards.forEach(card => {
//         if (card.dataset.state === state || state === 'all') {
//             card.style.display = 'block';
//             text.style.display = 'none';
//             Body.style.overflow = 'scroll';
//             Body.style.backgroundImage = 'none';
//             Body.style.backgroundColor = '#eef1ff';
//             main.style.display = 'none';

//         } else {
//             card.style.display = 'none';
//         }
//     });
// }
// document.addEventListener("DOMContentLoaded", function () {
//     const readMoreButtons = document.querySelectorAll(".read-more");
//     const overlay = document.getElementById("overlay");

//     readMoreButtons.forEach(button => {
//         button.addEventListener("click", function () {
//             const card = this.closest(".fort-card");

//             // Expand the selected card
//             card.classList.add("expanded");
//             card.querySelector(".fort-info p").style.maxHeight = "none";
//             card.querySelector(".fort-info p").style.whiteSpace = "normal";

//             // Hide the "Read More" button after clicking
//             this.style.display = "none";

//             // Create Close Button dynamically
//             let closeButton = document.createElement("button");
//             closeButton.textContent = "Close";
//             closeButton.classList.add("close-btn");
//             card.querySelector(".fort-info").appendChild(closeButton);

//             // Show overlay
//             overlay.style.display = "block";

//             // Close button functionality
//             closeButton.addEventListener("click", function () {
//                 card.classList.remove("expanded");
//                 card.querySelector(".fort-info p").style.maxHeight = "50px"; // Reset to initial height
//                 card.querySelector(".fort-info p").style.whiteSpace = "nowrap"; // Keep the layout consistent
                
//                 // Show "Read More" button again
//                 button.style.display = "block";

//                 // Remove close button after collapsing
//                 closeButton.remove();

//                 // Hide overlay
//                 overlay.style.display = "none";
//             });
//         });
//     });
// });


