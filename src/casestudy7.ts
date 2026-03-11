enum Role{ Doctor,Nurse, Admin}

interface   Staff{
    id:number;
    name:string;
    role:Role;
}

let staffdata: Staff[] =[
     { id: 1, name: "Amit Mishra", role: Role.Doctor },
    { id: 2, name: "Neha Patel", role: Role.Nurse },
    { id: 3, name: "Rahul Gandhi", role: Role.Admin }
];

function printstaff(staff :Staff[]):void{
    for(let i of staff){
       console.log("Name: ",i.name," Role: ", Role[i.role]);
    }
}

printstaff(staffdata);



