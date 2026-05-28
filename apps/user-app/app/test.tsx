"use client";
import { useDispatch } from "react-redux";
import { setUser } from "@repo/store/userSlice";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@repo/store/appStore";

const Test = () => {
      const dispatch = useDispatch();
      const user = useSelector((state: RootState) => state.user);

      useEffect(() => {
        dispatch(setUser({name: "Yash Jha", email: "yash.jha@example.com"}));
      }, [dispatch]);

  return (

<div className="flex flex-col justify-center items-center h-screen">
      {user && (<div className="mb-4 p-4 bg-green-200 rounded">
        <h2 className="text-2xl font-semibold">User Info</h2>
        <p className="text-lg">Name: {user.name}</p>
        <p className="text-lg">Email: {user.email}</p>
      </div>
      )}
    </div>  )
}

export default Test
