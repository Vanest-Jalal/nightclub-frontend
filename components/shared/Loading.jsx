
"use client";

import { FadeLoader} from "react-spinners";

const Loading = () => {
    return (
        <div className="flex justify-center items-center py-20">
            <FadeLoader color="var(--color-pink-500)"
            loading={true}
            speedMultiplier={1.5}/> 
            
        </div>
    )
}

export default Loading;