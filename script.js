function tampilBab(id){

    let slides = document.querySelectorAll(".slide");

    slides.forEach(function(slide){
        slide.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

    const materiMenu = document.getElementById("materiMenu");

    if(id === "bab1" || id === "bab2" || id === "bab3"){
        materiMenu.style.display = "flex";
    } else {
        materiMenu.style.display = "none";
    }
}

window.onload = function(){
    tampilBab("bab1");
};

function cekJawaban(){

    let skor = 0;

    let q1 = document.querySelector('input[name="q1"]:checked');
    let q2 = document.querySelector('input[name="q2"]:checked');
    let q3 = document.querySelector('input[name="q3"]:checked');
    let q4 = document.querySelector('input[name="q4"]:checked');
    let q5 = document.querySelector('input[name="q5"]:checked');

    if(q1 && q1.value === "A") skor++;
    if(q2 && q2.value === "B") skor++;
    if(q3 && q3.value === "B") skor++;
    if(q4 && q4.value === "B") skor++;
    if(q5 && q5.value === "B") skor++;

    let nilai = skor * 20;

    document.getElementById("hasil").innerHTML = `
        <h3>🎯 Hasil Kuis</h3>
        <p>Jawaban Benar: ${skor} dari 5 soal</p>
        <p>Nilai: ${nilai}</p>
    `;

    if(nilai === 100){
        alert("🎉 Selamat! Semua jawaban benar. Pembuktian Manual akan dibuka.");
        bukaPopup();
    }
    else{
    alert("📚 Jawaban belum semuanya benar. Coba lagi ya!");
}
}


function bukaPopup(){
    document.getElementById(
        "popupPembuktian"
    ).style.display = "block";
}

function tutupPopup(){
    document.getElementById(
        "popupPembuktian"
    ).style.display = "none";
}

