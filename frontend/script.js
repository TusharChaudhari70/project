fetch("http://localhost:5000/api/intern")
  .then(res => res.json())
  .then(data => {
    document.getElementById("internName").textContent = "Name: " + data.name;
    document.getElementById("refCode").textContent = data.referralCode;
    document.getElementById("donation").textContent = data.donations;
  });
