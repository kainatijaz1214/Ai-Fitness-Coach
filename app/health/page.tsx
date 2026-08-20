async function getData() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos/1"
  );

  return response.json();
}

export default async function Health() {
  const data = await getData();

  return (
    <div className="p-10">
      <h1>Health Check</h1>

      <pre>
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}