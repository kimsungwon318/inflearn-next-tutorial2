"use server";

export async function searchUsers(name: string) {
  const DB = [
    { id: 1, name: "John Doe" },
    { id: 2, name: "Jane Doe" },
    { id: 3, name: "John Smith" },
    { id: 4, name: "Jane Smith" },
  ];

  console.log(DB.filter((user) => user.name.includes(name)));

  return DB.filter((user) => user.name.includes(name));
}
