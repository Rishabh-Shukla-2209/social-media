import { Outlet, useMatches } from "react-router-dom";

export default function AuthLayout(){
    
    const matches = useMatches();
    const lastMatch = matches[matches.length-1];
    const {title} = lastMatch.handle;

    return (
        <div className='bg-gray-200 flex justify-center items-center min-h-screen'>
            <div className='bg-white border border-gray-600 rounded-lg'>
                <h2 className="text-2xl font-bold text-center mt-2.5">{title}</h2>
                <Outlet />
            </div>
        </div>
    )
}