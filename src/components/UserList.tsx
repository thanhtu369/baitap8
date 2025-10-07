import React from 'react';
import { User } from '../types/User';
import './UserList.css';

interface UserListProps {
  users: User[];
  onUserClick: (user: User) => void;
}

const UserList: React.FC<UserListProps> = ({ users, onUserClick }) => {
  return (
    <div className="user-list">
      <h2>useEffect</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id} onClick={() => onUserClick(user)} className="user-item">
            {user.id}. {user.name} | {user.phone}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
