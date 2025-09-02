const todos = [
  {
    id: 1,
    task : 'Köpa kaffe',
    done : false
  },
  {
    id: 2,
    task : 'Köpa mjölk',
    done : false
  },
  {
    id: 3,
    task : 'Köpa glass',
    done : false
  },
  {
    id: 4,
    task : 'Köpa snask',
    done : false
  },
];

export const handler = async (event) => {
  const id = parseInt(event.pathParameters.id);
  const todo = todos.find(t => t.id === id);
  if(todo) {
    const response = {
      statusCode: 200,
      body: JSON.stringify({ todo }),
    };
    return response;
  } else {
    const response = {
      statusCode: 400,
      body: JSON.stringify({ message : 'No todo found!' }),
    };
    return response;
  }

};
