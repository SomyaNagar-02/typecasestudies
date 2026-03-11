type Profile={
    username: string;
    bio:string|null;
    avatarUrl ?:string;
};

let profile1:Profile={
    username:"Somya",
    bio:null
};

let profile2:Profile={
     username: "rahul",
    bio: "Web developer",
    avatarUrl: "avatar.png"
};

function show(profile:Profile):void{

    let biomessage :string;
    if(profile.bio===null){
        biomessage="no bio available";
    }
    else{
        biomessage=profile.bio;
    }

    let avatar :string;
    if(profile.avatarUrl===undefined){
        avatar="default avatar";
    }
    else{
        avatar=profile.avatarUrl;
    }

    console.log("Username:", profile.username);
    console.log("Bio:", biomessage);
    console.log("Avatar:", avatar);

}

show(profile1);
show(profile2);

