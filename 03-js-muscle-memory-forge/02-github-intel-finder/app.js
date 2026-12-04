const usernameInput=document.createElement('input');
usernameInput.placeholder="Enter GitHub username (e.g. Azizul-11)";
const searchBtn=document.createElement('button');
searchBtn.innerText="Search User"
const profileContainer=document.createElement('div');



document.body.appendChild(usernameInput);
document.body.appendChild(searchBtn);
document.body.appendChild(profileContainer);



async function fetchUser(username){
   try {
    const response= await fetch(`https://api.github.com/users/${username}`)
    const data=await response.json();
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