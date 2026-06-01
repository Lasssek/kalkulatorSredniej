const buttonOblicz = document.getElementById("oblicz");

buttonOblicz.addEventListener("click", () => {
    let srednia = 0;

    for (let i = 1; i <= 20; ++i)
    {
        const przedmiot = document.getElementById(`p${i}`);
        srednia += parseFloat(przedmiot.value) || 0;
    }

    srednia /= 20;

    document.getElementById("sredniaValue").textContent = srednia.toFixed(2);
    document.getElementById("resultDialog").showModal();
});

function resetForm() {
    for (let i = 1; i <= 20; ++i)
    {
        document.getElementById(`p${i}`).value = "";
    }
    document.getElementById("resultDialog").close();
}