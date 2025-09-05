import React, { useState } from "react";

const initialFriends = [
  {
    id: 118836,
    name: "Jessica",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGVyc29ufGVufDB8fDB8fHww",
    balance: -7,
  },
  {
    id: 933372,
    name: "Raghav",
    image: "https://media.licdn.com/dms/image/v2/D5603AQGVGvaYlKPJ_g/profile-displayphoto-shrink_400_400/B56ZTUBpy7HoAg-/0/1738723991840?e=1759968000&v=beta&t=fpkqt3op1NNVPojAQ4PEoTPt23N8aOt65umRLxT1R-A",
    balance: 20,
  },
  ,
];

function Button({ children, onClick }) {
  return (
    <button className="button" onClick={onClick}>
      {children}
    </button>
  );
}
export default function App() {
  const [friends, setFriends] = useState(initialFriends);
  const [showFriends, setShowFriends] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState(null);

  function handleShowFriends() {
    setShowFriends((show) => !show);
  }

  function handleAddFriends(friend) {
    setFriends((friends) => [...friends, friend]);
    setShowFriends(false);
  }

  function handleSelectFriend(friend) {
    // setSelectedFriend(friend);

    setSelectedFriend((curr) => (curr?.id === friend.id ? null : friend));
    setShowFriends(false);
  }

  function handleSplitBill(value) {
    console.log(value);
    setFriends((friends) =>
      friends.map((friend) =>
        friend.id === selectedFriend.id
          ? { ...friend, balance: friend.balance + value }
          : friend
      )
    );
  }

  return (
    <div>
      <h3 id="heading">Split bill with your crime partner</h3>
      <div className="app">
        <div className="sidebar">
          <FriendList
            friends={friends}
            onSelection={handleSelectFriend}
            selectedFriend={selectedFriend}
          />

          {showFriends && <FormAddFriends onAddFriend={handleAddFriends} />}

          <Button onClick={handleShowFriends}>
            {showFriends ? "Close" : "Add Friend"}
          </Button>
        </div>
        {selectedFriend && (
          <FormSplitBill
            selectedFriend={selectedFriend}
            onSplitBill={handleSplitBill}
          />
        )}
      </div>
    </div>
  );
}

function FriendList({ friends, onSelection, selectedFriend }) {
  return (
    <ul key={friends.id}>
      {friends.map((friend) => (
        <Friend
          friend={friend}
          key={friend.id}
          onSelection={onSelection}
          selectedFriend={selectedFriend}
        />
      ))}
    </ul>
  );
}

function Friend({ friend, onSelection, selectedFriend }) {
  const isSelected = selectedFriend === friend;

  return (
    <li className={isSelected ? "selected" : ""}>
      <img src={friend.image} alt={friend.name} />
      <h2>{friend.name}</h2>

      {friend.balance < 0 && (
        <p className="red">
          you have to pay Rs. {Math.abs(friend.balance)}
        </p>
      )}
      {friend.balance > 0 && (
        <p className="green">
          you hve to collect Rs. {Math.abs(friend.balance)}
        </p>
      )}
      {friend.balance === 0 && <p>you both are even</p>}
      <Button onClick={() => onSelection(friend)}>
        {isSelected ? "close" : "select"}
      </Button>
    </li>
  );
}

function FormAddFriends({ onAddFriend }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  function handleAddFriend(e) {
    e.preventDefault();

    if (!name || !image) {
      alert("Please enter a name");
      return;
    }

    const id = crypto.randomUUID();

    const newFriend = {
      id,
      name,
      image: `${image}?u=${id}`,
      balance: 0,
    };

    onAddFriend(newFriend);

    setName("");
    setImage(image);
  }
  return (
    <form className="form-add-friend" onSubmit={handleAddFriend}>
      <label>🧍‍♂️ Friend Name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label>📷 Image URL </label>
      <input
        type="text"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />
      <Button>Add Friend</Button>
    </form>
  );
}

function FormSplitBill({ selectedFriend, onSplitBill }) {
  const [bill, setBill] = useState("");
  const [paidByYou, setPaidByYou] = useState("");
  const paidByFriend = bill ? bill - paidByYou : "";
  const [whoIsPaying, setWhoIsPaying] = useState("you");

  function handleSubmit(e) {
    e.preventDefault();

    if (!bill || !paidByYou) return;
    onSplitBill(whoIsPaying === "you" ? paidByFriend : -paidByYou);
  }

  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <h2>Split the bill with {selectedFriend.name}</h2>

      <label>💰 Total Bill </label>
      <input
        type="text"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
      />

      <label>👨‍💼 Your Expense </label>
      <input
        type="text"
        value={paidByYou}
        onChange={(e) =>
          setPaidByYou(
            Number(e.target.value) > bill ? paidByYou : Number(e.target.value)
          )
        }
      />

      <label>👫 {selectedFriend.name}'s Expense </label>
      <input type="text" disabled value={paidByFriend} />

      <label> 🤑 Who's Paying </label>
      <select
        value={whoIsPaying}
        onChange={(e) => setWhoIsPaying(e.target.value)}
      >
        <option value="you">You</option>
        <option value="friend">{selectedFriend.name}</option>
      </select>
      <Button>Split Bill</Button>
    </form>
  );
}
