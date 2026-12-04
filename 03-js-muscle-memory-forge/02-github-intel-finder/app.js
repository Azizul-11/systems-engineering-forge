const usernameInput=document.createElement('input');
usernameInput.placeholder="Enter GitHub username (e.g. Azizul-11)";
const searchBtn=document.createElement('button');
searchBtn.innerText="Search User"
const profileContainer=document.createElement('div');



document.body.appendChild(usernameInput);
document.body.appendChild(searchBtn);
document.body.appendChild(profileContainer);


function renderProfile(user){
    const {name, login, bio, public_repos, followers, avatar_url}=user;

    const displayName=name ?? login;

    const displayBio=bio ?? "No bio Available";

    profileContainer.innerHTML="";

    const avatar=document.createElement("img");
    avatar.src=avatar_url;
    avatar.width=100;

    const Pname=document.createElement("h2");
    Pname.innerText=displayName;
    const DBio=document.createElement('p');
    DBio.innerText=displayBio
    const FBio=document.createElement('p');
    FBio.innerText=`Repos: ${public_repos} | Followers: ${followers}`;

   profileContainer.appendChild(avatar)
   profileContainer.appendChild(Pname)
   profileContainer.appendChild(DBio)
   profileContainer.appendChild(FBio)

}


async function fetchUser(username){
   try {
    const response= await fetch(`https://api.github.com/users/${username}`)
    const data=await response.json();
    renderProfile(data);
    console.log(data);
   } catch (error) {
    console.log(error);
    
   }
}

searchBtn.addEventListener('click', ()=>{
    const username=usernameInput.value.trim();

    if(username==="") return;
    fetchUser(username)
})