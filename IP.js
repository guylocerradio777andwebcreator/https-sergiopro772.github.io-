fetch('https://api.ipify.org?format=json')
  .then(res => res.json())
  .then(data => {
    document.getElementById('mi-ip').innerText = data.ip;
    console.log("Tu IP es: " + data.ip);
  })
  .catch(() => {
    document.getElementById('mi-ip').innerText = "No disponible";
  });
