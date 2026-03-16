function generateCV(){

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let phone = document.getElementById("phone").value;
let location = document.getElementById("location").value;
let summary = document.getElementById("summary").value;
let education = document.getElementById("education").value;
let experience = document.getElementById("experience").value;
let skills = document.getElementById("skills").value.split(",");


document.getElementById("pname").innerText = name;
document.getElementById("pemail").innerText = email;
document.getElementById("pphone").innerText = phone;
document.getElementById("plocation").innerText = location;
document.getElementById("psummary").innerText = summary;
document.getElementById("peducation").innerText = education;
document.getElementById("pexperience").innerText = experience;

document.getElementById("pname2").innerText = name;
document.getElementById("pemail2").innerText = email;
document.getElementById("pphone2").innerText = phone;
document.getElementById("plocation2").innerText = location;
document.getElementById("psummary2").innerText = summary;
document.getElementById("peducation2").innerText = education;
document.getElementById("pexperience2").innerText = experience;

document.getElementById("pname3").innerText = name;
document.getElementById("pemail3").innerText = email;
document.getElementById("pphone3").innerText = phone;
document.getElementById("plocation3").innerText = location;
document.getElementById("psummary3").innerText = summary;
document.getElementById("peducation3").innerText = education;
document.getElementById("pexperience3").innerText = experience;

document.getElementById("pname4").innerText = name;
document.getElementById("pemail4").innerText = email;
document.getElementById("pphone4").innerText = phone;
document.getElementById("plocation4").innerText = location;
document.getElementById("psummary4").innerText = summary;
document.getElementById("peducation4").innerText = education;
document.getElementById("pexperience4").innerText = experience;


let list = document.getElementById("pskills");

list.innerHTML = "";

skills.forEach(function(skill){

let li = document.createElement("li");

li.innerHTML = '<i class="fa fa-check-circle"></i> ' + skill;

list.appendChild(li);

});

let list2 = document.getElementById("pskills2");

list2.innerHTML = "";

skills.forEach(function(skill){

let li = document.createElement("li");

li.innerText=skill;

list2.appendChild(li);

});

let list3 = document.getElementById("pskills3");

list3.innerHTML = "";

skills.forEach(function(skill){

let li = document.createElement("li");

li.innerText=skill;

list3.appendChild(li);

});

let list4 = document.getElementById("pskills4");

list4.innerHTML = "";

skills.forEach(function(skill){

let li = document.createElement("li");

li.innerText=skill;

list4.appendChild(li);

});


document.getElementById("map").src =
"https://maps.google.com/maps?q="+location+"&output=embed";

document.getElementById("map2").src =
"https://maps.google.com/maps?q="+location+"&output=embed";

document.getElementById("map3").src =
"https://maps.google.com/maps?q="+location+"&output=embed";

document.getElementById("map4").src =
"https://maps.google.com/maps?q="+location+"&output=embed";

}


document.getElementById("image").addEventListener("change",function(){

let file = this.files[0];

let reader = new FileReader();

reader.onload = function(e){

document.getElementById("profileImage").src = e.target.result;
document.getElementById("profileImage2").src = e.target.result;
document.getElementById("profileImage3").src = e.target.result;
document.getElementById("profileImage4").src = e.target.result;

}

reader.readAsDataURL(file);

});


function selectTemplate(num){

let templates = document.querySelectorAll(".cv-template");

templates.forEach(function(temp){
temp.style.display = "none";
});

document.getElementById("template"+num).style.display = "block";

}


function downloadPDF(){

let element = document.getElementById("cv");

html2pdf().from(element).save("MyCV.pdf");

}