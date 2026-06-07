const button = document.getElementById("btn")
const div = document.getElementById("User")

console.log(button)
console.log(div)


 button.addEventListener("click" , (btn) => {
    console.log("Button Clicked")
    div.innerHTML = "Loading..."

    setTimeout(() => {
    let Name = "Vishal";
    let Age = 19;
    div.innerHTML = `Name: ${Name} <br> Age: ${Age}`;
}, 1000);

});

