"use strict";
let profile1 = {
    username: "Somya",
    bio: null
};
let profile2 = {
    username: "rahul",
    bio: "Web developer",
    avatarUrl: "avatar.png"
};
function show(profile) {
    let biomessage;
    if (profile.bio === null) {
        biomessage = "no bio available";
    }
    else {
        biomessage = profile.bio;
    }
    let avatar;
    if (profile.avatarUrl === undefined) {
        avatar = "default avatar";
    }
    else {
        avatar = profile.avatarUrl;
    }
    console.log("Username:", profile.username);
    console.log("Bio:", biomessage);
    console.log("Avatar:", avatar);
}
show(profile1);
show(profile2);
