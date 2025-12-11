export const projects = [
  { id: 1, name: "Travel Taxonomy" },
  { id: 2, name: "Insurance Project" },
  { id: 3, name: "AI Project" },
];

export const user = {
  name: "Aakash",
  role: "Administrator",
  username: "admin",
  password: "admin123",
};

export const projectBugData = {
  1: {
    columns: {
      todo: {
        id: "todo",
        title: "To Do",
        issueIds: ["1", "2"],
      },
      inprogress: {
        id: "inprogress",
        title: "In Progress",
        issueIds: ["3"],
      },
      done: {
        id: "done",
        title: "Done",
        issueIds: ["4"],
      },
    },
    columnOrder: ["todo", "inprogress", "done"],
    issues: {
      1: {
        id: "1",
        title: "Optimize experience for mobile web",
        description: "Improve mobile UI responsiveness and usability.",
        status: "To Do",
        createdBy: "Bob",
        tasks: [
          {
            id: "t1",
            type: "Dev",
            assignee: "John Doe",
            status: "To Do",
          },
          {
            id: "t2",
            type: "QA",
            assignee: "Jane Smith",
            status: "To Do",
          },
        ],
        comments: [
          { id: "c1", text: "Check viewport sizes", author: "Bob" },
        ],
      },
      2: {
        id: "2",
        title: "Onboard workout options",
        description: "Provide workout feature onboarding screens.",
        status: "To Do",
        createdBy: "Alice",
        tasks: [
          {
            id: "t3",
            type: "Dev",
            assignee: "Alice Johnson",
            status: "To Do",
          },
          {
            id: "t4",
            type: "QA",
            assignee: "Mark Lee",
            status: "To Do",
          },
        ],
        comments: [],
      },
      3: {
        id: "3",
        title: "Fast trip search",
        description: "Improve backend query speed.",
        status: "In Progress",
        createdBy: "Alice",
        tasks: [
          {
            id: "t5",
            type: "Dev",
            assignee: "Ellen Baker",
            status: "In Progress",
          },
          {
            id: "t6",
            type: "QA",
            assignee: "Chris Doe",
            status: "To Do",
          },
        ],
        comments: [{ id: "c2", text: "Cache results implemented.", author: "Alice" }],
      },
      4: {
        id: "4",
        title: "Bug in booking calendar",
        description: "Calendar sometimes shows wrong date highlights.",
        status: "Done",
        createdBy: "Dave",
        tasks: [
          {
            id: "t7",
            type: "Dev",
            assignee: "Peter Parker",
            status: "Done",
          },
          {
            id: "t8",
            type: "QA",
            assignee: "Mary Jane",
            status: "Done",
          },
        ],
        comments: [],
      },
    },
  },
  2: {
    columns: {
      todo: { id: "todo", title: "To Do", issueIds: ["5"] },
      inprogress: { id: "inprogress", title: "In Progress", issueIds: [] },
      done: { id: "done", title: "Done", issueIds: ["6"] },
    },
    columnOrder: ["todo", "inprogress", "done"],
    issues: {
      5: {
        id: "5",
        title: "Update insurance form validation",
        description: "Fix user input errors on the claims form.",
        status: "To Do",
        createdBy: "Sam",
        tasks: [
          {
            id: "t9",
            type: "Dev",
            assignee: "Jack Smith",
            status: "To Do",
          },
          {
            id: "t10",
            type: "QA",
            assignee: "Laura Wilson",
            status: "To Do",
          },
        ],
        comments: [],
      },
      6: {
        id: "6",
        title: "Improve policy data export",
        description: "Add CSV export option with filtering support.",
        status: "Done",
        createdBy: "Dan",
        tasks: [
          {
            id: "t11",
            type: "Dev",
            assignee: "Nina Dobrev",
            status: "Done",
          },
          {
            id: "t12",
            type: "QA",
            assignee: "Ian Somerhalder",
            status: "Done",
          },
        ],
        comments: [
          { id: "c3", text: "Tested export on large dataset.", author: "Dan" },
        ],
      },
    },
  },
  3: {
    columns: {
      todo: { id: "todo", title: "To Do", issueIds: [] },
      inprogress: { id: "inprogress", title: "In Progress", issueIds: ["7"] },
      done: { id: "done", title: "Done", issueIds: [] },
    },
    columnOrder: ["todo", "inprogress", "done"],
    issues: {
      7: {
        id: "7",
        title: "Train AI model with new dataset",
        description: "Retrain model considering recent data samples.",
        status: "In Progress",
        createdBy: "Eve",
        tasks: [
          {
            id: "t13",
            type: "Dev",
            assignee: "Alice Cooper",
            status: "In Progress",
          },
          {
            id: "t14",
            type: "QA",
            assignee: "Bob Dylan",
            status: "To Do",
          },
        ],
        comments: [
          { id: "c4", text: "Data prepared and cleaned.", author: "Eve" },
        ],
      },
    },
  },
};
