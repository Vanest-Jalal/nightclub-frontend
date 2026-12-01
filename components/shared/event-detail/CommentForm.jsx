"use client"
import { useActionState, useState, useEffect} from "react";
import { postComment } from "@/actions/actions";
import { initialComment } from "@/schemas/commentSchema";
import AnimatedButton from "../events/AnimatedButton";


const CommentForm = ({eventId}) => {
    const [state, postCommentAction, isPending] = useActionState(postComment, {
        success: null,
        message: "",
    });

    const [formFields, setFormFields] = useState(initialComment);
    useEffect(() => {
        if (state.success) setFormFields(initialComment);
    }, [state]);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormFields((currentFields) => ({
            ...currentFields,
            [name]: value,
        }));
    }
     

    return (
        <section className="px-6 pt-4 pb-13">
            <h2 className="mb-7">LEAVE A COMMENT</h2>
        {state.message && (
            <div className={state.success ? "text-green-400" : "text-red-400"}>
            {state.message}</div>
        )}

        <form className="flex flex-col gap-4">
            <input type="hidden" name="eventId" value={eventId}/>
            <input
            type="text"
            name="name"
            value={formFields.name}
            placeholder="Your Name"
            onChange={handleChange}
            required
            className="border p-3 h-14 placeholder:text-white"
            />
            {state.fieldErrors?.name?.[0] && (
                <p className="text-red-500 -mt-2">{state.fieldErrors.name[0]}</p>
            )}

            <input
            type="email"
            name="email"
            value={formFields.email}
            placeholder="Your Email"
            onChange={handleChange}
            required 
            className="border p-3 h-14 placeholder:text-white"
            />
              {state.fieldErrors?.email?.[0] && (
                <p className="text-red-500 -mt-2">{state.fieldErrors.email[0]}</p>
            )}

            <textarea
            name="content"
            value={formFields.content}
            placeholder="Your Comment"
            onChange={handleChange}
            required
            className="border p-3 h-92 placeholder:text-white"
            />
              {state.fieldErrors?.content?.[0] && (
                <p className="text-red-500 -mt-2">{state.fieldErrors.content[0]}</p>
            )}


           <div className="self-end mt-2">
            <AnimatedButton>
                <button formAction={postCommentAction}
                 type="submit"
                  disabled={isPending}
                  className="flex w-full h-[61px] items-center justify-center transition-colors duration-300 hover:!text-pink-500">
               {isPending ? "sending..." : "SUBMIT"}
               </button>
               </AnimatedButton>
               </div>
               </form>
               </section>
    );
};
         
export default CommentForm;
