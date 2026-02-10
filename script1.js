const users = [
  { id: 1, name: "Anna", age: 22, city: "Moscow", isActive: true },
  { id: 2, name: "Oleg", age: 17, city: "Kazan", isActive: false },
  { id: 3, name: "Ivan", age: 30, city: "Moscow", isActive: true },
  { id: 4, name: "Maria", age: 25, city: "Sochi", isActive: false }
];

function getActiveUsers(usersArray) {
  let activeUsers = [];
  for (let i = 0; i < usersArray.length; i++) {
    if (usersArray[i].isActive) {
      activeUsers.push(usersArray[i]);
    }
  }
  return activeUsers;
}

let activeUsers = getActiveUsers(users);
console.log("все активные пользователи:");
for (let i = 0; i < activeUsers.length; i++) {
  console.log(activeUsers[i].name);
}

const getUserNames = (usersArray) => {
  let names = [];
  for (let i = 0; i < usersArray.length; i++) {
    names.push(usersArray[i].name);
  }
  return names;
};

let userNames = getUserNames(users);
console.log("все имена пользователей:", userNames);

function findUserById(usersArray, id) {
  for (let i = 0; i < usersArray.length; i++) {
    if (usersArray[i].id === id) {
      return usersArray[i];
    }
  }
  return null;
}

let foundUser = findUserById(users, 2);
if (foundUser) {
  console.log("найден пользователь с id=2:", foundUser.name);
} else {
  console.log("пользователь не найден");
}

let notFoundUser = findUserById(users, 99);
if (notFoundUser) {
  console.log("найден пользователь с id=99:", notFoundUser.name);
} else {
  console.log("пользователь с id=99 не найден");
}

function getUsersStatistics(usersArray) {
  let total = 0;
  let active = 0;
  let inactive = 0;
  
  for (let i = 0; i < usersArray.length; i++) {
    total++;
    if (usersArray[i].isActive) {
      active++;
    } else {
      inactive++;
    }
  }
  
  return {
    total: total,
    active: active,
    inactive: inactive
  };
}

let statistics = getUsersStatistics(users);
console.log("всего:", statistics.total);
console.log("активных:", statistics.active);
console.log("неактивных:", statistics.inactive);

function getAverageAge(usersArray) {
  if (usersArray.length === 0) {
    return 0;
  }
  
  let totalAge = 0;
  for (let i = 0; i < usersArray.length; i++) {
    totalAge += usersArray[i].age;
  }
  
  return totalAge / usersArray.length;
}

let averageAge = getAverageAge(users);
console.log("средний возраст пользователей:", averageAge);

function groupUsersByCity(usersArray) {
  let grouped = {};
  
  for (let i = 0; i < usersArray.length; i++) {
    let city = usersArray[i].city;
    
    if (!grouped[city]) {
      grouped[city] = [];
    }
    
    grouped[city].push(usersArray[i]);
  }
  
  return grouped;
}

let groupedByCity = groupUsersByCity(users);
console.log("сортируем пользователей по городам:");

for (let city in groupedByCity) {
  console.log(city + ":");
  for (let i = 0; i < groupedByCity[city].length; i++) {
    console.log(groupedByCity[city][i].name);
  }
}