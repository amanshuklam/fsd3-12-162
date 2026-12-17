// we use in memmory data base for this example
let users = [
    {id:1,name:"Aman Shukla ",mob:"1234567890",email:"aman@gmail.com"},
    {id:2,name:"user2",mob:"0987654321 ",email:"user2@gmail.com"}
]
let nextId = 3;
export const getAllUsers =()=>users;

export const addUser =(user)=>{
    user.id = nextId++;
    users.push(user);
    return user;
}


