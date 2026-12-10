import React, { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import UserCard from "./UserCard";

const Feed = () => {
  const [isExhausted, setIsExhausted] = useState(false);
  const dispatch = useDispatch();
  const feed = useSelector((store) => store.feed);
  const getFeed = async () => {
    try {
      const res = await fetch(BASE_URL + "/feed?page=1&limit=3", {
        credentials: "include",
      });
      if (!res.ok) {
        throw new Error("Failed to fetch");
      }

      const feedData = await res.json();
      if (feedData.length === 0) {
        setIsExhausted(true);
      }
      dispatch(addFeed(feedData));
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if ((!feed || feed.length === 0) && !isExhausted) {
      getFeed();
    }
  }, [feed, isExhausted]);

  if (feed && feed.length <= 0)
    return <h1 className="flex justify-center my-10">No new users found!</h1>;
  return (
    feed && (
      <div className="flex justify-center my-10">
        <UserCard user={feed[0]} profileEdit={false} />
      </div>
    )
  );
};

export default Feed;
