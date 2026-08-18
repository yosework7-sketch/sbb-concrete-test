function calculate() {

    // Mengambil data dari form
    const diameter = parseFloat(
        document.getElementById("diameter").value
    );

    const height = parseFloat(
        document.getElementById("height").value
    );

    const load = parseFloat(
        document.getElementById("load").value
    );


    // Validasi
    if (!diameter || !height || !load) {

        alert("Silakan lengkapi diameter, tinggi, dan beban maksimum.");

        return;
    }


    // Menghitung luas penampang
    const area = Math.PI * Math.pow(diameter, 2) / 4;


    // Mengubah kN menjadi Newton
    const loadNewton = load * 1000;


    // Menghitung kuat tekan MPa
    const compressiveStrength =
        loadNewton / area;


    // Mengubah beban kN menjadi kgf
    const loadKgf =
        load * 101.971621;


    // Mengubah MPa menjadi kgf/cm²
    const compressiveKgfCm =
        compressiveStrength * 10.197162;


    // Menampilkan hasil

    document.getElementById("areaResult").textContent =
        formatNumber(area) + " mm²";


    document.getElementById("loadResult").textContent =
        formatNumber(load) + " kN";


    document.getElementById("kgfResult").textContent =
        formatNumber(loadKgf) + " kgf";


    document.getElementById("mpaResult").textContent =
        compressiveStrength.toFixed(2);


    document.getElementById("kgfCmResult").textContent =
        compressiveKgfCm.toFixed(2);


    // Scroll otomatis menuju hasil

    document.getElementById("result").scrollIntoView({
        behavior: "smooth"
    });
}


function formatNumber(number) {

    return number.toLocaleString("id-ID", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

}


function resetForm() {

    document.getElementById("sampleNumber").value = "";

    document.getElementById("age").value = "28";

    document.getElementById("diameter").value = "150";

    document.getElementById("height").value = "300";

    document.getElementById("load").value = "";


    document.getElementById("areaResult").textContent = "-";

    document.getElementById("loadResult").textContent = "-";

    document.getElementById("kgfResult").textContent = "-";

    document.getElementById("mpaResult").textContent = "-";

    document.getElementById("kgfCmResult").textContent = "-";
}