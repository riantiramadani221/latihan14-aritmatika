function hitung () {
  // menampung nilai harga 
  let harga = Number (document.getElementById("harga").value)
  //menampung nilai jumlah 
  let jumlah = Number(document.getElementById("jumlah").value)
  //menampung jumlah diskon
  let diskon = Number (document.getElementById("diskon").value)
  // langkah 1: hitung subtotal 
  let subtotal = harga * jumlah 
  
  // langkah 2: menghitung diskon
  // langkah 3: menghitung pajak
  // langkah 4: hitung total 
  
  //langkah 5: menampilkan hasil
   document.getElementById("hasil").innerHTML=`
   Subtotal: Rp ${subtotal} <br>
  `
}