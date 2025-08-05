console.log("Currency Converter Script Loaded");

// Fungsi untuk mengonversi Dolar ke Rupiah
function convertCurrency() {
  const exchangeRate = 16250; // Contoh: 1 USD = 16250 IDR

  // Ambil nilai dari input Dolar
  const dollarInput = document.getElementById("input-dollar");
  const dollarValue = parseFloat(dollarInput.value);

  // Validasi input
  if (isNaN(dollarValue)) {
    alert("Mohon masukkan angka yang valid");
    return;
  }
}
