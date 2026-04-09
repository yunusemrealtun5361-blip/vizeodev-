const projelistesi = [
    { isim: "Kişisel Blog", resim: "resim1.jpg", kategori: "web", link: "#" },
    { isim: "Hastane Randevu Sistemi", resim: "resim2.jpg", kategori: "web", link: "#" },
    { isim: "hava Durumu", resim: "resim3.jpg", kategori: "mobil", link: "#" },
    { isim: "Github", resim: "github-resmi.jpg", kategori: "web", link: "https://github.com/kullaniciadin/projen" }
];

const projedivi = document.getElementById("proje-kutusu");

function ekranaYazdir(gelenDizi) {
    projedivi.innerHTML = "";
    gelenDizi.forEach(function (proje) {
        let kart = document.createElement("div");
        kart.className = "proje-karti";

        kart.innerHTML = "<img src='" + proje.resim + "'><h3>" + proje.isim + "</h3><span class='proje-kategori'>" + proje.kategori + "</span><br><a href='" + proje.link + "' target='_blank' style='display:inline-block; margin-top:10px; background:#000; color:#fff; padding:5px 10px; text-decoration:none; font-size:11px; font-weight:bold; text-transform:uppercase;'>Projeye Git</a>";
        projedivi.appendChild(kart);
    });
}

ekranaYazdir(projelistesi);


function kategoriFiltrele(secilenkategori) {
    if (secilenkategori === "hepsi") {
        ekranaYazdir(projelistesi);
    } else {
        const filtrelenmisprojeler = projelistesi.filter(function (eleman) {
            return eleman.kategori === secilenkategori;
        });
        ekranaYazdir(filtrelenmisprojeler);
    }
}


const temabutonu = document.getElementById("temaButonu");
temabutonu.addEventListener("click", function () {
    document.body.classList.toggle("karanlik-mod");
});


let metin = "Yunus Emre";
let sira = 0;
function daktilo() {
    if (sira < metin.length) {
        document.getElementById("yazan-yazi").innerHTML += metin.charAt(sira);
        sira++;
        setTimeout(daktilo, 100);
    }
}
daktilo();

window.addEventListener("load", function () {
    document.querySelector(".html-bar").style.width = "60%";
    document.querySelector(".css-bar").style.width = "25%";
    document.querySelector(".js-bar").style.width = "10%";
});