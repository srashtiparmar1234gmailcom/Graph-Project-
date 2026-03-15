// SIGNUP
function signup(){

let user=document.getElementById("signupUser").value;
let pass=document.getElementById("signupPass").value;

localStorage.setItem("username",user);
localStorage.setItem("password",pass);

alert("Account Created");

window.location="index.html";
}

// LOGIN
function login(){

let user=document.getElementById("loginUser").value;
let pass=document.getElementById("loginPass").value;

let storedUser=localStorage.getItem("username");
let storedPass=localStorage.getItem("password");

if(user===storedUser && pass===storedPass){

localStorage.setItem("loggedUser",user);

window.location="dashboard.html";

}else{

alert("Wrong Login Details");

}

}

// DASHBOARD

if(document.getElementById("username")){

let name=localStorage.getItem("loggedUser");

document.getElementById("username").innerText=name;

// GRAPH 1
const chart1=new Chart(document.getElementById("chart1"),{
type:"line",
data:{
labels:["Jan","Feb","Mar","Apr","May"],
datasets:[{
label:"Visitors",
data:[10,20,30,25,40],
borderColor:"blue",
fill:false
}]
}
});

// GRAPH 2
const chart2=new Chart(document.getElementById("chart2"),{
type:"line",
data:{
labels:["Mon","Tue","Wed","Thu","Fri"],
datasets:[{
label:"Sales",
data:[5,15,10,20,18],
borderColor:"green",
fill:false
}]
}
});

// GRAPH 3
const chart3=new Chart(document.getElementById("chart3"),{
type:"line",
data:{
labels:["1","2","3","4","5"],
datasets:[{
label:"Orders",
data:[3,7,5,9,6],
borderColor:"red",
fill:false
}]
}
});

// LIVE DATA UPDATE
setInterval(()=>{

chart1.data.datasets[0].data.push(Math.floor(Math.random()*50));
chart1.data.labels.push("New");
chart1.update();

},3000);

}