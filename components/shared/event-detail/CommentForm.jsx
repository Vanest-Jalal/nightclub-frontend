"use client"
import { useActionState, useState, useEffect} from "react";
import { postComment } from "@/actions/actions";
import { initialComment } from "@/schemas/commentSchema";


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
        <>
        {state.message && (
            <div>{state.message}</div>
        )}

        <form>
            <input type="hidden" name="eventId" value={eventId}/>
            <input
            type="text"
            name="name"
            value={formFields.name}
            placeholder="Your Name"
            onChange={handleChange}
            required 
            />
            {state.fieldErrors?.name?.[0] && (
                <p>{state.fieldErrors.name[0]}</p>
            )}

            <input
            type="email"
            name="email"
            value={formFields.email}
            placeholder="Your Email"
            onChange={handleChange}
            required 
            />
              {state.fieldErrors?.email?.[0] && (
                <p>{state.fieldErrors.email[0]}</p>
            )}

            <textarea
            name="content"
            value={formFields.content}
            placeholder="Your Comment"
            onChange={handleChange}
            required
            />
              {state.fieldErrors?.content?.[0] && (
                <p>{state.fieldErrors.content[0]}</p>
            )}


            <button formAction={postCommentAction} type="submit" disabled={isPending}>
               {isPending ? "sending..." : "SUBMIT"}
               </button>
               </form>
               </>
    );
};
         
export default CommentForm;
