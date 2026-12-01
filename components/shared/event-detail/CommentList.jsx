import { Suspense } from "react";

const CommentList = ({ eventId }) => {
  return (
    <Suspense fallback={<div>Loading comments...</div>}>
      <FetchComments eventId={eventId} />
    </Suspense>
  );
};

const FetchComments = async ({ eventId }) => {
  let comments;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/comments?eventId=${eventId}`,
    );
    if (!response.ok) {
      throw new Error("Could not get comments");
    }
    comments = await response.json();
  } catch (error) {
    return <p>Could not get comments </p>;
  }

  return (
    <section>
      <h2>{comments.length} Comments</h2>
      {comments.length === 0 && <p>No comments have been posted yet.</p>}

      {comments.map((comment) => (
        <article key={comment.id}>
          <h3>
            {comment.name} - </h3>
            Posted {new Date(comment.date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }).toLowerCase()}
          <p>{comment.content}</p>
        </article>
      ))}
    </section>
  );
};

export default CommentList;
