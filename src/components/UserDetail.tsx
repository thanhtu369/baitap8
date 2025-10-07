import React from 'react';
import { User } from '../types/User';
import './UserDetail.css';

interface UserDetailProps {
  user: User | null;
}

const UserDetail: React.FC<UserDetailProps> = ({ user }) => {
  if (!user) {
    return (
      <div className="user-detail">
        <h3>Thông tin chi tiết</h3>
        <div className="detail-fields">
          <div className="field">
            <label>Họ và tên:</label>
            <span></span>
          </div>
          <div className="field">
            <label>Số điện thoại:</label>
            <span></span>
          </div>
          <div className="field">
            <label>Website:</label>
            <span></span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="user-detail">
      <h3>Thông tin chi tiết</h3>
      <div className="detail-fields">
        <div className="field">
          <label>Họ và tên:</label>
          <span>{user.name}</span>
        </div>
        <div className="field">
          <label>Số điện thoại:</label>
          <span>{user.phone}</span>
        </div>
        <div className="field">
          <label>Website:</label>
          <span>{user.website}</span>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
