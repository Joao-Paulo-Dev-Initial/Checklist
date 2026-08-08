const btnLimpar = document.getElementById('limpar');
const checkbox = document.querySelectorAll('input[type="checkbox"]');

checkbox.forEach(checkbox => {
    const saved = localStorage.getItem(checkbox.id);

    if(saved === "true"){
        checkbox.checked = true;
    }

    checkbox.addEventListener("change", () => {
        localStorage.setItem(checkbox.id, checkbox.checked);
    });
});

btnLimpar.addEventListener("click", () => {
    checkbox.forEach(checkbox => {
        checkbox.checked = false;
        localStorage.removeItem(checkbox.id);
    });
});