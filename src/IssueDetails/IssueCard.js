import React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import { FaBug } from 'react-icons/fa';

function IssueCard({ issue, index, onIssueClick }) {
  const statusMap = {
    'To Do': 'secondary',
    'In Progress': 'warning',
    'Done': 'success'
  };
  return (
    <Draggable draggableId={issue.id} index={index}>
      {(provided) => (
        <div 
          className={`card shadow-sm mb-3 border-start border-4 px-2 py-2`}
          onClick={() => onIssueClick(issue.id)}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          style={{
            cursor: 'pointer',
            background: 'linear-gradient(90deg,#fff 80%,#f6fafd 100%)',
            borderColor: '#8d1b3f',
            ...provided.draggableProps.style
          }}
        >
          <div className="d-flex align-items-center gap-3">
            <span style={{fontSize:'2rem', color:'#e84119'}}>
              <FaBug />
            </span>
            <div className='flex-grow-1'>
              <h5 className="mb-1 fw-bold text-dark">{issue.title}</h5>
              <span className={`badge bg-${statusMap[issue.status]} fs-6`}>
                {issue.status}
              </span>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}

export default IssueCard;
