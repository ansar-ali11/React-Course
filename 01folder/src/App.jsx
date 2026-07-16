import React from 'react'
import Card from './components/Card'

const App = () => {


  const users = [
  {
    id: 1,
    name: "Tyrell Wellick",
    designation: "Senior Web Developer",
    profileImage: "https://randomuser.me/api/portraits/men/1.jpg",
    followers: "1.5M",
    following: 92
  },
  {
    id: 2,
    name: "Sophia Carter",
    designation: "UI/UX Designer",
    profileImage: "https://randomuser.me/api/portraits/women/2.jpg",
    followers: "980K",
    following: 215
  },
  {
    id: 3,
    name: "James Anderson",
    designation: "Frontend Developer",
    profileImage: "https://randomuser.me/api/portraits/men/3.jpg",
    followers: "850K",
    following: 134
  },
  {
    id: 4,
    name: "Emma Wilson",
    designation: "Product Manager",
    profileImage: "https://randomuser.me/api/portraits/women/4.jpg",
    followers: "2.1M",
    following: 301
  },
  {
    id: 5,
    name: "Michael Brown",
    designation: "Backend Developer",
    profileImage: "https://randomuser.me/api/portraits/men/5.jpg",
    followers: "670K",
    following: 187
  },
  {
    id: 6,
    name: "Olivia Davis",
    designation: "Data Scientist",
    profileImage: "https://randomuser.me/api/portraits/women/6.jpg",
    followers: "1.2M",
    following: 145
  },
  {
    id: 7,
    name: "Daniel Thomas",
    designation: "DevOps Engineer",
    profileImage: "https://randomuser.me/api/portraits/men/7.jpg",
    followers: "540K",
    following: 98
  },
  {
    id: 8,
    name: "Isabella Moore",
    designation: "Mobile App Developer",
    profileImage: "https://randomuser.me/api/portraits/women/8.jpg",
    followers: "1.8M",
    following: 267
  },
  {
    id: 9,
    name: "William Taylor",
    designation: "Cloud Architect",
    profileImage: "https://randomuser.me/api/portraits/men/9.jpg",
    followers: "730K",
    following: 156
  },
  {
    id: 10,
    name: "Ava Martinez",
    designation: "AI Engineer",
    profileImage: "https://randomuser.me/api/portraits/women/10.jpg",
    followers: "3.4M",
    following: 412
  }
];

console.log(users);

  return (
    <div className="cards-grid">
     {users.map(function(elem){

      return <Card key={elem.id} image={elem.profileImage} name={elem.name} designation={elem.designation} followers={elem.followers} following={elem.following}/>
     })}
    </div>
  )
}

export default App