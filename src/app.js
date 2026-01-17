import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here

  //console.log("Hello Rigo from the console!");

  //console.log(document.Queryselector("#excuse"));
  let who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
  let action = ['ate', 'peed', 'crushed', 'broke'];
  let what = ['my homework', 'my phone', 'the car'];
  let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];

  let whenrandom = Math.floor(Math.random() * when.length);
  let whorandom = Math.floor(Math.random() * who.length);
  let whatrandom = Math.floor(Math.random() * what.length);
  let actionrandom = Math.floor(Math.random() * action.length);

  let tagexcusa = document.querySelector("#excuse");

  tagexcusa.innerHTML = who[whorandom]+" "+action[actionrandom]+" "+what[whatrandom]+" "+when[whenrandom];
};
