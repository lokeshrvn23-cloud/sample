import { useState } from 'react';
import { Search, Plus } from 'lucide-react';

export default function Rooms() {
  const [rooms] = useState([
    { id: '101', type: 'Single', status: 'Occupied', occupant: 'John Doe', floor: '1st' },
    { id: '102', type: 'Double', status: 'Available', occupant: '-', floor: '1st' },
    { id: '201', type: 'Single', status: 'Maintenance', occupant: '-', floor: '2nd' },
    { id: '202', type: 'Triple', status: 'Occupied', occupant: 'Alice, Bob, Charlie', floor: '2nd' },
    { id: '305', type: 'Double', status: 'Occupied', occupant: 'Sarah, Jane', floor: '3rd' },
  ]);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Rooms Management</h1>
        <button className="btn btn-primary">
          <Plus size={20} /> Add Room
        </button>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <div className="search-bar">
          <Search size={20} color="var(--text-muted)" />
          <input type="text" placeholder="Search rooms by ID or type..." />
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Room No.</th>
              <th>Floor</th>
              <th>Type</th>
              <th>Occupant(s)</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map(room => (
              <tr key={room.id}>
                <td style={{ fontWeight: 600 }}>{room.id}</td>
                <td>{room.floor}</td>
                <td>{room.type}</td>
                <td>{room.occupant}</td>
                <td>
                  <span className={`badge ${
                    room.status === 'Available' ? 'badge-success' : 
                    room.status === 'Maintenance' ? 'badge-warning' : 'badge-danger'
                  }`}>
                    {room.status}
                  </span>
                </td>
                <td>
                  <button style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 500 }}>
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
