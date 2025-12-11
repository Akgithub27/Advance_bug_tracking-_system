import React from 'react';
import IssueCard from '../IssueDetails/IssueCard';
import { Droppable } from 'react-beautiful-dnd';

function Column({ column, issues, onIssueClick }) {
  const colorMap = {
    'To Do': 'bg-info bg-opacity-75',
    'In Progress': 'bg-warning bg-opacity-75',
    'Done': 'bg-success bg-opacity-75'
  };
  return (
    <div className={`card h-100 shadow rounded-4 ${colorMap[column.title]} border-0`}>
      <div className="card-header text-white text-center fs-5 fw-bold border-0 rounded-top-4"
           style={{background: 'linear-gradient(90deg,#4e6370 80%,#e84119 100%)'}}>
        {column.title}
      </div>
      <Droppable droppableId={column.id}>
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="card-body p-3"
            style={{ minHeight: '320px', overflowY: 'auto' }}
          >
            {issues.map((issue, idx) => (
              <IssueCard key={issue.id} issue={issue} index={idx} onIssueClick={onIssueClick} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
export default Column;
