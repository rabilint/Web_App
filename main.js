const usersListContainer = document.getElementById('users-list');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');

function addElement(login, avatar, repos_url, element) {
    const li = document.createElement('li');
    li.innerHTML = `
        <img src="${avatar}" alt="Avatar of ${login}" style="width:50px; height:50px;">
        <h3>${login}</h3>
        <a href="https://github.com/${login}?tab=repositories" target="_blank">View Repositories</a>
        <button type="submit" class="btn details-btn" data-login="${login}">View details</button>
        <ul id="user-${login}-details" class="hidden"></ul>
    `;
    element.appendChild(li);
}

async function fetchUsers() {
    try{
        let response = await fetch('https://api.github.com/users')

        if(!response.ok) {
            console.error('Error: ' + response.status)
            return
        }

        const users = await response.json();

        users.forEach(user => {
            addElement(user.login, user.avatar_url, user.repos_url, usersListContainer);
        })
    } catch (error) {
        console.error('Fetch error: ', error)
    }
}


fetchUsers();

searchForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const searchTerm = searchInput.value.trim().toLowerCase();
    if (!searchTerm) return;
    
    usersListContainer.innerHTML = ''; // Clear the current list

    try {
        let response = await fetch(`https://api.github.com/search/users?q=${searchTerm}`)
        
        if(!response.ok) {
            console.error('Error: ' + response.status)
            usersListContainer.innerHTML = '<li>An error occurred while fetching data.</li>';
            return
        }
         
        const data = await response.json();
        
        if (data.items.length === 0) {
            usersListContainer.innerHTML = '<li>No users found.</li>';
            return;
        }
        const user = data.items[0];

        addElement(user.login, user.avatar_url, user.html_url, usersListContainer);
    
    } catch (error) {
        console.error('Fetch error: ', error)
        usersListContainer.innerHTML = '<li>An error occurred while fetching data.</li>';
    }
    
})

async function fetchUserDetails(login) {
    const userDetailsContainer = document.getElementById(`user-${login}-details`);
    if (!userDetailsContainer.classList.contains('hidden') && userDetailsContainer.innerHTML !== '') {
        userDetailsContainer.classList.add('hidden');
        return; 
    }

    userDetailsContainer.classList.remove('hidden');
    userDetailsContainer.innerHTML = '<li><i>Loading data... please wait.</i></li>';

    try {
        let response = await fetch(`https://api.github.com/users/${login}`)

        if(!response.ok) {
            console.error('Error: ' + response.status)
            userDetailsContainer.innerHTML = '<li>An error occurred while fetching data.</li>';
            return
        }

        const userDetails = await response.json();

        userDetailsContainer.innerHTML = `
            <li><b>Company:</b> ${userDetails.company || 'N/A'}</li>
            <li><b>Location:</b> ${userDetails.location || 'N/A'}</li>
            <li><b>Public Repos:</b> ${userDetails.public_repos}</li>
            <li><b>Followers:</b> ${userDetails.followers}</li>
            <li><b>Following:</b> ${userDetails.following}</li>
        `;

    }
    catch (error) {
        console.error('Fetch error: ', error)
        userDetailsContainer.innerHTML = '<li>An error occurred while fetching data.</li>';
    }
        
    
}

usersListContainer.addEventListener('click', function(event) {
    if (event.target.classList.contains('details-btn')) {
        const login = event.target.getAttribute('data-login');
        fetchUserDetails(login);
    }
})