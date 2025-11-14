let savol = prompt("Salom, sizga qanday yordam bera olaman?")
document.body.style.backgroundColor = savol
if(savol == "soat"){
  let soat = document.querySelector(".soat")
  let minut = document.querySelector(".minut")
  let sekund = document.querySelector(".sekund")
  setInterval(() => {
    let time = new Date()
    soat.innerHTML = `${time.getHours()}:` 
    minut.innerHTML = `${time.getMinutes()}:`
    sekund.innerHTML = time.getSeconds()
  }, 1000);
}
else if(savol == "mclaren p1 rasmi"){
  let rasm = document.createElement("img")
  document.body.append(rasm)
  rasm.src = "https://mclaren.scene7.com/is/image/mclaren/1597-McLarenP1trade:crop-16x9?wid=1786&hei=1005"
  rasm.style.width = "100%"
  rasm.style.height = "1000px"
}
else if (savol == "facebookga kir"){
  location.href = "https://www.facebook.com/"
}
else if(xabar == ""){
  
}
else{
  alert("Hali ko'p narsani bilmayman")
}
