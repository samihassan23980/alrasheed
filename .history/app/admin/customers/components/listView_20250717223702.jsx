"use client";

import { useUsers } from "@/lib/firestore/user/read";
import { Avatar, Button, CircularProgress } from "@nextui-org/react";

export default function ListView() {
  const { data: users, error, isLoading } = useUsers();

  if (isLoading) {
    return (
      <div>
        <CircularProgress />
      </div>
    );
  }
  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="flex-1 flex flex-col gap-3 md:pr-5 md:px-0 px-5 rounded-xl">
      <table className="border-separate border-spacing-y-3">
        <thead>
          <tr>
            <th className="font-semibold border-y bg-white px-3 py-2 border-l rounded-l-lg">
              SN
            </th>
            <th className="font-semibold border-y bg-white px-3 py-2">Photo</th>
            <th className="font-semibold border-y bg-white px-3 py-2 text-left">
              Name
            </th>
            <th className="font-semibold border-y bg-white px-3 py-2 text-left border-r rounded-r-lg">
              Email
            </th>
          </tr>
        </thead>
        <tbody>
          {users?.map((item, index) => {
            console.log(`🧠 User ${index + 1}:`, item); // 👈 Console log added
            return <Row index={index} item={item} key={item?.id} />;
          })}
        </tbody>
      </table>
    </div>
  );
}

function Row({ item, index }) {
  return (
    <tr>
      <td className="bg-white px-3 py-2 rounded-l-lg text-center">
        {index + 1}
      </td>
      <td className="bg-white px-3 py-2 text-center">
        <div className="flex justify-center items-center">
          <Avatar src={item.photoURL} />
        </div>
      </td>
      <td className="bg-white px-3 py-2">{item?.displayName}</td>
      <td className="bg-white rounded-r-lg px-3 py-2">{item?.email || "No Email"}</td>
    </tr>
  );
}
