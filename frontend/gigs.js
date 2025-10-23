const token = localStorage.getItem("token");
if (!token) window.location.href = "index.html";

document.getElementById("backBtn").onclick = () => {
  window.location.href = "dashboard.html";
};

const gigForm = document.getElementById("gigForm");
const gigList = document.getElementById("gigList");

gigForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const desc = document.getElementById("desc").value;
  const price = document.getElementById("price").value;

  const res = await fetch("http://localhost:5000/api/gigs", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ title, description: desc, price }),
  });

  const data = await res.json();
  if (res.ok) {
    alert("Gig posted!");
    fetchGigs();
  } else {
    alert(data.message || "Error posting gig");
  }
});

async function fetchGigs() {
  const res = await fetch("http://localhost:5000/api/gigs");
  const gigs = await res.json();
  gigList.innerHTML = gigs
    .map(
      (g) => `
      <div class="gig-item">
        <h3>${g.title}</h3>
        <p>${g.description}</p>
        <strong>$${g.price}</strong>
      </div>
    `
    )
    .join("");
}

fetchGigs();
