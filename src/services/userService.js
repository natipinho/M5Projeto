export let users = [
  { id: 1, name: "Alice Johnson", email: "alice.johnson@email.com", active: true},
  { id: 2, name: "Bob Smith", email: "bob.smith@email.com", active: false },
  { id: 3, name: "Carol White", email: "carol.white@email.com", active: true },
  { id: 4, name: "David Brown", email: "david.brown@email.com", active: true },
  { id: 5, name: "Eva Martinez", email: "eva.martinez@email.com", active: false },
];

//variable for automatic id increment
let userCountId = 6;

//gets users, sorts them A-Z or Z-A, searches users by 
export const getAllUsers = ({ sort, search } = {}) => {
  let result = [...users];

  if (sort === "asc") {
    result.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === "desc") {
    result.sort((a, b) => b.name.localeCompare(a.name));
  }

  if (search) {
    const searchWord = search.toLowerCase();
    result = result.filter((u) => u.name.toLowerCase().includes(searchWord));
  }

  return result;
};

//creates new users
export const createUsers = (data) => {
  const user = {
    id: userCountId++,
    name: data.name,
    email: data.email,
    active: true,
  };

  users.push(user);
  return user;
};

//update users by name, email and/or active status
export const updateUsers = (userId, data) => {
  const user = users.find((u) => u.id == userId); // pode ser = req.user 
  user.name = data.name ?? user.name;
  user.email = data.email ?? user.email;
  user.active = data.active ?? user.active;

  return user;
};

//delete users
export const deleteUsers = (userId) => {
  users = users.filter((u) => u.id != userId);
};

//displays statistics of users
export const checkUserStats = () => {
  const total = users.length;
  const active = users.filter (u => u.active).length;
  const calculation = total > 0 ? (active/total)*100 : 0
  return {
    total,
    active,
    percentage: calculation
  }
}