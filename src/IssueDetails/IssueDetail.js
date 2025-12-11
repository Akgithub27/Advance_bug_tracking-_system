import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { FaBug } from 'react-icons/fa';

function IssueDetail({ issue, setIssue, onClose }) {
  const [desc, setDesc] = useState(issue.description);
  const [status, setStatus] = useState(issue.status);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState(issue.comments);

  const handleSave = () => {
    setIssue({ ...issue, description: desc, status, comments });
    onClose();
  };
  const handleAddComment = () => {
    if (!commentText.trim()) return;
    setComments([...comments, { id: `c${Date.now()}`, text: commentText, author: 'You' }]);
    setCommentText('');
  };

  return (
    <Modal show onHide={onClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <span className="me-2" style={{color:'#e84119'}}>
            <FaBug />
          </span>
          {issue.title}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body style={{background:'linear-gradient(110deg,#f4f8fd 70%,#e9d7e4 100%)'}}>
        <Form.Group className="mb-4">
          <Form.Label className="fw-bold text-dark">Description</Form.Label>
          <Form.Control as="textarea" rows={3} value={desc} onChange={e => setDesc(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-4">
          <Form.Label className="fw-bold text-dark">Status</Form.Label>
          <Form.Select value={status} onChange={e => setStatus(e.target.value)}>
            <option>To Do</option>
            <option>In Progress</option>
            <option>Done</option>
          </Form.Select>
        </Form.Group>
        <hr className="mb-3"/>
        <h5 className="mb-3">Comments</h5>
        <ul className="list-group mb-3">
          {comments.map(c => (
            <li key={c.id} className="list-group-item border-0 bg-light">
              <span className="fw-bold text-primary">{c.author}:</span> {c.text}
            </li>
          ))}
        </ul>
        <Form.Group className="d-flex">
          <Form.Control
            placeholder="Add a comment..."
            value={commentText}
            onChange={e => setCommentText(e.target.value)}
          />
          <Button variant="primary" onClick={handleAddComment} className="ms-2">
            Add
          </Button>
        </Form.Group>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button variant="success" onClick={handleSave}>Save Changes</Button>
      </Modal.Footer>
    </Modal>
  );
}

export default IssueDetail;
