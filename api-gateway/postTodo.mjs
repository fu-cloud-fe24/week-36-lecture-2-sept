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
  const newTodo = JSON.parse(event.body);
  todos.push(newTodo);
  const response = {
    statusCode: 201,
    body: JSON.stringify({
      message : "Todo successfully added",
      todos
    }),
  };
  return response;
};
