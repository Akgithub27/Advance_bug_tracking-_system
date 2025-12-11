import React from "react";
import Column from "../Layout/Column";
import { DragDropContext } from "react-beautiful-dnd";
import { FaBug } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Board({ boardData, setBoardData, onIssueClick }) {
  const navigate = useNavigate();

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    )
      return;

    const startCol = boardData.columns[source.droppableId];
    const finishCol = boardData.columns[destination.droppableId];

    if (startCol === finishCol) {
      const newIssueIds = Array.from(startCol.issueIds);
      newIssueIds.splice(source.index, 1);
      newIssueIds.splice(destination.index, 0, draggableId);

      const newColumn = { ...startCol, issueIds: newIssueIds };
      setBoardData({
        ...boardData,
        columns: { ...boardData.columns, [newColumn.id]: newColumn },
      });
      return;
    }

    // Move to different column
    const startIssueIds = Array.from(startCol.issueIds);
    startIssueIds.splice(source.index, 1);
    const newStart = { ...startCol, issueIds: startIssueIds };

    const finishIssueIds = Array.from(finishCol.issueIds);
    finishIssueIds.splice(destination.index, 0, draggableId);
    const newFinish = { ...finishCol, issueIds: finishIssueIds };

    const updatedIssue = {
      ...boardData.issues[draggableId],
      status: finishCol.title,
    };

    setBoardData({
      ...boardData,
      columns: {
        ...boardData.columns,
        [newStart.id]: newStart,
        [newFinish.id]: newFinish,
      },
      issues: {
        ...boardData.issues,
        [draggableId]: updatedIssue,
      },
    });
  };

  // Wrapper to handle card clicks and navigate to detailed bug page
  const handleIssueClick = (issueId) => {
    navigate(`/bug/${issueId}`);
    if(onIssueClick) onIssueClick(issueId); // Optional, to maintain any existing logic
  };

  return (
    <div
      className="container-fluid min-vh-100 py-4"
      style={{
        background: "linear-gradient(110deg,#e7f3fe 60%,#f6ecec 100%)",
        borderRadius: "20px",
      }}
    >
      <div className="d-flex align-items-center mb-4">
        <FaBug className="me-2 text-danger" size={40} />
        <h2 className="fw-bold display-6 text-primary mb-0">
          Bug Tracker Board
        </h2>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="row justify-content-center align-items-start">
          {boardData.columnOrder.map((colId) => (
            <div
              key={colId}
              className="col-lg-4 col-md-6 d-flex flex-column mb-4"
              style={{ minWidth: 340, maxWidth: 410 }}
            >
              <Column
                column={boardData.columns[colId]}
                issues={boardData.columns[colId].issueIds.map(
                  (id) => boardData.issues[id]
                )}
                onIssueClick={handleIssueClick}
              />
            </div>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}

export default Board;
