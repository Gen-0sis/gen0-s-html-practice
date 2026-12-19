const createbutton = document.getElementById("submitcreate");
const captext = document.getElementById("capt");
console.log("javascript file online");
function runPyScript (input) {
    var jqXHR = $.ajax({
        type: "POST",
        url: "/coverter.py",
        async: false,
        data: { param: input }
    });
}
const bruhmoment = () =>{
    console.log("BRUH");
    const node = document.createElement("li");
    captext.value = "";
    runPyScript(captext.value);
}

// do something with the response
createbutton.addEventListener("click",bruhmoment());