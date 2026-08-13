"use client";

import borwserClient from "@/lib/orpc/orpcBrowserClient";

const page = () => {
  console.log(typeof window);
  const handleSubmit = async () => {
    const res = await borwserClient.todo.create({
      title: "Buy Goru",
      description: "Or Steel",
    });

    console.log(res);
  };

  return (
    <div>
      page
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default page;

// const page = async () => {
//   const client = getClient();
//   const res = await client.todo.create({
//     title: "Buy Goru",
//     description: "Or Steel",
//   });

//   console.log(res);

//   return <div>page</div>;
// };

// export default page;
