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
  const response = {
    statusCode: 200,
    body: JSON.stringify({ todos }),
  };
  return response;
};
