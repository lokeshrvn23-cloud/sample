import { useState } from 'react';
import { Search, Plus } from 'lucide-react';

export default function Students() {
  const [students] = useState([
    { id: 'S1001', name: 'John Doe', course: 'Computer Science', room: '101', status: 'Active', feeStatus: 'Paid' },
    { id: 'S1002', name: 'Alice Smith', course: 'Mathematics', room: '202', status: 'Active', feeStatus: 'Pending' },
    { id: 'S1003', name: 'Bob Johnson', course: 'Physics', room: '202', status: 'Active', feeStatus: 'Paid' },
    { id: 'S1004', name: 'Charlie Brown', course: 'Literature', room: '202', status: 'On Leave', feeStatus: 'Paid' },
    { id: 'S1005', name: 'Sarah Jane', course: 'Biology', room: '305', status: 'Active', feeStatus: 'Overdue' },
  ]);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Students Directory</h1>
        <button className="btn btn-primary">
          <Plus size={20} /> Add Student
        </button>
      </div>

      <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
        <div className="search-bar" style={{ flex: 1 }}>
          <Search size={20} color="var(--text-muted)" />
          <input type="text" placeholder="Search students by name, ID or course..." style={{ width: '100%' }} />
        </div>
        <select style={{ padding: '0.5rem 1rem', borderRadius: '0.5rem', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)', outline: 'none' }}>
          <option>All Status</option>
          <option>Active</option>
          <option>On Leave</option>
        </select>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Room</th>
              <th>Fee Status</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student.id}>
                <td style={{ fontWeight: 600 }}>{student.id}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', backgroundColor: 'var(--surface-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                      {student.name.charAt(0)}
                    </div>
                    {student.name}
                  </div>
                </td>
                <td>{student.course}</td>
                <td>{student.room}</td>
                <td>
                  <span className={`badge ${
                    student.feeStatus === 'Paid' ? 'badge-success' : 
                    student.feeStatus === 'Pending' ? 'badge-warning' : 'badge-danger'
                  }`}>
                    {student.feeStatus}
                  </span>
                </td>
                <td>
                  <span style={{ color: student.status === 'Active' ? 'var(--secondary)' : 'var(--text-muted)' }}>
                    {student.status}
                  </span>
                </td>
                <td>
                  <button style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 500 }}>
                    View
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
