const userName = document.getElementById('user-name');
const logoutBtn = document.getElementById('logout-btn');
const gigList = document.getElementById('gig-list');
const postGigBtn = document.getElementById('post-gig');

const user = JSON.parse(localStorage.getItem('user'));
const token = localStorage.getItem('token');

if (!token) {
    window.location.href = 'index.html';
} else {
    userName.textContent = user.name;
}

// Logout
logoutBtn.addEventListener('click', () => {
    localStorage.clear();
    window.location.href = 'index.html';
});

// Fetch gigs
async function fetchGigs() {
    const res = await fetch('http://localhost:5000/api/gigs', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const gigs = await res.json();
    gigList.innerHTML = gigs.map(g => `
        <div class="gig-card">
            <h4>${g.title}</h4>
            <p>${g.description}</p>
        </div>
    `).join('');
}

fetchGigs();

// Post new gig
postGigBtn.addEventListener('click', async () => {
    const title = document.getElementById('gig-title').value;
    const desc = document.getElementById('gig-desc').value;

    const res = await fetch('http://localhost:5000/api/gigs', {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ title, description: desc })
    });
    if (res.ok) {
        fetchGigs();
        document.getElementById('gig-title').value = '';
        document.getElementById('gig-desc').value = '';
    }
});
