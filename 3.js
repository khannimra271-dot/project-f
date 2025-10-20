
        // Get elements
const modal = document.getElementById('contactModal');
const openModalBtn = document.getElementById('openModalBtn');
const closeBtn = document.getElementsByClassName('close')[0];

// Open modal when button is clicked
openModalBtn.onclick = function() {
    modal.style.display = 'block';
}

// Close modal when X is clicked
closeBtn.onclick = function() {
    modal.style.display = 'none';
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Tab switching function
function showTab(tabName) {
    // Hide all tab contents
    const tabContents = document.getElementsByClassName('tab-content');
    for (let i = 0; i < tabContents.length; i++) {
        tabContents[i].classList.remove('active');
    }
    
    // Remove active class from all tab buttons
    const tabBtns = document.getElementsByClassName('tab-btn');
    for (let i = 0; i < tabBtns.length; i++) {
        tabBtns[i].classList.remove('active');
    }
    
    // Show selected tab content and activate button
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

// Handle form submissions (example - replace with your backend logic)
document.querySelectorAll('.auth-form').forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Form submitted! (This is a demo - integrate with your backend.)');
        modal.style.display = 'none'; // Close modal after submit
        this.reset(); // Reset form
    });
});



       // rating
       document.addEventListener("DOMContentLoaded" ,() =>{
    document.querySelectorAll('.rating').forEach(counter =>{
      let target = +counter.dataset.target,count = 0,step = Math.ceil(target/100);
const update =() =>{
  count += step;
 if (count < target) {
  counter.innerText = count;
} else {
  counter.innerText = target + "+";
}

  if (count < target) setTimeout(update, 15);
}
    update();
    })
   })
