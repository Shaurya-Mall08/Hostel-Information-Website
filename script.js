function toggleMenu() { 
  document.getElementById("navMenu").classList.toggle("show"); 
} 
  
// 2. Quick Room Guide (Popup Boxes: prompt + alert, switch statement) 
function roomGuide() { 
  let choice = prompt("Enter Room Number:\n1 = Single, 2 = Twin, 3 = Triple"); 
  
  // User clicked Cancel 
  if (choice === null) { 
    return; 
  } 
  
  switch (choice.trim()) { 
    case "1": 
      alert("Single Seater: 1 Student (Bed, Desk, Chair, Wardrobe, Wi-Fi)"); 
      break; 
    case "2": 
      alert("Twin Sharing: 2 Students (2 Beds, 2 Desks, Wardrobes, Wi-Fi)"); 
      break; 
    case "3": 
      alert("Triple Sharing: 3 Students (3 Beds, 3 Desks, Cupboards, Wi-Fi)"); 
      break; 
    default: 
      alert("Invalid input! Please enter 1, 2, or 3."); 
  } 
} 
  
// 3. Gallery Lightbox 
function openImg(img) { 
  document.getElementById("lightImg").src = img.src; 
  document.getElementById("lightbox").style.display = "flex"; 
} 
  
// 4. FAQ Accordion (for loop + click event) 
let faqBtns = document.getElementsByClassName("faq-q"); 
  
for (let i = 0; i < faqBtns.length; i++) { 
  faqBtns[i].addEventListener("click", function () { 
    let item = this.parentElement; 
    item.classList.toggle("open"); 
  
    if (item.classList.contains("open")) { 
      this.querySelector("span").textContent = "-"; 
    } else { 
      this.querySelector("span").textContent = "+"; 
    } 
  }); 
} 
  
// 5. Form Validation & Clear (Conditionals, Operators, confirm popup) 
function validateForm(event) { 
  event.preventDefault(); 
  
  let name = document.getElementById("name").value.trim(); 
  let email = document.getElementById("email").value.trim(); 
  let phone = document.getElementById("phone").value.trim(); 
  let status = document.getElementById("status").value; 
  let msg = document.getElementById("msg").value.trim(); 
  let out = document.getElementById("formMsg"); 
  
  // Check required fields 
  if (name.length < 2 || email.indexOf("@") === -1 || status === "" || msg.length < 10) { 
    out.style.color = "#dc2626"; 
out.textContent = "Please fill all required (*) fields with valid details."; 
return false; 
}
// Check phone (optional, but if entered it must be 10 digits) 
if (phone !== "" && (isNaN(phone) || phone.length !== 10)) { 
out.style.color = "#dc2626"; 
out.textContent = "Phone number must be 10 digits."; 
return false; 
}
out.style.color = "#065f46"; 
out.textContent = "Thank you, " + name + "! Your enquiry has been submitted."; 
return true; 
}
function clearForm() { 
if (confirm("Are you sure you want to clear the form?")) { 
document.getElementById("enquiryForm").reset(); 
document.getElementById("formMsg").textContent = ""; 
}
}