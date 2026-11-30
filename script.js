// vazifalar

// 1. Yoshni tekshirish
// • Foydalanuvchidan yoshini so‘rang.
// • Agar yoshi 18 yoki undan katta bo‘lsa, “Siz voyaga yetgansiz” chiqaring.
// • Aks holda “Siz hali voyaga yetmagansiz” chiqaring.

let age = +prompt("yoshingizni kiriting");
if (age >= 18) console.log("siz voyaga yetkansiz");
else {
  console.log("Siz hali voyaga yetmagansiz");
}

// =============================================
// 2. Juft yoki toq
// • Foydalanuvchidan son oling.
// • Agar son 2 ga qoldiqsiz bo‘linsa, “Juft son” chiqaring.
// • Aks holda “Toq son” chiqaring.

let son = +prompt("sonni kiriting");
if (son % 2 == 0) console.log("bu son juft son");
else if (son == 0) console.log(console.log("bu raqam juft ham toq ham emas"));
else {
  console.log("bu son toq son");
}

// ==================================================
// 3. Musbat yoki manfiy
// • Foydalanuvchidan son oling.
// • Agar son 0 dan katta bo‘lsa, “Musbat son”.
// • Aks holda “Manfiy yoki nol” chiqaring.
let son2 = +prompt("sonni kiriting-2");
if (son2 > 0) console.log("bu son musbat");
else if (son2 == 0) console.log(console.log("bu manfiy ham musbat ham emas"));
else {
  console.log("bu son manfiy");
}

// ========================================================
// 4. Parol tekshirish
// • Foydalanuvchidan parol so‘rang.
// • Agar parol “admin123” ga teng bo‘lsa, “Xush kelibsiz!”.
// • Aks holda “Parol noto‘g‘ri” chiqaring.

let parol = +prompt("parolnii kiriting");

if (parol == "9090") {
  console.log("xush kelibsiz");
} else {
  console.log("parol xato");
}

// ============================================================
// //5. Imtihon natijasi
// • O‘quvchidan imtihon balini oling.
// • Agar ball 60 yoki undan yuqori bo‘lsa, “Siz imtihondan o‘tdingiz”.
// • Aks holda “Siz imtihondan o‘ta olmadingiz” chiqaring.

let natija = +prompt("balingizni kiriting");
if (natija >= 60) {
  console.log("siz imtihondan otdingiz");
} else {
  console.log("imtihondan ota olmadingiz");
}
// =======================================================
// 6. Do‘kon chegirmasi
// • Mahsulot narxini kiriting.
// • Agar narx 500 000 so‘mdan yuqori bo‘lsa, 10% chegirma bering.
// • Aks holda chegirma berilmasin.
// • Yakuniy narxni ekranga chiqaring.

let narx = +prompt("mahsulot narxi");

if (narx >= 500000n) {
  console.log(narx - (narx / 100) * 10);
} else {
  console.log(narx);
}

// ==========================================================
// 7. Login va parol
// • Foydalanuvchidan login va parol so‘rang.
// 2
// • Login “admin” va parol “12345” bo‘lsa, “Admin panelga xush kelibsiz”.
// • Aks holda “Login yoki parol xato” chiqaring

let login = +prompt("login:");
let parol1 = +prompt("parol");
if ((login == "admin", parol1 == "12345")) {
  console.log("Admin panelga xush kelibsiz");
} else {
  console.log("Login yoki parol xato");
}

// =======================================================
// 8. Bankomat
// • Foydalanuvchida 1 000 000 so‘m pul bor deb hisoblang.
// • Foydalanuvchidan yechib olmoqchi bo‘lgan summani so‘rang.
// • Agar summa mavjud puldan kam yoki teng bo‘lsa, pulni yeching.
// • Aks holda “Hisobingizda mablag‘ yetarli emas” chiqaring.

let mablag = +prompt("mablagingizni kiriting");
if (mablag >= 1000000n) {
  console.log("pul yechildi");
} else {
  console.log("mablag yetarli emas");
}

// ======================================================
// 9. Yetkazib berish xizmati
// • Buyurtma summasini kiriting.
// • Agar buyurtma 200 000 so‘m yoki undan yuqori bo‘lsa, yetkazib berish bepul.
// • Aks holda yetkazib berish uchun 20 000 so‘m qo‘shing.
// • Umumiy to‘lovni chiqaring.

let mahsulot = +prompt("mahsulot narxi");
if (mahsulot >= 200000n) {
  console.log("yetkazib berish tekin");
} else {
  console.log(mahsulot + 20000);
}
// ======================================================
// 10. Kino chiptasi
// • Foydalanuvchidan yoshini va chipta narxini so‘rang.
// • Agar yoshi 12 dan kichik bo‘lsa, chipta narxiga 50% chegirma bering.
// • Aks holda to‘liq narxni hisoblang.
// • Yakuniy narxni chiqaring.

let age22 = +prompt("yoshingizni kiriting");

let chipta = 100000;
if (age22 <= 12) {
  console.log(chipta - (chipta / 100) * 50);
} else {
  console.log(100000);
}
