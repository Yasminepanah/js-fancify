function makeBigger() {
    alert("Hello, world!");
    let textArea = document.getElementById("text-area");
    textArea.style.fontSize = "24pt";
}


function setFancy() {
    let textArea = document.getElementById("text-area");


    textArea.style.fontWeight = "bold";
    textArea.style.color = "blue";
    textArea.style.textDecoration = "underline";
}


function setBoring() {
    let textArea = document.getElementById("text-area");


    textArea.style.fontWeight = "normal";
    textArea.style.color = "black";
    textArea.style.textDecoration = "none";
}


function moo() {
    let textArea = document.getElementById("text-area");
    let text = textArea.value;

    text = text.toUpperCase();


    let sentences = text.split(".");

    for (let i = 0; i < sentences.length; i++) {
        let s = sentences[i].trim();
        if (s.length > 0) {
            sentences[i] = s + "-MOO";
        }
    }


    textArea.value = sentences.join(". ");
}
