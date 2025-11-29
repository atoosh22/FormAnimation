const labels = document.querySelectorAll(".form-control label");

labels.forEach(label => {
    label.innerHTML = label.textContent
        .split("")
        .map((letter, index) => `<span style="--i:${index}">${letter}</span>`)
        .join("");
});
