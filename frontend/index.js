const users = [
    {
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },

    {
        "name": "Jane Doe",
        "gender": "Female",
        "image": "jane.png"
    }
]
var curID=0;
function ToggleUser(){
    if(curID==0) curID=1;
    else curID=0;

    const userImage = document.getElementById("user-image");
    userImage.src = users[curID].image;
    const userName = document.getElementById("user-name");
    userName.innerHTML = users[curID].name;
    const userGender = document.getElementById("user-gender");
    userGender.innerHTML = users[curID].gender;
}

function RandomUser(){
    fetch("https://randomuser.me/api")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        const userImage = document.getElementById("user-image");
         userImage.src = data.results[0].picture.medium;
       const userName = document.getElementById("user-name");
       userName.innerHTML = data.results[0].name.first+" "+data.results[0].name.last;
       const userGender = document.getElementById("user-gender");
       userGender.innerHTML = data.results[0].gender;
    }
    ) 
        
   
}